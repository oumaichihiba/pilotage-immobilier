// ===== PRÉSENTATION DU SECTEUR IMMOBILIER AU MAROC =====
// Chiffres relevés en novembre 2026. Les sources sont indiquées en bas de la section.

// Chiffres clés : [valeur, explication, source]
const CHIFFRES_SECTEUR = [
  ['> 6 %',             'du PIB pour le BTP (construction)', 'Le360, janvier 2026'],
  ['1,24 M',            'd\'emplois dans le BTP, soit 11,5 % de l\'emploi national', 'Le360, janvier 2026'],
  ['340 000 à 400 000', 'logements : déficit estimé en logement abordable', 'Le360, janvier 2026 (estimations du ministère de l\'Habitat)'],
  ['> 105 000',         'bénéficiaires de l\'aide directe au logement, dont 52 % de moins de 40 ans et 24 % de Marocains du monde', 'Portail officiel maroc.ma, juin 2026'],
  ['+ 0,7 %',           'prix des actifs immobiliers au 2e trimestre 2026 (sur le trimestre et sur un an), après − 0,4 % au 1er trimestre', 'ANCFCC et Bank Al-Maghrib ; FNH'],
  ['+ 6,3 %',           'transactions sur un an au 2e trimestre 2026 (+ 11 % sur le trimestre)', 'ANCFCC et Bank Al-Maghrib'],
  ['> 65 %',            'de la population vit en milieu urbain', 'Le360, janvier 2026']
];

const SOURCES_SECTEUR = [
  ['ANCFCC : indice des prix des actifs immobiliers (IPAI), 2e trimestre 2026', 'https://www.ancfcc.gov.ma/media/ipai/ipai-t2-2026-fr.pdf'],
  ['Challenge.ma : prix des actifs immobiliers en hausse de 0,7 % au T2 2026', 'https://www.challenge.ma/maroc-les-prix-des-actifs-immobiliers-en-hausse-de-07-au-t2-2026-323747/'],
  ['FNH : prix des actifs immobiliers en recul de 0,4 % au 1er trimestre 2026', 'https://fnh.ma/article/actualites-marocaines/immobilier-prix-actifs-immobiliers-recul-04-premier-trimestre-2026'],
  ['Le360 : Immobilier en 2026, un ajustement sous contrainte sociale (16 janvier 2026)', 'https://fr.le360.ma/economie/immobilier-en-2026-un-ajustement-sous-contrainte-sociale_QPLMJK3VVFGZJJ2LMJUGVLMO3I/'],
  ['Le360 : Comment le BTP accélère sa cadence (11 janvier 2026)', 'https://fr.le360.ma/economie/comment-le-btp-accelere-sa-cadence-sous-leffet-des-grands-projets-et-des-investissements-publics_67EOF6RPOBFADAKLTEB6H7AUS4/'],
  ['Maroc.ma : Aide directe au logement, plus de 105 000 bénéficiaires (juin 2026)', 'https://maroc.ma/fr/actualites/aide-directe-au-logement-plus-de-105000-beneficiaires-dont-52-de-jeunes'],
  ['FNH : Habitat, les chiffres du secteur en 2025 (11 novembre 2025)', 'https://fnh.ma/article/actualites-marocaines/Habitat%20:%20El%20Mansouri%20pr%C3%A9sente%20les%20chiffres%20du%20secteur%20en%202025']
];

const styleCarteSecteur = 'background:#fff;border:1px solid #dce3e9;border-radius:10px;padding:14px;';

