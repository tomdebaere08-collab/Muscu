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
  d.ia = d.ia || {};
  d.sante = d.sante || {};
  d.chat = d.chat || { msgs: [], contexte: null };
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
const STATUTS = { fatigue: ['Fatigué', '#c98bff'], recup: ['En récupération', '#7c3aed'], pret: ['Prêt', '#34303d'] };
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
    C('spark', '#b46cff', 'Bienvenue !', "Lance ta première séance. Commence léger : la technique d'abord, les charges ensuite. L'app ajustera tes charges automatiquement à chaque séance.");
    C('music', '#1ed760', 'Ta musique', 'Connecte Spotify dans Réglages pour piloter tes playlists sans quitter ta séance.');
    C('food', '#6ee7b7', 'Protéines', `Vise ${prot} de protéines par jour, réparties sur 3–4 repas.`);
    return res;
  }
  const deb = debutSemaine(now), fin = deb + 7 * DAY;
  const n = f.filter(s => s.date >= deb).length, reste = obj - n;
  if (reste <= 0) C('check', '#6ee7b7', 'Objectif hebdo atteint 🎉', `${n} séances cette semaine. Profite du repos : c'est pendant la récupération que le muscle se construit.`);
  else {
    const jr = Math.ceil((fin - now) / DAY);
    C('target', '#b46cff', `${n}/${obj} cette semaine`, reste > Math.ceil(jr / 2)
      ? `Il te reste ${reste} séance(s) pour ${jr} jour(s). Si tu dois enchaîner deux jours, alterne haut et bas du corps.`
      : `Il te reste ${reste} séance(s) cette semaine pour atteindre ton objectif de ${obj}.`);
  }
  const last = f[f.length - 1], h = (now - last.date) / 3600000;
  if (h < 20) C('moon', '#c98bff', 'Récupération', `Séance faite il y a moins de 24 h. Dors 7–9 h et vise ${prot} de protéines aujourd'hui.`);
  else if (h > 120) C('back', '#f5c84b', `${Math.floor(h / 24)} jours sans séance`, 'Reprends sans forcer : garde les mêmes charges que la dernière fois, ou baisse de 10 % si la pause a dépassé 2 semaines.');

  if (f.filter(s => now - s.date < 7 * DAY).length >= 2) {
    const v = seriesParMuscle(7, now);
    const faibles = ['pectoraux', 'dos', 'epaules', 'quadriceps', 'ischios', 'fessiers'].filter(m => (v[m] || 0) < 6);
    const eleves = M.filter(m => (v[m] || 0) > 22);
    if (faibles.length) C('chart', '#8b9cff', 'Volume faible', `Moins de 6 séries cette semaine pour : ${faibles.map(m => MUSCLES[m]).join(', ')}. Ajoute 2–3 séries sur ces muscles.`);
    if (eleves.length) C('alert', '#ff5a6e', 'Volume élevé', `Plus de 22 séries en 7 jours pour : ${eleves.map(m => MUSCLES[m]).join(', ')}. Attention au surmenage.`);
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
  if (meilleur && meilleur.g > 0.01) C('trend', '#6ee7b7', 'Meilleure progression', `${meilleur.nom} : +${Math.round(meilleur.g * 100)} % de force estimée sur le dernier mois. Continue comme ça !`);
  if (stag.length) C('pause', '#f5c84b', 'Stagnation', `Pas de progrès sur 3 séances : ${stag.slice(0, 3).join(', ')}. Essaie une autre fourchette de reps, dors plus ou fais une décharge.`);
  if (f.filter(s => now - s.date < 42 * DAY).length >= obj * 6 - 1)
    C('battery', '#c98bff', 'Semaine de décharge', "6 semaines d'entraînement régulier ! Une semaine à −40 % de volume (moins de séries, mêmes charges) relance la progression.");
  const P = db.poids.slice().sort((a, b) => a.d - b.d), ref = P.find(p => now - p.d < 30 * DAY);
  if (P.length >= 2 && ref && ref !== P[P.length - 1]) {
    const diff = P[P.length - 1].kg - ref.kg;
    C('scale', '#7dd3fc', `Poids : ${diff >= 0 ? '+' : '−'}${kg(Math.abs(diff))} kg en 30 j`,
      Math.abs(diff) < 0.3 ? 'Poids stable. Pour prendre du muscle, un léger surplus (+0,25 à 0,5 kg/mois) aide.'
        : diff > 0 ? 'Prise de poids : si tes charges montent aussi, c\'est du bon. Au-delà de 1 kg/mois, c\'est surtout du gras.'
          : 'Perte de poids : garde des charges lourdes et beaucoup de protéines pour conserver ton muscle.');
  }
  return res;
}

