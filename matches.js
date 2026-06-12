// ===================== MATCHES DATA =====================
const WM_MATCHES = [
  // GRUPPE A
  {id:'A1',phase:'Gruppe A',date:'2026-06-11',time:'21:00',home:'USA',      away:'Marokko',     score:null,venue:'SoFi Stadium, LA',       live:false},
  {id:'A2',phase:'Gruppe A',date:'2026-06-11',time:'18:00',home:'Panama',   away:'Algerien',    score:null,venue:'Rose Bowl, LA',           live:false},
  {id:'A3',phase:'Gruppe A',date:'2026-06-15',time:'21:00',home:'USA',      away:'Panama',      score:null,venue:'MetLife, NY',             live:false},
  {id:'A4',phase:'Gruppe A',date:'2026-06-15',time:'18:00',home:'Algerien', away:'Marokko',     score:null,venue:'AT&T Stadium, Dallas',    live:false},
  {id:'A5',phase:'Gruppe A',date:'2026-06-19',time:'22:00',home:'USA',      away:'Algerien',    score:null,venue:"Levi's Stadium, SF",      live:false},
  {id:'A6',phase:'Gruppe A',date:'2026-06-19',time:'22:00',home:'Marokko',  away:'Panama',      score:null,venue:'Rose Bowl, LA',           live:false},
  // GRUPPE B
  {id:'B1',phase:'Gruppe B',date:'2026-06-12',time:'00:00',home:'Argentinien',away:'Chile',     score:'3-0',venue:'MetLife, NY',            live:false},
  {id:'B2',phase:'Gruppe B',date:'2026-06-12',time:'21:00',home:'Peru',     away:'Kanada',      score:null,venue:'BC Place, Vancouver',     live:false},
  {id:'B3',phase:'Gruppe B',date:'2026-06-16',time:'00:00',home:'Argentinien',away:'Peru',      score:null,venue:'Arrowhead, Kansas City',  live:false},
  {id:'B4',phase:'Gruppe B',date:'2026-06-16',time:'21:00',home:'Kanada',   away:'Chile',       score:null,venue:'Estadio Azteca, MX',      live:false},
  {id:'B5',phase:'Gruppe B',date:'2026-06-20',time:'22:00',home:'Argentinien',away:'Kanada',    score:null,venue:'NRG Stadium, Houston',    live:false},
  {id:'B6',phase:'Gruppe B',date:'2026-06-20',time:'22:00',home:'Chile',    away:'Peru',        score:null,venue:'Allegiant, Las Vegas',    live:false},
  // GRUPPE C
  {id:'C1',phase:'Gruppe C',date:'2026-06-12',time:'18:00',home:'Brasilien',away:'Schottland',  score:null,venue:'SoFi Stadium, LA',       live:false},
  {id:'C2',phase:'Gruppe C',date:'2026-06-12',time:'15:00',home:'Marokko',  away:'Haiti',       score:null,venue:'MetLife, NY',             live:false},
  {id:'C3',phase:'Gruppe C',date:'2026-06-16',time:'18:00',home:'Brasilien',away:'Haiti',       score:null,venue:'Lumen Field, Seattle',    live:false},
  {id:'C4',phase:'Gruppe C',date:'2026-06-16',time:'15:00',home:'Schottland',away:'Marokko',    score:null,venue:'Rose Bowl, LA',           live:false},
  {id:'C5',phase:'Gruppe C',date:'2026-06-20',time:'19:00',home:'Brasilien',away:'Marokko',     score:null,venue:'BC Place, Vancouver',     live:false},
  {id:'C6',phase:'Gruppe C',date:'2026-06-20',time:'19:00',home:'Haiti',    away:'Schottland',  score:null,venue:'AT&T Stadium, Dallas',    live:false},
  // GRUPPE D
  {id:'D1',phase:'Gruppe D',date:'2026-06-13',time:'21:00',home:'Frankreich',away:'Uruguay',    score:null,venue:'MetLife, NY',             live:false},
  {id:'D2',phase:'Gruppe D',date:'2026-06-13',time:'18:00',home:'Mexiko',   away:'Guinea',      score:null,venue:'Estadio Azteca, MX',      live:true },
  {id:'D3',phase:'Gruppe D',date:'2026-06-17',time:'21:00',home:'Frankreich',away:'Guinea',     score:null,venue:'Arrowhead, Kansas City',  live:false},
  {id:'D4',phase:'Gruppe D',date:'2026-06-17',time:'18:00',home:'Uruguay',  away:'Mexiko',      score:null,venue:'NRG Stadium, Houston',    live:false},
  {id:'D5',phase:'Gruppe D',date:'2026-06-21',time:'22:00',home:'Frankreich',away:'Mexiko',     score:null,venue:'AT&T Stadium, Dallas',    live:false},
  {id:'D6',phase:'Gruppe D',date:'2026-06-21',time:'22:00',home:'Guinea',   away:'Uruguay',     score:null,venue:"Levi's Stadium, SF",      live:false},
  // GRUPPE E
  {id:'E1',phase:'Gruppe E',date:'2026-06-13',time:'15:00',home:'Deutschland',away:'Ecuador',   score:null,venue:'SoFi Stadium, LA',       live:false},
  {id:'E2',phase:'Gruppe E',date:'2026-06-13',time:'00:00',home:'Elfenbeinküste',away:'Curaçao',score:null,venue:'Lumen Field, Seattle',    live:false},
  {id:'E3',phase:'Gruppe E',date:'2026-06-17',time:'15:00',home:'Deutschland',away:'Curaçao',   score:null,venue:'Rose Bowl, LA',           live:false},
  {id:'E4',phase:'Gruppe E',date:'2026-06-17',time:'00:00',home:'Ecuador',  away:'Elfenbeinküste',score:null,venue:'BC Place, Vancouver',   live:false},
  {id:'E5',phase:'Gruppe E',date:'2026-06-21',time:'22:00',home:'Deutschland',away:'Elfenbeinküste',score:null,venue:'MetLife, NY',         live:false},
  {id:'E6',phase:'Gruppe E',date:'2026-06-21',time:'22:00',home:'Curaçao',  away:'Ecuador',     score:null,venue:'NRG Stadium, Houston',    live:false},
  // GRUPPE F
  {id:'F1',phase:'Gruppe F',date:'2026-06-14',time:'21:00',home:'Spanien',  away:'Bosnien',     score:null,venue:'AT&T Stadium, Dallas',    live:false},
  {id:'F2',phase:'Gruppe F',date:'2026-06-14',time:'18:00',home:'Türkei',   away:'Kongo DR',    score:null,venue:'Allegiant, Las Vegas',    live:false},
  {id:'F3',phase:'Gruppe F',date:'2026-06-18',time:'21:00',home:'Spanien',  away:'Kongo DR',    score:null,venue:"Levi's Stadium, SF",      live:false},
  {id:'F4',phase:'Gruppe F',date:'2026-06-18',time:'18:00',home:'Bosnien',  away:'Türkei',      score:null,venue:'Arrowhead, Kansas City',  live:false},
  {id:'F5',phase:'Gruppe F',date:'2026-06-22',time:'22:00',home:'Spanien',  away:'Türkei',      score:null,venue:'BC Place, Vancouver',     live:false},
  {id:'F6',phase:'Gruppe F',date:'2026-06-22',time:'22:00',home:'Kongo DR', away:'Bosnien',     score:null,venue:'SoFi Stadium, LA',        live:false},
  // GRUPPE G
  {id:'G1',phase:'Gruppe G',date:'2026-06-14',time:'15:00',home:'Belgien',  away:'Tschechien',  score:null,venue:'Rose Bowl, LA',           live:false},
  {id:'G2',phase:'Gruppe G',date:'2026-06-14',time:'00:00',home:'Schweden', away:'Irak',        score:null,venue:'MetLife, NY',             live:false},
  {id:'G3',phase:'Gruppe G',date:'2026-06-18',time:'15:00',home:'Belgien',  away:'Irak',        score:null,venue:'NRG Stadium, Houston',    live:false},
  {id:'G4',phase:'Gruppe G',date:'2026-06-18',time:'00:00',home:'Tschechien',away:'Schweden',   score:null,venue:'AT&T Stadium, Dallas',    live:false},
  {id:'G5',phase:'Gruppe G',date:'2026-06-22',time:'19:00',home:'Belgien',  away:'Schweden',    score:null,venue:'Estadio Azteca, MX',      live:false},
  {id:'G6',phase:'Gruppe G',date:'2026-06-22',time:'19:00',home:'Irak',     away:'Tschechien',  score:null,venue:'Lumen Field, Seattle',    live:false},
  // GRUPPE H
  {id:'H1',phase:'Gruppe H',date:'2026-06-15',time:'21:00',home:'Portugal', away:'Polen',       score:null,venue:'AT&T Stadium, Dallas',    live:false},
  {id:'H2',phase:'Gruppe H',date:'2026-06-15',time:'18:00',home:'Kroatien', away:'Korea',       score:null,venue:'SoFi Stadium, LA',        live:false},
  {id:'H3',phase:'Gruppe H',date:'2026-06-19',time:'21:00',home:'Portugal', away:'Korea',       score:null,venue:'Allegiant, Las Vegas',    live:false},
  {id:'H4',phase:'Gruppe H',date:'2026-06-19',time:'18:00',home:'Polen',    away:'Kroatien',    score:null,venue:'Lumen Field, Seattle',    live:false},
  {id:'H5',phase:'Gruppe H',date:'2026-06-23',time:'22:00',home:'Portugal', away:'Kroatien',    score:null,venue:'NRG Stadium, Houston',    live:false},
  {id:'H6',phase:'Gruppe H',date:'2026-06-23',time:'22:00',home:'Korea',    away:'Polen',       score:null,venue:'MetLife, NY',             live:false},
  // KO-RUNDE
  {id:'R32_1',phase:'Achtelfinale',date:'2026-07-01',time:'22:00',home:'1A',away:'2B',score:null,venue:'SoFi Stadium, LA', live:false},
  {id:'R32_2',phase:'Achtelfinale',date:'2026-07-01',time:'18:00',home:'1B',away:'2A',score:null,venue:'MetLife, NY',       live:false},
  {id:'QF_1', phase:'Viertelfinale',date:'2026-07-10',time:'22:00',home:'W1',away:'W2',score:null,venue:'SoFi Stadium, LA', live:false},
  {id:'QF_2', phase:'Viertelfinale',date:'2026-07-11',time:'22:00',home:'W3',away:'W4',score:null,venue:'MetLife, NY',       live:false},
  {id:'SF_1', phase:'Halbfinale',   date:'2026-07-14',time:'22:00',home:'W-QF1',away:'W-QF2',score:null,venue:'AT&T, Dallas',live:false},
  {id:'SF_2', phase:'Halbfinale',   date:'2026-07-15',time:'22:00',home:'W-QF3',away:'W-QF4',score:null,venue:'Rose Bowl, LA',live:false},
  {id:'3PL',  phase:'Finale',       date:'2026-07-18',time:'21:00',home:'3rd',away:'4th',score:null,venue:'SoFi Stadium, LA',live:false},
  {id:'FIN',  phase:'Finale',       date:'2026-07-19',time:'21:00',home:'TBD',away:'TBD',score:null,venue:'MetLife, NY',     live:false},
];

