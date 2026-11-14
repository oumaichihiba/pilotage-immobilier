// ===== CANAUX MARKETING =====
// Ce fichier calcule la rentabilité de chaque canal et propose une réallocation du budget.

// Données de départ : totaux annuels par canal
const CANAUX_DEFAUT = [
  { n:'Portails immobiliers',         budget:600000, leads:1500, ventes:70, ca:2100000 },
  { n:'Réseaux sociaux',              budget:400000, leads:1350, ventes:48, ca:1420000 },
  { n:'Recommandation et parrainage', budget:150000, leads:634,  ventes:52, ca:1716000 },
  { n:'Panneaux et flyers',           budget:250000, leads:380,  ventes:14, ca:420000 },
  { n:'Site web et Google Ads',       budget:300000, leads:806,  ventes:34, ca:957000 }
];
const CANAUX_CHAMPS = ['budget', 'leads', 'ventes', 'ca'];

// Sauvegarde dans le navigateur
function copieCanaux(x){ return JSON.parse(JSON.stringify(x)); }
function chargerCanaux(){
  try {
    const s = localStorage.getItem('immopilot-canaux');
    if(s){
      const d = JSON.parse(s);
      if(Array.isArray(d) && d.length){
        d.forEach(c => CANAUX_CHAMPS.forEach(k => { c[k] = Number(c[k]) || 0; }));
        return d;
      }
    }
  } catch(e) {}
  return copieCanaux(CANAUX_DEFAUT);
}
function sauverCanaux(){
  try { localStorage.setItem('immopilot-canaux', JSON.stringify(canaux)); } catch(e) {}
}
let canaux = chargerCanaux();
let graphCanaux = null;

