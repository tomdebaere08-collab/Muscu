'use strict';
{
// ============================================================
//  Données de base : muscles, exercices, programmes
// ============================================================
const MUSCLES = {
  pectoraux: 'Pectoraux', dos: 'Dos (grand dorsal)', trapezes: 'Trapèzes', epaules: 'Épaules',
  biceps: 'Biceps', triceps: 'Triceps', avantBras: 'Avant-bras', abdos: 'Abdominaux',
  lombaires: 'Lombaires', fessiers: 'Fessiers', quadriceps: 'Quadriceps', ischios: 'Ischio-jambiers', mollets: 'Mollets'
};
const M = Object.keys(MUSCLES);

// id, nom, primaires, secondaires, repMin, repMax, incrément kg (0 = poids du corps), polyarticulaire
const LIB = [
  ['dc_barre', 'Développé couché (barre)', ['pectoraux'], ['triceps', 'epaules'], 6, 10, 2.5, 1],
  ['dc_incline_halteres', 'Développé incliné haltères', ['pectoraux', 'epaules'], ['triceps'], 8, 12, 2, 1],
  ['dips', 'Dips', ['pectoraux', 'triceps'], ['epaules'], 6, 12, 2.5, 1],
  ['ecarte_poulie', 'Écarté à la poulie', ['pectoraux'], [], 10, 15, 2.5, 0],
  ['pompes', 'Pompes', ['pectoraux'], ['triceps', 'epaules', 'abdos'], 10, 25, 0, 1],
  ['tractions', 'Tractions', ['dos', 'biceps'], ['avantBras', 'trapezes'], 5, 10, 2.5, 1],
  ['rowing_barre', 'Rowing barre', ['dos'], ['biceps', 'trapezes', 'lombaires'], 6, 10, 2.5, 1],
  ['tirage_vertical', 'Tirage vertical', ['dos'], ['biceps'], 8, 12, 2.5, 1],
  ['rowing_haltere', 'Rowing haltère un bras', ['dos'], ['biceps', 'trapezes'], 8, 12, 2, 1],
  ['tirage_horizontal', 'Tirage horizontal poulie', ['dos'], ['biceps', 'trapezes'], 8, 12, 2.5, 1],
  ['dev_militaire', 'Développé militaire', ['epaules'], ['triceps', 'trapezes'], 6, 10, 2.5, 1],
  ['dev_halteres_assis', 'Développé haltères assis', ['epaules'], ['triceps'], 8, 12, 2, 1],
  ['elev_laterales', 'Élévations latérales', ['epaules'], [], 12, 20, 1, 0],
  ['face_pull', 'Face pull', ['epaules', 'trapezes'], [], 12, 15, 2.5, 0],
  ['shrugs', 'Shrugs haltères', ['trapezes'], ['avantBras'], 10, 15, 2, 0],
  ['curl_barre', 'Curl barre', ['biceps'], ['avantBras'], 8, 12, 2.5, 0],
  ['curl_marteau', 'Curl marteau', ['biceps', 'avantBras'], [], 10, 12, 1, 0],
  ['ext_triceps_poulie', 'Extension triceps poulie', ['triceps'], [], 10, 15, 2.5, 0],
  ['barre_front', 'Barre au front', ['triceps'], [], 8, 12, 2.5, 0],
  ['squat', 'Squat barre', ['quadriceps', 'fessiers'], ['ischios', 'lombaires', 'abdos'], 5, 8, 2.5, 1],
  ['presse', 'Presse à cuisses', ['quadriceps', 'fessiers'], [], 10, 15, 5, 1],
  ['fentes_bulgares', 'Fentes bulgares', ['quadriceps', 'fessiers'], ['ischios'], 8, 12, 2, 1],
  ['leg_extension', 'Leg extension', ['quadriceps'], [], 12, 15, 2.5, 0],
  ['sdt_roumain', 'Soulevé de terre roumain', ['ischios', 'fessiers'], ['lombaires', 'dos'], 8, 10, 2.5, 1],
  ['souleve_terre', 'Soulevé de terre', ['ischios', 'fessiers', 'lombaires'], ['dos', 'trapezes', 'quadriceps', 'avantBras'], 3, 6, 5, 1],
  ['leg_curl', 'Leg curl', ['ischios'], [], 10, 15, 2.5, 0],
  ['hip_thrust', 'Hip thrust', ['fessiers'], ['ischios'], 8, 12, 5, 1],
  ['mollets_debout', 'Mollets debout', ['mollets'], [], 10, 15, 2.5, 0],
  ['crunch_poulie', 'Crunch à la poulie', ['abdos'], [], 10, 15, 2.5, 0],
  ['releve_jambes', 'Relevé de jambes suspendu', ['abdos'], [], 8, 15, 0, 0],
  ['gainage_roue', 'Roue abdominale', ['abdos'], ['lombaires'], 8, 15, 0, 0],
].map(([id, nom, p, s, min, max, inc, poly]) => ({ id, nom, p, s, min, max, inc, poly: !!poly, repos: poly ? 150 : 90 }));
const EX = Object.fromEntries(LIB.map(e => [e.id, e]));

const PROGS = {
  3: [
    { nom: 'Full Body A', ex: [['squat', 3], ['dc_barre', 3], ['rowing_barre', 3], ['elev_laterales', 3], ['curl_barre', 2], ['crunch_poulie', 3]] },
    { nom: 'Full Body B', ex: [['sdt_roumain', 3], ['dev_militaire', 3], ['tractions', 3], ['dc_incline_halteres', 3], ['ext_triceps_poulie', 2], ['mollets_debout', 3]] },
    { nom: 'Full Body C', ex: [['hip_thrust', 3], ['presse', 3], ['dips', 3], ['rowing_haltere', 3], ['face_pull', 3], ['curl_marteau', 2]] },
  ],
  4: [
    { nom: 'Haut A', ex: [['dc_barre', 4], ['rowing_barre', 4], ['dev_militaire', 3], ['tirage_vertical', 3], ['curl_barre', 3], ['ext_triceps_poulie', 3]] },
    { nom: 'Bas A', ex: [['squat', 4], ['sdt_roumain', 3], ['leg_curl', 3], ['leg_extension', 3], ['mollets_debout', 4], ['crunch_poulie', 3]] },
    { nom: 'Haut B', ex: [['dc_incline_halteres', 4], ['tractions', 4], ['rowing_haltere', 3], ['elev_laterales', 4], ['barre_front', 3], ['curl_marteau', 3]] },
    { nom: 'Bas B', ex: [['souleve_terre', 3], ['presse', 3], ['fentes_bulgares', 3], ['hip_thrust', 3], ['mollets_debout', 4], ['releve_jambes', 3]] },
  ],
};
const JOURS_DEFAUT = { 3: [1, 3, 5], 4: [1, 2, 4, 5] }; // 0 = dimanche (JS)

// ============================================================
//  Stockage local
// ============================================================
const KEY = 'muscu.v1';
let db;
function load() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
  d = d || {};
  d.sessions = d.sessions || [];
  d.poids = d.poids || [];
  d.reglages = Object.assign({ n: 3, jours: [1, 3, 5], heure: '18:00', duree: 75 }, d.reglages || {});
  d.spotify = d.spotify || {};
  d.encours = d.encours || null;
  return d;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('Stockage indisponible'); } }
db = load();
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) { }

// ============================================================
//  Outils
// ============================================================
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const kg = v => (Math.round(v * 10) / 10).toLocaleString('fr-FR');
const DAY = 86400000;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const fmtDate = (t, o) => new Date(t).toLocaleDateString('fr-FR', o || { weekday: 'long', day: 'numeric', month: 'long' });
const fmtHeure = t => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const debutSemaine = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.style.display = 'block'; clearTimeout(toastT); toastT = setTimeout(() => t.style.display = 'none', 3200); }