const FLAG_MAP = {
  'Deutschland':'🇩🇪','Frankreich':'🇫🇷','Brasilien':'🇧🇷','Argentinien':'🇦🇷',
  'England':'🏴󠁧󠁢󠁥󠁮󠁧󠁿','Spanien':'🇪🇸','Portugal':'🇵🇹','USA':'🇺🇸','Mexiko':'🇲🇽',
  'Kanada':'🇨🇦','Japan':'🇯🇵','Marokko':'🇲🇦','Belgien':'🇧🇪','Niederlande':'🇳🇱',
  'Uruguay':'🇺🇾','Kolumbien':'🇨🇴','Türkei':'🇹🇷','Tschechien':'🇨🇿','Schweden':'🇸🇪',
  'Polen':'🇵🇱','Kroatien':'🇭🇷','Korea':'🇰🇷','Chile':'🇨🇱','Peru':'🇵🇪',
  'Ecuador':'🇪🇨','Schottland':'🏴󠁧󠁢󠁳󠁣󠁴󠁿','Algerien':'🇩🇿','Panama':'🇵🇦','Guinea':'🇬🇳',
  'Haiti':'🇭🇹','Elfenbeinküste':'🇨🇮','Curaçao':'🇨🇼','Bosnien':'🇧🇦','Kongo DR':'🇨🇩',
  'Irak':'🇮🇶','Saudi-Arabien':'🇸🇦',
};