// Outils
function ratio(a, b){ return b > 0 ? a / b : null; }
function fmtMAD(v){ return v === null ? '—' : Math.round(v).toLocaleString('fr-FR') + ' MAD'; }
function fmtPct(v){ return v === null ? '—' : v.toFixed(1) + ' %'; }
function echapper(s){ return String(s).replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

// Tableau de saisie des canaux
function construireCanaux(){
  let h = '<tr><th>Canal</th><th>Budget annuel (MAD)</th><th>Leads</th><th>Ventes</th><th>CA commissions (MAD)</th><th></th></tr>';
  canaux.forEach((c, i) => {
    h += '<tr><td><input style="width:200px" type="text" data-ci="' + i + '" data-ck="n" value="' + echapper(c.n) + '"></td>';
    CANAUX_CHAMPS.forEach(k => {
      h += '<td><input type="number" min="0" step="any" data-ci="' + i + '" data-ck="' + k + '" value="' + c[k] + '"></td>';
    });
    h += '<td><button data-csup="' + i + '" title="Supprimer ce canal">✕</button></td></tr>';
  });
  document.getElementById('tab-canaux').innerHTML = h;
}

// Calculs, tableau de résultats, recommandation et graphique
function calculerCanaux(){
  const totalBudget = canaux.reduce((s, c) => s + c.budget, 0);
  const totalCA     = canaux.reduce((s, c) => s + c.ca, 0);

  // indicateurs de chaque canal
  const res = canaux.map(c => ({
    cpl:  ratio(c.budget, c.leads),
    cac:  ratio(c.budget, c.ventes),
    conv: c.leads > 0 ? c.ventes / c.leads * 100 : null,
    roi:  c.budget > 0 ? (c.ca - c.budget) / c.budget * 100 : null
  }));

  // meilleur et moins bon canal (selon le ROI)
  const valides = [];
  res.forEach((r, i) => { if(r.roi !== null) valides.push(i); });
  valides.sort((a, b) => res[b].roi - res[a].roi);
  const best  = valides.length >= 2 ? valides[0] : null;
  const worst = valides.length >= 2 ? valides[valides.length - 1] : null;

  // tableau de résultats
  let h = '<tr><th>Canal</th><th>Coût par lead</th><th>Coût par client</th><th>Conversion</th><th>ROI</th><th>Part du budget</th><th>Part du CA</th></tr>';
  canaux.forEach((c, i) => {
    const couleur = i === best ? 'color:#1b7f4e;font-weight:bold' : (i === worst ? 'color:#b8352a;font-weight:bold' : '');
    h += '<tr><td>' + echapper(c.n) + '</td><td>' + fmtMAD(res[i].cpl) + '</td><td>' + fmtMAD(res[i].cac) +
         '</td><td>' + fmtPct(res[i].conv) + '</td><td style="' + couleur + '">' + fmtPct(res[i].roi) +
         '</td><td>' + fmtPct(totalBudget > 0 ? c.budget / totalBudget * 100 : null) +
         '</td><td>' + fmtPct(totalCA > 0 ? c.ca / totalCA * 100 : null) + '</td></tr>';
  });
  document.getElementById('res-canaux').innerHTML = h;

  // recommandation automatique
  const el = document.getElementById('reco-canaux');
  if(best === null){
    el.textContent = 'Ajouter au moins deux canaux avec un budget pour obtenir une recommandation.';
  } else {
    const B = canaux[best], W = canaux[worst], rb = res[best], rw = res[worst];
    const deplace = W.budget * 0.10;
    let gain = '';
    if(rb.cpl && rw.cpl && rb.conv !== null && rw.conv !== null){
      const dLeads  = deplace / rb.cpl - deplace / rw.cpl;
      const dVentes = (deplace / rb.cpl) * rb.conv / 100 - (deplace / rw.cpl) * rw.conv / 100;
      gain = ' pourrait produire environ ' + (dLeads >= 0 ? '+' : '') + Math.round(dLeads) + ' leads et ' +
             (dVentes >= 0 ? '+' : '') + dVentes.toFixed(1) + ' ventes';
    }
    el.textContent = 'Recommandation automatique : le canal le plus rentable est « ' + B.n + ' » (ROI ' + fmtPct(rb.roi) +
      ') et le moins rentable « ' + W.n + ' » (ROI ' + fmtPct(rw.roi) + '). Transférer 10 % du budget de « ' + W.n +
      ' » (' + fmtMAD(deplace) + ') vers « ' + B.n + ' »' + (gain || ' améliorerait le rendement global') +
      '. Hypothèse à vérifier : un canal peut saturer quand son budget augmente.';
  }

  // graphique du ROI par canal
  if(typeof Chart !== 'undefined'){
    const labels = canaux.map(c => c.n);
    const roi = res.map(r => r.roi);
    if(!graphCanaux){
      graphCanaux = new Chart(document.getElementById('g-canaux'), {
        type: 'bar',
        data: { labels: labels, datasets: [{ label: 'ROI par canal (%)', data: roi, backgroundColor: '#0b7a75' }] },
        options: { responsive: true, maintainAspectRatio: false, animation: false, scales: { y: { beginAtZero: true } } }
      });
    } else {
      graphCanaux.data.labels = labels;
      graphCanaux.data.datasets[0].data = roi;
      graphCanaux.update();
    }
  }
}

// Réactions aux actions de l'utilisateur
document.getElementById('tab-canaux').addEventListener('input', e => {
  const i = e.target.dataset.ci, k = e.target.dataset.ck;
  if(i === undefined || k === undefined) return;
  canaux[i][k] = (k === 'n') ? e.target.value : Math.max(0, Number(e.target.value) || 0);
  sauverCanaux();
  calculerCanaux();
});
document.getElementById('tab-canaux').addEventListener('click', e => {
  const i = e.target.dataset.csup;
  if(i === undefined || canaux.length <= 1) return;
  canaux.splice(Number(i), 1);
  sauverCanaux(); construireCanaux(); calculerCanaux();
});
document.getElementById('ajouter-canal').addEventListener('click', () => {
  canaux.push({ n:'Nouveau canal', budget:0, leads:0, ventes:0, ca:0 });
  sauverCanaux(); construireCanaux(); calculerCanaux();
});

// Démarrage
construireCanaux();
calculerCanaux();