// Création de la section
const sectionSecteur = document.createElement('div');
sectionSecteur.innerHTML =
  '<h2>Le secteur immobilier au Maroc</h2>' +

  // 1. Le secteur en bref
  '<h3>1. Le secteur en bref</h3>' +
  '<div style="display:flex;flex-wrap:wrap;gap:12px;margin:10px 0">' +
    CHIFFRES_SECTEUR.map(c =>
      '<div style="' + styleCarteSecteur + 'width:250px">' +
      '<div style="font-size:26px;font-weight:700;color:#0b7a75">' + c[0] + '</div>' +
      '<div style="font-size:14px">' + c[1] + '</div>' +
      '<div style="font-size:11px;color:#586979;margin-top:6px">Source : ' + c[2] + '</div></div>').join('') +
  '</div>' +
  '<ul style="max-width:900px;line-height:1.6">' +
    '<li><b>Un secteur au cœur de l\'économie.</b> Le BTP pèse plus de 6 % du PIB et emploie 1,24 million de personnes. Ces chiffres couvrent l\'ensemble de la construction, pas seulement l\'immobilier résidentiel. Le secteur réunit de nombreux acteurs : promoteurs, agences, notaires, banques, conservation foncière (ANCFCC) et État.</li>' +
    '<li><b>Un marché en ajustement, sans surchauffe.</b> En 2026, le marché ne connaît ni emballement ni effondrement des prix. L\'indice des prix des actifs immobiliers recule de 0,4 % au 1er trimestre, puis progresse de 0,7 % au 2e trimestre. Les transactions augmentent de 11 % sur le trimestre et de 6,3 % sur un an.</li>' +
    '<li><b>Un marché local.</b> Au 2e trimestre 2026, les prix progressent de 2,3 % à Tanger et de 1,9 % à Rabat, contre 0,5 % à Casablanca et à Marrakech (variations trimestrielles).</li>' +
    '<li><b>Un soutien public important.</b> L\'aide directe au logement a bénéficié à plus de 105 000 ménages pour 218 000 demandes déposées. 60 % des bénéficiaires ont acheté un bien à moins de 300 000 dirhams. La loi de finances 2026 étend l\'aide aux copropriétaires en indivision.</li>' +
    '<li><b>Une demande soutenue par des facteurs durables.</b> Urbanisation (plus de 65 % de la population), déficit de logements abordables, Marocains du monde (24 % des bénéficiaires de l\'aide) et grands chantiers liés à la CAN 2025 et à la Coupe du monde 2030. Les ventes de ciment ont progressé de 12,5 % en 2025 par rapport à 2024.</li>' +
  '</ul>' +

  // 2. Pourquoi l'immobilier
  '<h3>2. Pourquoi l\'immobilier ?</h3>' +
  '<ul style="max-width:900px;line-height:1.6">' +
    '<li><b>Un secteur stratégique :</b> poids dans le PIB, forte création d\'emplois et effet d\'entraînement sur de nombreuses activités (ciment, banques, notaires, services).</li>' +
    '<li><b>Un besoin durable :</b> l\'urbanisation et le déficit de logements abordables maintiennent une demande structurelle.</li>' +
    '<li><b>Une concurrence forte :</b> les agences se disputent les mêmes prospects, ce qui rend le coût d\'acquisition et la qualité du suivi commercial décisifs.</li>' +
    '<li><b>Une relation client déterminante :</b> l\'achat d\'un bien est rare, coûteux et engage dans la durée. La confiance, la réactivité et la recommandation font la différence.</li>' +
    '<li><b>Des données mesurables :</b> le parcours d\'un client (contact, visite, offre, vente) se prête naturellement à un suivi par indicateurs. C\'est ce qui rend ce secteur pertinent pour le pilotage de la performance marketing et commerciale.</li>' +
  '</ul>' +

  // 3. Les spécificités
  '<h3>3. Les spécificités de l\'immobilier</h3>' +
  '<ul style="max-width:900px;line-height:1.6">' +
    '<li><b>Un achat rare et à fort enjeu financier.</b> Le client achète peu de fois dans sa vie, souvent avec un crédit. La décision est longue et demande beaucoup de réassurance.</li>' +
    '<li><b>Un produit unique.</b> Chaque bien est différent (emplacement, surface, état, prix). Il n\'existe pas de produit standard : le portefeuille de biens de l\'agence est son stock.</li>' +
    '<li><b>Un marché local.</b> Les prix et la demande varient d\'une ville et d\'un quartier à l\'autre, comme le montrent les écarts entre Tanger, Rabat et Casablanca.</li>' +
    '<li><b>Un marché cyclique et sensible à son environnement.</b> Taux d\'intérêt (taux directeur de 2,25 % début 2026), aides publiques et garantie FOGALOGE, confiance des ménages. La présence saisonnière des Marocains du monde pendant l\'été influence aussi l\'activité.</li>' +
    '<li><b>Un cadre juridique et notarial strict.</b> Titre foncier, notaire, conservation foncière. Les litiges viennent souvent de titres non vérifiés, d\'hypothèques non levées ou d\'indivision. La transparence devient un argument commercial.</li>' +
    '<li><b>Une rémunération à la commission.</b> Le revenu de l\'agence dépend de la vente conclue : il arrive tard et de façon irrégulière. Il faut donc suivre de près l\'entonnoir commercial et le coût d\'acquisition.</li>' +
    '<li><b>Une relation qui continue après la vente.</b> Réclamations, satisfaction et recommandation influencent directement les ventes futures.</li>' +
  '</ul>' +

  // 4. Lien avec le projet
  '<h3>4. Ce que cela change pour le pilotage de la performance</h3>' +
  '<div style="overflow-x:auto"><table style="width:100%;max-width:900px">' +
    '<tr><th style="min-width:260px">Spécificité du secteur</th><th style="min-width:340px">Indicateurs et outils du projet</th></tr>' +
    '<tr><td>Cycle de décision long</td><td>Entonnoir : taux de qualification, de visite, d\'offre et de conclusion</td></tr>' +
    '<tr><td>Marché local et concurrentiel</td><td>Coût par lead et ROI de chaque canal (onglet « Canaux marketing »)</td></tr>' +
    '<tr><td>Rémunération à la commission</td><td>Coût d\'acquisition client, ROI marketing, commission moyenne par vente</td></tr>' +
    '<tr><td>Confiance et recommandation</td><td>NPS, taux de recommandation, délai de réponse, réclamations</td></tr>' +
    '<tr><td>Prospects très différents les uns des autres</td><td>Scoring des leads (chaud, tiède, froid) et plan d\'action</td></tr>' +
  '</table></div>' +

  // Sources
  '<p style="font-size:12px;color:#586979;margin:16px 0 4px;max-width:900px">Chiffres relevés en novembre 2026 ; ils peuvent évoluer. Les données de l\'agence présentée dans ce projet sont, elles, fictives.</p>' +
  '<details style="max-width:900px"><summary style="cursor:pointer;font-weight:600">Sources</summary><ul style="font-size:13px;line-height:1.6">' +
    SOURCES_SECTEUR.map(s => '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a></li>').join('') +
  '</ul></details>';

// Placement : tout en haut des sections, avant la première (« Présentation de l'agence »)
const premierTitre = document.querySelector('h2');
const reperePlacement = premierTitre ? premierTitre.closest('body > *') : null;
document.body.insertBefore(sectionSecteur, reperePlacement);