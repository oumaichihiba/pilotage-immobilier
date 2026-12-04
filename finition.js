// ===== FINITION : design, en-tête, menu, mode d'emploi =====
// THÈME : luxe immobilier (vert forêt + or champagne)
// Pour changer de palette plus tard, modifiez uniquement les variables dans :root.

// 1. Polices (si internet) et style général
const policeFinale = document.createElement('link');
policeFinale.rel = 'stylesheet';
policeFinale.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap';
document.head.appendChild(policeFinale);

const styleFinal = document.createElement('style');
styleFinal.textContent = `
  /* ---------- Palette ---------- */
  :root{
    --vert:#0f3d2e;          /* vert forêt principal */
    --vert-fonce:#0a2a20;    /* vert très sombre (fonds, dégradés) */
    --vert-clair:#1d5a45;    /* survol */
    --or:#c9a24d;            /* or champagne */
    --or-fonce:#a8832f;      /* or pour texte sur fond clair */
    --or-pale:#f3ead6;       /* teinte dorée très claire */
    --ivoire:#f7f4ee;        /* fond de page */
    --carte:#ffffff;         /* fond des cartes */
    --bordure:#e6dfd0;       /* bordures */
    --texte:#1c2420;         /* texte principal */
    --discret:#6b6f66;       /* texte secondaire */
    --ombre:0 2px 10px rgba(15,61,46,.07);
    --rayon:10px;
  }

  /* ---------- Base ---------- */
  html{scroll-behavior:smooth}
  ::selection{background:var(--or);color:var(--vert-fonce)}
  body{font-family:'Inter',Arial,sans-serif;background:var(--ivoire);color:var(--texte);margin:0;padding:16px 24px 16px 272px;line-height:1.55}
  body>h1{display:none}
  h1,h2,h3{font-family:'Playfair Display',Georgia,serif;color:var(--vert);letter-spacing:.01em}
  h2{margin:42px 0 10px;font-size:26px;font-weight:600;padding-top:14px;border-top:1px solid var(--bordure);position:relative;scroll-margin-top:16px}
  h2::before{content:'';position:absolute;top:-2px;left:0;width:56px;height:3px;background:var(--or)}
  h3{font-size:19px;font-weight:600;margin:22px 0 6px}
  a{color:var(--or-fonce)}
  a:hover{color:var(--vert)}

  /* ---------- Tableaux ---------- */
  table{background:var(--carte);border-collapse:collapse;border-radius:var(--rayon);overflow:hidden;box-shadow:var(--ombre)}
  th{background:var(--vert);color:#f7f4ee;text-align:left;font-weight:600;font-size:13px;letter-spacing:.03em;border:1px solid var(--vert-clair)}
  td{border:1px solid var(--bordure);font-size:14px}
  td,th{padding:8px 10px}
  tr:nth-child(even) td{background:#fbfaf6}
  tr:hover td{background:var(--or-pale)}

  /* ---------- Champs ---------- */
  input,select{border:1px solid #d6cdb8;border-radius:6px;padding:6px 8px;font:inherit;font-size:13px;background:#fff;color:var(--texte)}
  input:focus,select:focus{outline:2px solid var(--or);outline-offset:1px;border-color:var(--or)}
  input[type=range]{accent-color:var(--or-fonce);padding:0}
  input[type=checkbox]{accent-color:var(--vert)}

  /* ---------- Boutons ---------- */
  button{background:var(--vert);color:var(--or);border:1px solid var(--vert);border-radius:6px;font-weight:600;padding:6px 14px;cursor:pointer;font-family:inherit;transition:background .15s,color .15s,border-color .15s}
  button:hover{background:var(--or);color:var(--vert-fonce);border-color:var(--or)}
  button[data-sup],button[data-csup],button[data-ldsup]{background:transparent;color:var(--discret);border:0;padding:4px 8px}
  button[data-sup]:hover,button[data-csup]:hover,button[data-ldsup]:hover{background:transparent;color:#b8352a}

  /* ---------- Cartes et graphiques ---------- */
  .kpi,.graph{background:var(--carte);border:1px solid var(--bordure);border-radius:var(--rayon);box-shadow:var(--ombre)}
  .kpi{border-top:3px solid var(--or)}

  /* ---------- En-tête ---------- */
  #entete{background:linear-gradient(135deg,var(--vert) 0%,var(--vert-fonce) 100%);color:#f7f4ee;border-radius:14px;padding:30px 32px;margin-bottom:10px;border-bottom:4px solid var(--or);box-shadow:0 6px 22px rgba(10,42,32,.25)}
  #entete .sur-titre{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--or)}
  #entete h1{display:block;margin:8px 0;font-size:36px;font-weight:600;color:#fff}
  #entete p{margin:6px 0 0;opacity:.85;max-width:720px}
  #nom-agence{width:min(100%,420px);background:transparent;border:0;border-bottom:1px solid var(--or);border-radius:0;color:var(--or);font-family:'Playfair Display',Georgia,serif;font-size:20px;font-weight:500;padding:4px 2px;margin-top:8px}
  #nom-agence:focus{outline:none;border-bottom-width:2px}
  #nom-agence::placeholder{color:rgba(201,162,77,.7)}

  /* ---------- Menu vertical à gauche ---------- */
  #menu{position:fixed;top:0;left:0;bottom:0;width:240px;z-index:5;background:var(--vert-fonce);border-right:3px solid var(--or);padding:22px 12px;display:flex;flex-direction:column;gap:2px;overflow-y:auto;box-sizing:border-box}
  #menu .menu-titre{font-family:'Playfair Display',Georgia,serif;font-weight:600;font-size:20px;color:var(--or);padding:4px 10px 14px;margin-bottom:8px;border-bottom:1px solid rgba(201,162,77,.35)}
  #menu a{display:block;border-radius:6px;padding:9px 12px;font-size:14px;color:#d9e3dd;text-decoration:none;border-left:3px solid transparent;transition:background .15s,color .15s}
  #menu a:hover{background:rgba(201,162,77,.14);color:var(--or)}
  #menu a.actif{background:rgba(201,162,77,.2);color:var(--or);font-weight:600;border-left-color:var(--or)}

  /* ---------- Mode d'emploi et pied de page ---------- */
  #mode-emploi{background:var(--carte);border:1px solid var(--bordure);border-left:4px solid var(--or);border-radius:var(--rayon);padding:12px 18px;margin-top:10px;box-shadow:var(--ombre)}
  #mode-emploi summary{cursor:pointer;font-weight:600;color:var(--vert)}
  #mode-emploi li{margin:6px 0}
  #pied{margin:50px 0 10px;padding-top:14px;border-top:1px solid var(--bordure);font-size:12px;color:var(--discret)}

  /* ---------- Thème appliqué aux autres fichiers ----------
     (neutralise les couleurs écrites en dur dans les styles en ligne) */
  [style*="background:#fff"]{background:var(--carte)!important}
  [style*="#dce3e9"]{border-color:var(--bordure)!important}
  [style*="color:#586979"]{color:var(--discret)!important}
  [style*="color:#0b7a75"]{color:var(--or-fonce)!important}
  [style*="background:#dfe9ee"]{background:var(--or-pale)!important;color:var(--vert)!important}
  [style*="background:#eaf0f4"]{background:var(--or-pale)!important}
  div[style*="border-radius:10px"][style*="background:#fff"]{box-shadow:var(--ombre)}

  /* ---------- Petit écran : le menu redevient horizontal ---------- */
  @media (max-width:900px){
    body{padding:16px}
    #menu{position:static;width:auto;flex-direction:row;flex-wrap:wrap;gap:6px;border:0;border-radius:10px;padding:10px}
    #menu .menu-titre{display:none}
    #menu a{border:1px solid rgba(201,162,77,.4);border-radius:999px;padding:5px 12px;font-size:13px}
    #menu a.actif{background:var(--or);color:var(--vert-fonce);border-color:var(--or)}
    #entete h1{font-size:28px}
  }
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

// 4. Menu de navigation vertical, construit automatiquement à partir des titres de section
const menu = document.createElement('nav');
menu.id = 'menu';
menu.innerHTML = '<div class="menu-titre">Rubriques</div>';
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

// 6. Met en surbrillance la rubrique visible à l'écran
const liens = Array.from(menu.querySelectorAll('a'));
function majMenuActif(){
  const titres = Array.from(document.querySelectorAll('h2'));
  let courant = 0;
  titres.forEach((h, i) => { if(h.getBoundingClientRect().top <= 80) courant = i; });
  liens.forEach((a, i) => a.classList.toggle('actif', i === courant));
}
window.addEventListener('scroll', majMenuActif, { passive: true });
majMenuActif();