// ============================================================
//  Coach : progression, fatigue, conseils
// ============================================================
const e1rm = (p, r) => (r > 0 && p > 0) ? p * (1 + r / 30) : 0;
const faites = ex => ex.sets.filter(s => s.f);
const chargeMax = ex => Math.max(0, ...faites(ex).map(s => s.p));
const best1rm = ex => Math.max(0, ...faites(ex).map(s => e1rm(s.p, s.r)));
const tonnage = s => s.ex.reduce((a, e) => a + faites(e).reduce((b, x) => b + x.p * x.r, 0), 0);
const nbSeries = s => s.ex.reduce((a, e) => a + faites(e).length, 0);
const finies = () => db.sessions.slice().sort((a, b) => a.date - b.date);

function historique(id) {
  const res = [];
  for (const s of finies()) for (const e of s.ex) if (e.id === id && faites(e).length) res.push({ date: s.date, e });
  return res;
}
function resume(e) { return faites(e).map(s => `${kg(s.p)}×${s.r}`).join(' · ') || '—'; }

function suggestion(ex) {
  const h = historique(ex.id);
  if (!h.length) return { p: 0, r: ex.min, msg: `Première fois : choisis une charge qui te permet ${ex.min}–${ex.max} reps en gardant 2 reps en réserve.` };
  const last = h[h.length - 1].e, charge = chargeMax(last);
  const travail = faites(last).filter(s => s.p === charge);
  const minR = Math.min(...travail.map(s => s.r));
  if (!ex.inc) return { p: charge, r: minR + 1, msg: `Vise ${minR + 1} reps par série (+1 par rapport à la dernière fois).` };
  if (travail.every(s => s.r >= ex.max)) {
    const n = charge + ex.inc;
    return { p: n, r: ex.min, msg: `🔥 ${ex.max} reps atteintes partout : monte à ${kg(n)} kg et repars à ${ex.min} reps.` };
  }
  if (minR < ex.min) {
    if (h.length >= 2) {
      const av = h[h.length - 2].e, cav = chargeMax(av);
      if (faites(av).filter(s => s.p === cav).some(s => s.r < ex.min) && cav >= charge) {
        const d = Math.max(0, Math.round(charge * 0.9 / ex.inc) * ex.inc);
        return { p: d, r: ex.max, msg: `2 séances sous l'objectif : décharge à ${kg(d)} kg (−10 %) puis reprends la progression.` };
      }
    }
    return { p: charge, r: ex.min, msg: `Garde ${kg(charge)} kg et vise au moins ${ex.min} reps sur chaque série.` };
  }
  const c = Math.min(minR + 1, ex.max);
  return { p: charge, r: c, msg: `Garde ${kg(charge)} kg et ajoute 1 rep (vise ${c}). À ${ex.max} reps partout → +${kg(ex.inc)} kg.` };
}

function fatigue(now = Date.now()) {
  const sc = {};
  for (const s of db.sessions) {
    const h = Math.max(0, (now - (s.date + (s.duree || 0))) / 3600000);
    if (h >= 72) continue;
    const f = 1 - h / 72;
    for (const e of s.ex) {
      const ex = EX[e.id], n = faites(e).length;
      if (!ex || !n) continue;
      ex.p.forEach(m => sc[m] = (sc[m] || 0) + n * f);
      ex.s.forEach(m => sc[m] = (sc[m] || 0) + n * 0.5 * f);
    }
  }
  return sc;
}
const STATUTS = { fatigue: ['Fatigué', '#ff5438'], recup: ['En récupération', '#ffcc1a'], pret: ['Prêt', '#4a4a50'] };
const statut = v => v >= 2.5 ? 'fatigue' : v >= 0.6 ? 'recup' : 'pret';

function seriesParMuscle(jours = 7, now = Date.now()) {
  const v = {};
  for (const s of db.sessions) {
    if (now - s.date > jours * DAY) continue;
    for (const e of s.ex) {
      const ex = EX[e.id], n = faites(e).length;
      if (!ex) continue;
      ex.p.forEach(m => v[m] = (v[m] || 0) + n);
      ex.s.forEach(m => v[m] = (v[m] || 0) + n * 0.5);
    }
  }
  return v;
}
function dernierParMuscle() {
  const d = {};
  for (const s of db.sessions) for (const e of s.ex) {
    const ex = EX[e.id];
    if (ex && faites(e).length) ex.p.forEach(m => { if (!d[m] || d[m] < s.date) d[m] = s.date; });
  }
  return d;
}
function poidsActuel() { const p = db.poids.slice().sort((a, b) => a.d - b.d); return p.length ? p[p.length - 1].kg : null; }

function prochaine() {
  const progs = PROGS[db.reglages.n];
  const f = finies();
  if (!f.length) return progs[0];
  const i = progs.findIndex(p => p.nom === f[f.length - 1].nom);
  return i < 0 ? progs[0] : progs[(i + 1) % progs.length];
}
function rotation() {
  const progs = PROGS[db.reglages.n];
  const i = Math.max(0, progs.findIndex(p => p.nom === prochaine().nom));
  return progs.map((_, k) => progs[(i + k) % progs.length].nom);
}

function conseils(now = Date.now()) {
  const res = [], f = finies(), obj = db.reglages.n, pc = poidsActuel();
  const prot = pc ? `${Math.round(pc * 1.6)}–${Math.round(pc * 2.2)} g` : '1,6–2,2 g/kg';
  const C = (ic, col, titre, texte) => res.push({ ic, col, titre, texte });
  if (!f.length) {
    C('✨', '#ff9500', 'Bienvenue !', "Lance ta première séance. Commence léger : la technique d'abord, les charges ensuite. L'app ajustera tes charges automatiquement à chaque séance.");
    C('🎵', '#1ed760', 'Ta musique', 'Connecte Spotify dans Réglages pour piloter tes playlists sans quitter ta séance.');
    C('🍗', '#30d158', 'Protéines', `Vise ${prot} de protéines par jour, réparties sur 3–4 repas.`);
    return res;
  }
  const deb = debutSemaine(now), fin = deb + 7 * DAY;
  const n = f.filter(s => s.date >= deb).length, reste = obj - n;
  if (reste <= 0) C('✅', '#30d158', 'Objectif hebdo atteint 🎉', `${n} séances cette semaine. Profite du repos : c'est pendant la récupération que le muscle se construit.`);
  else {
    const jr = Math.ceil((fin - now) / DAY);
    C('🎯', '#ff9500', `${n}/${obj} cette semaine`, reste > Math.ceil(jr / 2)
      ? `Il te reste ${reste} séance(s) pour ${jr} jour(s). Si tu dois enchaîner deux jours, alterne haut et bas du corps.`
      : `Il te reste ${reste} séance(s) cette semaine pour atteindre ton objectif de ${obj}.`);
  }
  const last = f[f.length - 1], h = (now - last.date) / 3600000;
  if (h < 20) C('😴', '#bf5af2', 'Récupération', `Séance faite il y a moins de 24 h. Dors 7–9 h et vise ${prot} de protéines aujourd'hui.`);
  else if (h > 120) C('↩️', '#ffcc1a', `${Math.floor(h / 24)} jours sans séance`, 'Reprends sans forcer : garde les mêmes charges que la dernière fois, ou baisse de 10 % si la pause a dépassé 2 semaines.');

  if (f.filter(s => now - s.date < 7 * DAY).length >= 2) {
    const v = seriesParMuscle(7, now);
    const faibles = ['pectoraux', 'dos', 'epaules', 'quadriceps', 'ischios', 'fessiers'].filter(m => (v[m] || 0) < 6);
    const eleves = M.filter(m => (v[m] || 0) > 22);
    if (faibles.length) C('📊', '#0a84ff', 'Volume faible', `Moins de 6 séries cette semaine pour : ${faibles.map(m => MUSCLES[m]).join(', ')}. Ajoute 2–3 séries sur ces muscles.`);
    if (eleves.length) C('⚠️', '#ff5438', 'Volume élevé', `Plus de 22 séries en 7 jours pour : ${eleves.map(m => MUSCLES[m]).join(', ')}. Attention au surmenage.`);
  }
  let meilleur = null; const stag = [];
  for (const id of new Set(f.flatMap(s => s.ex.map(e => e.id)))) {
    const ex = EX[id]; if (!ex) continue;
    const hh = historique(id), vals = hh.map(x => best1rm(x.e));
    if (vals.length >= 4 && ex.inc) {
      if (Math.max(...vals.slice(-3)) <= Math.max(...vals.slice(0, -3))) stag.push(ex.nom);
    }
    const mois = hh.filter(x => now - x.date < 35 * DAY);
    if (mois.length >= 2) {
      const a = best1rm(mois[0].e), b = best1rm(mois[mois.length - 1].e);
      if (a > 0 && (b - a) / a > (meilleur ? meilleur.g : 0)) meilleur = { nom: ex.nom, g: (b - a) / a };
    }
  }
  if (meilleur && meilleur.g > 0.01) C('📈', '#30d158', 'Meilleure progression', `${meilleur.nom} : +${Math.round(meilleur.g * 100)} % de force estimée sur le dernier mois. Continue comme ça !`);
  if (stag.length) C('⏸️', '#ffcc1a', 'Stagnation', `Pas de progrès sur 3 séances : ${stag.slice(0, 3).join(', ')}. Essaie une autre fourchette de reps, dors plus ou fais une décharge.`);
  if (f.filter(s => now - s.date < 42 * DAY).length >= obj * 6 - 1)
    C('🔋', '#bf5af2', 'Semaine de décharge', "6 semaines d'entraînement régulier ! Une semaine à −40 % de volume (moins de séries, mêmes charges) relance la progression.");
  const P = db.poids.slice().sort((a, b) => a.d - b.d), ref = P.find(p => now - p.d < 30 * DAY);
  if (P.length >= 2 && ref && ref !== P[P.length - 1]) {
    const diff = P[P.length - 1].kg - ref.kg;
    C('⚖️', '#40c8e0', `Poids : ${diff >= 0 ? '+' : '−'}${kg(Math.abs(diff))} kg en 30 j`,
      Math.abs(diff) < 0.3 ? 'Poids stable. Pour prendre du muscle, un léger surplus (+0,25 à 0,5 kg/mois) aide.'
        : diff > 0 ? 'Prise de poids : si tes charges montent aussi, c\'est du bon. Au-delà de 1 kg/mois, c\'est surtout du gras.'
          : 'Perte de poids : garde des charges lourdes et beaucoup de protéines pour conserver ton muscle.');
  }
  return res;
}

