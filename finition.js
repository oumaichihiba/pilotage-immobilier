// ===== FINITION : design, en-tête, menu, mode d'emploi =====

// 1. Polices (si internet) et style général
const policeFinale = document.createElement('link');
policeFinale.rel = 'stylesheet';
policeFinale.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap';
document.head.appendChild(policeFinale);

const styleFinal = document.createElement('style');
styleFinal.textContent = `
  html{scroll-behavior:smooth}
  body{font-family:'Inter',Arial,sans-serif;background:#f3f6f8;color:#14212b;max-width:1200px;margin:0 auto;padding:16px;line-height:1.5}
  body>h1{display:none}
  h1,h2,h3{font-family:'Space Grotesk','Inter',Arial,sans-serif}
  h2{margin:34px 0 8px;font-size:22px;padding-top:10px;border-top:2px solid #dce3e9;scroll-margin-top:60px}
  table{background:#fff}
  th{background:#eaf0f4;text-align:left}
  td,th{border:1px solid #dce3e9}
  input{border:1px solid #cbd5dc;border-radius:6px;padding:5px 6px;font:inherit;font-size:13px}
  button{background:#0b7a75;color:#fff;border:0;border-radius:6px;font-weight:600}
  button:hover{background:#09615d}
  button[data-sup],button[data-csup]{background:transparent;color:#586979}
  button[data-sup]:hover,button[data-csup]:hover{background:transparent;color:#b8352a}
  .kpi,.graph{background:#fff}
  #entete{background:linear-gradient(135deg,#0b7a75,#14424a);color:#fff;border-radius:12px;padding:22px 24px;margin-bottom:10px}
  #entete .sur-titre{font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.85}
  #entete h1{display:block;margin:6px 0;font-size:30px}
  #entete p{margin:4px 0 0;opacity:.9;max-width:720px}
  #nom-agence{width:min(100%,420px);background:transparent;border:0;border-bottom:2px dashed rgba(255,255,255,.6);border-radius:0;color:#fff;font-size:18px;font-weight:600;padding:4px 2px}
  #nom-agence::placeholder{color:rgba(255,255,255,.7)}
  #menu{position:sticky;top:0;z-index:5;background:#f3f6f8;padding:8px 0;display:flex;flex-wrap:wrap;gap:6px;border-bottom:1px solid #dce3e9}
  #menu a{background:#fff;border:1px solid #dce3e9;border-radius:999px;padding:5px 12px;font-size:13px;color:#14212b;text-decoration:none}
  #menu a:hover{border-color:#0b7a75;color:#0b7a75}
  #mode-emploi{background:#fff;border:1px solid #dce3e9;border-radius:10px;padding:12px 16px;margin-top:10px}
  #mode-emploi summary{cursor:pointer;font-weight:600}
  #mode-emploi li{margin:6px 0}
  #pied{margin:40px 0 10px;font-size:12px;color:#586979}
`;
document.head.appendChild(styleFinal);

// 2. En-tête avec le nom de l'agence (modifiable et mémorisé)
const entete = document.createElement('div');
entete.id = 'entete';
entete.innerHTML =
  '<div class="sur-titre">Pilotage de la performance · Immobilier</div>' +
  '<input id="nom-agence" type="text" maxlength="60" placeholder="Nom de votre agence" aria-label="Nom de l\'agence">' +
  '<h1>Tableau de bord de pilotage</h1>' +
  '<p>Performance marketing, commerciale et relation client. Données fictives à des fins pédagogiques.</p>';

try { entete.querySelector('#nom-agence').value = localStorage.getItem('immopilot-agence') || 'Nom de votre agence'; } catch(e) {}
entete.querySelector('#nom-agence').addEventListener('input', e => {
  try { localStorage.setItem('immopilot-agence', e.target.value); } catch(err) {}
});

// 3. Mode d'emploi
const modeEmploi = document.createElement('details');
modeEmploi.id = 'mode-emploi';
modeEmploi.open = true;
modeEmploi.innerHTML =
  '<summary>Mode d\'emploi</summary>' +
  '<ol>' +
    '<li><b>Modifier les données</b> : dans « Données », changer n\'importe quel chiffre, ajouter ou supprimer un mois.</li>' +
    '<li><b>Observer</b> : les 20 indicateurs, leurs statuts colorés, leurs commentaires et les graphiques se mettent à jour automatiquement.</li>' +
    '<li><b>Canaux marketing</b> : modifier le budget, les leads, les ventes ou le CA d\'un canal pour voir son ROI et la recommandation de réallocation.</li>' +
    '<li><b>Plan d\'action</b> : il se régénère tout seul selon les indicateurs en écart.</li>' +
    '<li><b>Simulateur</b> : choisir un scénario ou régler les curseurs pour mesurer l\'effet sur les ventes et le ROI.</li>' +
  '</ol>' +
  '<p style="font-size:13px;color:#586979">Les modifications sont conservées dans le navigateur de la personne qui les fait. Le bouton « Remettre les données d\'exemple » rétablit la situation de départ.</p>';

// 4. Menu de navigation construit automatiquement à partir des titres de section
const menu = document.createElement('nav');
menu.id = 'menu';
document.querySelectorAll('h2').forEach((h, i) => {
  h.id = 'section-' + i;
  const a = document.createElement('a');
  a.href = '#section-' + i;
  a.textContent = h.textContent;
  menu.appendChild(a);
});

// 5. Pied de page
const pied = document.createElement('div');
pied.id = 'pied';
pied.textContent = 'Projet de pilotage de la performance. Données simulées à des fins pédagogiques. Les formules de chaque indicateur sont affichées sur sa carte.';

document.body.prepend(entete, menu, modeEmploi);
document.body.appendChild(pied);