// ===== SIMULATEUR « ET SI » =====
// Hypothèses : leads = budget ÷ coût par lead ; ventes = leads × conversion ; CA = ventes × commission moyenne.

// Scénarios : variations en % de [budget, coût par lead, conversion, commission moyenne]
const SCENARIOS_SIM = {
  pess: [-10,  10, -10, -5],
  real: [  5,  -3,   5,  0],
  opti: [ 15, -10,  20,  5],
  zero: [  0,   0,   0,  0]
};

// Création de la section dans la page
const sectionSim = document.createElement('div');
sectionSim.innerHTML =
  '<h2>Simulateur « et si »</h2>' +
  '<p>Choisir un scénario ou régler les curseurs : les résultats se recalculent aussitôt à partir des données du tableau.</p>' +
  '<p>' +
    '<button data-scen="pess">Pessimiste</button>' +
    '<button data-scen="real">Réaliste</button>' +
    '<button data-scen="opti">Optimiste</button>' +
    '<button data-scen="zero">Situation actuelle</button>' +
  '</p>' +
  '<div style="max-width:520px">' +
    curseurSim('budget', 'Budget marketing', -30, 50) +
    curseurSim('cpl',    'Coût par lead', -30, 30) +
    curseurSim('conv',   'Taux de conversion lead → vente', -30, 50) +
    curseurSim('panier', 'Commission moyenne par vente', -20, 30) +
  '</div>' +
  '<div style="overflow-x:auto"><table id="tab-sim"></table></div>' +
  '<p id="note-sim" style="max-width:800px"></p>';
document.body.appendChild(sectionSim);

// Fabrique un curseur (étiquette + glissière + valeur affichée)
function curseurSim(id, titre, min, max){
  return '<div style="margin:10px 0">' +
    '<div style="display:flex;justify-content:space-between"><label for="sim-' + id + '">' + titre + '</label>' +
    '<b id="val-' + id + '">0 %</b></div>' +
    '<input id="sim-' + id + '" type="range" min="' + min + '" max="' + max + '" value="0" step="1" style="width:100%">' +
    '</div>';
}
function lireSim(id){ return Number(document.getElementById('sim-' + id).value); }
function fmtSim(v, unite){
  if(unite === 'MAD') return Math.round(v).toLocaleString('fr-FR') + ' MAD';
  if(unite === '%')   return v.toFixed(1) + ' %';
  return Math.round(v).toLocaleString('fr-FR');
}

function simuler(){
  const ids = ['budget', 'cpl', 'conv', 'panier'];
  ids.forEach(id => {
    const v = lireSim(id);
    document.getElementById('val-' + id).textContent = (v > 0 ? '+' : '') + v + ' %';
  });

  // situation actuelle (totaux de la période)
  const b0 = somme('budget'), l0 = somme('leads'), v0 = somme('ventes'), ca0 = somme('ca');
  const tab = document.getElementById('tab-sim'), note = document.getElementById('note-sim');
  if(b0 <= 0 || l0 <= 0 || v0 <= 0 || ca0 <= 0){
    tab.innerHTML = '';
    note.textContent = 'Données insuffisantes pour simuler : le budget, les leads, les ventes et le CA doivent être positifs.';
    return;
  }
  const cpl0 = b0 / l0, conv0 = v0 / l0, pan0 = ca0 / v0;

  // situation simulée
  const b1 = b0 * (1 + lireSim('budget') / 100);
  const cpl1 = cpl0 * (1 + lireSim('cpl') / 100);
  const leads1 = b1 / cpl1;
  const conv1 = conv0 * (1 + lireSim('conv') / 100);
  const v1 = leads1 * conv1;
  const pan1 = pan0 * (1 + lireSim('panier') / 100);
  const ca1 = v1 * pan1;
  const roi0 = (ca0 - b0) / b0 * 100, roi1 = (ca1 - b1) / b1 * 100;

  function ligne(titre, x, y, unite){
    const ecart = x !== 0 ? (y - x) / Math.abs(x) * 100 : 0;
    const couleur = ecart > 0.05 ? '#1b7f4e' : (ecart < -0.05 ? '#b8352a' : 'inherit');
    return '<tr><td>' + titre + '</td><td>' + fmtSim(x, unite) + '</td><td><b>' + fmtSim(y, unite) + '</b></td>' +
           '<td style="color:' + couleur + '">' + (Math.abs(ecart) < 0.05 ? '=' : (ecart > 0 ? '+' : '') + ecart.toFixed(1) + ' %') + '</td></tr>';
  }
  tab.innerHTML = '<tr><th></th><th>Actuel</th><th>Simulé</th><th>Écart</th></tr>' +
    ligne('Budget', b0, b1, 'MAD') + ligne('Leads', l0, leads1, 'n') + ligne('Ventes', v0, v1, 'n') +
    ligne('CA (commissions)', ca0, ca1, 'MAD') + ligne('ROI marketing', roi0, roi1, '%');

  note.textContent = (roi1 > roi0 ? 'Ce scénario améliore la rentabilité.' : (roi1 < roi0 ? 'Ce scénario dégrade la rentabilité.' : 'Ce scénario laisse la rentabilité inchangée.')) +
    ' Hypothèses : leads = budget ÷ coût par lead ; ventes = leads × conversion ; CA = ventes × commission moyenne.';
}

// Clic sur un bouton de scénario : on règle les curseurs
document.addEventListener('click', e => {
  const s = e.target.dataset.scen;
  if(s !== undefined && SCENARIOS_SIM[s]){
    ['budget', 'cpl', 'conv', 'panier'].forEach((id, i) => {
      document.getElementById('sim-' + id).value = SCENARIOS_SIM[s][i];
    });
  }
  simuler();
});
// Les curseurs et toute modification de données relancent la simulation
document.addEventListener('input', simuler);
simuler();