// ===== RÉFÉRENTIEL DES INDICATEURS =====
// Tableau placé avant le calcul des indicateurs :
// indicateur, objectif, formule, commentaire, facteurs clés de succès, actions, responsable, délai et budget.

// ---------- Partie 1 : objectif, formule, commentaire ----------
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

// ---------- Partie 2 : pilotage de chaque indicateur ----------
// fcs     : facteurs clés de succès (conditions pour atteindre l'objectif)
// actions : actions à mener pour renforcer l'indicateur
// delai   : délai de mise en œuvre
// budget  : budget indicatif en MAD (à adapter à votre agence)
// resp    : responsable (facultatif ; par défaut, celui de la famille de l'indicateur)
const RESPONSABLES_REF = ['Responsable marketing', 'Directeur commercial', 'Responsable relation client'];

const PILOTAGE = {
  'Coût par lead': {
    fcs: ['Suivi mensuel du coût de chaque canal', 'Ciblage précis des annonces', 'Tests de plusieurs visuels et textes'],
    actions: ['Réallouer le budget vers les canaux au plus faible coût par lead', 'Optimiser les annonces (ciblage, visuels, mots-clés)', 'Suspendre les campagnes qui dépassent l\'objectif'],
    delai: '30 jours', budget: 10000 },
  'Coût par lead qualifié': {
    fcs: ['Définition claire d\'un lead qualifié', 'Formulaire de contact avec questions filtrantes', 'Retour des commerciaux sur la qualité des leads'],
    actions: ['Ajouter budget, délai d\'achat et financement au formulaire', 'Exclure les audiences peu qualifiées', 'Tenir un point mensuel marketing et ventes sur la qualité des leads'],
    delai: '30 jours', budget: 8000 },
  'Taux de qualification': {
    fcs: ['Annonces honnêtes (prix, zone, type de bien)', 'Questions de qualification dès le premier contact', 'Scoring des leads utilisé par l\'équipe'],
    actions: ['Utiliser le scoring des leads pour trier les contacts', 'Qualifier chaque lead par téléphone sous 24 heures', 'Affiner les annonces pour écarter les simples curieux'],
    delai: '30 jours', budget: 6000 },
  "Coût d'acquisition client": {
    fcs: ['Conversion maîtrisée sur toute la chaîne', 'Budget réparti sur les canaux rentables', 'Coût suivi canal par canal'],
    actions: ['Améliorer la conversion avant d\'augmenter le budget', 'Renforcer les canaux au plus faible coût par client', 'Limiter les dépenses sur les canaux qui convertissent peu'],
    delai: '60 jours', budget: 12000 },
  'ROI marketing': {
    fcs: ['Suivi du CA par canal d\'origine', 'Décisions de budget fondées sur le ROI', 'Arbitrage rapide des canaux non rentables'],
    actions: ['Transférer une part du budget du canal le moins rentable vers le plus rentable', 'Mettre à jour la section « Canaux marketing » chaque mois', 'Tester la hausse du budget d\'un canal avant de la généraliser (risque de saturation)'],
    delai: '60 jours', budget: 5000 },
  'Budget en % du CA': {
    fcs: ['Budget annuel validé et plafonné', 'Suivi mensuel des dépenses réelles', 'Marge de manœuvre définie par canal'],
    actions: ['Fixer un plafond de dépense par canal', 'Comparer chaque mois les dépenses et le CA', 'Geler les dépenses non prioritaires si le plafond est dépassé'],
    delai: '30 jours', budget: 3000 },
  'Taux de recommandation': {
    fcs: ['Clients satisfaits', 'Programme de parrainage simple et récompensé', 'Demande d\'avis au bon moment'],
    actions: ['Lancer un parrainage avec une prime pour le parrain', 'Demander un avis après chaque vente', 'Remercier chaque client qui recommande l\'agence'],
    resp: 'Responsable marketing, avec le Responsable relation client',
    delai: '60 jours', budget: 20000 },
  'Taux de visite': {
    fcs: ['Rappel rapide du prospect', 'Créneaux de visite faciles à réserver', 'Relances régulières'],
    actions: ['Rappeler le prospect sous 2 heures', 'Proposer des créneaux de visite, y compris en ligne', 'Relancer sous 5 jours tout prospect qualifié sans visite'],
    delai: '30 jours', budget: 5000 },
  "Taux d'offre": {
    fcs: ['Biens adaptés aux attentes du client', 'Visites bien préparées', 'Prix cohérents avec le marché'],
    actions: ['Présélectionner 2 ou 3 biens par prospect plutôt qu\'une longue liste', 'Préparer chaque visite (dossier, situation juridique, prix comparables)', 'Faire estimer les biens au prix du marché avant leur mise en vente'],
    delai: '60 jours', budget: 8000 },
  'Taux de conclusion': {
    fcs: ['Négociation maîtrisée', 'Suivi de chaque offre en cours', 'Titre foncier et financement vérifiés tôt'],
    actions: ['Former l\'équipe à la négociation', 'Suivre chaque offre dans un tableau partagé', 'Vérifier titre foncier et financement avant de formuler l\'offre'],
    delai: '90 jours', budget: 15000 },
  'Taux de conversion global': {
    fcs: ['Entonnoir suivi étape par étape', 'Bonne coordination entre marketing et ventes', 'Leads de qualité'],
    actions: ['Repérer l\'étape la plus faible de l\'entonnoir et la traiter en priorité', 'Tenir une réunion hebdomadaire de suivi des prospects', 'Concentrer le temps commercial sur les leads chauds du scoring'],
    delai: '60 jours', budget: 4000 },
  'Visites par vente': {
    fcs: ['Besoins du client bien compris avant la visite', 'Présélection rigoureuse des biens', 'Photos et descriptions fidèles à la réalité'],
    actions: ['Qualifier précisément les besoins avant de proposer une visite', 'Proposer des visites virtuelles pour un premier tri', 'Améliorer les photos et les descriptions des annonces'],
    delai: '60 jours', budget: 10000 },
  'Commission moyenne par vente': {
    fcs: ['Portefeuille de biens à plus forte valeur', 'Mandats exclusifs', 'Bonne estimation des prix'],
    actions: ['Prospecter des biens à plus forte valeur', 'Privilégier les mandats exclusifs', 'Valoriser les biens (photos professionnelles, mise en scène)'],
    delai: '90 jours', budget: 12000 },
  'Net Promoter Score (NPS)': {
    fcs: ['Écoute régulière des clients', 'Traitement rapide des détracteurs', 'Suivi après la vente'],
    actions: ['Envoyer un questionnaire après chaque vente', 'Rappeler les détracteurs sous 48 heures', 'Analyser les commentaires chaque mois'],
    delai: '30 jours', budget: 6000 },
  'Taux de promoteurs': {
    fcs: ['Expérience client soignée', 'Équipe disponible et transparente', 'Attention particulière au moment clé (remise des clés)'],
    actions: ['Soigner la remise des clés (accueil, petite attention)', 'Demander un avis et un parrainage aux clients satisfaits', 'Former l\'équipe à la relation client'],
    delai: '60 jours', budget: 10000 },
  'Taux de détracteurs': {
    fcs: ['Identification rapide des causes de mécontentement', 'Communication transparente sur les délais', 'Un interlocuteur unique par dossier'],
    actions: ['Contacter chaque détracteur sous 48 heures', 'Classer les motifs (délais, transparence, suivi) et traiter les plus fréquents', 'Désigner un interlocuteur unique par dossier'],
    delai: '30 jours', budget: 4000 },
  'Délai moyen de réponse': {
    fcs: ['Répartition claire des leads entre conseillers', 'Alertes automatiques à chaque nouveau lead', 'Plages de disponibilité définies'],
    actions: ['Mettre en place des alertes et des rappels automatiques', 'Attribuer chaque lead à un conseiller dès sa réception', 'Fixer une règle de réponse maximale et la suivre chaque semaine'],
    resp: 'Responsable relation client, avec le Directeur commercial',
    delai: '30 jours', budget: 8000 },
  "Taux d'appels manqués": {
    fcs: ['Permanence téléphonique organisée', 'Renvoi d\'appel et messagerie', 'Rappel systématique des appels manqués'],
    actions: ['Organiser des permanences aux heures de forte affluence', 'Activer le renvoi d\'appel et un rappel automatique', 'Rappeler chaque appel manqué dans l\'heure'],
    delai: '30 jours', budget: 6000 },
  'Taux de réclamation': {
    fcs: ['Contrôle qualité avant la vente', 'Information claire du client à chaque étape', 'Analyse des causes récurrentes'],
    actions: ['Lister les motifs de réclamation et traiter les plus fréquents', 'Vérifier titre foncier et documents avant chaque signature', 'Remettre au client un guide du déroulement de la vente'],
    delai: '60 jours', budget: 5000 },
  'Résolution des réclamations': {
    fcs: ['Un responsable désigné par dossier', 'Délai maximal de traitement', 'Suivi des réclamations ouvertes'],
    actions: ['Fixer un délai maximal de traitement', 'Désigner un responsable par réclamation', 'Relancer chaque semaine les réclamations encore ouvertes'],
    delai: '30 jours', budget: 3000 }
};