// ============================================================
//  Carte du corps (SVG, repère 100 × 200)
// ============================================================
const SIL = [['e', 40, 2, 20, 22], ['r', 44, 20, 12, 10, .3], ['r', 27, 27, 46, 62, .3], ['r', 31, 80, 38, 22, .3],
['c', 16, 30, 13, 38], ['c', 71, 30, 13, 38], ['c', 12, 64, 11, 30], ['c', 77, 64, 11, 30], ['e', 11, 92, 11, 13], ['e', 78, 92, 11, 13],
['c', 31, 92, 18, 56], ['c', 51, 92, 18, 56], ['c', 33, 146, 14, 44], ['c', 53, 146, 14, 44], ['e', 32, 186, 15, 10], ['e', 53, 186, 15, 10]];
const FACE = [['epaules', 'e', 19, 29, 17, 14], ['epaules', 'e', 64, 29, 17, 14], ['pectoraux', 'r', 32, 31, 17, 15, .35], ['pectoraux', 'r', 51, 31, 17, 15, .35],
['biceps', 'c', 18, 43, 10, 22], ['biceps', 'c', 72, 43, 10, 22], ['avantBras', 'c', 13, 66, 9, 25], ['avantBras', 'c', 78, 66, 9, 25],
['abdos', 'r', 39, 48, 22, 36, .25], ['quadriceps', 'c', 32, 96, 16, 48], ['quadriceps', 'c', 52, 96, 16, 48], ['mollets', 'c', 35, 150, 10, 34], ['mollets', 'c', 55, 150, 10, 34]];
const DOS = [['trapezes', 'r', 36, 24, 28, 16, .4], ['epaules', 'e', 19, 29, 17, 14], ['epaules', 'e', 64, 29, 17, 14], ['dos', 'r', 31, 40, 17, 30, .35], ['dos', 'r', 52, 40, 17, 30, .35],
['triceps', 'c', 18, 43, 10, 22], ['triceps', 'c', 72, 43, 10, 22], ['avantBras', 'c', 13, 66, 9, 25], ['avantBras', 'c', 78, 66, 9, 25], ['lombaires', 'r', 41, 70, 18, 13, .3],
['fessiers', 'e', 33, 84, 17, 20], ['fessiers', 'e', 50, 84, 17, 20], ['ischios', 'c', 32, 106, 16, 40], ['ischios', 'c', 52, 106, 16, 40], ['mollets', 'c', 34, 148, 12, 36], ['mollets', 'c', 54, 148, 12, 36]];
function shape(t, x, y, w, h, f, fill) {
  if (t === 'e') return `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${fill}"/>`;
  const r = t === 'c' ? Math.min(w, h) / 2 : Math.min(w, h) * f;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
}
function figure(zones, couleurs, label) {
  return `<div><svg viewBox="0 0 100 200" role="img" aria-label="${label}">${SIL.map(z => shape(z[0], z[1], z[2], z[3], z[4], z[5], '#2a2a2e')).join('')}
  ${zones.map(z => shape(z[1], z[2], z[3], z[4], z[5], z[6], couleurs[z[0]] || '#4a4a50')).join('')}</svg><div class="small mute">${label}</div></div>`;
}
function couleursCorps(mode) {
  const c = {};
  if (mode === 'series') {
    const v = seriesParMuscle();
    M.forEach(m => { const n = v[m] || 0; c[m] = n ? `rgba(64,200,224,${(0.3 + 0.7 * Math.min(1, n / 16)).toFixed(2)})` : '#4a4a50'; });
  } else {
    const f = fatigue();
    M.forEach(m => c[m] = STATUTS[statut(f[m] || 0)][1]);
  }
  return c;
}
const corps = mode => { const c = couleursCorps(mode); return `<div class="bodies">${figure(FACE, c, 'Face')}${figure(DOS, c, 'Dos')}</div>`; };
const legende = () => `<div class="legend">${Object.values(STATUTS).map(([l, c]) => `<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>`;

// ============================================================
//  Graphique ligne (SVG)
// ============================================================
function chart(series, h = 170) {
  const all = series.flatMap(s => s.pts);
  if (all.length < 2) return '<p class="mute small">Il faut au moins 2 séances pour tracer une courbe.</p>';
  const W = 340, H = h, L = 34, R = 8, T = 10, B = 22;
  const xs = all.map(p => p.x), ys = all.map(p => p.y);
  let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x1 === x0) x1 = x0 + DAY;
  let y0 = Math.min(...ys), y1 = Math.max(...ys); const pad = (y1 - y0) * 0.15 || 2; y0 -= pad; y1 += pad;
  const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => T + (1 - (y - y0) / (y1 - y0)) * (H - T - B);
  let g = '';
  for (let i = 0; i <= 3; i++) {
    const v = y0 + (y1 - y0) * i / 3, yy = Y(v);
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="#2a2a2e"/><text x="${L - 4}" y="${yy + 3}" fill="#9a9aa3" font-size="9" text-anchor="end">${Math.round(v)}</text>`;
  }
  g += `<text x="${L}" y="${H - 6}" fill="#9a9aa3" font-size="9">${fmtDate(x0, { day: 'numeric', month: 'short' })}</text><text x="${W - R}" y="${H - 6}" fill="#9a9aa3" font-size="9" text-anchor="end">${fmtDate(x1, { day: 'numeric', month: 'short' })}</text>`;
  for (const s of series) {
    if (!s.pts.length) continue;
    g += `<polyline fill="none" stroke="${s.col}" stroke-width="2.2" stroke-linejoin="round" ${s.dash ? 'stroke-dasharray="4 3"' : ''} points="${s.pts.map(p => `${X(p.x).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ')}"/>`;
    if (!s.dash) g += s.pts.map(p => `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="2.6" fill="${s.col}"/>`).join('');
  }
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;
}