let activePhase = 'Alle';
let activeMatch  = null;

function getFlagForNation(name){ return FLAG_MAP[name]||'🏳️'; }

function getPlayersForNation(name){
  if(typeof WM_SQUADS !== 'undefined' && WM_SQUADS[name])
    return WM_SQUADS[name].players.map(p=>({...p,country:name,flag:WM_SQUADS[name].flag}));
  // Fallback generic players with nation name
  return (ALL_PLAYERS||[]).filter(p=>p.country===name).slice(0,11);
}

function getPhases(){
  return ['Alle',...new Set(WM_MATCHES.map(m=>m.phase))];
}

function renderMatchPage(){
  const phases=getPhases();
  document.getElementById('matchPhaseTabs').innerHTML=phases.map(p=>
    `<button class="phase-btn ${p===activePhase?'active':''}" onclick="setMatchPhase('${p.replace(/'/g,"\\'")}'">${p}</button>`
  ).join('');
  renderMatchList();
  document.getElementById('matchViewer').style.display='none';
  document.getElementById('matchPhaseTabs').style.display='flex';
  document.getElementById('matchList').style.display='block';
}

function setMatchPhase(phase){
  activePhase=phase;
  document.querySelectorAll('.phase-btn').forEach(b=>{
    b.classList.toggle('active', b.textContent===phase);
  });
  renderMatchList();
}