// ---------- Création de la section ----------
const sectionReferentiel = document.createElement('div');
sectionReferentiel.innerHTML =
  '<h2>Référentiel des indicateurs</h2>' +
  '<p style="max-width:900px">Ce tableau présente, avant tout calcul, les ' + INDICATEURS.length + ' indicateurs retenus : l\'objectif poursuivi, la formule de calcul et la manière de lire le résultat. ' +
  'Il précise aussi, pour chacun, les facteurs clés de succès (FCS), les actions à mener pour le renforcer, le responsable, le délai et le budget. ' +
  'Les seuils chiffrés correspondant à ces objectifs sont appliqués dans la section « Indicateurs » : un indicateur est « Objectif atteint » lorsqu\'il respecte son seuil, « À surveiller » lorsqu\'il s\'en écarte de moins de 10 %, et « Écart » au-delà.</p>' +
  '<p style="font-size:13px;color:#586979;max-width:900px">Les budgets sont des estimations annuelles indicatives en dirhams (outils, formation, primes, supports). Ils sont à adapter à la situation de l\'agence.</p>' +
  '<div style="overflow-x:auto"><table id="tab-referentiel" style="width:100%"></table></div>';

function listeRef(t){
  return '<ul style="margin:0;padding-left:16px">' + t.map(x => '<li>' + x + '</li>').join('') + '</ul>';
}
function mad(v){ return Math.round(v).toLocaleString('fr-FR') + ' MAD'; }

