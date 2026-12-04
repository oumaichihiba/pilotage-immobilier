// ===== SIGNAUX CLIGNOTANTS =====
// Compare, pour chaque indicateur, le résultat obtenu à l'objectif fixé.
// Vert = objectif atteint · Orange = écart de moins de 10 % · Rouge = écart de plus de 10 %.
// Les pastilles orange et rouge clignotent. Chaque signal est accompagné d'une recommandation.
// À charger APRÈS referentiel.js (pour les recommandations) et AVANT finition.js.

(function(){

const LIB = { bon:'Au vert', moyen:'À surveiller', mauvais:'Rouge', na:'Non calculable' };
const COUL = { bon:'#1b7f4e', moyen:'#e08a00', mauvais:'#b8352a', na:'#9aa39b' };
const RESP_DEFAUT = ['Responsable marketing', 'Directeur commercial', 'Responsable relation client'];

let minuterie = null;

// ---------- Style ----------
const st = document.createElement('style');
st.textContent = `
  .sg-intro{max-width:900px}
  .sg-haut{display:flex;flex-wrap:wrap;gap:14px;margin:12px 0}
  .sg-carte{background:var(--carte,#fff);border:1px solid var(--bordure,#e6dfd0);border-radius:12px;padding:14px 16px;box-shadow:var(--ombre,0 2px 10px rgba(15,61,46,.07))}
  .sg-donut{width:290px;flex:none}
  .sg-chart{position:relative;height:210px}
  .sg-legende{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;margin-top:10px;font-size:13px}
  .sg-legende span{display:inline-flex;align-items:center;gap:6px}
  .sg-synthese{flex:1;min-width:300px}
  .sg-feu{display:flex;align-items:center;gap:12px;font-weight:600;font-size:16px;margin-bottom:10px}
  .sg-feu .sg-dot{width:22px;height:22px}
  .sg-ligne{margin:8px 0;font-size:14px}
  .sg-ligne b.alerte{color:#b8352a}
  .sg-ligne b.fort{color:#1b7f4e}
  .sg-familles{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  .sg-fam{background:var(--ivoire,#f7f4ee);border:1px solid var(--bordure,#e6dfd0);border-radius:8px;padding:6px 10px;font-size:12px}
  .sg-regle{font-size:12px;color:var(--discret,#6b6f66);margin-top:12px}
  .sg-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:12px;margin:14px 0}
  .sg-kpi{background:var(--carte,#fff);border:1px solid var(--bordure,#e6dfd0);border-left:5px solid #9aa39b;border-radius:10px;padding:10px 12px;box-shadow:var(--ombre,0 2px 10px rgba(15,61,46,.07))}
  .sg-kpi.bon{border-left-color:#1b7f4e}.sg-kpi.moyen{border-left-color:#e08a00}.sg-kpi.mauvais{border-left-color:#b8352a}
  .sg-kpi .tete{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
  .sg-kpi .nom{font-size:12px;color:var(--discret,#6b6f66);font-weight:600}
  .sg-kpi .val{font-family:'Playfair Display',Georgia,serif;font-size:24px;font-weight:600;color:var(--vert,#0f3d2e);margin:4px 0 0}
  .sg-kpi .obj{font-size:12px;color:var(--discret,#6b6f66)}
  .sg-kpi .ecart{font-size:12px;margin-top:6px;font-weight:600}
  .sg-kpi .ecart.fav{color:#1b7f4e}.sg-kpi .ecart.def{color:#b8352a}
  .sg-dot{display:inline-block;width:14px;height:14px;border-radius:50%;flex:none;background:#9aa39b}
  .sg-dot.bon{background:#1b7f4e}
  .sg-dot.moyen{background:#e08a00;animation:sg-lent 2s ease-in-out infinite}
  .sg-dot.mauvais{background:#b8352a;animation:sg-rapide .9s ease-in-out infinite}
  @keyframes sg-rapide{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(184,53,42,.65)}50%{opacity:.3;box-shadow:0 0 0 9px rgba(184,53,42,0)}}
  @keyframes sg-lent{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(224,138,0,.55)}50%{opacity:.4;box-shadow:0 0 0 7px rgba(224,138,0,0)}}
  @media (prefers-reduced-motion:reduce){.sg-dot{animation:none!important}}
  #sg-table ul{margin:0;padding-left:16px}
  #sg-table td .sg-dot{vertical-align:middle;margin-right:6px}
`;
document.head.appendChild(st);

// ---------- Structure ----------
const section = document.createElement('div');
section.id = 'signaux';
section.innerHTML =
  '<h2>Signaux clignotants</h2>' +
  '<p class="sg-intro">Chaque indicateur est comparé à l\'objectif fixé. Une pastille <b>verte</b> signifie que l\'objectif est atteint, ' +
  'une pastille <b style="color:#e08a00">orange</b> clignotante signale un écart de moins de 10 %, et une pastille <b style="color:#b8352a">rouge</b> clignotante un écart de plus de 10 %. ' +
  'Les recommandations s\'adaptent automatiquement aux données.</p>' +
  '<div class="sg-haut">' +
    '<div class="sg-carte sg-donut"><div class="sg-chart"><canvas id="sg-canvas"></canvas></div><div class="sg-legende" id="sg-legende"></div></div>' +
    '<div class="sg-carte sg-synthese" id="sg-synthese"></div>' +
  '</div>' +
  '<div class="sg-grille" id="sg-grille"></div>' +
  '<h3>Recommandations pour chaque signal</h3>' +
  '<div style="overflow-x:auto"><table id="sg-table" style="width:100%"></table></div>';

// Placement : juste après les cartes d'indicateurs
const cible = document.getElementById('indicateurs');
if(cible) cible.insertAdjacentElement('afterend', section);
else document.body.appendChild(section);

// ---------- Outils ----------
function totaux(){
  const cles = ['budget','leads','qual','visites','offres','ventes','ca','prom','pass','detr','reclam','reclamRes','reco','appelsRecus','appelsManques'];
  const t = {};
  cles.forEach(k => { t[k] = somme(k); });
  let dl = 0;
  donnees.forEach(r => { dl += (Number(r.delai) || 0) * (Number(r.leads) || 0); });
  t.delai = t.leads > 0 ? dl / t.leads : null;
  return t;
}
function fmtEcartAbs(dif, unite){
  const a = Math.abs(dif), s = a < 0.05 ? '' : (dif > 0 ? '+' : '−');
  if(unite === 'MAD') return s + Math.round(a).toLocaleString('fr-FR') + ' MAD';
  if(unite === '%')   return s + a.toFixed(1).replace('.', ',') + ' pts';
  if(unite === 'h')   return s + a.toFixed(1).replace('.', ',') + ' h';
  if(unite === 'pts') return s + Math.round(a) + ' pts';
  return s + a.toFixed(1).replace('.', ',');
}
function noms(liste){ return liste.map(x => x.ind.nom).join(', '); }

// ---------- Construction ----------
function construire(){
  const d = totaux();

  // Résultat, écart et statut de chaque indicateur
  const items = INDICATEURS.map(ind => {
    const v = ind.calcul(d);
    const s = statut(ind, v);
    let abs = null, rel = null;
    if(v !== null){
      abs = v - ind.objectif;
      rel = ind.sens === 'min' ? abs / ind.objectif * 100 : -abs / ind.objectif * 100;   // négatif = défavorable
    }
    return { ind:ind, v:v, s:s, abs:abs, rel:rel };
  });
  const nb = { bon:0, moyen:0, mauvais:0 };
  items.forEach(x => { if(nb[x.s] !== undefined) nb[x.s]++; });
  const total = nb.bon + nb.moyen + nb.mauvais;

  // 1. Anneau de synthèse (comme dans le tableau de bord mensuel)
  document.getElementById('sg-legende').innerHTML =
    '<span><i class="sg-dot bon"></i>' + nb.bon + ' au vert</span>' +
    '<span><i class="sg-dot moyen" style="animation:none"></i>' + nb.moyen + ' à surveiller</span>' +
    '<span><i class="sg-dot mauvais" style="animation:none"></i>' + nb.mauvais + ' rouge' + (nb.mauvais > 1 ? 's' : '') + '</span>';
  if(typeof Chart !== 'undefined'){
    const cv = document.getElementById('sg-canvas');
    const ancien = Chart.getChart(cv);
    if(ancien) ancien.destroy();
    const centre = { id:'sg-centre', afterDraw(ch){
      const a = ch.chartArea, ctx = ch.ctx, x = (a.left + a.right) / 2, y = (a.top + a.bottom) / 2;
      ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#0f3d2e'; ctx.font = '700 34px Georgia, serif';
      ctx.fillText(String(total), x, y - 8);
      ctx.fillStyle = '#6b6f66'; ctx.font = '12px Inter, Arial';
      ctx.fillText('indicateurs', x, y + 16);
      ctx.restore();
    } };
    new Chart(cv, {
      type:'doughnut',
      data:{ labels:['Au vert', 'À surveiller', 'Rouge'],
             datasets:[{ data: total ? [nb.bon, nb.moyen, nb.mauvais] : [1],
                         backgroundColor: total ? [COUL.bon, COUL.moyen, COUL.mauvais] : [COUL.na],
                         borderColor:'#fff', borderWidth:2 }] },
      options:{ responsive:true, maintainAspectRatio:false, animation:false, cutout:'68%', plugins:{ legend:{ display:false } } },
      plugins:[centre]
    });
  }

  // 2. Synthèse : feu global, alerte, points forts, familles
  const alertes = items.filter(x => x.s === 'mauvais' || x.s === 'moyen')
                       .sort((a, b) => (a.s === 'mauvais' ? 0 : 1) - (b.s === 'mauvais' ? 0 : 1) || a.rel - b.rel).slice(0, 3);
  const forts = items.filter(x => x.s === 'bon').sort((a, b) => b.rel - a.rel).slice(0, 3);
  let feu = 'bon', message = 'Tous les objectifs sont atteints.';
  if(nb.mauvais > 0){
    feu = 'mauvais';
    message = 'Signal rouge : ' + nb.mauvais + ' indicateur' + (nb.mauvais > 1 ? 's demandent' : ' demande') + ' une action immédiate.';
  } else if(nb.moyen > 0){
    feu = 'moyen';
    message = 'Situation à surveiller : aucun indicateur rouge, mais ' + nb.moyen + ' indicateur' + (nb.moyen > 1 ? 's' : '') + ' à surveiller.';
  }
  if(total === 0){ feu = 'na'; message = 'Données insuffisantes pour calculer les indicateurs.'; }

  const fam = FAMILLES.map((nom, g) => {
    const l = items.filter(x => x.ind.g === g);
    const c = s => l.filter(x => x.s === s).length;
    const court = nom.replace('Performance ', '');
    return '<div class="sg-fam"><b>' + court.charAt(0).toUpperCase() + court.slice(1) + '</b> : ' +
           c('bon') + ' vert · ' + c('moyen') + ' à surveiller · ' + c('mauvais') + ' rouge</div>';
  }).join('');

  document.getElementById('sg-synthese').innerHTML =
    '<div class="sg-feu"><span class="sg-dot ' + feu + '"></span><span>' + message + '</span></div>' +
    '<div class="sg-ligne"><b class="alerte">Alerte :</b> ' + (alertes.length ? noms(alertes) : 'aucune.') + '</div>' +
    '<div class="sg-ligne"><b class="fort">Points forts :</b> ' + (forts.length ? noms(forts) : 'aucun indicateur n\'atteint encore son objectif.') + '</div>' +
    '<div class="sg-familles">' + fam + '</div>' +
    '<div class="sg-regle">Écart mesuré par rapport à l\'objectif : vert dès que l\'objectif est atteint, orange jusqu\'à 10 % d\'écart, rouge au-delà.</div>';

  // 3. Cartes : une par indicateur, comme dans le tableau de bord mensuel
  document.getElementById('sg-grille').innerHTML = items.map(x => {
    const ind = x.ind;
    let ecart = '<div class="ecart">Écart non calculable</div>';
    if(x.v !== null){
      const fav = x.rel >= 0;
      ecart = '<div class="ecart ' + (fav ? 'fav' : 'def') + '">Écart : ' + fmtEcartAbs(x.abs, ind.unite) +
              ' (' + Math.abs(x.rel).toFixed(1).replace('.', ',') + ' % ' + (fav ? 'favorable' : 'défavorable') + ')</div>';
    }
    return '<div class="sg-kpi ' + x.s + '" title="' + LIB[x.s] + '">' +
      '<div class="tete"><div class="nom">' + ind.nom + '</div><span class="sg-dot ' + x.s + '"></span></div>' +
      '<div class="val">' + afficher(x.v, ind.unite) + '</div>' +
      '<div class="obj">obj. ' + (ind.sens === 'min' ? '≥ ' : '≤ ') + afficher(ind.objectif, ind.unite) + '</div>' + ecart + '</div>';
  }).join('');

  // 4. Recommandations : d'abord les signaux rouges, puis les plus grands écarts
  const aTraiter = items.filter(x => x.s === 'mauvais' || x.s === 'moyen')
                        .sort((a, b) => (a.s === 'mauvais' ? 0 : 1) - (b.s === 'mauvais' ? 0 : 1) || a.rel - b.rel);
  let h = '<tr><th>Signal</th><th>Indicateur</th><th>Résultat / objectif</th><th>Écart</th>' +
          '<th style="min-width:300px">Recommandation</th><th>Responsable</th><th>Délai</th></tr>';
  aTraiter.forEach(x => {
    const ind = x.ind;
    const p = (typeof PILOTAGE !== 'undefined' && PILOTAGE[ind.nom]) ? PILOTAGE[ind.nom] : null;
    const acts = p ? (x.s === 'mauvais' ? p.actions.slice(0, 2) : p.actions.slice(0, 1)) : [ind.commentaire[x.s]];
    const resp = p && p.resp ? p.resp : RESP_DEFAUT[ind.g];
    const delai = x.s === 'mauvais' ? '30 jours' : (p ? p.delai : '60 jours');
    h += '<tr><td style="white-space:nowrap"><span class="sg-dot ' + x.s + '"></span>' + LIB[x.s] + '</td>' +
         '<td><b>' + ind.nom + '</b></td>' +
         '<td>' + afficher(x.v, ind.unite) + ' / ' + (ind.sens === 'min' ? '≥ ' : '≤ ') + afficher(ind.objectif, ind.unite) + '</td>' +
         '<td>' + fmtEcartAbs(x.abs, ind.unite) + '<br><span style="font-size:12px">' + Math.abs(x.rel).toFixed(1).replace('.', ',') + ' % défavorable</span></td>' +
         '<td><i style="font-size:12px">' + ind.commentaire[x.s] + '</i><ul>' + acts.map(a => '<li>' + a + '</li>').join('') + '</ul></td>' +
         '<td>' + resp + '</td><td>' + delai + '</td></tr>';
  });
  if(!aTraiter.length){
    h += '<tr><td colspan="7">Aucun signal à traiter : tous les indicateurs calculables atteignent leur objectif. Continuer le suivi mensuel.</td></tr>';
  }
  document.getElementById('sg-table').innerHTML = h;
}

// ---------- Réactions ----------
function planifier(){ clearTimeout(minuterie); minuterie = setTimeout(construire, 40); }
function pertinent(e){
  const t = e.target;
  if(!t) return false;
  if(t.type === 'range') return false;
  if(t.id && (t.id.indexOf('ld-') === 0 || t.id === 'nom-agence')) return false;
  if(t.dataset && (t.dataset.scen !== undefined || t.dataset.ldsup !== undefined)) return false;
  if(t.closest && t.closest('#db')) return false;
  return true;
}
document.addEventListener('input', e => { if(pertinent(e)) planifier(); });
document.addEventListener('click', e => { if(pertinent(e)) planifier(); });
construire();

})();