function renderMatchList(){
  const container=document.getElementById('matchList');
  const matches=activePhase==='Alle'?WM_MATCHES:WM_MATCHES.filter(m=>m.phase===activePhase);
  const grouped={};
  matches.forEach(m=>{ if(!grouped[m.phase]) grouped[m.phase]=[]; grouped[m.phase].push(m); });
  container.innerHTML=Object.entries(grouped).map(([phase,ms])=>`
    ${activePhase==='Alle'?`<div class="phase-header">${phase}</div>`:''}
    <div class="match-list">${ms.map(m=>matchCardHTML(m)).join('')}</div>
  `).join('');
}

function matchCardHTML(m){
  const hasScore=m.score!==null;
  const dateStr=new Date(m.date).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'});
  const hf=getFlagForNation(m.home), af=getFlagForNation(m.away);
  return `
    <div class="match-card ${m.live?'live':''}" onclick="openMatch('${m.id}')">
      <div class="match-teams">
        <div class="match-team">${hf} ${m.home}</div>
        ${m.live?'<span class="match-live-badge">● LIVE</span>':''}
      </div>
      <div class="match-score-wrap">
        <div class="match-score">${hasScore?m.score:'vs'}</div>
        <div class="match-time">${dateStr} · ${m.time}</div>
      </div>
      <div class="match-teams" style="justify-content:flex-end">
        <div class="match-team">${m.away} ${af}</div>
      </div>
      <div class="match-meta">
        <span class="match-group-badge">${m.phase.replace('Gruppe ','Gr.')}</span>
        <div style="margin-top:4px;font-size:.62rem;color:var(--text2)">${m.venue.split(',')[0]}</div>
      </div>
      <div class="match-arrow">›</div>
    </div>`;
}

function openMatch(matchId){
  const m=WM_MATCHES.find(x=>x.id===matchId);
  if(!m) return;
  activeMatch=m;
  document.getElementById('matchList').style.display='none';
  document.getElementById('matchPhaseTabs').style.display='none';
  document.getElementById('matchViewer').style.display='block';
  const hf=getFlagForNation(m.home), af=getFlagForNation(m.away);
  const dateStr=new Date(m.date).toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  document.getElementById('matchViewerHeader').innerHTML=`
    <div class="mvh-teams">
      <div class="mvh-team">${hf} ${m.home}</div>
      <div class="mvh-vs">vs</div>
      <div class="mvh-team">${m.away} ${af}</div>
    </div>
    <div class="mvh-score">${m.score||'— : —'}</div>
    <div class="mvh-meta">${dateStr} · ${m.time} Uhr · ${m.venue}</div>
    ${m.live?'<div style="margin-top:8px"><span class="match-live-badge" style="display:inline-block;font-size:.75rem;padding:4px 14px">● LIVE</span></div>':''}
  `;
  renderLineup('lineupHome',m.home,hf,false);
  renderLineup('lineupAway',m.away,af,true);
  document.getElementById('lineupScore').textContent=m.score||'';
}