// ============================================================
//  Carte anatomique (SVG, repère 200 × 440 ; on dessine la moitié gauche puis on la retourne)
// ============================================================
const BASE = '#34303d';
const OUT = 'M100,48 C96,48 93,50 92,54 L91,60 C85,64 75,67 66,70 C57,73 52,82 52,96 C51,112 50,130 52,148 C48,168 45,190 44,212 C42,222 39,234 40,246 C42,252 47,251 49,246 C51,236 54,224 56,212 C60,192 64,172 66,154 C67,140 68,124 69,110 C71,132 73,158 72,188 C67,210 64,240 66,270 C67,288 69,300 70,312 C66,340 69,372 77,400 C74,408 73,416 78,420 L90,420 C92,413 90,405 88,398 C90,370 92,340 90,312 C93,290 96,262 98,234 L100,228 Z';
const rr = (x, y, w, h, r = 2.5) => `M${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} L${x + r},${y + h} Q${x},${y + h} ${x},${y + h - r} L${x},${y + r} Q${x},${y} ${x + r},${y} Z`;
const AVB = ['M56,150 C51,166 48,186 47,206 L53,208 C55,190 59,170 63,153 Z', 'M64,153 C62,172 59,192 56,208 L60,208 C63,190 66,170 66,156 Z'];
const ANAT = {
  face: [
    ['trapezes', 'M92,58 C88,63 78,67 68,70 C74,73 82,72 90,68 C93,66 95,62 95,58 Z'],
    ['epaules', 'M67,71 C58,74 53,84 53,98 C56,104 60,104 63,100 C66,92 70,84 76,78 C74,74 71,72 67,71 Z'],
    ['pectoraux', 'M99,74 C92,72 83,73 77,78 C71,85 68,96 70,106 C78,114 92,115 99,110 Z'],
    ['biceps', 'M62,104 C57,114 55,128 57,142 C60,147 64,146 66,141 C68,128 68,114 66,104 Z'],
    ['avantBras', AVB[0]], ['avantBras', AVB[1]],
    ['abdos', rr(89, 117, 10, 15)], ['abdos', rr(89, 134, 10, 15)], ['abdos', rr(89, 151, 10, 16)],
    ['abdos', 'M89,169 L99,169 L99,199 C95,198 91,192 89,186 Z'],
    ['abdos', 'M71,110 C74,126 76,144 77,160 C78,172 81,184 85,193 L87,189 C86,170 86,142 86,118 C82,114 76,112 71,110 Z'],
    ['quadriceps', 'M71,214 C65,240 65,268 70,292 C73,297 77,296 79,290 C78,264 78,238 80,215 Z'],
    ['quadriceps', 'M81,214 C79,240 79,266 81,290 C85,295 88,293 89,287 C90,262 90,236 88,216 Z'],
    ['quadriceps', 'M90,262 C89,276 88,288 89,298 C93,301 96,297 96,290 C96,280 95,270 92,261 Z'],
    ['quadriceps', 'M89,216 C93,230 96,244 97,256 C98,244 98,232 98,226 Z'],
    ['mollets', 'M74,312 C70,334 72,360 78,392 L82,392 C80,362 80,336 80,314 Z'],
    ['mollets', 'M83,313 C89,330 91,350 88,372 L86,372 C84,350 82,330 82,314 Z'],
  ],
  dos: [
    ['trapezes', 'M100,50 C97,58 90,64 70,70 C80,76 90,92 100,124 Z'],
    ['epaules', 'M68,71 C59,74 53,84 53,98 C56,104 60,104 63,100 C66,92 70,84 74,77 C72,74 70,72 68,71 Z'],
    ['dos', 'M75,80 C71,89 70,99 73,107 C81,104 89,99 94,93 C88,87 81,82 75,80 Z'],
    ['dos', 'M72,110 C72,130 76,150 84,168 C87,172 90,172 91,168 C91,156 93,146 97,138 C94,126 86,115 72,110 Z'],
    ['triceps', 'M61,103 C55,115 54,129 56,144 C60,148 64,147 66,141 C68,127 68,113 66,104 Z'],
    ['avantBras', AVB[0]], ['avantBras', AVB[1]],
    ['lombaires', 'M93,146 C91,160 90,178 92,196 L100,198 L100,130 C98,136 95,140 93,146 Z'],
    ['fessiers', 'M72,199 C67,212 71,232 85,238 C93,241 99,237 100,231 L100,202 C90,197 80,197 72,199 Z'],
    ['ischios', 'M71,244 C67,262 69,284 75,300 L83,300 C81,280 81,262 83,244 Z'],
    ['ischios', 'M85,244 C85,264 85,282 87,300 L94,300 C96,282 97,262 96,244 Z'],
    ['mollets', 'M72,312 C66,330 68,352 77,366 C81,362 83,350 83,330 C83,320 80,313 72,312 Z'],
    ['mollets', 'M85,312 C83,330 83,350 85,364 C93,354 95,334 91,316 Z'],
  ],
};
// Fibres décoratives pour le relief
const FIB = {
  face: ['M98,82 C90,82 82,86 76,92', 'M98,94 C90,96 82,99 73,101', 'M62,79 C60,87 59,94 58,100', 'M73,124 L80,128', 'M75,140 L82,143', 'M76,156 L84,158', 'M61,118 C60,126 60,134 61,140', 'M75,240 C74,256 74,272 76,286', 'M85,236 C84,252 84,268 85,284', 'M76,330 C76,346 77,362 79,380'],
  dos: ['M93,70 C91,80 92,92 96,106', 'M60,80 C59,88 58,95 58,100', 'M80,122 C84,136 87,150 89,162', 'M78,92 L89,97', 'M60,116 C60,126 60,134 61,142', 'M78,206 C82,218 88,228 96,232', 'M76,326 C75,338 76,350 78,360', 'M89,326 C89,338 89,348 88,358'],
};
let svgId = 0;
function corpsSVG(face, couleurs, label, interactif = true) {
  const id = 'gl' + (svgId++);
  const zones = ANAT[face ? 'face' : 'dos'];
  const half = zones.map(([m, d]) => {
    const c = couleurs[m] || BASE, lit = c !== BASE;
    return `<path d="${d}" fill="${c}" class="mz${lit ? ' lit' : ''}${state.muscle === m ? ' sel' : ''}" ${lit ? `filter="url(#${id})"` : ''} ${interactif ? `data-a="muscle" data-v="${m}"` : ''}/>`;
  }).join('') + FIB[face ? 'face' : 'dos'].map(d => `<path d="${d}" class="fib"/>`).join('');
  return `<div><svg viewBox="30 4 140 422" role="img" aria-label="${label}">
  <defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4" result="b"/><feColorMatrix in="b" type="matrix" values="0 0 0 0 .66  0 0 0 0 .33  0 0 0 0 .97  0 0 0 .9 0" result="c"/><feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <g class="sil"><ellipse cx="100" cy="28" rx="15" ry="19"/><path d="${OUT}"/><path d="${OUT}" transform="matrix(-1 0 0 1 200 0)"/></g>
  <g>${half}</g><g transform="matrix(-1 0 0 1 200 0)">${half}</g></svg><div class="lab">${label}</div></div>`;
}
function couleursCorps(mode) {
  const c = {};
  if (mode === 'series') {
    const v = seriesParMuscle();
    M.forEach(m => { const n = v[m] || 0; c[m] = n ? `rgba(176,108,255,${(0.35 + 0.65 * Math.min(1, n / 16)).toFixed(2)})` : BASE; });
  } else {
    const f = fatigue();
    M.forEach(m => c[m] = STATUTS[statut(f[m] || 0)][1]);
  }
  return c;
}
const corps = (mode, c) => { c = c || couleursCorps(mode); return `<div class="bodies">${corpsSVG(true, c, 'Face')}${corpsSVG(false, c, 'Dos')}</div>`; };
const legende = () => `<div class="legend">${Object.values(STATUTS).map(([l, c]) => `<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>`;

// Icônes (trait) pour les conseils
const IC = {
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  food: '<path d="M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 2-3 5-3 8h4V3zM18 11v10"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  back: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
  scale: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 9a5 5 0 0 1 8 0l-3 3"/>',
};
const icone = (n, col) => `<svg viewBox="0 0 24 24" stroke="${col}">${IC[n] || IC.spark}</svg>`;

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
//  Coach IA (Claude, appelé directement depuis le téléphone avec ta clé API)
// ============================================================
const SDK_URL = 'https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.8.0/+esm';
let Anthropic = null;
async function chargerSDK() { if (!Anthropic) Anthropic = (await import(SDK_URL)).default; return Anthropic; }
const SYSTEME = `Tu es le coach de musculation personnel intégré à l'app « Muscu ». Tu parles français et tu tutoies l'utilisateur, avec un ton direct, bienveillant et motivant.
Appuie-toi d'abord sur ses données d'entraînement (fournies plus bas) pour donner des conseils concrets et chiffrés : charges en kg, séries × répétitions, temps de repos, jours de repos.
Logique de l'app, à respecter : double progression. On garde une charge jusqu'à réussir le haut de la fourchette de répétitions sur toutes les séries, puis on ajoute l'incrément de l'exercice. Deux séances de suite sous le bas de la fourchette → décharge de 10 %. 10 à 20 séries par muscle et par semaine. Si tu proposes autre chose, explique pourquoi.
Les « suggestions de l'app » dans les données sont calculées automatiquement : tu peux les confirmer ou les ajuster si l'historique le justifie.
Sécurité : en cas de douleur articulaire, de blessure ou de symptôme inhabituel, conseille de réduire la charge et de consulter un professionnel de santé. Pas de conseils médicaux ni de dopage.
Format : l'écran est celui d'un téléphone. Réponds en 3 à 10 lignes, avec des listes à puces « - » si utile et **gras** pour les chiffres clés. Pas de tableaux ni de titres. Si une donnée manque, dis-le et propose une estimation prudente.`;
function contexteIA() {
  const r = db.reglages, f = finies(), now = Date.now();
  const P = db.poids.slice().sort((a, b) => a.d - b.d);
  const jours = r.jours.map(j => ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'][j]).join(', ');
  let t = `Date du jour : ${fmtDate(now, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.\n`;
  t += `Programme : ${r.n} séances/semaine (${PROGS[r.n].map(p => p.nom).join(', ')}), jours prévus : ${jours}, à ${r.heure}, ${r.duree} min.\n`;
  t += P.length ? `Poids corporel : ${kg(P[P.length - 1].kg)} kg (${P.length > 1 ? `${kg(P[0].kg)} kg le ${fmtDate(P[0].d, { day: 'numeric', month: 'short' })}` : 'une seule mesure'}).\n` : 'Poids corporel : inconnu.\n';
  t += `Séances terminées : ${f.length} au total, ${f.filter(s => now - s.date < 28 * DAY).length} sur les 4 dernières semaines, ${f.filter(s => s.date >= debutSemaine()).length} cette semaine.\n`;
  t += `Prochaine séance prévue : ${prochaine().nom}.\n\nHistorique par exercice (3 dernières séances, charge×reps) et suggestion de l'app :\n`;
  const ids = [...new Set([...f.flatMap(s => s.ex.map(e => e.id)), ...PROGS[r.n].flatMap(p => p.ex.map(x => x[0]))])].filter(id => EX[id]);
  ids.forEach(id => {
    const ex = EX[id], h = historique(id).slice(-3), sug = suggestion(ex);
    t += `- ${ex.nom} (objectif ${ex.min}-${ex.max} reps, +${kg(ex.inc)} kg) : ${h.length ? h.map(x => `${fmtDate(x.date, { day: 'numeric', month: 'short' })} ${resume(x.e)}`).join(' | ') : 'jamais fait'} → suggestion : ${sug.p ? kg(sug.p) + ' kg × ' + sug.r : sug.r + ' reps'}\n`;
  });
  const v = seriesParMuscle(), fa = fatigue();
  t += `\nSéries par muscle sur 7 jours : ${M.map(m => `${MUSCLES[m]} ${kg(v[m] || 0)}`).join(', ')}.\n`;
  t += `État de récupération : ${M.map(m => `${MUSCLES[m]} ${STATUTS[statut(fa[m] || 0)][0].toLowerCase()}`).join(', ')}.\n`;
  if (db.encours) t += `\nSéance en cours : ${db.encours.nom} — ${db.encours.ex.map(e => `${EX[e.id].nom} ${resume(e) || 'pas encore commencé'}`).join(' | ')}.\n`;
  return t;
}
const IA = { busy: false };
function texteBloc(content) { return typeof content === 'string' ? content : content.filter(b => b.type === 'text').map(b => b.text).join(''); }
async function demanderCoach(question) {
  question = question.trim();
  if (!question || IA.busy) return;
  if (!db.ia.key) { toast('Ajoute ta clé API dans Réglages › Coach IA'); return; }
  const chat = db.chat;
  if (!chat.msgs.length || !chat.contexte) chat.contexte = contexteIA();
  chat.msgs.push({ role: 'user', content: question });
  IA.busy = true; IA.texte = ''; save();
  if (state.tab !== 'coach') { state.tab = 'coach'; state.detail = null; }
  render(); scrollChat();
  try {
    const A = await chargerSDK();
    const client = new A({ apiKey: db.ia.key, dangerouslyAllowBrowser: true });
    const stream = client.beta.messages.stream({
      model: 'claude-opus-5-5',
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium' },
      system: [{ type: 'text', text: SYSTEME }, { type: 'text', text: 'Données d\'entraînement de l\'utilisateur :\n' + chat.contexte }],
      messages: chat.msgs.map(m => ({ role: m.role, content: m.content })),
    });
    stream.on('text', d => { IA.texte += d; majBulle(); });
    const fin = await stream.finalMessage();
    if (fin.stop_reason === 'refusal') {
      chat.msgs.pop();
      toast('Le coach ne peut pas répondre à cette question. Reformule-la.');
    } else {
      chat.msgs.push({ role: 'assistant', content: fin.content }); // renvoyé tel quel aux tours suivants
      if (fin.stop_reason === 'max_tokens') toast('Réponse coupée : pose une question plus précise');
    }
  } catch (e) {
    chat.msgs.pop();
    const A = Anthropic;
    let msg = 'Le coach est indisponible. Réessaie.';
    if (A && e instanceof A.AuthenticationError) msg = 'Clé API invalide : vérifie-la dans Réglages › Coach IA.';
    else if (A && e instanceof A.PermissionDeniedError) msg = "Ta clé API n'a pas accès à ce modèle.";
    else if (A && e instanceof A.RateLimitError) msg = 'Trop de demandes, attends une minute.';
    else if (A && e instanceof A.APIConnectionError) msg = 'Pas de connexion internet.';
    else if (A && e instanceof A.APIError && e.status === 402) msg = 'Crédit API épuisé : recharge ton compte Anthropic.';
    else if (A && e instanceof A.APIError) msg = `Erreur ${e.status} : ${e.message}`;
    else if (!A) msg = 'Impossible de charger le coach (connexion ?).';
    toast(msg);
  }
  IA.busy = false; IA.texte = ''; save(); if (state.tab === 'coach') { render(); scrollChat(); }
}
function mdLite(t) {
  return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split('\n').map(l => /^\s*[-•]\s+/.test(l) ? `<div class="li">${l.replace(/^\s*[-•]\s+/, '')}</div>` : l ? `<div>${l}</div>` : '<div class="gap"></div>').join('');
}
function majBulle() { const el = $('#bulleLive'); if (el) { el.innerHTML = IA.texte ? mdLite(IA.texte) : '<span class="dots"><i></i><i></i><i></i></span>'; scrollChat(); } }
function scrollChat() { requestAnimationFrame(() => window.scrollTo(0, document.body.scrollHeight)); }

// ============================================================
//  Apple Santé (via l'app Raccourcis : une web app ne peut pas lire Santé directement)
// ============================================================
const RACC_ECRIRE = 'Muscu Poids', RACC_LIRE = 'Muscu Lire Poids';
function lancerRaccourci(nom, texte) {
  location.href = 'shortcuts://run-shortcut?name=' + encodeURIComponent(nom) + (texte != null ? '&input=text&text=' + encodeURIComponent(texte) : '');
}
async function collerPoidsSante() {
  let txt = '';
  try { txt = await navigator.clipboard.readText(); } catch (e) { toast("Autorise le collage, puis réessaie"); return; }
  const m = String(txt).replace(',', '.').match(/\d+(\.\d+)?/), x = m ? parseFloat(m[0]) : NaN;
  if (!(x > 25 && x < 300)) { toast('Aucun poids trouvé : lance d\'abord le raccourci « ' + RACC_LIRE + ' »'); return; }
  const dernier = db.poids.slice().sort((a, b) => b.d - a.d)[0];
  if (dernier && dernier.kg === x && Date.now() - dernier.d < DAY) toast(`Déjà à jour : ${kg(x)} kg`);
  else { db.poids.push({ d: Date.now(), kg: x, src: 'sante' }); toast(`Poids importé depuis Santé : ${kg(x)} kg`); }
  state.collerSante = false; save(); render();
}

// ============================================================
//  Interface
// ============================================================
const state = { tab: 'apercu', corps: 'fatigue', exo: null, finRepos: null, detail: null, spOuvrir: false };
const TABS = [
  ['apercu', 'Aperçu', '<path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/>'],
  ['corps', 'Corps', '<circle cx="12" cy="4.5" r="2.5"/><path d="M5 8h14v2.5h-4.5V21H12v-6h-0v6H9.5V10.5H5z"/>'],
  ['coach', 'Coach', '<path d="M12 3C6.5 3 2 6.8 2 11.5c0 2.4 1.2 4.6 3.1 6.1L4 21l4.2-2c1.2.4 2.5.6 3.8.6 5.5 0 10-3.8 10-8.5S17.5 3 12 3zm-3.5 9.8a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm3.5 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm3.5 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z"/>'],
  ['musique', 'Musique', '<path d="M9 3v11.6A3.5 3.5 0 1 0 11 18V8h7V3z"/>'],
  ['progres', 'Progrès', '<path d="M3 20h18v-2H3zm2-4 4-5 4 3 6-8 1.6 1.2-7.2 9.6-4-3-3 3.8z"/>'],
  ['reglages', 'Réglages', '<path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7 7 0 0 0-1.7-1L15 3h-4l-.4 2.9a7 7 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1L11 21h4l.4-2.9c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>'],
];

function render() {
  const app = $('#app');
  if (db.encours && state.tab === 'seance') app.innerHTML = vueSeance();
  else if (state.detail) app.innerHTML = vueDetail();
  else app.innerHTML = ({ apercu: vueApercu, corps: vueCorps, coach: vueCoach, musique: vueMusique, progres: vueProgres, reglages: vueReglages }[state.tab] || vueApercu)();
  $('#nav').innerHTML = TABS.map(([id, l, p]) => `<button data-a="tab" data-v="${id}" class="${state.tab === id ? 'on' : ''}"><svg viewBox="0 0 24 24">${p}</svg>${l}</button>`).join('');
  renderMini(); renderRepos();
}

// ---------- Aperçu ----------
function anneau(n, obj) {
  const r = 26, c = 2 * Math.PI * r, f = Math.min(1, n / obj);
  return `<svg class="ring" viewBox="0 0 64 64"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c98bff"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>
  <circle cx="32" cy="32" r="${r}" fill="none" stroke="#272431" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="url(#rg)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/>
  <text x="32" y="37" text-anchor="middle" fill="#f4f2f8" font-size="15" font-weight="800">${n}/${obj}</text></svg>`;
}
function vueApercu() {
  const p = prochaine(), enc = db.encours, f = finies();
  const deb = debutSemaine(), faitesSem = f.filter(s => s.date >= deb).length;
  const hr = new Date().getHours(), salut = hr < 5 ? 'Bonne nuit' : hr < 18 ? 'Bonjour' : 'Bonsoir';
  let h = `<div class="hello">${salut} · ${fmtDate(Date.now())}</div><h1>Prêt à t'entraîner ?</h1>
  <div class="card hero"><div class="row" style="align-items:flex-start"><div class="sp"><div class="kicker">${enc ? 'SÉANCE EN COURS' : 'PROCHAINE SÉANCE'}</div>
  <div class="big">${esc(enc ? enc.nom : p.nom)}</div>${enc ? '' : `<div class="small mute">${p.ex.length} exercices · ${p.ex.reduce((a, x) => a + x[1], 0)} séries · ~${db.reglages.duree} min</div>`}</div>${prochainCreneau()}</div>
  <div class="list" style="margin:12px 0 16px">`;
  if (!enc) h += p.ex.map(([id, n]) => { const ex = EX[id], s = suggestion(ex); return `<div class="row"><span class="sp">${ex.nom}</span><span class="mute small" style="font-variant-numeric:tabular-nums">${n} × ${s.r}${s.p ? ' · ' + kg(s.p) + ' kg' : ''}</span></div>`; }).join('');
  h += `</div><button class="btn" data-a="${enc ? 'reprendre' : 'demarrer'}">${ICO.play}${enc ? 'Reprendre la séance' : 'Commencer la séance'}</button>
  ${enc ? '' : `<div class="row" style="gap:10px;margin-top:10px"><button class="btn sec" data-a="choisirSeance">Autre séance</button><button class="btn sec" style="margin:0" data-a="cible">Séance ciblée</button></div>`}</div>`;
  h += `<div class="card"><div class="row">${anneau(faitesSem, db.reglages.n)}<div class="sp"><div class="b">Objectif de la semaine</div><div class="small mute">${faitesSem >= db.reglages.n ? 'Atteint, bravo !' : `Encore ${db.reglages.n - faitesSem} séance(s)`}</div></div></div><div class="week">`;
  for (let i = 0; i < 7; i++) {
    const d = new Date(deb + i * DAY + 3600000), fait = f.some(s => new Date(s.date).toDateString() === d.toDateString());
    const plan = db.reglages.jours.includes(d.getDay()), auj = d.toDateString() === new Date().toDateString();
    h += `<div><div class="small mute">${'LMMJVSD'[i]}</div><div class="dot ${fait ? 'done' : plan ? 'plan' : ''}">${fait ? '✓' : d.getDate()}</div>${auj ? '<div class="today"></div>' : ''}</div>`;
  }
  h += `</div></div><div class="card"><div class="row"><b class="sp">Récupération musculaire</b><button class="badge" data-a="tab" data-v="corps">Détails ›</button></div><div style="margin:12px 0">${corps('fatigue')}</div>${legende()}</div><h2>CONSEILS DU COACH</h2>`;
  h += conseils().map(c => `<div class="card tip"><div class="ic" style="background:${c.col}1f">${icone(c.ic, c.col)}</div><div><div class="b">${esc(c.titre)}</div><div class="mute small">${esc(c.texte)}</div></div></div>`).join('');
  return h;
}
function prochainCreneau() {
  const r = db.reglages, [hh, mm] = r.heure.split(':').map(Number), now = new Date();
  for (let i = 0; i < 8; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, hh, mm);
    if (r.jours.includes(d.getDay()) && d > now) return `<div class="badge" style="text-transform:capitalize">${fmtDate(d, { weekday: 'short' })} ${fmtHeure(d)}</div>`;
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
    <div class="sug"><span>💡</span><span class="sp">${esc(sug.msg)}</span></div><button class="pill" style="margin-top:8px;font-size:13px" data-a="askExo" data-i="${i}">Demander au coach IA</button></div>`;
  });
  h += `<button class="btn sec" data-a="pickExo">+ Ajouter un exercice</button><button class="btn sec" data-a="cibleAjout">+ Ajouter par muscle</button>`;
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
  return `<div class="hello">Anatomie</div><h1>Corps</h1><div class="seg"><button data-a="corpsMode" data-v="fatigue" class="${state.corps === 'fatigue' ? 'on' : ''}">Fatigue</button><button data-a="corpsMode" data-v="series" class="${state.corps === 'series' ? 'on' : ''}">Séries (7 j)</button></div>
  <div class="card">${corps(state.corps)}<div style="margin-top:12px">${state.corps === 'fatigue' ? legende() : '<p class="small mute" style="text-align:center;margin:0">Plus le violet est intense, plus le muscle a reçu de séries cette semaine (objectif : 10–20).</p>'}</div>
  <p class="small mute" style="text-align:center;margin:10px 0 0">Touche un muscle pour voir le détail</p></div>
  <div class="card list">${M.map(m => {
    const st = statut(f[m] || 0);
    return `<div><button class="row" style="width:100%;text-align:left" data-a="muscle" data-v="${m}"><span style="width:10px;height:10px;border-radius:3px;background:${STATUTS[st][1]};outline:1px solid #3a3449"></span><span class="sp">${MUSCLES[m]}</span><span style="text-align:right">${state.corps === 'fatigue' ? STATUTS[st][0] : kg(v[m] || 0) + ' séries'}${d[m] ? `<br><span class="small mute">${relatif(d[m])}</span>` : ''}</span></button></div>`;
  }).join('')}</div>`;
}
function ficheMuscle(m) {
  state.muscle = m; render();
  const f = fatigue()[m] || 0, st = statut(f), v = seriesParMuscle()[m] || 0, d = dernierParMuscle()[m];
  const exs = LIB.filter(e => e.p.includes(m));
  const c = {}; c[m] = '#c98bff';
  modal(`<div class="row"><div class="sp"><div class="kicker">MUSCLE</div><div class="big">${MUSCLES[m]}</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <div class="bodies" style="max-width:260px;margin:12px auto">${corpsSVG(true, c, 'Face', false)}${corpsSVG(false, c, 'Dos', false)}</div>
  <div class="stat3"><div><b style="color:${st === 'pret' ? 'var(--ink)' : STATUTS[st][1]}">${STATUTS[st][0]}</b><span class="small mute">État</span></div><div><b>${kg(v)}</b><span class="small mute">Séries 7 j</span></div><div><b>${d ? relatif(d) : '—'}</b><span class="small mute">Dernière fois</span></div></div>
  <p class="small mute">${v < 10 ? `Pour progresser, vise 10 à 20 séries par semaine sur ce muscle (il en manque ${kg(10 - v)}).` : v > 20 ? 'Volume élevé cette semaine : laisse-le récupérer.' : 'Volume idéal cette semaine.'}</p>
  <h2>EXERCICES</h2><div class="list">${exs.map(e => `<div class="row"><span class="sp">${e.nom}</span><span class="small mute">${e.min}–${e.max} reps</span></div>`).join('')}</div>
  <button class="btn" style="margin-top:14px" data-a="cibleMuscle" data-v="${m}">Créer une séance ${MUSCLES[m].split(' ')[0].toLowerCase()}</button>`);
}
// ---------- Séance ciblée ----------
function modalCible() {
  state.cible = state.cible || [];
  const c = {}; state.cible.forEach(m => c[m] = '#c98bff');
  const face = state.cibleFace !== false;
  const liste = M.filter(m => ANAT[face ? 'face' : 'dos'].some(z => z[0] === m));
  modal(`<div class="row"><div class="sp"><div class="kicker">SÉANCE CIBLÉE</div><div class="big">Muscles visés</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <div class="seg" style="margin-top:14px"><button data-a="cibleFace" data-v="1" class="${face ? 'on' : ''}">Face avant</button><button data-a="cibleFace" data-v="0" class="${face ? '' : 'on'}">Face arrière</button></div>
  <div class="row" style="align-items:flex-start;gap:14px"><div class="chips" style="flex:1.2;flex-direction:column;align-items:flex-start">${liste.map(m => `<button class="chip ${state.cible.includes(m) ? 'on' : ''}" data-a="cibleToggle" data-v="${m}"><i>✓</i>${MUSCLES[m].replace(' (grand dorsal)', '')}</button>`).join('')}</div>
  <div style="flex:1;max-width:170px">${corpsSVG(face, c, face ? 'Face' : 'Dos', false)}</div></div>
  <button class="btn" style="margin-top:16px;${state.cible.length ? '' : 'opacity:.45'}" data-a="cibleGo">Créer la séance (${state.cible.length} muscle${state.cible.length > 1 ? 's' : ''})</button>`);
}
function seanceCiblee(muscles) {
  const parM = muscles.length > 3 ? 1 : 2, ex = [], vus = new Set();
  muscles.forEach(m => {
    LIB.filter(e => e.p[0] === m || (e.p.includes(m) && !LIB.some(x => x.p[0] === m)))
      .sort((a, b) => b.poly - a.poly).filter(e => !vus.has(e.id)).slice(0, parM)
      .forEach(e => { vus.add(e.id); ex.push([e.id, 3]); });
  });
  const nom = muscles.length <= 2 ? muscles.map(m => MUSCLES[m].replace(' (grand dorsal)', '')).join(' + ') : 'Séance ciblée';
  fermerModal(); state.cible = []; creerSeance({ nom, ex });
}
function relatif(t) {
  const j = Math.floor((debutJour(Date.now()) - debutJour(t)) / DAY);
  return j === 0 ? "aujourd'hui" : j === 1 ? 'hier' : `il y a ${j} jours`;
}
const debutJour = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

// ---------- Coach IA ----------
const QUESTIONS = ['Quelles charges pour ma prochaine séance ?', 'Analyse ma semaine', 'Je stagne, que faire ?', 'Comment progresser plus vite ?', 'Combien de protéines par jour ?'];
function vueCoach() {
  let h = `<div class="hello">Intelligence artificielle</div><div class="row"><h1 class="sp">Coach IA</h1>${db.chat.msgs.length ? '<button class="pill" data-a="chatReset">Nouvelle conversation</button>' : ''}</div>`;
  if (!db.ia.key) return h + `<div class="card hero"><div class="kicker">ACTIVER LE COACH</div><p style="margin:6px 0 12px">Pose tes questions sur tes charges, ta progression ou ta récupération. Le coach connaît tout ton historique.</p><button class="btn" data-a="tab" data-v="reglages">Configurer (2 min)</button></div>`;
  const msgs = db.chat.msgs;
  if (!msgs.length && !IA.busy) h += `<div class="card hero"><div class="kicker">TON COACH PERSONNEL</div><p style="margin:6px 0 0">Il voit tes séances, tes charges, ta fatigue musculaire et ton poids. Demande-lui par exemple :</p></div>`;
  h += '<div class="chat">' + msgs.map(m => m.role === 'user' ? `<div class="bul moi">${esc(m.content)}</div>` : `<div class="bul ia">${mdLite(texteBloc(m.content))}</div>`).join('');
  if (IA.busy) h += `<div class="bul ia" id="bulleLive">${IA.texte ? mdLite(IA.texte) : '<span class="dots"><i></i><i></i><i></i></span>'}</div>`;
  h += '</div>';
  if (!IA.busy) h += `<div class="chips" style="margin:6px 0 12px">${QUESTIONS.map(q => `<button class="chip" style="padding:8px 12px" data-a="chatQ" data-v="${esc(q)}">${esc(q)}</button>`).join('')}</div>`;
  h += `<form class="ask" data-a="noop"><input type="text" id="chatIn" placeholder="Pose ta question au coach…" autocomplete="off" enterkeyhint="send" ${IA.busy ? 'disabled' : ''}><button class="send" data-a="chatSend" aria-label="Envoyer" ${IA.busy ? 'disabled' : ''}><svg viewBox="0 0 24 24"><path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg></button></form>
  <p class="small mute" style="text-align:center">Conseils générés par IA, vérifie-les et écoute ton corps.</p>`;
  return h;
}

// ---------- Musique ----------
function vueMusique() {
  let h = '<div class="hello">Spotify</div><h1>Musique</h1>';
  if (!SP.c.clientId || !SP.connecte()) {
    return h + `<div class="card"><b>Connecte ton Spotify</b><p class="mute small">Pilote ta musique (lecture, pause, morceau suivant, playlists) sans quitter ta séance. Nécessite Spotify Premium.</p>
    ${SP.c.clientId ? '<button class="btn sp" data-a="spLogin">Se connecter à Spotify</button>' : '<p class="small">Configure d\'abord ton Client ID dans <b>Réglages › Spotify</b> (5 min, une seule fois).</p><button class="btn sec" data-a="tab" data-v="reglages">Aller aux réglages</button>'}</div>`;
  }
  h += `<div class="card" id="now"></div><h2>TES PLAYLISTS</h2><div class="card" id="pls">`;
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
  let h = '<div class="hello">Statistiques</div><h1>Progrès</h1>';
  if (!f.length) h += '<div class="card mute">Termine ta première séance pour voir ta progression.</div>';
  else {
    const ids = [...new Set(f.flatMap(s => s.ex.map(e => e.id)))].filter(id => EX[id]);
    if (!ids.includes(state.exo)) state.exo = ids[0];
    const hh = historique(state.exo), vals = hh.map(x => best1rm(x.e)), rec = Math.max(0, ...vals);
    h += `<div class="card"><select data-a="exo" aria-label="Exercice">${ids.map(id => `<option value="${id}" ${id === state.exo ? 'selected' : ''}>${EX[id].nom}</option>`).join('')}</select>
    <div style="margin-top:12px">${chart([{ col: '#b46cff', pts: hh.map(x => ({ x: x.date, y: best1rm(x.e) })) }, { col: '#7dd3fc', dash: 1, pts: hh.map(x => ({ x: x.date, y: chargeMax(x.e) })) }])}</div>
    <div class="legend"><span><i style="background:#b46cff"></i>1RM estimé</span><span><i style="background:#7dd3fc"></i>Charge max</span></div>
    <div class="stat3"><div><b>${kg(rec)} kg</b><span class="small mute">Record 1RM</span></div><div><b>${kg(Math.max(0, ...hh.map(x => chargeMax(x.e))))} kg</b><span class="small mute">Charge max</span></div><div><b>${vals[0] ? '+' + Math.round((rec - vals[0]) / vals[0] * 100) + ' %' : '—'}</b><span class="small mute">Progrès</span></div></div>
    ${hh.length ? `<p class="small mute">Dernière séance : ${resume(hh[hh.length - 1].e)}</p>` : ''}</div>`;
    // volume hebdo
    const sem = []; const d0 = debutSemaine();
    for (let k = 7; k >= 0; k--) { const a = d0 - k * 7 * DAY; sem.push({ a, t: f.filter(s => s.date >= a && s.date < a + 7 * DAY).reduce((x, s) => x + tonnage(s), 0) / 1000 }); }
    const mx = Math.max(1, ...sem.map(s => s.t));
    h += `<h2>VOLUME HEBDO (TONNES)</h2><div class="card"><div style="display:flex;align-items:flex-end;gap:6px;height:120px">${sem.map(s => `<div style="flex:1;text-align:center"><div class="small mute">${s.t ? kg(s.t) : ''}</div><div style="height:${Math.max(2, s.t / mx * 90)}px;background:var(--grad);border-radius:6px 6px 0 0"></div></div>`).join('')}</div>
    <div style="display:flex;gap:6px">${sem.map(s => `<div class="small mute" style="flex:1;text-align:center;font-size:10px">${new Date(s.a).getDate()}/${new Date(s.a).getMonth() + 1}</div>`).join('')}</div></div>`;
    h += `<h2>RECORDS PERSONNELS</h2><div class="card list">${ids.map(id => {
      const x = historique(id), b = x.reduce((m, y) => best1rm(y.e) > (m ? best1rm(m.e) : 0) ? y : m, null);
      return `<div class="row"><div class="sp">${EX[id].nom}${b ? `<div class="small mute">${fmtDate(b.date, { day: 'numeric', month: 'short', year: 'numeric' })}</div>` : ''}</div><div style="text-align:right"><b>${kg(Math.max(0, ...x.map(y => chargeMax(y.e))))} kg</b><div class="small mute">1RM ≈ ${kg(b ? best1rm(b.e) : 0)} kg</div></div></div>`;
    }).join('')}</div>`;
    h += `<h2>HISTORIQUE</h2><div class="card list">${f.slice().reverse().map(s => `<div><button class="row" style="width:100%;text-align:left" data-a="detail" data-v="${s.id}"><div class="sp"><div class="b">${esc(s.nom)}</div><div class="small mute">${fmtDate(s.date)} · ${nbSeries(s)} séries · ${Math.round((s.duree || 0) / 60000)} min</div></div><span class="mute">›</span></button></div>`).join('')}</div>`;
  }
  const P = db.poids.slice().sort((a, b) => a.d - b.d);
  h += `<h2>POIDS CORPOREL</h2><div class="card">${chart([{ col: '#7dd3fc', pts: P.map(p => ({ x: p.d, y: p.kg })) }], 150)}
  <div class="row" style="margin-top:10px"><input type="text" inputmode="decimal" placeholder="Ton poids (kg)" id="poidsIn" aria-label="Poids en kg"><button class="pill on" data-a="ajoutPoids" style="min-height:44px">Ajouter</button></div>
  ${P.length ? `<p class="small mute">Actuel : ${kg(P[P.length - 1].kg)} kg${P[P.length - 1].src === 'sante' ? ' · depuis Santé' : ''}</p>` : ''}
  <div class="row" style="margin-top:10px"><button class="btn sec" data-a="santeLire" style="min-height:46px">❤️ Importer depuis Santé</button></div>
  ${state.collerSante ? '<button class="btn" style="margin-top:10px" data-a="santeColler">Coller le poids de Santé</button>' : ''}</div>`;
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
  return `<div class="hello">Préférences</div><h1>Réglages</h1>
  <h2>PROGRAMME</h2><div class="card"><div class="seg"><button data-a="prog" data-v="3" class="${r.n === 3 ? 'on' : ''}">3 séances</button><button data-a="prog" data-v="4" class="${r.n === 4 ? 'on' : ''}">4 séances</button></div>
  <p class="small mute" style="margin-top:0">${r.n === 3 ? 'Full body 3×/semaine : chaque muscle est travaillé 3 fois. Idéal pour progresser vite avec un emploi du temps chargé.' : 'Haut / Bas 4×/semaine : plus de volume par séance, chaque muscle est travaillé 2 fois par semaine.'}</p>
  ${PROGS[r.n].map(p => `<details><summary>${p.nom}</summary><div class="list small">${p.ex.map(([id, n]) => `<div class="row"><span class="sp">${EX[id].nom}</span><span class="mute">${n} × ${EX[id].min}–${EX[id].max}</span></div>`).join('')}</div></details>`).join('')}</div>
  <h2>JOURS ET HORAIRE</h2><div class="card"><div class="row" style="justify-content:space-between">${[1, 2, 3, 4, 5, 6, 0].map((j, k) => `<button class="pill ${r.jours.includes(j) ? 'on' : ''}" style="width:40px;padding:0;height:40px" data-a="jour" data-v="${j}">${'LMMJVSD'[k]}</button>`).join('')}</div>
  ${r.jours.length !== r.n ? `<p class="small" style="color:var(--yel)">⚠️ ${r.jours.length} jour(s) choisi(s) pour ${r.n} séances</p>` : ''}
  <div class="row" style="margin-top:12px"><label class="sp" for="heure">Heure</label><input type="time" id="heure" value="${r.heure}" data-a="heure" style="width:130px"></div>
  <div class="row" style="margin-top:10px"><label class="sp" for="duree">Durée (min)</label><input type="number" id="duree" value="${r.duree}" data-a="duree" style="width:130px" inputmode="numeric"></div></div>
  <h2>CALENDRIER IPHONE</h2><div class="card"><p class="small mute" style="margin-top:0">Crée un fichier avec tes séances des 4 prochaines semaines (rappel 30 min avant). iPhone propose alors de toutes les ajouter à ton Calendrier.</p>
  <button class="btn" data-a="ics">📅 Ajouter au Calendrier</button></div>
  <h2>SPOTIFY</h2><div class="card">${SP.connecte() ? `<p style="margin-top:0">✅ Connecté</p><button class="btn red" data-a="spLogout">Déconnecter Spotify</button>` : `
  <ol class="small">
    <li>Va sur <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a> et connecte-toi avec ton compte Spotify.</li>
    <li>« Create app » : nom <b>Muscu</b>, description au choix, coche <b>Web API</b>.</li>
    <li>Dans « Redirect URIs », colle exactement :<br><code>${esc(SP.redirect)}</code> <button class="pill" data-a="copierRedirect" style="min-height:30px;padding:4px 10px">Copier</button></li>
    <li>Enregistre, ouvre « Settings » et copie le <b>Client ID</b> ici :</li>
  </ol>
  <input type="text" id="clientId" placeholder="Client ID" value="${esc(SP.c.clientId || '')}" autocomplete="off" autocapitalize="off" spellcheck="false">
  <button class="btn sp" data-a="spSaveLogin" style="margin-top:10px">Enregistrer et se connecter</button>`}</div>
  <h2>COACH IA</h2><div class="card">${db.ia.key ? `<p style="margin-top:0">✅ Coach activé <span class="small mute">(clé …${esc(db.ia.key.slice(-4))})</span></p><button class="btn red" data-a="iaKeyDel">Retirer la clé</button>` : `
  <p class="small mute" style="margin-top:0">Le coach utilise Claude d'Anthropic avec ta propre clé API (paiement à l'usage, quelques centimes par question).</p>
  <ol class="small"><li>Crée un compte sur <a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a> et ajoute un peu de crédit (Billing).</li><li>Va dans « API Keys » › « Create Key », puis copie la clé.</li><li>Colle-la ici :</li></ol>
  <input type="text" id="iaKey" placeholder="sk-ant-…" autocomplete="off" autocapitalize="off" spellcheck="false">
  <button class="btn" style="margin-top:10px" data-a="iaKeySave">Activer le coach</button>
  <p class="small mute">La clé reste uniquement sur ce téléphone et n'est envoyée qu'à Anthropic. Fixe une limite de dépenses dans la console par sécurité.</p>`}</div>
  <h2>APPLE SANTÉ</h2><div class="card"><p class="small mute" style="margin-top:0">Une web app ne peut pas accéder directement à Santé : on passe par l'app <b>Raccourcis</b> d'Apple. Crée ces 2 raccourcis une seule fois :</p>
  <details><summary>1. « ${RACC_LIRE} » (Santé → Muscu)</summary><ol class="small">
  <li>Ouvre <b>Raccourcis</b> › <b>+</b>, renomme-le exactement <code>${RACC_LIRE}</code>.</li>
  <li>Ajoute l'action <b>Rechercher des échantillons de santé</b> : type <b>Poids</b>, trier par <b>Date de début</b>, <b>Plus récent en premier</b>, limite <b>1</b>.</li>
  <li>Ajoute l'action <b>Copier dans le presse-papiers</b>.</li>
  <li>Dans Muscu : Progrès › <b>Importer depuis Santé</b>, reviens dans l'app et touche <b>Coller le poids de Santé</b>.</li></ol></details>
  <details><summary>2. « ${RACC_ECRIRE} » (Muscu → Santé)</summary><ol class="small">
  <li>Nouveau raccourci nommé exactement <code>${RACC_ECRIRE}</code>.</li>
  <li>Ajoute <b>Obtenir les nombres de l'entrée</b>, avec « Entrée du raccourci ».</li>
  <li>Ajoute <b>Enregistrer un échantillon de santé</b> : type <b>Poids</b>, valeur = <b>Nombres</b>, unité <b>kg</b>.</li>
  <li>Active l'option ci-dessous : chaque poids saisi dans Muscu sera ajouté à Santé.</li></ol></details>
  <label class="row" style="margin-top:12px"><span class="sp">Envoyer mes pesées vers Santé</span><input type="checkbox" data-a="santeExport" ${db.sante.export ? 'checked' : ''} style="width:24px;height:24px;accent-color:#a855f7"></label></div>
  <h2>SAUVEGARDE</h2><div class="card"><p class="small mute" style="margin-top:0">Tes données restent sur ton téléphone. Fais une sauvegarde de temps en temps.</p>
  <button class="btn sec" data-a="export">Exporter mes données</button><label class="btn sec" style="margin-top:10px">Importer une sauvegarde<input type="file" accept="application/json,.json" data-a="import" hidden></label></div>
  <h2>LE COACH</h2><div class="card small mute">Reste sur une charge jusqu'à faire le haut de la fourchette de reps sur toutes les séries, puis augmente. Deux séances ratées de suite → décharge de 10 %.</div>`;
}

// ---------- Modales ----------
function modal(html) { $('#modal').innerHTML = `<div class="modal" data-a="fermerModal"><div class="sheet">${html}</div></div>`; }
function fermerModal() { $('#modal').innerHTML = ''; if (state.muscle) { state.muscle = null; render(); } }
function ajouterCible(ms) { const avant = db.encours.ex.length; ms.forEach(m => { const e = LIB.filter(x => x.p[0] === m).sort((a, b) => b.poly - a.poly).find(x => !db.encours.ex.some(y => y.id === x.id)); if (e) ajouterExo(e.id); }); state.cible = []; save(); fermerModal(); state.tab = 'seance'; render(); toast(`${db.encours.ex.length - avant} exercice(s) ajouté(s)`); }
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
    case 'muscle': ficheMuscle(v); break;
    case 'cible': state.cibleAjout = false; modalCible(); break;
    case 'cibleAjout': state.cibleAjout = true; modalCible(); break;
    case 'cibleFace': state.cibleFace = v === '1'; modalCible(); break;
    case 'cibleToggle': state.cible = state.cible.includes(v) ? state.cible.filter(x => x !== v) : [...state.cible, v]; modalCible(); break;
    case 'cibleMuscle': state.cible = [v]; state.cibleAjout = !!db.encours; fermerModal(); state.muscle = null;
      if (db.encours) { ajouterCible([v]); } else seanceCiblee([v]); break;
    case 'cibleGo': if (!state.cible.length) break; if (state.cibleAjout && db.encours) ajouterCible(state.cible); else seanceCiblee(state.cible); break;
    case 'detail': state.detail = v; render(); window.scrollTo(0, 0); break;
    case 'fermerDetail': state.detail = null; render(); break;
    case 'supprSeance': modalConfirm('Supprimer cette séance ?', 'Supprimer', () => { db.sessions = db.sessions.filter(s => s.id !== v); state.detail = null; save(); render(); }); break;
    case 'ajoutPoids': {
      const x = parseFloat(String($('#poidsIn').value).replace(',', '.'));
      if (!(x > 25 && x < 300)) { toast('Entre un poids valide'); break; }
      db.poids.push({ d: Date.now(), kg: x }); save(); render(); toast('Poids enregistré');
      if (db.sante.export) lancerRaccourci(RACC_ECRIRE, kg(x)); break;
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
      const txt = JSON.stringify({ ...db, spotify: { clientId: db.spotify.clientId }, ia: {} }, null, 1);
      const url = URL.createObjectURL(new Blob([txt], { type: 'application/json' }));
      const l = document.createElement('a'); l.href = url; l.download = `muscu-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(l); l.click(); l.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000); break;
    }
    case 'chatSend': ev.preventDefault(); { const inp = $('#chatIn'); const q = inp.value; inp.value = ''; demanderCoach(q); } break;
    case 'chatQ': demanderCoach(v); break;
    case 'chatReset': db.chat = { msgs: [], contexte: null }; save(); render(); break;
    case 'askExo': { const e = db.encours.ex[i], ex = EX[e.id]; demanderCoach(`Pour ${ex.nom} aujourd'hui (séance en cours : ${resume(e) === '—' ? 'rien de validé' : resume(e)}), quelle charge et combien de reps je dois viser ? Explique en 3 lignes.`); break; }
    case 'iaKeySave': { const k = $('#iaKey').value.trim(); if (!/^sk-ant-/.test(k)) { toast('La clé doit commencer par sk-ant-'); break; } db.ia.key = k; save(); render(); toast('Coach IA activé 🤖'); chargerSDK().catch(() => { }); break; }
    case 'iaKeyDel': modalConfirm('Retirer la clé API du téléphone ?', 'Retirer', () => { delete db.ia.key; save(); render(); }); break;
    case 'santeLire': state.collerSante = true; render(); lancerRaccourci(RACC_LIRE); break;
    case 'santeColler': collerPoidsSante(); break;
    case 'confirmOk': fermerModal(); if (confirmCb) confirmCb(); confirmCb = null; break;
    case 'fermerModal': fermerModal(); break;
  }
});
document.addEventListener('change', ev => {
  const t = ev.target, a = t.dataset.a;
  if (a === 'poids') { const x = parseFloat(String(t.value).replace(',', '.')); db.encours.ex[+t.dataset.i].sets[+t.dataset.j].p = x >= 0 ? x : 0; save(); }
  else if (a === 'exo') { state.exo = t.value; render(); }
  else if (a === 'santeExport') { db.sante.export = t.checked; save(); }
  else if (a === 'heure' && t.value) { db.reglages.heure = t.value; save(); render(); }
  else if (a === 'duree') { db.reglages.duree = Math.max(15, Math.min(240, parseInt(t.value) || 75)); save(); }
  else if (a === 'import' && t.files[0]) {
    t.files[0].text().then(txt => {
      const d = JSON.parse(txt);
      if (!Array.isArray(d.sessions)) throw new Error();
      const sp = db.spotify, ia = db.ia; localStorage.setItem(KEY, JSON.stringify(d)); db = load(); db.spotify = Object.assign(db.spotify, sp); db.ia = ia; save(); render(); toast('Sauvegarde importée');
    }).catch(() => toast('Fichier invalide'));
  }
});
document.addEventListener('submit', ev => { ev.preventDefault(); if (ev.target.classList.contains('ask')) { const inp = $('#chatIn'); const q = inp.value; inp.value = ''; demanderCoach(q); } });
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
