// ===== RÉFÉRENTIEL DES INDICATEURS =====
// Tableau placé avant le calcul des indicateurs : indicateur, objectif, formule et commentaire.

// Pour chaque indicateur : [objectif (phrase), formule de calcul, commentaire de lecture]
const REFERENTIEL = {
  'Coût par lead': [
    'Maîtriser le prix payé pour obtenir chaque nouveau contact.',
    'Budget marketing ÷ Nombre de leads générés',
    'Plus le coût est bas, plus l\'acquisition est efficace ; un coût qui monte signale un canal qui s\'essouffle.'],
  'Coût par lead qualifié': [
    'Limiter le prix payé pour obtenir un prospect réellement intéressé.',
    'Budget marketing ÷ Nombre de leads qualifiés',
    'L\'écart avec le coût par lead mesure la qualité des contacts obtenus.'],
  'Taux de qualification': [
    'Attirer des prospects sérieux plutôt que de simples curieux.',
    '(Leads qualifiés ÷ Leads générés) × 100',
    'Un taux faible montre que le budget attire des curieux plutôt que des acheteurs.'],
  "Coût d'acquisition client": [
    'Conserver un coût d\'obtention d\'un client nettement inférieur à la commission perçue.',
    'Budget marketing ÷ Nombre de ventes conclues',
    'Coût complet pour obtenir un client ; il doit rester bien inférieur à la commission moyenne.'],
  'ROI marketing': [
    'Garantir que chaque dirham investi en marketing rapporte plus qu\'il ne coûte.',
    '((CA − Budget) ÷ Budget) × 100',
    'Sous l\'objectif, le budget est mal réparti entre les canaux.'],
  'Budget en % du CA': [
    'Maintenir le poids du marketing dans une limite compatible avec la rentabilité de l\'agence.',
    '(Budget marketing ÷ CA) × 100',
    'Au-delà du plafond, la rentabilité de l\'agence est menacée.'],
  'Taux de recommandation': [
    'Développer les contacts obtenus sans coût direct grâce à la satisfaction des clients.',
    '(Leads issus de la recommandation ÷ Leads générés) × 100',
    'Reflète la confiance et la satisfaction des clients.'],
  'Taux de visite': [
    'Transformer un maximum de prospects qualifiés en visites réalisées.',
    '(Visites réalisées ÷ Leads qualifiés) × 100',
    'Un taux faible signale un rappel trop lent ou un manque de relance.'],
  "Taux d'offre": [
    'Obtenir des offres d\'achat à l\'issue des visites en présentant des biens adaptés aux attentes.',
    '(Offres reçues ÷ Visites réalisées) × 100',
    'Mesure si les visites débouchent sur une intention d\'achat.'],
  'Taux de conclusion': [
    'Concrétiser en ventes le plus grand nombre possible d\'offres reçues.',
    '(Ventes conclues ÷ Offres reçues) × 100',
    'Reflète la qualité de la négociation et du suivi.'],
  'Taux de conversion global': [
    'Améliorer la capacité de l\'agence à transformer un premier contact en vente.',
    '(Ventes conclues ÷ Leads générés) × 100',
    'Synthèse de l\'entonnoir ; un niveau bas oblige à chercher l\'étape la plus faible.'],
  'Visites par vente': [
    'Réduire le nombre de visites nécessaires pour conclure une vente.',
    'Visites réalisées ÷ Ventes conclues',
    'Plus il est bas, mieux le temps des conseillers est utilisé.'],
  'Commission moyenne par vente': [
    'Maintenir une valeur de commission suffisante sur chaque transaction.',
    'CA (commissions) ÷ Ventes conclues',
    'Dépend du type de biens vendus.'],
  'Net Promoter Score (NPS)': [
    'Faire en sorte que les clients satisfaits soient plus nombreux que les clients mécontents.',
    '% de promoteurs − % de détracteurs',
    'Varie de −100 à +100. Au-dessus de 0, les promoteurs sont plus nombreux que les détracteurs.'],
  'Taux de promoteurs': [
    'Augmenter la part de clients enthousiastes, principale source de recommandations.',
    '(Promoteurs ÷ Clients interrogés) × 100',
    'Les promoteurs sont les clients qui donnent une note de 9 ou 10.'],
  'Taux de détracteurs': [
    'Limiter la part de clients mécontents pour éviter le bouche-à-oreille négatif.',
    '(Détracteurs ÷ Clients interrogés) × 100',
    'Les détracteurs sont les clients qui donnent une note de 0 à 6.'],
  'Délai moyen de réponse': [
    'Répondre rapidement aux prospects afin de ne pas perdre d\'opportunités.',
    'Σ (délai du mois × leads du mois) ÷ Σ leads',
    'Plus le premier contact est rapide, plus les chances de conversion sont élevées.'],
  "Taux d'appels manqués": [
    'Éviter de perdre des prospects faute de réponse téléphonique.',
    '(Appels manqués ÷ Appels reçus) × 100',
    'Révèle un défaut d\'organisation de l\'accueil téléphonique.'],
  'Taux de réclamation': [
    'Réduire le nombre de réclamations au regard des ventes réalisées.',
    '(Réclamations ÷ Ventes conclues) × 100',
    'Mesure la qualité du service rendu.'],
  'Résolution des réclamations': [
    'Traiter la quasi-totalité des réclamations pour préserver la confiance des clients.',
    '(Réclamations résolues ÷ Réclamations) × 100',
    'Un taux bas dégrade la confiance et la recommandation.']
};

// Création de la section
const sectionReferentiel = document.createElement('div');
sectionReferentiel.innerHTML =
  '<h2>Référentiel des indicateurs</h2>' +
  '<p style="max-width:900px">Ce tableau présente, avant tout calcul, les ' + INDICATEURS.length + ' indicateurs retenus : l\'objectif poursuivi, la formule de calcul et la manière de lire le résultat. ' +
  'Les seuils chiffrés correspondant à ces objectifs sont appliqués dans la section « Indicateurs » : un indicateur est « Objectif atteint » lorsqu\'il respecte son seuil, « À surveiller » lorsqu\'il s\'en écarte de moins de 10 %, et « Écart » au-delà.</p>' +
  '<div style="overflow-x:auto"><table id="tab-referentiel" style="width:100%"></table></div>';

// Contenu du tableau, regroupé par famille
function construireReferentiel(){
  let h = '<tr><th style="min-width:190px">Indicateur</th><th style="min-width:300px">Objectif</th>' +
          '<th style="min-width:230px">Formule de calcul</th><th style="min-width:300px">Commentaire</th></tr>';
  FAMILLES.forEach((famille, g) => {
    h += '<tr><td colspan="4" style="background:#dfe9ee;font-weight:700">' + famille + '</td></tr>';
    INDICATEURS.filter(ind => ind.g === g).forEach(ind => {
      const ref = REFERENTIEL[ind.nom] || ['À préciser', 'À préciser', 'À préciser'];
      h += '<tr><td><b>' + ind.nom + '</b></td><td>' + ref[0] + '</td><td>' + ref[1] + '</td><td>' + ref[2] + '</td></tr>';
    });
  });
  document.getElementById('tab-referentiel').innerHTML = h;
}

// Placement : juste avant la section « Indicateurs »
const titreIndicateurs = Array.from(document.querySelectorAll('h2')).filter(h => h.textContent.trim() === 'Indicateurs')[0];
document.body.insertBefore(sectionReferentiel, titreIndicateurs || null);
construireReferentiel();