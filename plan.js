// ===== PLAN D'ACTION AUTOMATIQUE =====
// Pour chaque indicateur en écart ou à surveiller, propose une action corrective.

// Action corrective et effet attendu de chaque indicateur
const ACTIONS_PLAN = {
  'Coût par lead':                 ['Réallouer le budget vers les canaux au plus faible coût par lead.', 'Coût par lead sous l\'objectif'],
  'Coût par lead qualifié':        ['Affiner le ciblage pour ne payer que des prospects sérieux.', 'Moins de budget perdu sur des leads non qualifiés'],
  'Taux de qualification':         ['Ajouter des questions de qualification (budget, délai d\'achat) au formulaire de contact.', 'Plus de leads exploitables par les commerciaux'],
  "Coût d'acquisition client":     ['Améliorer la conversion avant d\'augmenter le budget.', 'Coût par client acquis en baisse'],
  'ROI marketing':                 ['Réduire les canaux les moins rentables et renforcer les plus rentables.', 'Marge par dirham investi en hausse'],
  'Budget en % du CA':             ['Plafonner les dépenses par canal et suivre ce ratio chaque mois.', 'Part du CA consacrée au marketing maîtrisée'],
  'Taux de recommandation':        ['Lancer un programme de parrainage et demander un avis après chaque vente.', 'Plus de leads à coût d\'acquisition quasi nul'],
  'Taux de visite':                ['Rappeler sous 2 heures et proposer des créneaux de visite, y compris en ligne.', 'Plus de prospects qualifiés qui visitent'],
  "Taux d'offre":                  ['Mieux présélectionner les biens présentés à chaque visite.', 'Davantage de visites débouchant sur une offre'],
  'Taux de conclusion':            ['Former l\'équipe à la négociation et suivre chaque offre en cours.', 'Moins d\'offres perdues'],
  'Taux de conversion global':     ['Repérer l\'étape la plus faible de l\'entonnoir et la traiter en priorité.', 'Plus de ventes avec le même nombre de leads'],
  'Visites par vente':             ['Qualifier plus finement les besoins avant chaque visite.', 'Temps commercial économisé par vente'],
  'Commission moyenne par vente':  ['Orienter la prospection vers des biens à plus forte valeur.', 'Commission moyenne en hausse'],
  'Net Promoter Score (NPS)':      ['Rappeler les détracteurs sous 48 heures et traiter leur motif.', 'NPS en hausse'],
  'Taux de promoteurs':            ['Demander un avis et un parrainage aux clients satisfaits.', 'Plus de recommandations'],
  'Taux de détracteurs':           ['Identifier les causes de mécontentement (délais, transparence, suivi).', 'Moins de clients insatisfaits'],
  'Délai moyen de réponse':        ['Mettre en place des rappels automatiques et une répartition claire des leads.', 'Réponse plus rapide, conversion en hausse'],
  "Taux d'appels manqués":         ['Organiser des permanences téléphoniques et un rappel automatique.', 'Moins de prospects perdus'],
  'Taux de réclamation':           ['Traiter les motifs récurrents de réclamation.', 'Qualité de service améliorée'],
  'Résolution des réclamations':   ['Fixer un délai maximal de traitement et un responsable par dossier.', 'Plus de réclamations closes']
};
const RESPONSABLES_PLAN = ['Responsable marketing', 'Directeur commercial', 'Responsable relation client'];

// Création de la section dans la page
const sectionPlan = document.createElement('div');
sectionPlan.innerHTML =
  '<h2>Plan d\'action automatique</h2>' +
  '<p>Généré à partir des indicateurs en écart ou à surveiller. Il change dès que les données changent.</p>' +
  '<div style="overflow-x:auto"><table id="tab-plan"></table></div>';
document.body.appendChild(sectionPlan);

