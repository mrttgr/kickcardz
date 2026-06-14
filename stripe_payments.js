// KickCardz — Stripe Payments
// Ersetze DEIN-NAME nach dem Worker-Deploy

const STRIPE_KEY = 'pk_live_51ThaJnJtsdRMOKx6eKGZA1vxMls1hSBWLLRpaay0GcgLrPztgfQhtZkZ6YF88gikUoXDGxFtCLgfelghcLhkbeQZ00Z21OmEcJ';

// ⬇️ Hier nach Worker-Deploy deine URL eintragen:
const API_BASE = 'https://kickcardz-api.mroettger82.workers.dev';
const COIN_PACKAGES = [
  { id: 'coins_500',   coins: 500,   price_eur: 0.99, price_cents: 99,   label: 'Starter',  emoji: '⚽', popular: false },
  { id: 'coins_1200',  coins: 1200,  price_eur: 1.99, price_cents: 199,  label: 'Fan',      emoji: '🌟', popular: false },
  { id: 'coins_3000',  coins: 3000,  price_eur: 4.49, price_cents: 449,  label: 'Pro',      emoji: '🔥', popular: true  },
  { id: 'coins_7500',  coins: 7500,  price_eur: 9.99, price_cents: 999,  label: 'Champion', emoji: '👑', popular: false },
  { id: 'coins_20000', coins: 20000, price_eur: 24.99,price_cents: 2499, label: 'Legend',   emoji: '💎', popular: false },
];

// Shop Modal HTML einblenden
function showCoinShop() {
  const existing = document.getElementById('coinShopModal');
  if (existing) { existing.style.display = 'flex'; return; }

  const modal = document.createElement('div');
  modal.id = 'coinShopModal';
  modal.style.cssText = `
    position:fixed;inset:0;background:rgba(15,20,40,.8);z-index:300;
    display:flex;align-items:center;justify-content:center;
    backdrop-filter:blur(8px);padding:16px;
  `;

  modal.innerHTML = `
    <div style="background:#fff;border-radius:20px;max-width:520px;width:100%;padding:28px;
      box-shadow:0 20px 60px rgba(0,0,0,.25);max-height:90vh;overflow-y:auto">
      <div style="text-align:center;margin-bottom:20px">
        <div style="font-size:2rem;margin-bottom:6px">🪙</div>
        <h2 style="font-size:1.3rem;font-weight:800;color:#1a1a2e">Coins kaufen</h2>
        <p style="color:#6B7280;font-size:.85rem;margin-top:4px">Sichere Zahlung über Stripe · Sofort gutgeschrieben</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px">
        ${COIN_PACKAGES.map(pkg => `
          <div onclick="initCheckout('${pkg.id}')" style="
            border:2px solid ${pkg.popular ? '#D4940A' : '#DDE1EE'};
            background:${pkg.popular ? 'linear-gradient(135deg,#fff8e1,#fff3c4)' : '#fff'};
            border-radius:12px;padding:14px 16px;cursor:pointer;
            display:flex;align-items:center;justify-content:space-between;
            transition:.2s;position:relative;
          " onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 6px 20px rgba(0,0,0,.1)'"
             onmouseout="this.style.transform='';this.style.boxShadow=''">
            ${pkg.popular ? '<div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:#D4940A;color:#fff;font-size:.65rem;font-weight:800;padding:2px 12px;border-radius:10px">BELIEBTESTE WAHL</div>' : ''}
            <div style="display:flex;align-items:center;gap:12px">
              <span style="font-size:1.8rem">${pkg.emoji}</span>
              <div>
                <div style="font-weight:800;color:#1a1a2e;font-size:.95rem">${pkg.label} Pack</div>
                <div style="color:#D4940A;font-weight:700;font-size:.85rem">🪙 ${pkg.coins.toLocaleString('de-DE')} Coins</div>
              </div>
            </div>
            <div style="text-align:right">
              <div style="font-size:1.1rem;font-weight:900;color:#1a1a2e">${pkg.price_eur.toFixed(2).replace('.',',')} €</div>
              <div style="font-size:.65rem;color:#9CA3AF">${(pkg.price_eur / pkg.coins * 100).toFixed(2)}ct / 100 Coins</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="background:#F4F6FC;border-radius:10px;padding:12px;font-size:.75rem;color:#6B7280;text-align:center;margin-bottom:16px">
        🔒 Alle Zahlungen werden sicher über <strong>Stripe</strong> abgewickelt.<br>
        Keine Kreditkartendaten werden auf unseren Servern gespeichert.
      </div>

      <button onclick="document.getElementById('coinShopModal').style.display='none'"
        style="width:100%;padding:12px;background:#F4F6FC;border:1px solid #DDE1EE;
        border-radius:12px;cursor:pointer;font-size:.9rem;color:#6B7280;font-weight:600">
        Schließen
      </button>
    </div>
  `;

  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if(e.target === modal) modal.style.display='none'; });
}

// Stripe Checkout initiieren
async function initCheckout(packageId) {
  const pkg = COIN_PACKAGES.find(p => p.id === packageId);
  if (!pkg) return;

  // Demo-Modus wenn Worker noch nicht deployt
  if (API_BASE.includes('DEIN-NAME')) {
    if (typeof coins !== 'undefined') { coins += pkg.coins; if(typeof save==='function') save(); }
    document.getElementById('coinShopModal').style.display = 'none';
    if (typeof toast === 'function') toast(`✅ Demo: +${pkg.coins.toLocaleString('de-DE')} 🪙 gutgeschrieben!`);
    return;
  }

  try {
    // Button-Feedback
    const btn = event?.target?.closest('[onclick]');
    if (btn) btn.innerHTML = '<span style="opacity:.6">⏳ Wird geladen...</span>';

    // Stripe.js laden
    if (!window.Stripe) await loadStripeJS();

    // Checkout Session vom Worker anfordern
    const res = await fetch(`${API_BASE}/api/create-checkout`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ package_id: packageId }),
    });

    if (!res.ok) throw new Error(`Server Fehler: ${res.status}`);
    const { url, session_id } = await res.json();

    // Zu Stripe Checkout weiterleiten
    if (url) {
      window.location.href = url;
    } else {
      const stripe = window.Stripe(STRIPE_KEY);
      await stripe.redirectToCheckout({ sessionId: session_id });
    }

  } catch (err) {
    console.error('Checkout Error:', err);
    if (typeof toast === 'function') toast('❌ Fehler beim Bezahlen. Bitte erneut versuchen.');
  }
}

function loadStripeJS() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/v3/';
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// Nach erfolgreicher Zahlung (Redirect von Stripe)
// URL: kickcardz.com/success?package=coins_3000&session_id=cs_xxx
function handlePaymentSuccess() {
  const params = new URLSearchParams(window.location.search);
  const packageId = params.get('package');
  const sessionId = params.get('session_id');

  if (packageId && sessionId) {
    const pkg = COIN_PACKAGES.find(p => p.id === packageId);
    if (pkg && typeof coins !== 'undefined') {
      coins += pkg.coins;
      if (typeof save === 'function') save();
      if (typeof toast === 'function') {
        setTimeout(() => toast(`🎉 Zahlung erfolgreich! +${pkg.coins.toLocaleString('de-DE')} 🪙 Coins`), 500);
      }
      // URL bereinigen
      window.history.replaceState({}, '', '/');
    }
  }
}

// Beim Laden prüfen
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', handlePaymentSuccess);
} else {
  handlePaymentSuccess();
}