// Contenu du tableau, regroupé par famille, avec sous-totaux du budget
function construireReferentiel(){
  const NB = 9; // nombre de colonnes
  let h = '<tr><th style="min-width:180px">Indicateur</th><th style="min-width:240px">Objectif</th>' +
          '<th style="min-width:200px">Formule de calcul</th><th style="min-width:240px">Commentaire</th>' +
          '<th style="min-width:240px">Facteurs clés de succès (FCS)</th><th style="min-width:300px">Actions pour le renforcer</th>' +
          '<th style="min-width:150px">Responsable</th><th style="min-width:90px">Délai</th><th style="min-width:110px">Budget (MAD / an)</th></tr>';
  let total = 0;
  FAMILLES.forEach((famille, g) => {
    h += '<tr><td colspan="' + NB + '" style="background:#dfe9ee;font-weight:700">' + famille + '</td></tr>';
    let sousTotal = 0;
    INDICATEURS.filter(ind => ind.g === g).forEach(ind => {
      const ref = REFERENTIEL[ind.nom] || ['À préciser', 'À préciser', 'À préciser'];
      const p = PILOTAGE[ind.nom] || { fcs:['À préciser'], actions:['À préciser'], delai:'À préciser', budget:0 };
      sousTotal += p.budget;
      h += '<tr><td><b>' + ind.nom + '</b></td><td>' + ref[0] + '</td><td>' + ref[1] + '</td><td>' + ref[2] + '</td>' +
           '<td>' + listeRef(p.fcs) + '</td><td>' + listeRef(p.actions) + '</td>' +
           '<td>' + (p.resp || RESPONSABLES_REF[g]) + '</td><td>' + p.delai + '</td>' +
           '<td style="text-align:right;white-space:nowrap">' + mad(p.budget) + '</td></tr>';
    });
    total += sousTotal;
    h += '<tr><td colspan="' + (NB - 1) + '" style="text-align:right;font-weight:600">Sous-total : ' + famille + '</td>' +
         '<td style="text-align:right;font-weight:600;white-space:nowrap">' + mad(sousTotal) + '</td></tr>';
  });
  h += '<tr><td colspan="' + (NB - 1) + '" style="background:#dfe9ee;text-align:right;font-weight:700">Budget total des actions d\'amélioration</td>' +
       '<td style="background:#dfe9ee;text-align:right;font-weight:700;white-space:nowrap">' + mad(total) + '</td></tr>';
  document.getElementById('tab-referentiel').innerHTML = h;
}

// Placement : juste avant la section « Indicateurs »
const titreIndicateurs = Array.from(document.querySelectorAll('h2')).filter(h => h.textContent.trim() === 'Indicateurs')[0];
document.body.insertBefore(sectionReferentiel, titreIndicateurs || null);
construireReferentiel();
