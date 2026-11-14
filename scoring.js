// ===== SCORING DES LEADS =====
// Note sur 100 : délai d'achat (30) + financement (20) + budget (15) + canal d'origine (15) + visite (10) + réponse sous 24 h (10)

const DELAIS_LEAD = [
  ['immediat', 'Moins d\'1 mois', 30],
  ['court',    '1 à 3 mois',      22],
  ['moyen',    '3 à 6 mois',      12],
  ['long',     'Plus de 6 mois',   5]
];
const LEADS_DEFAUT = [
  { nom:'Prospect A', budget:1800000, delai:'immediat', source:'Recommandation et parrainage', financement:true,  visite:true,  reponse:true  },
  { nom:'Prospect B', budget:900000,  delai:'court',    source:'Portails immobiliers',         financement:false, visite:false, reponse:true  },
  { nom:'Prospect C', budget:450000,  delai:'moyen',    source:'Réseaux sociaux',              financement:false, visite:false, reponse:true  },
  { nom:'Prospect D', budget:2500000, delai:'court',    source:'Site web et Google Ads',       financement:true,  visite:true,  reponse:false },
  { nom:'Prospect E', budget:350000,  delai:'long',     source:'Panneaux et flyers',           financement:false, visite:false, reponse:false },
  { nom:'Prospect F', budget:1100000, delai:'moyen',    source:'Portails immobiliers',         financement:false, visite:true,  reponse:true  }
];

// Sauvegarde dans le navigateur
function chargerLeads(){
  try {
    const s = localStorage.getItem('immopilot-leads');
    if(s){ const d = JSON.parse(s); if(Array.isArray(d)) return d; }
  } catch(e) {}
  return JSON.parse(JSON.stringify(LEADS_DEFAUT));
}
function sauverLeads(){
  try { localStorage.setItem('immopilot-leads', JSON.stringify(leads)); } catch(e) {}
}
let leads = chargerLeads();