function renderLineup(elId,nation,flag,isRight){
  const el=document.getElementById(elId);
  const players=getPlayersForNation(nation);
  const posOrder={TW:0,IV:1,LV:2,RV:3,DM:4,ZM:5,OM:6,LA:7,RA:8,ST:9};
  const starter=[...players].sort((a,b)=>(posOrder[a.pos]??9)-(posOrder[b.pos]??9)).slice(0,11);
  const rc={common:'0984E3',rare:'7B2FBE',epic:'D63031',legend:'D4940A'};
  el.innerHTML=`
    <h3 style="${isRight?'justify-content:flex-end':''}">
      ${isRight?nation+' '+flag:flag+' '+nation}
    </h3>
    ${starter.map((p,i)=>{
      const init=p.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
      const bg=rc[p.rarity]||'0984E3';
      const fb=`https://ui-avatars.com/api/?name=${encodeURIComponent(init)}&size=80&background=${bg}&color=fff&bold=true&format=png`;
      const src=p.photo||fb;
      return `
        <div class="lineup-player" onclick="showPlayerCardFromMatch('${(p.name||'').replace(/'/g,"\\'")}','${nation}')"
          style="${isRight?'flex-direction:row-reverse':''}">
          <div class="lp-num">${p.jersey||i+1}</div>
          <div class="lp-avatar">
            <img src="${src}" alt="${p.name}" loading="lazy" onerror="this.src='${fb}'"/>
          </div>
          <div class="lp-info" style="${isRight?'text-align:right':''}">
            <div class="lp-name">${p.name}</div>
            <div class="lp-pos">${p.pos} · ${p.age||'—'} J.</div>
          </div>
          <div class="lp-rating" style="color:#${bg}">${p.rating||'—'}</div>
        </div>`;
    }).join('')}
  `;
}

function showPlayerCardFromMatch(playerName, nation){
  let p=(typeof ALL_PLAYERS!=='undefined'?ALL_PLAYERS:[]).find(x=>x.name===playerName);
  if(!p && typeof WM_SQUADS!=='undefined' && WM_SQUADS[nation])
    p=WM_SQUADS[nation].players.find(x=>x.name===playerName);
  if(!p) return;
  const serial_max={legend:300,epic:800,rare:1500,common:3000}[p.rarity]||1000;
  const card={...p,country:nation,flag:getFlagForNation(nation),
    instanceId:p.name+'_match_'+Date.now(),
    serial:Math.floor(Math.random()*serial_max)+1,serial_max};
  document.getElementById('modalTitle').textContent=p.name;
  document.getElementById('modalSub').textContent=`${getFlagForNation(nation)} ${nation} · ${p.pos} · Rating ${p.rating}`;
  const grid=document.getElementById('revealCards');
  grid.innerHTML=`<div class="reveal-card-wrap">${renderCard(card,true)}</div>`;
  document.getElementById('packModal').classList.add('open');
}

function closeMatchViewer(){
  document.getElementById('matchViewer').style.display='none';
  document.getElementById('matchPhaseTabs').style.display='flex';
  document.getElementById('matchList').style.display='block';
  activeMatch=null;
}

function buyMatchPack(){
  if(!activeMatch){toast('Kein Spiel ausgewählt!');return;}
  if(typeof coins==='undefined'||coins<150){toast('❌ Zu wenig Coins! (150🪙 nötig)');return;}
  coins-=150; save();
  const home=getPlayersForNation(activeMatch.home).slice(0,11);
  const away=getPlayersForNation(activeMatch.away).slice(0,11);
  const all=[...home,...away];
  const newCards=all.map(p=>{
    const serial_max={legend:300,epic:800,rare:1500,common:3000}[p.rarity]||1000;
    return{...p,country:p.country||activeMatch.home,flag:p.flag||getFlagForNation(p.country||activeMatch.home),
      instanceId:Date.now()+Math.random(),serial:Math.floor(Math.random()*serial_max)+1,serial_max};
  });
  if(typeof collection!=='undefined'){collection.push(...newCards);save();renderCollection();}
  document.getElementById('modalTitle').textContent=`⚽ ${activeMatch.home} vs ${activeMatch.away}`;
  document.getElementById('modalSub').textContent=`${newCards.length} Spieler-Karten · Match Pack`;
  const grid=document.getElementById('revealCards');
  grid.innerHTML='';
  newCards.forEach((card,i)=>{
    const wrap=document.createElement('div');
    wrap.className='reveal-card-wrap';
    wrap.style.animationDelay=(i*0.04)+'s';
    wrap.innerHTML=renderCard(card,true);
    grid.appendChild(wrap);
  });
  document.getElementById('packModal').classList.add('open');
  toast(`🎉 ${newCards.length} Match-Karten erhalten!`);
}
