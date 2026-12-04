// ===== TABLEAU DE BORD ANALYTIQUE (style Power BI) =====
// Remplace la section « Graphiques » par un tableau de bord : filtres par mois, tuiles KPI,
// 9 graphiques interactifs. Utilise les données de la page (donnees, INDICATEURS, canaux).
// À charger APRÈS referentiel.js et AVANT finition.js.

(function(){

// ---------- Couleurs ----------
const C = { vert:'#0f3d2e', vert2:'#1d5a45', sauge:'#7fa593', or:'#c9a24d', orF:'#a8832f',
            bon:'#1b7f4e', moyen:'#c07a00', mauvais:'#b8352a', gris:'#9aa39b', grille:'rgba(15,61,46,.08)' };
const PALETTE = [C.vert, C.or, C.sauge, '#3b6f8f', '#b8352a', '#8a6d3b'];

// ---------- État du filtre ----------
let moisChoisis = [];          // indices des mois sélectionnés (vide = tous)
let longueurPrecedente = -1;
let minuterie = null;

// ---------- Outils ----------
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
function indDash(nom){ return INDICATEURS.filter(x => x.nom === nom)[0]; }
function compact(v){
  if(v === null || isNaN(v)) return '—';
  const a = Math.abs(v);
  if(a >= 1e6) return (v / 1e6).toFixed(2).replace('.', ',') + ' M MAD';
  if(a >= 1e3) return Math.round(v / 1e3).toLocaleString('fr-FR') + ' k MAD';
  return Math.round(v) + ' MAD';
}
function indicesActifs(){
  moisChoisis = moisChoisis.filter(i => i < donnees.length);
  return moisChoisis.length ? moisChoisis.slice().sort((a, b) => a - b) : donnees.map((_, i) => i);
}
// Totaux de la sélection (même forme que les totaux du tableau de bord principal)
function totauxDash(idx){
  const cles = ['budget','leads','qual','visites','offres','ventes','ca','prom','pass','detr','reclam','reclamRes','reco','appelsRecus','appelsManques'];
  const t = {}; cles.forEach(k => t[k] = 0);
  let dl = 0;
  idx.forEach(i => {
    const r = donnees[i];
    cles.forEach(k => { t[k] += Number(r[k]) || 0; });
    dl += (Number(r.delai) || 0) * (Number(r.leads) || 0);
  });
  t.delai = t.leads > 0 ? dl / t.leads : null;
  return t;
}
function basculer(i){
  const p = moisChoisis.indexOf(i);
  if(p >= 0) moisChoisis.splice(p, 1); else moisChoisis.push(i);
  planifier();
}
function planifier(){ clearTimeout(minuterie); minuterie = setTimeout(rafraichir, 30); }

// Mini-courbe SVG pour les tuiles
function spark(serie){
  const ok = serie.filter(x => x !== null && !isNaN(x));
  if(ok.length < 2) return '';
  const mn = Math.min.apply(null, ok), mx = Math.max.apply(null, ok), rg = (mx - mn) || 1;
  const pts = [];
  serie.forEach((x, i) => {
    if(x === null || isNaN(x)) return;
    pts.push(((i / (serie.length - 1)) * 100).toFixed(1) + ',' + (26 - ((x - mn) / rg) * 22).toFixed(1));
  });
  return '<svg class="db-spark" viewBox="0 0 100 30" preserveAspectRatio="none"><polyline points="' + pts.join(' ') +
         '" fill="none" stroke="#c9a24d" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
}
// Variation du dernier mois sélectionné par rapport au mois précédent
function delta(serie, sens, idx){
  const i = idx[idx.length - 1];
  if(i < 1) return '';
  const a = serie[i], b = serie[i - 1];
  if(a === null || b === null || b === 0 || isNaN(a) || isNaN(b)) return '';
  const p = (a - b) / Math.abs(b) * 100;
  if(Math.abs(p) < 0.05) return '<span class="db-delta">= stable</span>';
  const bien = sens === 'min' ? p > 0 : p < 0;
  return '<span class="db-delta ' + (bien ? 'haut' : 'bas') + '">' + (p > 0 ? '▲ +' : '▼ ') + p.toFixed(1) + ' %</span>' +
         '<span class="db-delta-txt"> vs ' + esc(donnees[i - 1].m) + '</span>';
}

// Crée (ou recrée) un graphique
function tracer(id, config){
  if(typeof Chart === 'undefined') return;
  const cv = document.getElementById(id);
  if(!cv) return;
  const ancien = Chart.getChart(cv);
  if(ancien) ancien.destroy();
  new Chart(cv, config);
}
function base(extra){ return Object.assign({ responsive:true, maintainAspectRatio:false, animation:false }, extra); }
const LEGENDE = { position:'bottom', labels:{ usePointStyle:true, boxWidth:8, font:{ size:11 } } };

// ---------- Style ----------
const st = document.createElement('style');
st.textContent = `
  #db{margin:12px 0}
  .db-barre{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:var(--carte,#fff);border:1px solid var(--bordure,#e6dfd0);border-radius:12px;padding:10px 14px;margin-bottom:14px;box-shadow:var(--ombre,0 2px 10px rgba(15,61,46,.07))}
  .db-barre .lib{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--discret,#6b6f66)}
  .db-barre .per{font-weight:600;color:var(--vert,#0f3d2e)}
  #db .db-puce{background:#fff;color:var(--vert,#0f3d2e);border:1px solid var(--bordure,#e6dfd0);border-radius:999px;padding:4px 12px;font-size:13px;font-weight:500;margin:2px}
  #db .db-puce:hover{border-color:var(--or,#c9a24d);background:var(--or-pale,#f3ead6);color:var(--vert,#0f3d2e)}
  #db .db-puce.on{background:var(--vert,#0f3d2e);color:var(--or,#c9a24d);border-color:var(--vert,#0f3d2e)}
  .db-tuiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px;margin-bottom:14px}
  .db-tuile{background:var(--carte,#fff);border:1px solid var(--bordure,#e6dfd0);border-top:4px solid var(--or,#c9a24d);border-radius:12px;padding:12px 14px;box-shadow:var(--ombre,0 2px 10px rgba(15,61,46,.07))}
  .db-tuile.bon{border-top-color:#1b7f4e}.db-tuile.moyen{border-top-color:#c07a00}.db-tuile.mauvais{border-top-color:#b8352a}
  .db-tuile .t{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--discret,#6b6f66);min-height:28px}
  .db-tuile .v{font-family:'Playfair Display',Georgia,serif;font-size:26px;font-weight:600;color:var(--vert,#0f3d2e);line-height:1.2;margin:2px 0}
  .db-tuile .o{font-size:12px;color:var(--discret,#6b6f66)}
  .db-spark{width:100%;height:28px;display:block;margin:6px 0 2px}
  .db-delta{font-size:12px;font-weight:600;color:var(--discret,#6b6f66)}
  .db-delta.haut{color:#1b7f4e}.db-delta.bas{color:#b8352a}
  .db-delta-txt{font-size:11px;color:var(--discret,#6b6f66)}
  .db-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:14px}
  .db-carte{background:var(--carte,#fff);border:1px solid var(--bordure,#e6dfd0);border-radius:12px;padding:14px 16px;box-shadow:var(--ombre,0 2px 10px rgba(15,61,46,.07));min-width:0}
  .db-carte.s4{grid-column:span 4}.db-carte.s6{grid-column:span 6}.db-carte.s8{grid-column:span 8}.db-carte.s12{grid-column:span 12}
  .db-titre{margin:0 0 2px;font-family:'Playfair Display',Georgia,serif;font-size:17px;font-weight:600;color:var(--vert,#0f3d2e)}
  .db-aide{font-size:12px;color:var(--discret,#6b6f66);margin:0 0 8px}
  .db-chart{position:relative;height:270px}
  .db-chart.haut{height:560px}
  @media (max-width:1300px){ .db-carte.s4{grid-column:span 6} .db-carte.s8{grid-column:span 12} }
  @media (max-width:760px){ .db-carte.s4,.db-carte.s6{grid-column:span 12} }
`;
document.head.appendChild(st);

// ---------- Structure de la page ----------
const bloc = document.createElement('div');
bloc.id = 'db';
function carte(classe, titre, aide, id, haut){
  return '<div class="db-carte ' + classe + '"><h4 class="db-titre">' + titre + '</h4><p class="db-aide">' + aide + '</p>' +
         '<div class="db-chart' + (haut ? ' haut' : '') + '"><canvas id="' + id + '"></canvas></div></div>';
}
bloc.innerHTML =
  '<div class="db-barre"><div><span class="lib">Période affichée</span><br><span class="per" id="db-periode"></span></div>' +
  '<div id="db-puces"></div></div>' +
  '<div class="db-tuiles" id="db-tuiles"></div>' +
  '<div class="db-grid">' +
    carte('s8', 'Ventes et chiffre d\'affaires par mois', 'Cliquez sur une barre (ou un mois ci-dessus) pour filtrer tout le tableau de bord.', 'db-a') +
    carte('s4', 'Satisfaction client', 'Répartition des clients interrogés et score NPS.', 'db-nps') +
    carte('s6', 'Entonnoir commercial', 'Du premier contact à la vente, sur la période choisie.', 'db-fun') +
    carte('s6', 'Taux de conversion global', 'Évolution mensuelle comparée à l\'objectif.', 'db-conv') +
    carte('s4', 'Indicateurs par famille', 'Nombre d\'indicateurs atteints, à surveiller ou en écart.', 'db-fam') +
    carte('s8', 'Réactivité commerciale', 'Délai de réponse (courbe) et taux d\'appels manqués (barres).', 'db-reac') +
    carte('s12', 'Atteinte des objectifs : les 20 indicateurs', '100 % = objectif atteint. Plus la barre est courte, plus l\'écart est important.', 'db-ecart', true) +
    carte('s6', 'Canaux : budget investi et CA généré', 'Un canal dont la part du CA dépasse sa part du budget est rentable. Données annuelles, non filtrées par mois.', 'db-canal') +
    carte('s6', 'Matrice des canaux', 'En haut à gauche : leads peu chers qui convertissent. La taille des bulles représente le budget.', 'db-bulle') +
  '</div>';

// Placement : à la place de l'ancienne section « Graphiques »
const titreGraph = Array.from(document.querySelectorAll('h2')).filter(h => h.textContent.trim() === 'Graphiques')[0];
const ancien = document.querySelector('.graphiques');
if(titreGraph) titreGraph.textContent = 'Tableau de bord analytique';
if(ancien){ ancien.style.display = 'none'; ancien.insertAdjacentElement('afterend', bloc); }
else document.body.appendChild(bloc);

// Clic sur les puces de mois
bloc.addEventListener('click', e => {
  const b = e.target.closest ? e.target.closest('[data-mois]') : null;
  if(!b) return;
  const v = b.getAttribute('data-mois');
  if(v === 'tous'){ moisChoisis = []; planifier(); }
  else basculer(Number(v));
});

// ---------- Rafraîchissement ----------
function rafraichir(){
  if(longueurPrecedente !== donnees.length){ moisChoisis = []; longueurPrecedente = donnees.length; }
  const idx = indicesActifs();
  const toutes = moisChoisis.length === 0;
  const sel = {}; idx.forEach(i => { sel[i] = true; });
  const d = totauxDash(idx);
  const labels = donnees.map(r => r.m);
  const mensuel = f => donnees.map((_, i) => f(totauxDash([i])));

  if(typeof Chart !== 'undefined'){
    Chart.defaults.font.family = "Inter, Arial, sans-serif";
    Chart.defaults.color = '#6b6f66';
  }

  // Puces de mois
  document.getElementById('db-periode').textContent = toutes
    ? 'Tous les mois (' + donnees.length + ')'
    : idx.map(i => donnees[i].m).join(', ');
  document.getElementById('db-puces').innerHTML =
    '<button class="db-puce' + (toutes ? ' on' : '') + '" data-mois="tous">Tous</button>' +
    donnees.map((r, i) => '<button class="db-puce' + (!toutes && sel[i] ? ' on' : '') + '" data-mois="' + i + '">' + esc(r.m) + '</button>').join('');

  // Tuiles KPI
  const tuiles = [
    { titre:'Ventes conclues', val:d.ventes.toLocaleString('fr-FR'), serie:mensuel(t => t.ventes), sens:'min' },
    { titre:'CA en commissions', val:compact(d.ca), serie:mensuel(t => t.ca), sens:'min' }
  ];
  ['ROI marketing', 'Taux de conversion global', 'Coût d\'acquisition client', 'Net Promoter Score (NPS)'].forEach(nom => {
    const x = indDash(nom);
    if(!x) return;
    const v = x.calcul(d);
    tuiles.push({ titre:nom, val:afficher(v, x.unite), serie:mensuel(t => x.calcul(t)), sens:x.sens, statut:statut(x, v),
                  obj:'Objectif ' + (x.sens === 'min' ? '≥ ' : '≤ ') + afficher(x.objectif, x.unite) });
  });
  document.getElementById('db-tuiles').innerHTML = tuiles.map(t =>
    '<div class="db-tuile ' + (t.statut || '') + '"><div class="t">' + t.titre + '</div><div class="v">' + t.val + '</div>' +
    (t.obj ? '<div class="o">' + t.obj + '</div>' : '') + spark(t.serie) + '<div>' + delta(t.serie, t.sens, idx) + '</div></div>').join('');

  if(typeof Chart === 'undefined') return;

  // A. Ventes (barres) et CA (courbe)
  tracer('db-a', {
    type:'bar',
    data:{ labels:labels, datasets:[
      { type:'bar', label:'Ventes', data:colonne('ventes'), yAxisID:'y', order:2, borderRadius:4,
        backgroundColor:donnees.map((_, i) => (toutes || sel[i]) ? C.vert : 'rgba(15,61,46,.22)') },
      { type:'line', label:'CA commissions (MAD)', data:colonne('ca'), yAxisID:'y1', order:1, tension:.3,
        borderColor:C.or, backgroundColor:C.or, pointRadius:4 }
    ] },
    options:base({
      interaction:{ mode:'index', intersect:false },
      onClick:(e, els) => { const b = els.filter(x => x.datasetIndex === 0)[0]; if(b) basculer(b.index); },
      scales:{ y:{ beginAtZero:true, grid:{ color:C.grille }, title:{ display:true, text:'Ventes' } },
               y1:{ position:'right', beginAtZero:true, grid:{ drawOnChartArea:false }, ticks:{ callback:v => (v / 1000) + ' k' } } },
      plugins:{ legend:LEGENDE }
    })
  });

  // B. NPS : anneau avec le score au centre
  const nps = indDash('Net Promoter Score (NPS)');
  const npsVal = nps ? nps.calcul(d) : null;
  const centre = { id:'centre', afterDraw(ch){
    const a = ch.chartArea, ctx = ch.ctx, x = (a.left + a.right) / 2, y = (a.top + a.bottom) / 2;
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = C.vert; ctx.font = '700 30px Georgia, serif';
    ctx.fillText(npsVal === null ? '—' : Math.round(npsVal), x, y - 6);
    ctx.fillStyle = '#6b6f66'; ctx.font = '12px Inter, Arial';
    ctx.fillText('NPS', x, y + 18);
    ctx.restore();
  } };
  tracer('db-nps', {
    type:'doughnut',
    data:{ labels:['Promoteurs', 'Passifs', 'Détracteurs'], datasets:[{ data:[d.prom, d.pass, d.detr], backgroundColor:[C.bon, C.gris, C.mauvais], borderColor:'#fff', borderWidth:2 }] },
    options:base({ cutout:'68%', plugins:{ legend:LEGENDE } }),
    plugins:[centre]
  });

  // C. Entonnoir commercial
  const etapes = [['Leads', d.leads], ['Qualifiés', d.qual], ['Visites', d.visites], ['Offres', d.offres], ['Ventes', d.ventes]];
  tracer('db-fun', {
    type:'bar',
    data:{ labels:etapes.map(e => e[0] + ' (' + e[1].toLocaleString('fr-FR') + ')'),
           datasets:[{ data:etapes.map(e => e[1]), backgroundColor:['#0f3d2e', '#1d5a45', '#4f8a73', '#a8832f', '#c9a24d'], borderRadius:4 }] },
    options:base({
      indexAxis:'y',
      scales:{ x:{ beginAtZero:true, grid:{ color:C.grille } }, y:{ grid:{ display:false } } },
      plugins:{ legend:{ display:false }, tooltip:{ callbacks:{
        label:c => c.parsed.x.toLocaleString('fr-FR'),
        afterLabel:c => {
          const i = c.dataIndex, v = etapes[i][1];
          let s = (etapes[0][1] > 0 ? (v / etapes[0][1] * 100).toFixed(1) : '—') + ' % des leads';
          if(i > 0) s += ' · ' + (etapes[i - 1][1] > 0 ? (v / etapes[i - 1][1] * 100).toFixed(1) : '—') + ' % de l\'étape précédente';
          return s;
        } } } }
    })
  });

  // D. Conversion globale vs objectif
  const indConv = indDash('Taux de conversion global');
  const conv = donnees.map(r => Number(r.leads) > 0 ? Number(r.ventes) / Number(r.leads) * 100 : null);
  tracer('db-conv', {
    type:'line',
    data:{ labels:labels, datasets:[
      { label:'Conversion (%)', data:conv, borderColor:C.vert, backgroundColor:'rgba(15,61,46,.10)', fill:true, tension:.3, pointRadius:5,
        pointBackgroundColor:donnees.map((_, i) => (toutes || sel[i]) ? C.or : C.gris) },
      { label:'Objectif (%)', data:labels.map(() => indConv ? indConv.objectif : null), borderColor:C.orF, borderDash:[6, 4], pointRadius:0 }
    ] },
    options:base({ scales:{ y:{ beginAtZero:true, grid:{ color:C.grille }, ticks:{ callback:v => v + ' %' } }, x:{ grid:{ display:false } } },
                   plugins:{ legend:LEGENDE } })
  });

  // E. Indicateurs par famille (statuts)
  const compte = FAMILLES.map((_, g) => {
    const c = { bon:0, moyen:0, mauvais:0 };
    INDICATEURS.filter(x => x.g === g).forEach(x => { const s = statut(x, x.calcul(d)); if(c[s] !== undefined) c[s]++; });
    return c;
  });
  tracer('db-fam', {
    type:'bar',
    data:{ labels:FAMILLES.map(f => { const s = f.replace('Performance ', ''); return s.charAt(0).toUpperCase() + s.slice(1); }),
           datasets:[
             { label:LIBELLE.bon,     data:compte.map(c => c.bon),     backgroundColor:C.bon },
             { label:LIBELLE.moyen,   data:compte.map(c => c.moyen),   backgroundColor:C.moyen },
             { label:LIBELLE.mauvais, data:compte.map(c => c.mauvais), backgroundColor:C.mauvais }
           ] },
    options:base({ indexAxis:'y',
      scales:{ x:{ stacked:true, beginAtZero:true, ticks:{ stepSize:1 }, grid:{ color:C.grille } }, y:{ stacked:true, grid:{ display:false } } },
      plugins:{ legend:LEGENDE } })
  });

  // F. Réactivité : délai (courbe) et appels manqués (barres)
  const indDelai = indDash('Délai moyen de réponse');
  tracer('db-reac', {
    type:'bar',
    data:{ labels:labels, datasets:[
      { type:'bar', label:'Appels manqués (%)', yAxisID:'y1', order:3, borderRadius:4, backgroundColor:'rgba(201,162,77,.55)',
        data:donnees.map(r => Number(r.appelsRecus) > 0 ? Number(r.appelsManques) / Number(r.appelsRecus) * 100 : null) },
      { type:'line', label:'Délai de réponse (h)', yAxisID:'y', order:1, tension:.3, borderColor:C.vert, backgroundColor:C.vert, pointRadius:4,
        data:donnees.map(r => Number(r.delai)) },
      { type:'line', label:'Objectif délai (h)', yAxisID:'y', order:2, borderColor:C.orF, borderDash:[6, 4], pointRadius:0,
        data:labels.map(() => indDelai ? indDelai.objectif : null) }
    ] },
    options:base({
      scales:{ y:{ beginAtZero:true, grid:{ color:C.grille }, title:{ display:true, text:'Heures' } },
               y1:{ position:'right', beginAtZero:true, grid:{ drawOnChartArea:false }, ticks:{ callback:v => v + ' %' } },
               x:{ grid:{ display:false } } },
      plugins:{ legend:LEGENDE } })
  });

  // G. Atteinte des objectifs (20 indicateurs, triés du plus grand écart au plus petit)
  const lignes = INDICATEURS.map(x => {
    const v = x.calcul(d);
    if(v === null) return null;
    const sc = x.sens === 'min' ? v / x.objectif * 100 : (v > 0 ? x.objectif / v * 100 : 150);
    return { x:x, v:v, s:statut(x, v), sc:Math.min(sc, 150) };
  }).filter(Boolean).sort((a, b) => a.sc - b.sc);
  const ligne100 = { id:'ligne100', afterDatasetsDraw(ch){
    const px = ch.scales.x.getPixelForValue(100), a = ch.chartArea, ctx = ch.ctx;
    ctx.save(); ctx.strokeStyle = C.orF; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(px, a.top); ctx.lineTo(px, a.bottom); ctx.stroke(); ctx.restore();
  } };
  tracer('db-ecart', {
    type:'bar',
    data:{ labels:lignes.map(l => l.x.nom),
           datasets:[{ data:lignes.map(l => l.sc), backgroundColor:lignes.map(l => C[l.s] || C.gris), borderRadius:3 }] },
    options:base({
      indexAxis:'y',
      scales:{ x:{ min:0, max:150, grid:{ color:C.grille }, ticks:{ callback:v => v + ' %' } }, y:{ grid:{ display:false }, ticks:{ font:{ size:11 } } } },
      plugins:{ legend:{ display:false }, tooltip:{ callbacks:{
        label:c => { const l = lignes[c.dataIndex]; return afficher(l.v, l.x.unite) + '  (objectif ' + (l.x.sens === 'min' ? '≥ ' : '≤ ') + afficher(l.x.objectif, l.x.unite) + ')'; },
        afterLabel:c => LIBELLE[lignes[c.dataIndex].s] } } }
    }),
    plugins:[ligne100]
  });

  // H et I. Canaux marketing
  if(typeof canaux !== 'undefined' && canaux.length){
    const tb = canaux.reduce((s, c) => s + c.budget, 0), tc = canaux.reduce((s, c) => s + c.ca, 0);
    tracer('db-canal', {
      type:'bar',
      data:{ labels:canaux.map(c => c.n), datasets:[
        { label:'Part du budget (%)', data:canaux.map(c => tb > 0 ? c.budget / tb * 100 : 0), backgroundColor:C.vert, borderRadius:4 },
        { label:'Part du CA (%)',     data:canaux.map(c => tc > 0 ? c.ca / tc * 100 : 0),     backgroundColor:C.or,   borderRadius:4 }
      ] },
      options:base({ scales:{ y:{ beginAtZero:true, grid:{ color:C.grille }, ticks:{ callback:v => v + ' %' } }, x:{ grid:{ display:false }, ticks:{ font:{ size:10 } } } },
                     plugins:{ legend:LEGENDE, tooltip:{ callbacks:{ label:c => c.dataset.label + ' : ' + c.parsed.y.toFixed(1) + ' %' } } } })
    });

    const maxB = Math.max.apply(null, [1].concat(canaux.map(c => c.budget)));
    const valides = canaux.filter(c => c.leads > 0 && c.budget > 0);
    tracer('db-bulle', {
      type:'bubble',
      data:{ datasets:valides.map((c, i) => ({
        label:c.n,
        data:[{ x:c.budget / c.leads, y:c.ventes / c.leads * 100, r:7 + 20 * Math.sqrt(c.budget / maxB), canal:c }],
        backgroundColor:PALETTE[i % PALETTE.length] + 'cc', borderColor:'#fff', borderWidth:1.5
      })) },
      options:base({
        scales:{ x:{ title:{ display:true, text:'Coût par lead (MAD)' }, grid:{ color:C.grille }, beginAtZero:true },
                 y:{ title:{ display:true, text:'Conversion lead → vente (%)' }, grid:{ color:C.grille }, beginAtZero:true } },
        plugins:{ legend:LEGENDE, tooltip:{ callbacks:{
          label:c => {
            const k = c.raw.canal, roi = k.budget > 0 ? (k.ca - k.budget) / k.budget * 100 : null;
            return c.dataset.label + ' : ' + Math.round(c.raw.x).toLocaleString('fr-FR') + ' MAD/lead · conversion ' + c.raw.y.toFixed(1) + ' %' + (roi === null ? '' : ' · ROI ' + roi.toFixed(0) + ' %');
          } } } }
      })
    });
  }
}

// ---------- Réactions ----------
function pertinent(e){
  const t = e.target;
  if(!t) return false;
  if(t.type === 'range') return false;                       // curseurs du simulateur
  if(t.id && t.id.indexOf('ld-') === 0) return false;       // formulaire de scoring
  if(t.id === 'nom-agence') return false;
  if(t.dataset && (t.dataset.scen !== undefined || t.dataset.ldsup !== undefined)) return false;
  return true;
}
document.addEventListener('input', e => { if(pertinent(e)) planifier(); });
document.addEventListener('click', e => { if(pertinent(e)) planifier(); });
rafraichir();

})();