// ============================================================
//  Spotify (Web API, OAuth PKCE)
// ============================================================
const SP = {
  redirect: location.origin + location.pathname,
  scopes: 'user-read-playback-state user-modify-playback-state user-read-currently-playing playlist-read-private playlist-read-collaborative user-library-read',
  etat: null, playlists: null, err: null,
  get c() { return db.spotify; },
  connecte() { return !!this.c.refresh; },
  async login() {
    if (!this.c.clientId) { toast("Entre d'abord ton Client ID Spotify"); return; }
    const rnd = crypto.getRandomValues(new Uint8Array(64));
    const verifier = btoa(String.fromCharCode(...rnd)).replace(/[^a-zA-Z0-9]/g, '').slice(0, 64);
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    const challenge = btoa(String.fromCharCode(...new Uint8Array(hash))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    localStorage.setItem('sp_verifier', verifier);
    const q = new URLSearchParams({ client_id: this.c.clientId, response_type: 'code', redirect_uri: this.redirect, scope: this.scopes, code_challenge_method: 'S256', code_challenge: challenge });
    location.href = 'https://accounts.spotify.com/authorize?' + q;
  },
  async callback() {
    const q = new URLSearchParams(location.search);
    if (!q.has('code') && !q.has('error')) return;
    history.replaceState(null, '', location.pathname);
    if (q.get('error')) { toast('Connexion Spotify annulée'); return; }
    const verifier = localStorage.getItem('sp_verifier');
    if (!verifier || !this.c.clientId) { toast("Ouvre l'app depuis l'icône de l'écran d'accueil puis reconnecte Spotify"); return; }
    try {
      const r = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ client_id: this.c.clientId, grant_type: 'authorization_code', code: q.get('code'), redirect_uri: this.redirect, code_verifier: verifier })
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error_description || j.error);
      this.stocker(j); localStorage.removeItem('sp_verifier');
      toast('Spotify connecté 🎵'); state.tab = 'musique'; render(); this.maj();
    } catch (e) { toast('Erreur Spotify : ' + e.message); }
  },
  stocker(j) {
    this.c.access = j.access_token; this.c.exp = Date.now() + (j.expires_in - 60) * 1000;
    if (j.refresh_token) this.c.refresh = j.refresh_token;
    save();
  },
  async token() {
    if (this.c.access && Date.now() < this.c.exp) return this.c.access;
    const r = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ client_id: this.c.clientId, grant_type: 'refresh_token', refresh_token: this.c.refresh })
    });
    const j = await r.json();
    if (!r.ok) { if (j.error === 'invalid_grant') this.deconnecter(); throw new Error(j.error_description || 'session expirée'); }
    this.stocker(j); return this.c.access;
  },
  deconnecter() { delete this.c.access; delete this.c.refresh; delete this.c.exp; this.etat = null; this.playlists = null; save(); render(); },
  async api(path, method = 'GET', body) {
    const t = await this.token();
    const r = await fetch('https://api.spotify.com/v1' + path, { method, headers: { Authorization: 'Bearer ' + t, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    if (r.status === 204 || r.status === 202) return null;
    const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) { }
    if (!r.ok) { const e = new Error((j && j.error && j.error.message) || ('Erreur ' + r.status)); e.status = r.status; e.reason = j && j.error && j.error.reason; throw e; }
    return j;
  },
  async maj() {
    if (!this.connecte()) return;
    try { this.etat = await this.api('/me/player?additional_types=episode'); this.err = null; }
    catch (e) { this.err = e.message; }
    renderMini(); if (state.tab === 'musique') renderMusiqueNow();
  },
  async commande(fn) {
    try { await fn(); }
    catch (e) {
      if (e.status === 404 || e.reason === 'NO_ACTIVE_DEVICE') {
        const devs = (await this.api('/me/player/devices').catch(() => null))?.devices || [];
        const d = devs.find(x => x.type === 'Smartphone') || devs[0];
        if (d) { try { await this.api('/me/player', 'PUT', { device_ids: [d.id], play: false }); await fn(d.id); } catch (e2) { toast(e2.message); } }
        else { state.spOuvrir = true; renderMusiqueNow(); toast('Ouvre Spotify une seconde, puis reviens ici'); }
      } else toast('Spotify : ' + e.message);
    }
    setTimeout(() => this.maj(), 600);
  },
  play(uri) { return this.commande(dev => this.api('/me/player/play' + (dev ? '?device_id=' + dev : ''), 'PUT', uri ? { context_uri: uri } : undefined)); },
  pause() { return this.commande(() => this.api('/me/player/pause', 'PUT')); },
  next() { return this.commande(() => this.api('/me/player/next', 'POST')); },
  prev() { return this.commande(() => this.api('/me/player/previous', 'POST')); },
  async chargerPlaylists() {
    try { const j = await this.api('/me/playlists?limit=50'); this.playlists = j.items.filter(Boolean); }
    catch (e) { this.playlists = []; toast('Playlists : ' + e.message); }
    if (state.tab === 'musique') render();
  },
};
const ICO = {
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M5 5v14l10-7zM16 5h3v14h-3z"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M19 5v14L9 12zM5 5h3v14H5z"/></svg>',
};

// ============================================================
//  Calendrier (.ics)
// ============================================================
function genererICS() {
  const r = db.reglages, [hh, mm] = r.heure.split(':').map(Number), noms = rotation();
  const pad = n => String(n).padStart(2, '0');
  const loc = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const now = new Date(), dates = [];
  for (let i = 0; i < 28; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, hh, mm);
    if (r.jours.includes(d.getDay()) && d > now) dates.push(d);
  }
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const ev = dates.map((d, i) => {
    const f = new Date(d.getTime() + r.duree * 60000), nom = noms[i % noms.length];
    const exos = PROGS[r.n].find(p => p.nom === nom).ex.map(([id, n]) => `${n}× ${EX[id].nom}`).join('\\n');
    return ['BEGIN:VEVENT', `UID:muscu-${d.getTime()}@muscu`, `DTSTAMP:${stamp}`, `DTSTART:${loc(d)}`, `DTEND:${loc(f)}`,
      `SUMMARY:🏋️ ${nom}`, `DESCRIPTION:${exos}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Séance de muscu', 'TRIGGER:-PT30M', 'END:VALARM', 'END:VEVENT'].join('\r\n');
  });
  return { n: dates.length, txt: ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Muscu//FR', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Muscu', ...ev, 'END:VCALENDAR'].join('\r\n') };
}

// ============================================================
//  Interface
// ============================================================
const state = { tab: 'apercu', corps: 'fatigue', exo: null, finRepos: null, detail: null, spOuvrir: false };
const TABS = [
  ['apercu', 'Aperçu', '<path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/>'],
  ['corps', 'Corps', '<circle cx="12" cy="4.5" r="2.5"/><path d="M5 8h14v2.5h-4.5V21H12v-6h-0v6H9.5V10.5H5z"/>'],
  ['musique', 'Musique', '<path d="M9 3v11.6A3.5 3.5 0 1 0 11 18V8h7V3z"/>'],
  ['progres', 'Progrès', '<path d="M3 20h18v-2H3zm2-4 4-5 4 3 6-8 1.6 1.2-7.2 9.6-4-3-3 3.8z"/>'],
  ['reglages', 'Réglages', '<path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7 7 0 0 0-1.7-1L15 3h-4l-.4 2.9a7 7 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1L11 21h4l.4-2.9c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>'],
];

function render() {
  const app = $('#app');
  if (db.encours && state.tab === 'seance') app.innerHTML = vueSeance();
  else if (state.detail) app.innerHTML = vueDetail();
  else app.innerHTML = ({ apercu: vueApercu, corps: vueCorps, musique: vueMusique, progres: vueProgres, reglages: vueReglages }[state.tab] || vueApercu)();
  $('#nav').innerHTML = TABS.map(([id, l, p]) => `<button data-a="tab" data-v="${id}" class="${state.tab === id ? 'on' : ''}"><svg viewBox="0 0 24 24">${p}</svg>${l}</button>`).join('');
  renderMini(); renderRepos();
}

// ---------- Aperçu ----------
function vueApercu() {
  const p = prochaine(), enc = db.encours, f = finies();
  const deb = debutSemaine(), faitesSem = f.filter(s => s.date >= deb).length;
  let h = `<h1>Muscu</h1><div class="card"><div class="row"><div class="sp"><div class="kicker">${enc ? 'SÉANCE EN COURS' : 'PROCHAINE SÉANCE'}</div>
  <div class="b" style="font-size:24px">${esc(enc ? enc.nom : p.nom)}</div></div>${prochainCreneau()}</div><div class="list" style="margin:10px 0 14px">`;
  if (!enc) h += p.ex.map(([id, n]) => { const ex = EX[id], s = suggestion(ex); return `<div class="row"><span class="sp">${ex.nom}</span><span class="mute small">${n}×${s.r}${s.p ? ' · ' + kg(s.p) + ' kg' : ''}</span></div>`; }).join('');
  h += `</div><button class="btn" data-a="${enc ? 'reprendre' : 'demarrer'}">▶ ${enc ? 'Reprendre' : 'Commencer'}</button>
  ${enc ? '' : `<button class="btn sec" data-a="choisirSeance">Choisir une autre séance</button>`}</div>`;
  h += `<div class="card"><div class="row" style="margin-bottom:8px"><b class="sp">Cette semaine</b><span style="color:${faitesSem >= db.reglages.n ? 'var(--ok)' : 'var(--mute)'}">${faitesSem}/${db.reglages.n} séances</span></div><div class="week">`;
  for (let i = 0; i < 7; i++) {
    const d = new Date(deb + i * DAY + 3600000), fait = f.some(s => new Date(s.date).toDateString() === d.toDateString());
    const plan = db.reglages.jours.includes(d.getDay()), auj = d.toDateString() === new Date().toDateString();
    h += `<div><div class="small mute">${'LMMJVSD'[i]}</div><div class="dot ${fait ? 'done' : plan ? 'plan' : ''}">${fait ? '✓' : ''}</div>${auj ? '<div class="today"></div>' : ''}</div>`;
  }
  h += `</div></div><div class="card"><b>Récupération musculaire</b><div style="margin:10px 0">${corps('fatigue')}</div>${legende()}</div><h2>Conseils du coach</h2>`;
  h += conseils().map(c => `<div class="card tip"><div class="ic" style="background:${c.col}26">${c.ic}</div><div><div class="b">${esc(c.titre)}</div><div class="mute small">${esc(c.texte)}</div></div></div>`).join('');
  return h;
}
function prochainCreneau() {
  const r = db.reglages, [hh, mm] = r.heure.split(':').map(Number), now = new Date();
  for (let i = 0; i < 8; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, hh, mm);
    if (r.jours.includes(d.getDay()) && d > now) return `<div class="small mute" style="text-align:right">${fmtDate(d, { weekday: 'long' })}<br>${fmtHeure(d)}</div>`;
  }
  return '';
}

// ---------- Séance ----------
function creerSeance(prog) {
  db.encours = { id: uid(), nom: prog.nom, date: Date.now(), ex: [] };
  prog.ex.forEach(([id, n]) => ajouterExo(id, n));
  save(); state.tab = 'seance'; render(); window.scrollTo(0, 0);
}
function ajouterExo(id, n = 3) {
  const s = suggestion(EX[id]);
  db.encours.ex.push({ id, sets: Array.from({ length: n }, () => ({ p: s.p, r: s.r, f: false })) });
}
function vueSeance() {
  const s = db.encours;
  let h = `<div class="topbar"><button class="pill" data-a="abandon">Abandonner</button><div class="sp" style="text-align:center"><div class="b">${esc(s.nom)}</div><div class="small mute timer" id="chrono"></div></div><button class="pill on" data-a="terminer">Terminer</button></div>`;
  s.ex.forEach((e, i) => {
    const ex = EX[e.id], sug = suggestion(ex), hist = historique(e.id), prev = hist.length ? hist[hist.length - 1].e : null;
    h += `<div class="card"><div class="row"><div class="sp"><div class="b">${ex.nom}</div>
    <div class="small mute">Objectif ${ex.min}–${ex.max} reps · repos ${Math.floor(ex.repos / 60)} min${ex.repos % 60 ? ' ' + ex.repos % 60 : ''}</div>
    ${prev ? `<div class="small mute">Dernière fois : ${resume(prev)}</div>` : ''}</div><button class="pill" data-a="supprExo" data-i="${i}" aria-label="Supprimer l'exercice">✕</button></div>`;
    e.sets.forEach((st, j) => {
      h += `<div class="set ${st.f ? 'done' : ''}"><span class="n">${j + 1}</span>
      <input type="text" inputmode="decimal" value="${st.p ? kg(st.p) : ''}" placeholder="kg" data-a="poids" data-i="${i}" data-j="${j}" aria-label="Charge en kg">
      <div class="reps"><button data-a="reps" data-i="${i}" data-j="${j}" data-v="-1">−</button><span>${st.r} reps</span><button data-a="reps" data-i="${i}" data-j="${j}" data-v="1">+</button></div>
      <button class="chk ${st.f ? 'on' : ''}" data-a="valider" data-i="${i}" data-j="${j}" aria-label="Valider la série">✓</button></div>`;
    });
    h += `<div class="row" style="margin-top:6px"><button class="pill" data-a="ajoutSerie" data-i="${i}">+ Série</button>${e.sets.length > 1 ? `<button class="pill" data-a="retirerSerie" data-i="${i}">− Série</button>` : ''}</div>
    <div class="sug">💡 ${esc(sug.msg)}</div></div>`;
  });
  h += `<button class="btn sec" data-a="pickExo">+ Ajouter un exercice</button>`;
  return h;
}
function terminer() {
  const s = db.encours;
  s.ex.forEach(e => e.sets = e.sets.filter(x => x.f));
  s.ex = s.ex.filter(e => e.sets.length);
  if (!s.ex.length) { modalConfirm('Aucune série validée. Abandonner la séance ?', 'Abandonner', () => { db.encours = null; save(); state.tab = 'apercu'; render(); }); return; }
  s.duree = Date.now() - s.date;
  db.sessions.push(s); db.encours = null; state.finRepos = null; save();
  state.tab = 'apercu'; render(); window.scrollTo(0, 0);
  toast(`Séance terminée 💪 ${nbSeries(s)} séries · ${kg(tonnage(s) / 1000)} t`);
}

// ---------- Corps ----------
function vueCorps() {
  const f = fatigue(), v = seriesParMuscle(), d = dernierParMuscle();
  return `<h1>Corps</h1><div class="seg"><button data-a="corpsMode" data-v="fatigue" class="${state.corps === 'fatigue' ? 'on' : ''}">Fatigue</button><button data-a="corpsMode" data-v="series" class="${state.corps === 'series' ? 'on' : ''}">Séries (7 j)</button></div>
  <div class="card">${corps(state.corps)}<div style="margin-top:10px">${state.corps === 'fatigue' ? legende() : '<p class="small mute" style="text-align:center;margin:0">Plus la couleur est vive, plus le muscle a reçu de séries cette semaine (objectif : 10–20).</p>'}</div></div>
  <p class="small mute">${state.corps === 'fatigue' ? 'La fatigue dépend du nombre de séries récentes et du temps écoulé (récupération complète ≈ 48–72 h). Évite de recharger un muscle encore rouge.' : "Volume des 7 derniers jours. Les muscles secondaires d'un exercice comptent pour une demi-série."}</p>
  <div class="card list">${M.map(m => {
    const st = statut(f[m] || 0);
    return `<div class="row"><span style="width:10px;height:10px;border-radius:50%;background:${st === 'pret' ? 'var(--ok)' : STATUTS[st][1]}"></span><span class="sp">${MUSCLES[m]}</span><span style="text-align:right">${state.corps === 'fatigue' ? STATUTS[st][0] : kg(v[m] || 0) + ' séries'}${d[m] ? `<br><span class="small mute">${relatif(d[m])}</span>` : ''}</span></div>`;
  }).join('')}</div>`;
}
function relatif(t) {
  const j = Math.floor((debutJour(Date.now()) - debutJour(t)) / DAY);
  return j === 0 ? "aujourd'hui" : j === 1 ? 'hier' : `il y a ${j} jours`;
}
const debutJour = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

// ---------- Musique ----------
function vueMusique() {
  let h = '<h1>Musique</h1>';
  if (!SP.c.clientId || !SP.connecte()) {
    return h + `<div class="card"><b>Connecte ton Spotify</b><p class="mute small">Pilote ta musique (lecture, pause, morceau suivant, playlists) sans quitter ta séance. Nécessite Spotify Premium.</p>
    ${SP.c.clientId ? '<button class="btn sp" data-a="spLogin">Se connecter à Spotify</button>' : '<p class="small">Configure d\'abord ton Client ID dans <b>Réglages › Spotify</b> (5 min, une seule fois).</p><button class="btn sec" data-a="tab" data-v="reglages">Aller aux réglages</button>'}</div>`;
  }
  h += `<div class="card" id="now"></div><h2>Tes playlists</h2><div class="card" id="pls">`;
  if (!SP.playlists) { h += '<p class="mute small">Chargement…</p>'; setTimeout(() => SP.chargerPlaylists(), 0); }
  else if (!SP.playlists.length) h += '<p class="mute small">Aucune playlist trouvée.</p>';
  else {
    h += `<button class="pl" data-a="spPlay" data-v="liked"><div class="art" style="background:linear-gradient(135deg,#450af5,#c4efd9)"></div><div class="sp"><div class="b">Titres likés</div><div class="small mute">Ta bibliothèque</div></div></button>`;
    h += SP.playlists.map(p => `<button class="pl" data-a="spPlay" data-v="${esc(p.uri)}">${p.images && p.images.length ? `<img src="${esc(p.images[p.images.length > 1 ? 1 : 0].url)}" alt="" loading="lazy">` : '<div class="art"></div>'}
    <div class="sp" style="overflow:hidden"><div class="b" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</div><div class="small mute">${esc(p.owner && p.owner.display_name || '')}${p.tracks ? ' · ' + p.tracks.total + ' titres' : ''}</div></div></button>`).join('');
  }
  h += `</div><button class="btn sec" data-a="spRefreshPl">Actualiser les playlists</button>`;
  setTimeout(renderMusiqueNow, 0);
  return h;
}
function infoPiste() {
  const e = SP.etat; if (!e || !e.item) return null;
  const it = e.item, imgs = (it.album && it.album.images) || it.images || [];
  return { titre: it.name, artiste: it.artists ? it.artists.map(a => a.name).join(', ') : (it.show && it.show.name) || '', img: imgs.length ? imgs[0].url : null, petite: imgs.length ? imgs[imgs.length - 1].url : null, playing: e.is_playing, prog: e.progress_ms, dur: it.duration_ms, device: e.device && e.device.name };
}
function renderMusiqueNow() {
  const el = $('#now'); if (!el) return;
  const i = infoPiste();
  el.innerHTML = `<div class="now">${i ? `${i.img ? `<img src="${esc(i.img)}" alt="">` : '<div class="art"></div>'}<div class="b" style="font-size:19px">${esc(i.titre)}</div><div class="mute">${esc(i.artiste)}</div>
    <div class="bar"><i style="width:${i.dur ? Math.min(100, i.prog / i.dur * 100) : 0}%"></i></div>`
    : '<div class="art"></div><div class="b">Rien en lecture</div><div class="mute small">Choisis une playlist ci-dessous ou appuie sur lecture.</div>'}
    <div class="ctls"><button class="ctl" data-a="spPrev" aria-label="Précédent">${ICO.prev}</button><button class="ctl big" data-a="${i && i.playing ? 'spPause' : 'spPlay'}" aria-label="Lecture/pause">${i && i.playing ? ICO.pause : ICO.play}</button><button class="ctl" data-a="spNext" aria-label="Suivant">${ICO.next}</button></div>
    ${i && i.device ? `<div class="small mute" style="margin-top:10px">🔊 ${esc(i.device)}</div>` : ''}
    ${state.spOuvrir || !i ? `<p class="small mute" style="margin-top:12px">Aucun appareil actif ? <a href="spotify:" rel="noopener">Ouvre Spotify</a>, puis reviens ici.</p>` : ''}</div>`;
}
function renderMini() {
  const el = $('#mini'), i = SP.connecte() ? infoPiste() : null;
  if (!i || state.tab === 'musique') { el.style.display = 'none'; return; }
  el.style.display = 'flex';
  el.innerHTML = `${i.petite ? `<img src="${esc(i.petite)}" alt="">` : '<div class="art"></div>'}<button class="t" data-a="tab" data-v="musique" style="text-align:left"><div class="b small">${esc(i.titre)}</div><div class="small mute">${esc(i.artiste)}</div></button>
  <button class="ctl" data-a="spPrev" aria-label="Précédent">${ICO.prev}</button><button class="ctl" data-a="${i.playing ? 'spPause' : 'spPlay'}" aria-label="Lecture/pause">${i.playing ? ICO.pause : ICO.play}</button><button class="ctl" data-a="spNext" aria-label="Suivant">${ICO.next}</button>`;
}

// ---------- Progrès ----------
function vueProgres() {
  const f = finies();
  let h = '<h1>Progrès</h1>';
  if (!f.length) h += '<div class="card mute">Termine ta première séance pour voir ta progression.</div>';
  else {
    const ids = [...new Set(f.flatMap(s => s.ex.map(e => e.id)))].filter(id => EX[id]);
    if (!ids.includes(state.exo)) state.exo = ids[0];
    const hh = historique(state.exo), vals = hh.map(x => best1rm(x.e)), rec = Math.max(0, ...vals);
    h += `<div class="card"><select data-a="exo" aria-label="Exercice">${ids.map(id => `<option value="${id}" ${id === state.exo ? 'selected' : ''}>${EX[id].nom}</option>`).join('')}</select>
    <div style="margin-top:12px">${chart([{ col: '#ff9500', pts: hh.map(x => ({ x: x.date, y: best1rm(x.e) })) }, { col: '#40c8e0', dash: 1, pts: hh.map(x => ({ x: x.date, y: chargeMax(x.e) })) }])}</div>
    <div class="legend"><span><i style="background:#ff9500"></i>1RM estimé</span><span><i style="background:#40c8e0"></i>Charge max</span></div>
    <div class="stat3"><div><b>${kg(rec)} kg</b><span class="small mute">Record 1RM</span></div><div><b>${kg(Math.max(0, ...hh.map(x => chargeMax(x.e))))} kg</b><span class="small mute">Charge max</span></div><div><b>${vals[0] ? '+' + Math.round((rec - vals[0]) / vals[0] * 100) + ' %' : '—'}</b><span class="small mute">Progrès</span></div></div>
    ${hh.length ? `<p class="small mute">Dernière séance : ${resume(hh[hh.length - 1].e)}</p>` : ''}</div>`;
    // volume hebdo
    const sem = []; const d0 = debutSemaine();
    for (let k = 7; k >= 0; k--) { const a = d0 - k * 7 * DAY; sem.push({ a, t: f.filter(s => s.date >= a && s.date < a + 7 * DAY).reduce((x, s) => x + tonnage(s), 0) / 1000 }); }
    const mx = Math.max(1, ...sem.map(s => s.t));
    h += `<h2>Volume hebdo (tonnes)</h2><div class="card"><div style="display:flex;align-items:flex-end;gap:6px;height:120px">${sem.map(s => `<div style="flex:1;text-align:center"><div class="small mute">${s.t ? kg(s.t) : ''}</div><div style="height:${Math.max(2, s.t / mx * 90)}px;background:var(--acc);border-radius:4px 4px 0 0"></div></div>`).join('')}</div>
    <div style="display:flex;gap:6px">${sem.map(s => `<div class="small mute" style="flex:1;text-align:center;font-size:10px">${new Date(s.a).getDate()}/${new Date(s.a).getMonth() + 1}</div>`).join('')}</div></div>`;
    h += `<h2>Records personnels</h2><div class="card list">${ids.map(id => {
      const x = historique(id), b = x.reduce((m, y) => best1rm(y.e) > (m ? best1rm(m.e) : 0) ? y : m, null);
      return `<div class="row"><div class="sp">${EX[id].nom}${b ? `<div class="small mute">${fmtDate(b.date, { day: 'numeric', month: 'short', year: 'numeric' })}</div>` : ''}</div><div style="text-align:right"><b>${kg(Math.max(0, ...x.map(y => chargeMax(y.e))))} kg</b><div class="small mute">1RM ≈ ${kg(b ? best1rm(b.e) : 0)} kg</div></div></div>`;
    }).join('')}</div>`;
    h += `<h2>Historique</h2><div class="card list">${f.slice().reverse().map(s => `<div><button class="row" style="width:100%;text-align:left" data-a="detail" data-v="${s.id}"><div class="sp"><div class="b">${esc(s.nom)}</div><div class="small mute">${fmtDate(s.date)} · ${nbSeries(s)} séries · ${Math.round((s.duree || 0) / 60000)} min</div></div><span class="mute">›</span></button></div>`).join('')}</div>`;
  }
  const P = db.poids.slice().sort((a, b) => a.d - b.d);
  h += `<h2>Poids corporel</h2><div class="card">${chart([{ col: '#40c8e0', pts: P.map(p => ({ x: p.d, y: p.kg })) }], 150)}
  <div class="row" style="margin-top:10px"><input type="text" inputmode="decimal" placeholder="Ton poids (kg)" id="poidsIn" aria-label="Poids en kg"><button class="pill on" data-a="ajoutPoids" style="min-height:44px">Ajouter</button></div>
  ${P.length ? `<p class="small mute">Actuel : ${kg(P[P.length - 1].kg)} kg</p>` : ''}</div>`;
  return h;
}
function vueDetail() {
  const s = db.sessions.find(x => x.id === state.detail);
  if (!s) { state.detail = null; return vueProgres(); }
  return `<div class="topbar"><button class="pill" data-a="fermerDetail">‹ Retour</button><b class="sp" style="text-align:center">${esc(s.nom)}</b><button class="pill" data-a="supprSeance" data-v="${s.id}">Supprimer</button></div>
  <div class="card"><div>${fmtDate(s.date)} à ${fmtHeure(s.date)}</div><div class="small mute">${Math.round((s.duree || 0) / 60000)} min · ${kg(tonnage(s))} kg soulevés</div></div>
  ${s.ex.map(e => `<div class="card"><div class="b">${EX[e.id] ? EX[e.id].nom : esc(e.id)}</div><div class="list">${faites(e).map((x, i) => `<div class="row"><span class="mute sp">Série ${i + 1}</span><span>${kg(x.p)} kg × ${x.r}</span></div>`).join('')}</div><div class="small mute">1RM estimé : ${kg(best1rm(e))} kg</div></div>`).join('')}`;
}

// ---------- Réglages ----------
function vueReglages() {
  const r = db.reglages;
  return `<h1>Réglages</h1>
  <h2>Programme</h2><div class="card"><div class="seg"><button data-a="prog" data-v="3" class="${r.n === 3 ? 'on' : ''}">3 séances</button><button data-a="prog" data-v="4" class="${r.n === 4 ? 'on' : ''}">4 séances</button></div>
  <p class="small mute" style="margin-top:0">${r.n === 3 ? 'Full body 3×/semaine : chaque muscle est travaillé 3 fois. Idéal pour progresser vite avec un emploi du temps chargé.' : 'Haut / Bas 4×/semaine : plus de volume par séance, chaque muscle est travaillé 2 fois par semaine.'}</p>
  ${PROGS[r.n].map(p => `<details><summary>${p.nom}</summary><div class="list small">${p.ex.map(([id, n]) => `<div class="row"><span class="sp">${EX[id].nom}</span><span class="mute">${n} × ${EX[id].min}–${EX[id].max}</span></div>`).join('')}</div></details>`).join('')}</div>
  <h2>Jours et horaire</h2><div class="card"><div class="row" style="justify-content:space-between">${[1, 2, 3, 4, 5, 6, 0].map((j, k) => `<button class="pill ${r.jours.includes(j) ? 'on' : ''}" style="width:40px;padding:0;height:40px" data-a="jour" data-v="${j}">${'LMMJVSD'[k]}</button>`).join('')}</div>
  ${r.jours.length !== r.n ? `<p class="small" style="color:var(--yel)">⚠️ ${r.jours.length} jour(s) choisi(s) pour ${r.n} séances</p>` : ''}
  <div class="row" style="margin-top:12px"><label class="sp" for="heure">Heure</label><input type="time" id="heure" value="${r.heure}" data-a="heure" style="width:130px"></div>
  <div class="row" style="margin-top:10px"><label class="sp" for="duree">Durée (min)</label><input type="number" id="duree" value="${r.duree}" data-a="duree" style="width:130px" inputmode="numeric"></div></div>
  <h2>Calendrier iPhone</h2><div class="card"><p class="small mute" style="margin-top:0">Crée un fichier avec tes séances des 4 prochaines semaines (rappel 30 min avant). iPhone propose alors de toutes les ajouter à ton Calendrier.</p>
  <button class="btn" data-a="ics">📅 Ajouter au Calendrier</button></div>
  <h2>Spotify</h2><div class="card">${SP.connecte() ? `<p style="margin-top:0">✅ Connecté</p><button class="btn red" data-a="spLogout">Déconnecter Spotify</button>` : `
  <ol class="small">
    <li>Va sur <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a> et connecte-toi avec ton compte Spotify.</li>
    <li>« Create app » : nom <b>Muscu</b>, description au choix, coche <b>Web API</b>.</li>
    <li>Dans « Redirect URIs », colle exactement :<br><code>${esc(SP.redirect)}</code> <button class="pill" data-a="copierRedirect" style="min-height:30px;padding:4px 10px">Copier</button></li>
    <li>Enregistre, ouvre « Settings » et copie le <b>Client ID</b> ici :</li>
  </ol>
  <input type="text" id="clientId" placeholder="Client ID" value="${esc(SP.c.clientId || '')}" autocomplete="off" autocapitalize="off" spellcheck="false">
  <button class="btn sp" data-a="spSaveLogin" style="margin-top:10px">Enregistrer et se connecter</button>`}</div>
  <h2>Sauvegarde</h2><div class="card"><p class="small mute" style="margin-top:0">Tes données restent sur ton téléphone. Fais une sauvegarde de temps en temps.</p>
  <button class="btn sec" data-a="export">Exporter mes données</button><label class="btn sec" style="margin-top:10px">Importer une sauvegarde<input type="file" accept="application/json,.json" data-a="import" hidden></label></div>
  <h2>Le coach</h2><div class="card small mute">Reste sur une charge jusqu'à faire le haut de la fourchette de reps sur toutes les séries, puis augmente. Deux séances ratées de suite → décharge de 10 %.</div>`;
}

// ---------- Modales ----------
function modal(html) { $('#modal').innerHTML = `<div class="modal" data-a="fermerModal"><div class="sheet">${html}</div></div>`; }
function fermerModal() { $('#modal').innerHTML = ''; }
let confirmCb = null;
function modalConfirm(msg, label, cb) { confirmCb = cb; modal(`<p class="b">${esc(msg)}</p><button class="btn red" data-a="confirmOk">${esc(label)}</button><button class="btn sec" data-a="fermerModal">Annuler</button>`); }
function modalExos() {
  modal(`<div class="row"><b class="sp">Ajouter un exercice</b><button class="pill" data-a="fermerModal">Fermer</button></div>
  <input type="text" id="rechExo" placeholder="Rechercher" style="margin:12px 0" autocomplete="off"><div id="listeExos">${listeExos('')}</div>`);
}
function listeExos(q) {
  q = q.toLowerCase();
  return M.map(m => { const l = LIB.filter(e => e.p[0] === m && e.nom.toLowerCase().includes(q)); return l.length ? `<div class="kicker" style="margin-top:12px">${MUSCLES[m].toUpperCase()}</div>${l.map(e => `<button class="pl" data-a="addExo" data-v="${e.id}" style="padding:10px 0"><div><div>${e.nom}</div><div class="small mute">${[...e.p, ...e.s].map(x => MUSCLES[x]).join(', ')}</div></div></button>`).join('')}` : ''; }).join('');
}

// ---------- Minuteur de repos ----------
function renderRepos() {
  const el = $('#rest');
  if (!state.finRepos || !db.encours) { el.style.display = 'none'; return; }
  el.style.display = 'block';
  const r = Math.max(0, Math.ceil((state.finRepos - Date.now()) / 1000));
  $('#restTxt').textContent = r > 0 ? `Repos ${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}` : "C'est reparti ! 💪";
  if (r === 0 && !state.vibre) { state.vibre = true; try { navigator.vibrate && navigator.vibrate(300); } catch (e) { } }
}
setInterval(() => {
  renderRepos();
  const c = $('#chrono');
  if (c && db.encours) { const s = Math.floor((Date.now() - db.encours.date) / 1000); c.textContent = `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
}, 1000);

// ============================================================
//  Événements
// ============================================================
document.addEventListener('click', async ev => {
  const t = ev.target.closest('[data-a]'); if (!t) return;
  const a = t.dataset.a, v = t.dataset.v, i = +t.dataset.i, j = +t.dataset.j;
  if (t.tagName === 'INPUT' || t.tagName === 'SELECT') return;
  if (a === 'fermerModal' && ev.target !== t && t.classList.contains('modal')) return; // clic dans la feuille
  switch (a) {
    case 'tab': state.detail = null; state.tab = v; render(); window.scrollTo(0, 0); break;
    case 'demarrer': creerSeance(prochaine()); break;
    case 'reprendre': state.tab = 'seance'; render(); break;
    case 'choisirSeance': modal(`<b>Choisir une séance</b>${PROGS[db.reglages.n].map((p, k) => `<button class="btn sec" style="margin-top:10px" data-a="startProg" data-v="${k}">${p.nom}</button>`).join('')}<button class="btn" style="margin-top:10px" data-a="startVide">Séance libre</button>`); break;
    case 'startProg': fermerModal(); creerSeance(PROGS[db.reglages.n][+v]); break;
    case 'startVide': fermerModal(); creerSeance({ nom: 'Séance libre', ex: [] }); break;
    case 'reps': { const s = db.encours.ex[i].sets[j]; s.r = Math.max(0, Math.min(50, s.r + +v)); save(); render(); break; }
    case 'valider': {
      const s = db.encours.ex[i].sets[j]; s.f = !s.f;
      if (s.f) { state.finRepos = Date.now() + EX[db.encours.ex[i].id].repos * 1000; state.vibre = false; }
      save(); render(); break;
    }
    case 'ajoutSerie': { const sets = db.encours.ex[i].sets, l = sets[sets.length - 1] || { p: 0, r: EX[db.encours.ex[i].id].min }; sets.push({ p: l.p, r: l.r, f: false }); save(); render(); break; }
    case 'retirerSerie': db.encours.ex[i].sets.pop(); save(); render(); break;
    case 'supprExo': modalConfirm(`Retirer ${EX[db.encours.ex[i].id].nom} ?`, 'Retirer', () => { db.encours.ex.splice(i, 1); save(); render(); }); break;
    case 'pickExo': modalExos(); break;
    case 'addExo': ajouterExo(v); save(); fermerModal(); render(); break;
    case 'abandon': modalConfirm('Abandonner la séance sans enregistrer ?', 'Abandonner', () => { db.encours = null; state.finRepos = null; save(); state.tab = 'apercu'; render(); }); break;
    case 'terminer': terminer(); break;
    case 'rest30': state.finRepos = Math.max(Date.now(), state.finRepos) + 30000; state.vibre = false; renderRepos(); break;
    case 'restSkip': state.finRepos = null; renderRepos(); break;
    case 'corpsMode': state.corps = v; render(); break;
    case 'detail': state.detail = v; render(); window.scrollTo(0, 0); break;
    case 'fermerDetail': state.detail = null; render(); break;
    case 'supprSeance': modalConfirm('Supprimer cette séance ?', 'Supprimer', () => { db.sessions = db.sessions.filter(s => s.id !== v); state.detail = null; save(); render(); }); break;
    case 'ajoutPoids': {
      const x = parseFloat(String($('#poidsIn').value).replace(',', '.'));
      if (!(x > 25 && x < 300)) { toast('Entre un poids valide'); break; }
      db.poids.push({ d: Date.now(), kg: x }); save(); render(); toast('Poids enregistré'); break;
    }
    case 'prog': db.reglages.n = +v; db.reglages.jours = JOURS_DEFAUT[+v].slice(); save(); render(); break;
    case 'jour': { const x = +v, js = db.reglages.jours; db.reglages.jours = js.includes(x) ? js.filter(y => y !== x) : [...js, x]; save(); render(); break; }
    case 'ics': {
      const { n, txt } = genererICS();
      if (!n) { toast("Choisis au moins un jour d'entraînement"); break; }
      const url = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' }));
      const l = document.createElement('a'); l.href = url; l.download = 'muscu.ics'; document.body.appendChild(l); l.click(); l.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      toast(`${n} séances prêtes : touche « Ajouter tout » 📅`); break;
    }
    case 'copierRedirect': try { await navigator.clipboard.writeText(SP.redirect); toast('Copié'); } catch (e) { toast('Sélectionne le texte et copie-le'); } break;
    case 'spSaveLogin': { const id = $('#clientId').value.trim(); if (!/^[0-9a-f]{32}$/i.test(id)) { toast('Client ID invalide (32 caractères)'); break; } SP.c.clientId = id; save(); SP.login(); break; }
    case 'spLogin': SP.login(); break;
    case 'spLogout': SP.deconnecter(); break;
    case 'spPlay': if (v === 'liked') SP.commande(dev => SP.api('/me/tracks?limit=50').then(j => SP.api('/me/player/play' + (dev ? '?device_id=' + dev : ''), 'PUT', { uris: j.items.map(x => x.track.uri) }))); else SP.play(v); break;
    case 'spPause': SP.pause(); break;
    case 'spNext': SP.next(); break;
    case 'spPrev': SP.prev(); break;
    case 'spRefreshPl': SP.playlists = null; render(); break;
    case 'export': {
      const txt = JSON.stringify({ ...db, spotify: { clientId: db.spotify.clientId } }, null, 1);
      const url = URL.createObjectURL(new Blob([txt], { type: 'application/json' }));
      const l = document.createElement('a'); l.href = url; l.download = `muscu-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(l); l.click(); l.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000); break;
    }
    case 'confirmOk': fermerModal(); if (confirmCb) confirmCb(); confirmCb = null; break;
    case 'fermerModal': fermerModal(); break;
  }
});
document.addEventListener('change', ev => {
  const t = ev.target, a = t.dataset.a;
  if (a === 'poids') { const x = parseFloat(String(t.value).replace(',', '.')); db.encours.ex[+t.dataset.i].sets[+t.dataset.j].p = x >= 0 ? x : 0; save(); }
  else if (a === 'exo') { state.exo = t.value; render(); }
  else if (a === 'heure' && t.value) { db.reglages.heure = t.value; save(); render(); }
  else if (a === 'duree') { db.reglages.duree = Math.max(15, Math.min(240, parseInt(t.value) || 75)); save(); }
  else if (a === 'import' && t.files[0]) {
    t.files[0].text().then(txt => {
      const d = JSON.parse(txt);
      if (!Array.isArray(d.sessions)) throw new Error();
      const sp = db.spotify; localStorage.setItem(KEY, JSON.stringify(d)); db = load(); db.spotify = Object.assign(db.spotify, sp); save(); render(); toast('Sauvegarde importée');
    }).catch(() => toast('Fichier invalide'));
  }
});
document.addEventListener('input', ev => { if (ev.target.id === 'rechExo') $('#listeExos').innerHTML = listeExos(ev.target.value); });

// ============================================================
//  Démarrage
// ============================================================
if (db.encours) state.tab = 'seance';
render();
SP.callback();
if (SP.connecte()) SP.maj();
setInterval(() => { if (document.visibilityState === 'visible' && SP.connecte()) SP.maj(); }, 5000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { SP.maj(); render(); } });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
}