function echLead(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

// Points du canal d'origine : proportionnels à la conversion réelle du canal (données de « Canaux marketing »)
function pointsSource(nom){
  if(typeof canaux === 'undefined' || !canaux.length) return 7.5;
  const convs = canaux.map(c => c.leads > 0 ? c.ventes / c.leads : 0);
  const max = Math.max.apply(null, convs);
  const i = canaux.findIndex(c => c.n === nom);
  return (i >= 0 && max > 0) ? 15 * convs[i] / max : 7.5;
}
// Calcul de la note d'un lead
function noteLead(l){
  const d = DELAIS_LEAD.filter(x => x[0] === l.delai)[0];
  const budget = Number(l.budget) || 0;
  const pBudget = budget >= 1500000 ? 15 : (budget >= 800000 ? 11 : (budget >= 400000 ? 7 : 3));
  return Math.round((d ? d[2] : 0) + pBudget + pointsSource(l.source) +
                    (l.financement ? 20 : 0) + (l.visite ? 10 : 0) + (l.reponse ? 10 : 0));
}
// Catégorie et action recommandée
function categorieLead(note){
  if(note >= 70) return { nom:'Chaud', couleur:'#b8352a', action:'Appeler dans l\'heure et proposer une visite sous 48 h.' };
  if(note >= 45) return { nom:'Tiède', couleur:'#c07a00', action:'Relancer sous 3 jours avec une sélection de biens adaptés.' };
  return { nom:'Froid', couleur:'#3b6fd4', action:'Ajouter à la lettre d\'information et recontacter dans 30 jours.' };
}

// Création de la section
const sectionLeads = document.createElement('div');
sectionLeads.innerHTML =
  '<h2>Scoring des leads</h2>' +
  '<p style="max-width:850px">Chaque prospect reçoit une note sur 100 : délai d\'achat (30), financement validé (20), budget (15), canal d\'origine (15, selon sa conversion réelle dans « Canaux marketing »), visite déjà effectuée (10) et réponse sous 24 h (10). Chaud à partir de 70, tiède de 45 à 69, froid en dessous.</p>' +
  '<div id="ld-resume" style="display:flex;flex-wrap:wrap;gap:12px;margin:12px 0"></div>' +
  '<div style="background:#fff;border:1px solid #dce3e9;border-radius:10px;padding:14px;max-width:900px">' +
    '<b>Ajouter un prospect</b>' +
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;align-items:end">' +
      '<label>Nom<br><input id="ld-nom" type="text" style="width:140px" placeholder="Prospect G"></label>' +
      '<label>Budget (MAD)<br><input id="ld-budget" type="number" min="0" style="width:120px" value="900000"></label>' +
      '<label>Délai d\'achat<br><select id="ld-delai"></select></label>' +
      '<label>Canal d\'origine<br><select id="ld-source"></select></label>' +
    '</div>' +
    '<div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:10px">' +
      '<label><input id="ld-fin" type="checkbox"> Financement validé</label>' +
      '<label><input id="ld-visite" type="checkbox"> Visite déjà effectuée</label>' +
      '<label><input id="ld-rep" type="checkbox"> Répond sous 24 h</label>' +
    '</div>' +
    '<p style="margin:12px 0 0">Note du prospect : <b id="ld-apercu" style="font-size:20px"></b> <span id="ld-cat"></span> ' +
    '<button id="ld-ajouter" style="margin-left:10px">Ajouter à la liste</button></p>' +
  '</div>' +
  '<div style="overflow-x:auto;margin-top:12px"><table id="ld-table"></table></div>';
document.body.appendChild(sectionLeads);

// Liste des délais dans le formulaire
document.getElementById('ld-delai').innerHTML = DELAIS_LEAD.map(d => '<option value="' + d[0] + '">' + d[1] + '</option>').join('');

// Liste des canaux (reprend ceux de « Canaux marketing »)
function majSourcesLeads(){
  const sel = document.getElementById('ld-source');
  const avant = sel.value;
  const noms = (typeof canaux !== 'undefined') ? canaux.map(c => c.n) : [];
  sel.innerHTML = noms.map(n => '<option value="' + echLead(n) + '">' + echLead(n) + '</option>').join('');
  if(noms.indexOf(avant) >= 0) sel.value = avant;
}
function leadDuFormulaire(){
  return { nom: document.getElementById('ld-nom').value.trim(),
           budget: Number(document.getElementById('ld-budget').value) || 0,
           delai: document.getElementById('ld-delai').value,
           source: document.getElementById('ld-source').value,
           financement: document.getElementById('ld-fin').checked,
           visite: document.getElementById('ld-visite').checked,
           reponse: document.getElementById('ld-rep').checked };
}

// Affichage du tableau et du résumé
function afficherLeads(){
  majSourcesLeads();
  const note = noteLead(leadDuFormulaire()), cat = categorieLead(note);
  document.getElementById('ld-apercu').textContent = note + ' / 100';
  const c = document.getElementById('ld-cat');
  c.textContent = cat.nom;
  c.style.cssText = 'color:#fff;border-radius:12px;padding:2px 10px;font-size:12px;background:' + cat.couleur;

  const lignes = leads.map((l, i) => ({ l:l, i:i, note:noteLead(l) })).sort((a, b) => b.note - a.note);
  const compte = { Chaud:0, Tiède:0, Froid:0 };
  lignes.forEach(x => { compte[categorieLead(x.note).nom]++; });
  const carte = (nom, couleur) => '<div style="background:#fff;border:1px solid #dce3e9;border-radius:10px;padding:12px 18px;min-width:130px">' +
    '<div style="font-size:26px;font-weight:700;color:' + couleur + '">' + compte[nom] + '</div><div style="font-size:12px;color:#586979">Leads ' + nom.toLowerCase() + 's</div></div>';
  document.getElementById('ld-resume').innerHTML = carte('Chaud', '#b8352a') + carte('Tiède', '#c07a00') + carte('Froid', '#3b6fd4');

  const oui = v => v ? 'Oui' : 'Non';
  let h = '<tr><th>Prospect</th><th>Budget</th><th>Délai d\'achat</th><th>Canal</th><th>Financement</th><th>Visite</th><th>Réponse &lt; 24 h</th><th>Note</th><th>Catégorie</th><th>Action recommandée</th><th></th></tr>';
  lignes.forEach(x => {
    const l = x.l, k = categorieLead(x.note), d = DELAIS_LEAD.filter(z => z[0] === l.delai)[0];
    h += '<tr><td><b>' + echLead(l.nom) + '</b></td><td>' + Math.round(l.budget).toLocaleString('fr-FR') + ' MAD</td><td>' + (d ? d[1] : '—') +
         '</td><td>' + echLead(l.source) + '</td><td>' + oui(l.financement) + '</td><td>' + oui(l.visite) + '</td><td>' + oui(l.reponse) +
         '</td><td><b>' + x.note + '</b></td><td><span style="color:#fff;border-radius:12px;padding:2px 10px;font-size:12px;background:' + k.couleur + '">' + k.nom + '</span></td>' +
         '<td>' + k.action + '</td><td><button data-ldsup="' + x.i + '" title="Supprimer">✕</button></td></tr>';
  });
  document.getElementById('ld-table').innerHTML = h;
}

// Réactions
document.addEventListener('input', afficherLeads);
document.addEventListener('click', e => {
  if(e.target.id === 'ld-ajouter'){
    const l = leadDuFormulaire();
    if(!l.nom){ document.getElementById('ld-nom').focus(); return; }
    leads.push(l);
    sauverLeads();
    document.getElementById('ld-nom').value = '';
  }
  const i = e.target.dataset.ldsup;
  if(i !== undefined){ leads.splice(Number(i), 1); sauverLeads(); }
  afficherLeads();
});
afficherLeads();