// Reconstruit les totaux utilisés par les formules (comme dans le tableau de bord)
function totauxPlan(){
  const leads = somme('leads');
  let dl = 0;
  donnees.forEach(r => { dl += Number(r.delai) * Number(r.leads); });
  return { budget:somme('budget'), leads:leads, qual:somme('qual'), visites:somme('visites'),
           offres:somme('offres'), ventes:somme('ventes'), ca:somme('ca'),
           prom:somme('prom'), pass:somme('pass'), detr:somme('detr'),
           reclam:somme('reclam'), reclamRes:somme('reclamRes'), reco:somme('reco'),
           appelsRecus:somme('appelsRecus'), appelsManques:somme('appelsManques'),
           delai: leads > 0 ? dl / leads : null };
}

function construirePlan(){
  const d = totauxPlan();
  const lignes = [];
  INDICATEURS.forEach(ind => {
    const v = ind.calcul(d);
    const s = statut(ind, v);
    if(s !== 'moyen' && s !== 'mauvais') return;
    // écart relatif à l'objectif (plus il est négatif, plus l'écart est grand)
    const ecart = ind.sens === 'min' ? v / ind.objectif - 1 : ind.objectif / v - 1;
    lignes.push({ ind:ind, v:v, s:s, ecart:ecart });
  });
  // d'abord les écarts importants, puis les plus grands écarts
  lignes.sort((a, b) => (a.s === 'mauvais' ? 0 : 1) - (b.s === 'mauvais' ? 0 : 1) || a.ecart - b.ecart);

  let h = '<tr><th>Priorité</th><th>Indicateur</th><th>Valeur / objectif</th><th>Action corrective</th><th>Responsable</th><th>Échéance</th><th>Effet attendu</th></tr>';

  // ligne sur les canaux marketing (si la partie canaux existe)
  if(typeof canaux !== 'undefined' && canaux.length >= 2){
    const rois = canaux.map(c => c.budget > 0 ? (c.ca - c.budget) / c.budget * 100 : null);
    let best = null, worst = null;
    rois.forEach((r, i) => {
      if(r === null) return;
      if(best === null || r > rois[best]) best = i;
      if(worst === null || r < rois[worst]) worst = i;
    });
    if(best !== null && worst !== null && best !== worst){
      const nom = typeof echapper === 'function' ? echapper : (x => x);
      h += '<tr><td><span class="pastille moyen">Moyenne</span></td><td><b>Répartition du budget entre canaux</b></td>' +
           '<td>ROI le plus bas : ' + nom(canaux[worst].n) + ' (' + rois[worst].toFixed(1) + ' %)</td>' +
           '<td>Transférer une part du budget de « ' + nom(canaux[worst].n) + ' » vers « ' + nom(canaux[best].n) + ' ».</td>' +
           '<td>' + RESPONSABLES_PLAN[0] + '</td><td>60 jours</td><td>ROI global en hausse</td></tr>';
    }
  }

  lignes.forEach(l => {
    const a = ACTIONS_PLAN[l.ind.nom] || ['À analyser.', 'Amélioration de l\'indicateur'];
    h += '<tr><td><span class="pastille ' + l.s + '">' + (l.s === 'mauvais' ? 'Élevée' : 'Moyenne') + '</span></td>' +
         '<td><b>' + l.ind.nom + '</b></td>' +
         '<td>' + afficher(l.v, l.ind.unite) + ' / ' + (l.ind.sens === 'min' ? '≥ ' : '≤ ') + afficher(l.ind.objectif, l.ind.unite) + '</td>' +
         '<td>' + a[0] + '</td><td>' + RESPONSABLES_PLAN[l.ind.g] + '</td>' +
         '<td>' + (l.s === 'mauvais' ? '30 jours' : '60 jours') + '</td><td>' + a[1] + '</td></tr>';
  });

  if(h.indexOf('<td>') === -1){
    h += '<tr><td colspan="7">Tous les indicateurs atteignent leur objectif : aucune action corrective n\'est nécessaire.</td></tr>';
  }
  document.getElementById('tab-plan').innerHTML = h;
}

// Le plan se reconstruit à chaque modification ou clic dans la page
document.addEventListener('input', construirePlan);
document.addEventListener('click', construirePlan);
construirePlan();