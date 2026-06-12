/**
 * KickCardz — Cloudflare Worker
 * Stripe Checkout Backend
 *
 * Umgebungsvariablen (Settings → Variables → Add):
 *   STRIPE_SECRET_KEY  = sk_live_...   (aus Stripe Dashboard)
 *   ALLOWED_ORIGIN     = https://kickcardz.com
 */

// Coin-Pakete (müssen mit stripe_payments.js übereinstimmen)
const PACKAGES = {
  coins_500:   { coins: 500,   amount: 99,   name: '500 Coins – Starter Pack'   },
  coins_1200:  { coins: 1200,  amount: 199,  name: '1.200 Coins – Fan Pack'      },
  coins_3000:  { coins: 3000,  amount: 449,  name: '3.000 Coins – Pro Pack'      },
  coins_7500:  { coins: 7500,  amount: 999,  name: '7.500 Coins – Champion Pack' },
  coins_20000: { coins: 20000, amount: 2499, name: '20.000 Coins – Legend Pack'  },
};

export default {
  async fetch(request, env) {
    // CORS Headers
    const origin = request.headers.get('Origin') || '';
    const allowed = env.ALLOWED_ORIGIN || 'https://kickcardz.com';

    const corsHeaders = {
      'Access-Control-Allow-Origin':  allowed,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    // Preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    // ── POST /api/create-checkout ──────────────────────────────────
    if (request.method === 'POST' && url.pathname === '/api/create-checkout') {
      try {
        const { package_id } = await request.json();
        const pkg = PACKAGES[package_id];

        if (!pkg) {
          return json({ error: 'Ungültiges Paket' }, 400, corsHeaders);
        }

        // Stripe Checkout Session erstellen
        const session = await stripeRequest(env.STRIPE_SECRET_KEY, 'POST',
          'checkout/sessions',
          new URLSearchParams({
            'payment_method_types[]':       'card',
            'payment_method_types[]':       'paypal',
            'line_items[0][price_data][currency]':         'eur',
            'line_items[0][price_data][unit_amount]':      pkg.amount,
            'line_items[0][price_data][product_data][name]': pkg.name,
            'line_items[0][price_data][product_data][images][]': 'https://kickcardz.com/icons/icon-512.png',
            'line_items[0][quantity]':      '1',
            'mode':                         'payment',
            'success_url':                  `${allowed}/?payment=success&package=${package_id}&session_id={CHECKOUT_SESSION_ID}`,
            'cancel_url':                   `${allowed}/?payment=cancelled`,
            'metadata[package_id]':         package_id,
            'metadata[coins]':              pkg.coins,
          })
        );

        return json({ url: session.url, session_id: session.id }, 200, corsHeaders);

      } catch (err) {
        return json({ error: err.message }, 500, corsHeaders);
      }
    }

    // ── POST /api/verify-payment ───────────────────────────────────
    // Wird aufgerufen wenn Nutzer von Stripe zurückkommt
    if (request.method === 'POST' && url.pathname === '/api/verify-payment') {
      try {
        const { session_id } = await request.json();

        const session = await stripeRequest(env.STRIPE_SECRET_KEY, 'GET',
          `checkout/sessions/${session_id}`
        );

        if (session.payment_status === 'paid') {
          const coins  = parseInt(session.metadata?.coins || '0');
          const pkg_id = session.metadata?.package_id || '';
          return json({ success: true, coins, package_id: pkg_id }, 200, corsHeaders);
        } else {
          return json({ success: false, status: session.payment_status }, 200, corsHeaders);
        }

      } catch (err) {
        return json({ error: err.message }, 500, corsHeaders);
      }
    }

    // ── Health Check ───────────────────────────────────────────────
    if (url.pathname === '/') {
      return json({ status: 'KickCardz API läuft ✅', version: '1.0' }, 200, corsHeaders);
    }

    return json({ error: 'Not found' }, 404, corsHeaders);
  }
};

// ── Hilfsfunktionen ────────────────────────────────────────────────

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

async function stripeRequest(secretKey, method, endpoint, body = null) {
  const url = `https://api.stripe.com/v1/${endpoint}`;

  const res = await fetch(url, {
    method,
    headers: {
      'Authorization': `Bearer ${secretKey}`,
      'Content-Type':  'application/x-www-form-urlencoded',
    },
    body: method === 'POST' ? body?.toString() : undefined,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error?.message || 'Stripe Fehler');
  }

  return data;
}
