// ===== FICHE DE L'AGENCE =====
// Modifier les textes ci-dessous pour personnaliser la présentation.

const INFOS_SOCIETE = {
  activite: 'Transaction et gestion de biens résidentiels',
  ville: 'Casablanca, Maroc',
  creation: '2015',
  equipe: 12,
  mission: 'Accompagner chaque client, de la première prise de contact à la remise des clés, avec transparence et réactivité.'
};
const EQUIPE_SOCIETE = [
  ['Directeur commercial', 'Pilote les ventes et les négociations'],
  ['Responsable marketing', 'Gère les canaux d\'acquisition et le budget'],
  ['Responsable relation client', 'Suit la satisfaction et les réclamations']
];
const BIENS_SOCIETE = [
  { img:'images/bien1.jpg', titre:'Appartement 3 pièces', details:'95 m² · 3 chambres · Maârif', prix:'1 450 000 MAD' },
  { img:'images/bien2.jpg', titre:'Villa avec jardin',    details:'260 m² · 5 chambres · Californie', prix:'4 800 000 MAD' },
  { img:'images/bien3.jpg', titre:'Studio rénové',        details:'38 m² · 1 chambre · Centre-ville', prix:'620 000 MAD' }
];

// Image avec case grise de secours si le fichier n'existe pas
function imageSociete(src, largeur, hauteur){
  return '<img src="' + src + '" alt="" style="width:' + largeur + ';height:' + hauteur + ';object-fit:cover;border-radius:8px;display:block" ' +
         'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
         '<div style="display:none;width:' + largeur + ';height:' + hauteur + ';background:#eaf0f4;color:#586979;border-radius:8px;' +
         'align-items:center;justify-content:center;font-size:12px;text-align:center;padding:6px;box-sizing:border-box">Ajouter ' + src + '</div>';
}
const carteSociete = 'background:#fff;border:1px solid #dce3e9;border-radius:10px;padding:14px;';

// Construction de la section
const sectionSociete = document.createElement('div');
sectionSociete.innerHTML =
  '<h2>Présentation de l\'agence</h2>' +
  '<div style="display:flex;flex-wrap:wrap;gap:18px;align-items:center">' +
    '<div style="width:120px;flex:none">' + imageSociete('images/logo.png', '120px', '120px') + '</div>' +
    '<div style="flex:1;min-width:260px">' +
      '<h3 id="soc-nom" style="margin:0 0 6px"></h3>' +
      '<p style="margin:0 0 6px;max-width:700px">' + INFOS_SOCIETE.mission + '</p>' +
      '<p style="margin:0;font-size:13px;color:#586979">' + INFOS_SOCIETE.activite + ' · ' + INFOS_SOCIETE.ville +
      ' · Créée en ' + INFOS_SOCIETE.creation + ' · ' + INFOS_SOCIETE.equipe + ' collaborateurs</p>' +
    '</div>' +
  '</div>' +
  '<div id="soc-chiffres" style="display:flex;flex-wrap:wrap;gap:12px;margin:16px 0"></div>' +
  '<h3>Notre équipe</h3>' +
  '<div style="display:flex;flex-wrap:wrap;gap:12px">' +
    EQUIPE_SOCIETE.map(p => '<div style="' + carteSociete + 'width:250px"><b>' + p[0] + '</b><br><span style="font-size:13px;color:#586979">' + p[1] + '</span></div>').join('') +
  '</div>' +
  '<h3>Biens à la une</h3>' +
  '<div style="display:flex;flex-wrap:wrap;gap:12px">' +
    BIENS_SOCIETE.map(b => '<div style="' + carteSociete + 'width:260px">' + imageSociete(b.img, '100%', '150px') +
      '<div style="margin-top:8px"><b>' + b.titre + '</b><br><span style="font-size:13px;color:#586979">' + b.details + '</span><br>' +
      '<b style="color:#0b7a75">' + b.prix + '</b></div></div>').join('') +
  '</div>' +
  '<p style="font-size:12px;color:#586979;margin-top:10px">Agence, biens et photos fictifs, présentés à titre d\'illustration.</p>';

// On place la section juste avant la première section existante (« Données »)
const premiereSection = document.querySelector('h2');
document.body.insertBefore(sectionSociete, premiereSection);

// Nom de l'agence et chiffres clés (se mettent à jour automatiquement)
function majSociete(){
  let nom = 'Notre agence';
  try { nom = localStorage.getItem('immopilot-agence') || nom; } catch(e) {}
  document.getElementById('soc-nom').textContent = nom;
  const chiffre = (valeur, titre) =>
    '<div style="' + carteSociete + 'min-width:170px"><div style="font-size:26px;font-weight:700">' + valeur +
    '</div><div style="font-size:12px;color:#586979">' + titre + '</div></div>';
  document.getElementById('soc-chiffres').innerHTML =
    chiffre(somme('ventes').toLocaleString('fr-FR'), 'Ventes conclues (période)') +
    chiffre(Math.round(somme('ca')).toLocaleString('fr-FR') + ' MAD', 'CA en commissions') +
    chiffre(donnees.length, 'Mois analysés') +
    chiffre(INFOS_SOCIETE.equipe, 'Collaborateurs');
}
document.addEventListener('input', majSociete);
document.addEventListener('click', majSociete);
majSociete();