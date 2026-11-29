'use strict';
{
const VERSION = '28 (mémoire du coach)';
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
  ['dc_halteres', 'Développé couché haltères', ['pectoraux'], ['triceps', 'epaules'], 8, 12, 2, 1],
  ['goblet_squat', 'Goblet squat', ['quadriceps', 'fessiers'], ['abdos'], 8, 15, 2, 1],
  ['sdt_halteres', 'Soulevé de terre roumain haltères', ['ischios', 'fessiers'], ['lombaires'], 8, 12, 2, 1],
  ['ext_triceps_haltere', 'Extension triceps haltère', ['triceps'], [], 10, 15, 1, 0],
  ['oiseau', 'Oiseau haltères', ['epaules', 'trapezes'], [], 12, 15, 1, 0],
  ['ecarte_halteres', 'Écarté haltères', ['pectoraux'], [], 10, 15, 1, 0],
  ['crunch_sol', 'Crunch au sol', ['abdos'], [], 12, 25, 0, 0],
  ['mollets_halteres', 'Mollets haltères', ['mollets'], [], 12, 20, 2, 0],
  ['chest_press', 'Chest press (machine)', ['pectoraux'], ['triceps', 'epaules'], 8, 12, 5, 1],
  ['pec_deck', 'Pec deck / butterfly', ['pectoraux'], [], 10, 15, 2.5, 0],
  ['shoulder_press_machine', 'Shoulder press (machine)', ['epaules'], ['triceps'], 8, 12, 2.5, 1],
  ['tractions_assistees', 'Tractions assistées (machine)', ['dos', 'biceps'], [], 6, 12, 5, 1],
  ['abducteurs', 'Abducteurs (machine)', ['fessiers'], [], 12, 20, 5, 0],
  ['adducteurs', 'Adducteurs (machine)', ['quadriceps'], [], 12, 20, 5, 0],
  ['crunch_machine', 'Crunch (machine)', ['abdos'], [], 10, 15, 2.5, 0],
  ['pullover_poulie', 'Pull-over à la poulie haute', ['dos'], ['triceps'], 10, 15, 2.5, 0],
  ['tirage_haut_unilateral', 'Tirage vertical unilatéral (poulie haute)', ['dos', 'biceps'], [], 10, 12, 2.5, 1],
  ['curl_poulie_haute', 'Curl biceps à la poulie haute', ['biceps'], [], 10, 15, 2.5, 0],
  ['ecarte_poulie_haute', 'Écarté unilatéral poulie haute', ['pectoraux'], [], 12, 15, 2.5, 0],
  ['dc_incline_barre', 'Développé incliné à la barre', ['pectoraux', 'epaules'], ['triceps'], 6, 10, 2.5, 1],
  ['rowing_pendlay', 'Rowing barre buste penché (au sol)', ['dos'], ['biceps', 'lombaires'], 6, 10, 2.5, 1],
  ['leg_curl_haltere', 'Leg curl allongé à l\'haltère', ['ischios'], [], 10, 15, 1, 0],
  ['curl_incline', 'Curl incliné aux haltères', ['biceps'], [], 8, 12, 1, 0],
  ['curl_concentre', 'Curl concentré', ['biceps'], [], 10, 12, 1, 0],
  ['step_up', 'Montées sur banc avec haltères', ['quadriceps', 'fessiers'], [], 8, 12, 2, 0],
  ['releve_jambes_sol', 'Relevé de jambes au sol', ['abdos'], [], 10, 20, 0, 0],
  ['crunch_bicyclette', 'Crunch bicyclette', ['abdos'], [], 16, 30, 0, 0],
  ['dc_serre', 'Développé couché prise serrée', ['triceps', 'pectoraux'], ['epaules'], 6, 10, 2.5, 1],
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
// Séances dédiées à une partie du corps
const SEANCES_MUSCLE = [
  { id: 'pecs', nom: 'Pecs', ic: '🫁', m: ['pectoraux'], ex: [['dc_barre', 4], ['dc_incline_halteres', 3], ['dips', 3], ['ecarte_poulie', 3], ['pompes', 2]] },
  { id: 'dos', nom: 'Dos', ic: '🪽', m: ['dos', 'trapezes'], ex: [['tractions', 4], ['rowing_barre', 4], ['tirage_vertical', 3], ['rowing_haltere', 3], ['pullover_poulie', 3], ['face_pull', 2]] },
  { id: 'biceps', nom: 'Biceps', ic: '💪', m: ['biceps', 'avantBras'], ex: [['curl_barre', 4], ['curl_incline', 3], ['curl_marteau', 3], ['curl_poulie_haute', 3], ['curl_concentre', 2]] },
  { id: 'triceps', nom: 'Triceps', ic: '🔱', m: ['triceps'], ex: [['dc_serre', 4], ['barre_front', 3], ['ext_triceps_poulie', 3], ['ext_triceps_haltere', 3], ['dips', 2]] },
  { id: 'jambes', nom: 'Jambes', ic: '🦵', m: ['quadriceps', 'ischios', 'fessiers', 'mollets'], ex: [['squat', 4], ['sdt_roumain', 3], ['presse', 3], ['fentes_bulgares', 3], ['leg_curl', 3], ['mollets_debout', 4]] },
  { id: 'epaules', nom: 'Épaules', ic: '🏔️', m: ['epaules', 'trapezes'], ex: [['dev_militaire', 4], ['elev_laterales', 4], ['dev_halteres_assis', 3], ['face_pull', 3], ['oiseau', 3], ['shrugs', 3]] },
  { id: 'bras', nom: 'Bras complets', ic: '🦾', m: ['biceps', 'triceps', 'avantBras'], ex: [['curl_barre', 3], ['dc_serre', 3], ['curl_incline', 3], ['ext_triceps_poulie', 3], ['curl_marteau', 3], ['ext_triceps_haltere', 3]] },
  { id: 'fessiers', nom: 'Fessiers', ic: '🍑', m: ['fessiers', 'ischios'], ex: [['hip_thrust', 4], ['fentes_bulgares', 3], ['sdt_roumain', 3], ['abducteurs', 3], ['goblet_squat', 3]] },
  { id: 'abdos', nom: 'Abdos', ic: '🧱', m: ['abdos', 'lombaires'], ex: [['crunch_poulie', 3], ['releve_jambes', 3], ['gainage_roue', 3], ['crunch_sol', 3]] },
];
// Séances en binôme (deux groupes par séance)
const SEANCES_BINOMES = [
  { id: 'pecs_triceps', g: 'Classiques', nom: 'Pecs + Triceps', ic: '🫁🔱', m: ['pectoraux', 'triceps'], ex: [['dc_barre', 4], ['dc_incline_halteres', 3], ['ecarte_poulie', 3], ['dc_serre', 3], ['barre_front', 3], ['ext_triceps_poulie', 3]] },
  { id: 'dos_biceps', g: 'Classiques', nom: 'Dos + Biceps', ic: '🪽💪', m: ['dos', 'biceps'], ex: [['tractions', 4], ['rowing_barre', 4], ['tirage_vertical', 3], ['rowing_haltere', 3], ['curl_barre', 3], ['curl_incline', 3]] },
  { id: 'epaules_abdos', g: 'Classiques', nom: 'Épaules + Abdos', ic: '🏔️🧱', m: ['epaules', 'abdos'], ex: [['dev_militaire', 4], ['elev_laterales', 4], ['face_pull', 3], ['oiseau', 3], ['crunch_poulie', 3], ['releve_jambes', 3]] },
  { id: 'jambes_abdos', g: 'Classiques', nom: 'Jambes + Abdos', ic: '🦵🧱', m: ['quadriceps', 'ischios', 'fessiers', 'abdos'], ex: [['squat', 4], ['sdt_roumain', 3], ['presse', 3], ['leg_curl', 3], ['mollets_debout', 3], ['gainage_roue', 3]] },
  { id: 'pecs_dos', g: 'Antagonistes', nom: 'Pecs + Dos', ic: '🫁🪽', m: ['pectoraux', 'dos'], ex: [['dc_barre', 4], ['rowing_barre', 4], ['dc_incline_halteres', 3], ['tirage_vertical', 3], ['ecarte_poulie', 2], ['pullover_poulie', 2]] },
  { id: 'pecs_biceps', g: 'Antagonistes', nom: 'Pecs + Biceps', ic: '🫁💪', m: ['pectoraux', 'biceps'], ex: [['dc_barre', 4], ['dc_incline_halteres', 3], ['ecarte_poulie', 3], ['curl_barre', 3], ['curl_marteau', 3]] },
  { id: 'dos_triceps', g: 'Antagonistes', nom: 'Dos + Triceps', ic: '🪽🔱', m: ['dos', 'triceps'], ex: [['tractions', 4], ['rowing_barre', 3], ['rowing_haltere', 3], ['dc_serre', 3], ['ext_triceps_poulie', 3]] },
  { id: 'biceps_triceps', g: 'Bras et jambes', nom: 'Biceps + Triceps', ic: '💪🔱', m: ['biceps', 'triceps'], ex: [['curl_barre', 3], ['barre_front', 3], ['curl_incline', 3], ['ext_triceps_poulie', 3], ['curl_marteau', 3], ['ext_triceps_haltere', 3]] },
  { id: 'fessiers_ischios', g: 'Bras et jambes', nom: 'Fessiers + Ischios', ic: '🍑🦵', m: ['fessiers', 'ischios'], ex: [['hip_thrust', 4], ['sdt_roumain', 4], ['fentes_bulgares', 3], ['leg_curl', 3], ['abducteurs', 3]] },
  { id: 'quadris_mollets', g: 'Bras et jambes', nom: 'Quadriceps + Mollets', ic: '🦵🦶', m: ['quadriceps', 'mollets'], ex: [['squat', 4], ['presse', 3], ['fentes_bulgares', 3], ['leg_extension', 3], ['mollets_debout', 4]] },
];
const toutesSeances = () => [...SEANCES_BINOMES, ...SEANCES_MUSCLE];
const seanceMuscle = id => { const x = toutesSeances().find(s => s.id === id); return x && { nom: 'Séance ' + x.nom, ex: x.ex }; };
PROGS[5] = [
  { nom: 'Pecs + triceps', ex: [['dc_barre', 4], ['dc_incline_halteres', 3], ['ecarte_poulie', 3], ['dc_serre', 3], ['ext_triceps_poulie', 3]] },
  { nom: 'Dos + biceps', ex: [['tractions', 4], ['rowing_barre', 4], ['tirage_vertical', 3], ['rowing_haltere', 3], ['curl_barre', 3], ['curl_marteau', 3]] },
  { nom: 'Jambes + abdos', ex: [['squat', 4], ['sdt_roumain', 3], ['presse', 3], ['leg_curl', 3], ['mollets_debout', 3], ['gainage_roue', 3]] },
  { nom: 'Épaules + trapèzes', ex: [['dev_militaire', 4], ['elev_laterales', 4], ['dev_halteres_assis', 3], ['oiseau', 3], ['face_pull', 3], ['shrugs', 3]] },
  { nom: 'Biceps + triceps', ex: [['curl_barre', 3], ['barre_front', 3], ['curl_incline', 3], ['ext_triceps_poulie', 3], ['curl_marteau', 3], ['ext_triceps_haltere', 3]] },
];
const JOURS_DEFAUT = { 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5] }; // 0 = dimanche (JS)
const NOM_PROG = { 3: 'Full body 3×/semaine : chaque muscle est travaillé 3 fois. Idéal pour progresser vite avec un emploi du temps chargé.', 4: 'Haut / Bas 4×/semaine : plus de volume par séance, chaque muscle est travaillé 2 fois par semaine.', 5: 'Binômes 5 jours : pecs + triceps, dos + biceps, jambes + abdos, épaules + trapèzes, biceps + triceps. Beaucoup de volume sur chaque muscle.' };

// ============================================================
//  Personnalisation (profil → fourchettes de reps, séries, exercices)
// ============================================================
const OBJECTIFS = {
  muscle: ['Prendre du muscle', 'Hypertrophie : 8–12 reps, beaucoup de volume', '💪'],
  force: ['Gagner en force', 'Charges lourdes : 3–6 reps, repos longs', '🏋️'],
  seche: ['Perdre du gras', 'Garder le muscle, séances denses, repos courts', '🔥'],
  forme: ['Être en forme', 'Énergie, posture et santé au quotidien', '🌿'],
};
const NIVEAUX = { debutant: ['Débutant', 'Moins de 6 mois de muscu'], intermediaire: ['Intermédiaire', '6 mois à 2 ans'], avance: ['Avancé', 'Plus de 2 ans, régulier'] };
const ZONES = { epaules: ['Épaules', ['dev_militaire', 'dips', 'barre_front', 'dc_barre', 'dev_halteres_assis']], coudes: ['Coudes', ['barre_front', 'ext_triceps_poulie', 'dips', 'curl_barre', 'ext_triceps_haltere']], dos: ['Bas du dos', ['souleve_terre', 'rowing_barre', 'sdt_roumain', 'squat', 'sdt_halteres']], genoux: ['Genoux', ['squat', 'fentes_bulgares', 'leg_extension', 'presse', 'goblet_squat']] };
const SUB_MAISON = { dc_barre: 'dc_halteres', squat: 'goblet_squat', rowing_barre: 'rowing_haltere', tirage_vertical: 'tractions', tirage_horizontal: 'rowing_haltere', presse: 'fentes_bulgares', leg_extension: 'goblet_squat', leg_curl: 'sdt_halteres', sdt_roumain: 'sdt_halteres', souleve_terre: 'sdt_halteres', ext_triceps_poulie: 'ext_triceps_haltere', face_pull: 'oiseau', ecarte_poulie: 'ecarte_halteres', crunch_poulie: 'crunch_sol', dips: 'pompes', mollets_debout: 'mollets_halteres', dev_militaire: 'dev_halteres_assis', barre_front: 'ext_triceps_haltere', curl_barre: 'curl_marteau', tirage_horizontal_: '' };
function appliquerProfil() {
  const o = (typeof db !== 'undefined' && db.profil) ? db.profil.objectif : 'muscle';
  for (const e of LIB) {
    e.b = e.b || { min: e.min, max: e.max, repos: e.repos };
    const b = e.b;
    if (o === 'force' && e.poly) { e.min = Math.max(3, b.min - 3); e.max = Math.max(e.min + 2, b.max - 4); e.repos = 180; }
    else if (o === 'seche') { e.min = b.min + 2; e.max = b.max + 3; e.repos = e.poly ? 100 : 60; }
    else if (o === 'forme') { e.min = b.min + 2; e.max = b.max + 2; e.repos = e.poly ? 90 : 60; }
    else { e.min = b.min; e.max = b.max; e.repos = b.repos; }
  }
}
const EQUIP = { halteres: 'Haltères', barre: 'Barre', banc: 'Banc', poulie_haute: 'Poulie haute', poulie_basse: 'Poulie basse', poulie2: 'Double poulie (vis-à-vis)', barre_traction: 'Barre de traction', rack: 'Rack à squat', dips: 'Barres à dips', roue: 'Roue abdo', machine: 'Machines guidées' };
// matériel nécessaire pour chaque exercice (rien = poids du corps)
const EQ_EX = {
  dc_barre: ['barre', 'banc'], dc_halteres: ['halteres', 'banc'], dc_incline_halteres: ['halteres', 'banc'], dc_incline_barre: ['barre', 'banc'], dips: ['dips'], ecarte_poulie: ['poulie2'], ecarte_halteres: ['halteres', 'banc'], ecarte_poulie_haute: ['poulie_haute'],
  tractions: ['barre_traction'], rowing_barre: ['barre'], rowing_pendlay: ['barre'], tirage_vertical: ['poulie_haute'], tirage_haut_unilateral: ['poulie_haute'], pullover_poulie: ['poulie_haute'], rowing_haltere: ['halteres', 'banc'], tirage_horizontal: ['poulie_basse'],
  dev_militaire: ['barre'], dev_halteres_assis: ['halteres', 'banc'], elev_laterales: ['halteres'], face_pull: ['poulie_haute'], oiseau: ['halteres'], shrugs: ['halteres'],
  curl_barre: ['barre'], curl_marteau: ['halteres'], curl_poulie_haute: ['poulie_haute'], ext_triceps_poulie: ['poulie_haute'], ext_triceps_haltere: ['halteres'], barre_front: ['barre', 'banc'],
  squat: ['barre', 'rack'], goblet_squat: ['halteres'], presse: ['machine'], fentes_bulgares: ['halteres', 'banc'], leg_extension: ['machine'], leg_curl: ['machine'],
  sdt_roumain: ['barre'], sdt_halteres: ['halteres'], leg_curl_haltere: ['halteres', 'banc'], step_up: ['halteres', 'banc'], curl_incline: ['halteres', 'banc'], curl_concentre: ['halteres'], dc_serre: ['barre', 'banc'], souleve_terre: ['barre'], hip_thrust: ['barre', 'banc'], mollets_debout: ['machine'], mollets_halteres: ['halteres'],
  crunch_poulie: ['poulie_haute'], releve_jambes: ['barre_traction'], gainage_roue: ['roue'],
  chest_press: ['machine'], pec_deck: ['machine'], shoulder_press_machine: ['machine'], tractions_assistees: ['machine'], abducteurs: ['machine'], adducteurs: ['machine'], crunch_machine: ['machine'],
};
const aLaMaison = () => db.profil.lieu === 'maison';
const faisable = (id, maison = aLaMaison()) => !maison || (EQ_EX[id] || (String(id).startsWith('perso_') ? ['machine'] : [])).every(e => (db.profil.equipMaison || []).includes(e));
const zoneDe = id => Object.entries(ZONES).filter(([z, [, ids]]) => db.profil.zones.includes(z) && ids.includes(id)).map(([, [n]]) => n);
// Séance adaptée au profil : matériel, niveau, muscles prioritaires
function planSeance(prog) {
  const P = db.profil, vus = new Set(), ex = [];
  const remp = db.remplacements || {};
  const items = prog.ex.map(([id, n]) => [remp[id] && EX[remp[id]] ? remp[id] : id, n]);
  items.forEach(([id]) => { if (EX[id] && faisable(id)) vus.add(id); }); // on réserve d'abord ce qui est faisable tel quel
  const FAM = [['sdt_roumain', 'sdt_halteres', 'souleve_terre'], ['squat', 'goblet_squat', 'presse'], ['dc_barre', 'dc_halteres', 'chest_press', 'pompes'], ['dc_incline_halteres', 'dc_incline_barre'], ['rowing_barre', 'rowing_pendlay', 'rowing_haltere', 'tirage_horizontal'],
    ['tractions', 'tirage_vertical', 'tirage_haut_unilateral', 'tractions_assistees'], ['dev_militaire', 'dev_halteres_assis', 'shoulder_press_machine'], ['curl_barre', 'curl_marteau', 'curl_poulie_haute'], ['ext_triceps_poulie', 'ext_triceps_haltere', 'barre_front'],
    ['mollets_debout', 'mollets_halteres'], ['crunch_poulie', 'crunch_machine', 'crunch_sol'], ['leg_curl', 'leg_curl_haltere'], ['ecarte_poulie', 'ecarte_halteres', 'ecarte_poulie_haute', 'pec_deck']];
  const sig = id => (FAM.findIndex(f => f.includes(id)) + 1) || id; // famille de mouvement
  for (let [id, n] of items) {
    if (!EX[id]) continue;
    if (!faisable(id)) { // remplaçant faisable, en évitant de doubler un mouvement déjà prévu
      const pris = new Set([...vus].map(sig));
      const cands = [SUB_MAISON[id], ...alternatives(id, 14).map(e => e.id)].filter(c => c && EX[c] && faisable(c) && !vus.has(c));
      const p0 = EX[id].p[0], meme = c => EX[c].p[0] === p0;
      const memeType = c => meme(c) && EX[c].poly === EX[id].poly;
      const sub = cands.find(c => memeType(c) && !pris.has(sig(c))) || cands.find(memeType) || cands.find(c => meme(c) && !pris.has(sig(c))) || cands.find(meme) || cands.find(c => !pris.has(sig(c))) || cands[0];
      if (!sub) continue;
      id = sub; vus.add(id);
    } else if (ex.some(([x]) => x === id)) continue;
    if (P.niveau === 'debutant') n = Math.max(2, n - 1);
    if (P.niveau === 'avance' && EX[id].p.some(m => P.priorites.includes(m))) n += 1;
    ex.push([id, n]);
  }
  if (prog.ex.length >= 4) {
    let ajouts = 0;
    for (const m of P.priorites) {
      if (ajouts >= 2 || ex.some(([id]) => EX[id].p[0] === m)) continue;
      const cand = LIB.filter(e => e.p[0] === m && !vus.has(e.id) && faisable(e.id)).sort((a, b) => a.poly - b.poly)[0];
      if (cand) { vus.add(cand.id); ex.push([cand.id, 3]); ajouts++; }
    }
  }
  return { nom: prog.nom, ex };
}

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
  d.compo = d.compo || [];
  d.reglages = Object.assign({ n: 3, jours: [1, 3, 5], heure: '18:00', duree: 75 }, d.reglages || {});
  d.spotify = d.spotify || {};
  d.encours = d.encours || null;
  d.ia = d.ia || {};
  d.profil = Object.assign({ prenom: '', objectif: 'muscle', niveau: 'intermediaire', materiel: 'salle', lieu: null, equipMaison: ['halteres', 'poulie_haute', 'barre', 'banc'], priorites: [], zones: [], poidsCible: null, ok: false }, d.profil || {});
  if (!d.profil.lieu) d.profil.lieu = d.profil.materiel === 'maison' ? 'maison' : 'salle';
  d.ui = Object.assign({ fond: 'pluie', intensite: 1, sombre: 0.35, pluieSur: false, theme: 'auto' }, d.ui || {});
  d.veille = Object.assign({ on: true, delai: 60, ouverture: true, fond: 'app', infos: true }, d.veille || {});
  if (d.ui.pluie === false && !d.ui.migre) { d.ui.fond = 'calme'; } d.ui.migre = 1;
  d.sante = d.sante || {};
  d.chat = d.chat || { msgs: [], contexte: null };
  d.coachMem = d.coachMem || [];
  return d;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('Stockage indisponible'); } }
db = load();
(db.exosPerso || []).forEach(e => { if (!EX[e.id]) { const x = Object.assign({ s: [], min: 8, max: 12, inc: 2.5, poly: false, repos: 90 }, e); LIB.push(x); EX[x.id] = x; } });
appliquerProfil();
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

const pas = (ex, v) => Math.max(0, Math.round(v / ex.inc) * ex.inc);
function suggestion(ex) {
  const h = historique(ex.id);
  if (!h.length) return { p: 0, r: ex.min, msg: `Première fois : choisis une charge qui te permet ${ex.min}–${ex.max} reps en gardant 2 reps en réserve.` };
  const last = h[h.length - 1].e, charge = chargeMax(last);
  const travail = faites(last).filter(s => s.p === charge);
  const minR = Math.min(...travail.map(s => s.r));
  if (!ex.inc) return { p: charge, r: minR + 1, msg: `Vise ${minR + 1} reps par série (+1 par rapport à la dernière fois).`, dir: 0 };
  const auto = db.reglages.autoCharge !== false;
  if (travail.every(s => s.r >= ex.max)) {
    const tresFacile = auto && minR >= ex.max + 3, n = charge + ex.inc * (tresFacile ? 2 : 1);
    return { p: n, r: ex.min, dir: 1, msg: tresFacile ? `🚀 Très facile la dernière fois (${minR}+ reps) : monte de 2 paliers, à ${kg(n)} kg.` : `🔥 ${ex.max} reps atteintes partout : monte à ${kg(n)} kg et repars à ${ex.min} reps.` };
  }
  if (minR < ex.min) {
    if (h.length >= 2) {
      const av = h[h.length - 2].e, cav = chargeMax(av);
      if (faites(av).filter(s => s.p === cav).some(s => s.r < ex.min) && cav >= charge) {
        const d = pas(ex, charge * 0.9);
        return { p: d, r: ex.max, dir: -1, msg: `2 séances sous l'objectif : charge baissée à ${kg(d)} kg (−10 %), puis on reprend la progression.` };
      }
    }
    if (auto && minR <= ex.min - 2) {
      const d = Math.min(charge - ex.inc, pas(ex, charge * 0.95));
      return { p: d, r: ex.min, dir: -1, msg: `Trop lourd la dernière fois (${minR} reps au lieu de ${ex.min}) : charge baissée à ${kg(d)} kg pour réussir toutes tes séries.` };
    }
    return { p: charge, r: ex.min, dir: 0, msg: `Garde ${kg(charge)} kg et vise au moins ${ex.min} reps sur chaque série.` };
  }
  const c = Math.min(minR + 1, ex.max);
  return { p: charge, r: c, dir: 0, msg: `Garde ${kg(charge)} kg et ajoute 1 rep (vise ${c}). À ${ex.max} reps partout → +${kg(ex.inc)} kg.` };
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
const STATUTS = { fatigue: ['Fatigué', '#ff6961'], recup: ['En récupération', '#ffd166'], pret: ['Prêt', '#3a3d46'] };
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

function conseilCompo(C) {
  const Cp = compoTriee();
  if (Cp.length >= 2) {
    const a = Cp[Cp.length - 1], b = Cp.filter(c => a.d - c.d > 20 * DAY).pop() || Cp[0], dg = a.gras - b.gras;
    if (Math.abs(dg) >= 1.5) C(dg > 0 ? 'alert' : 'trend', dg > 0 ? '#f5c84b' : '#6ee7b7', `Masse grasse : ${dg > 0 ? '+' : '−'}${kg(Math.abs(dg))} pt`,
      dg > 0 ? `Elle est passée de ${kg(b.gras)} à ${kg(a.gras)} %. Garde des protéines élevées, surveille les calories et ajoute 2 × 20 min de cardio par semaine. Vérifie aussi que la mesure a été faite dans les mêmes conditions.` : `Elle est passée de ${kg(b.gras)} à ${kg(a.gras)} %. Très bon travail, continue comme ça !`);
  }
}
function conseils(now = Date.now()) {
  const res = [], f = finies(), obj = db.reglages.n, pc = poidsActuel();
  const prot = pc ? `${Math.round(pc * 1.6)}–${Math.round(pc * 2.2)} g` : '1,6–2,2 g/kg';
  const C = (ic, col, titre, texte) => res.push({ ic, col, titre, texte });
  if (!f.length) {
    C('spark', '#ffffff', 'Bienvenue !', "Lance ta première séance. Commence léger : la technique d'abord, les charges ensuite. L'app ajustera tes charges automatiquement à chaque séance.");
    C('music', '#1ed760', 'Ta musique', 'Connecte Spotify dans Réglages pour piloter tes playlists sans quitter ta séance.');
    C('food', '#6ee7b7', 'Protéines', `Vise ${prot} de protéines par jour, réparties sur 3–4 repas.`);
    conseilCompo(C);
    return res;
  }
  const deb = debutSemaine(now), fin = deb + 7 * DAY;
  const n = f.filter(s => s.date >= deb).length, reste = obj - n;
  if (reste <= 0) C('check', '#6ee7b7', 'Objectif hebdo atteint 🎉', `${n} séances cette semaine. Profite du repos : c'est pendant la récupération que le muscle se construit.`);
  else {
    const jr = Math.ceil((fin - now) / DAY);
    C('target', '#ffffff', `${n}/${obj} cette semaine`, reste > Math.ceil(jr / 2)
      ? `Il te reste ${reste} séance(s) pour ${jr} jour(s). Si tu dois enchaîner deux jours, alterne haut et bas du corps.`
      : `Il te reste ${reste} séance(s) cette semaine pour atteindre ton objectif de ${obj}.`);
  }
  const last = f[f.length - 1], h = (now - last.date) / 3600000;
  if (h < 20) C('moon', '#9ad0ff', 'Récupération', `Séance faite il y a moins de 24 h. Dors 7–9 h et vise ${prot} de protéines aujourd'hui.`);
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
    C('battery', '#9ad0ff', 'Semaine de décharge', "6 semaines d'entraînement régulier ! Une semaine à −40 % de volume (moins de séries, mêmes charges) relance la progression.");
  conseilCompo(C);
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
let BASE = '#3a3d46';
const clair = () => document.documentElement.dataset.theme === 'light';
const encre = () => clair() ? '#1b1e24' : '#ffffff';
// Silhouette organique (moitié gauche, bras légèrement écartés)
const OUT = 'M100,46 C96,46 92,47 91,48 L90,56 C84,61 76,63 68,65 C57,66 49,76 49,90 C49,100 51,106 53,110 C48,120 44,132 43,146 C37,162 32,184 30,208 C28,214 27,222 28,230 C30,236 36,236 38,230 C40,222 40,214 41,208 C45,190 51,172 55,156 C59,140 63,124 66,108 C69,128 72,150 74,170 C73,180 72,188 70,196 C64,214 62,240 64,268 C65,284 68,296 70,310 C67,338 69,370 76,396 C73,404 72,414 76,420 L88,420 C91,414 90,404 87,396 C90,370 91,342 89,314 C92,290 96,262 98,236 L100,230 Z';
const rr = (x, y, w, h, r = 3) => `M${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} L${x + r},${y + h} Q${x},${y + h} ${x},${y + h - r} L${x},${y + r} Q${x},${y} ${x + r},${y} Z`;
const BRAS = ['M57,104 C51,114 47,128 46,142 C47,148 52,149 55,145 C58,134 61,120 63,108 C62,104 59,102 57,104 Z', 'M52,104 C47,112 44,124 43,138 L46,143 C47,128 51,114 57,104 Z'];
const AVB = ['M45,150 C39,164 34,182 32,206 L37,208 C40,186 45,168 50,153 Z', 'M50,153 C46,170 41,190 38,208 L42,209 C47,190 52,172 55,156 C54,152 52,151 50,153 Z'];
const DELT = 'M68,66 C58,67 51,76 50,90 C50,98 52,104 55,108 C59,100 63,92 68,86 C72,80 76,74 78,70 C75,67 72,66 68,66 Z';
const ANAT = {
  face: [
    ['trapezes', 'M91,47 C91,55 94,61 98,66 L95,67 C91,62 89,55 89,48 Z'],
    ['trapezes', 'M89,55 C84,60 76,63 68,66 C72,70 80,70 88,67 C92,65 93,62 93,60 Z'],
    ['epaules', DELT],
    ['pectoraux', 'M99,68 C92,67 84,68 78,71 C72,78 68,88 67,98 C71,106 80,111 90,111 C95,111 98,109 99,107 Z'],
    ['biceps', BRAS[0]], ['triceps', BRAS[1]],
    ['avantBras', AVB[0]], ['avantBras', AVB[1]],
    ['abdos', 'M70,108 C74,124 77,146 77,166 C78,178 81,188 86,196 L89,190 C88,170 88,144 88,114 C83,111 76,109 70,108 Z'],
    ['abdos', 'M67,103 C69,109 71,117 71,125 L76,123 C75,115 74,109 73,105 Z'],
    ['abdos', rr(90, 113, 9, 15)], ['abdos', rr(90, 130, 9, 15)], ['abdos', rr(90, 147, 9, 16)],
    ['abdos', 'M90,166 L99,166 L99,201 C95,200 92,195 90,189 Z'],
    ['quadriceps', 'M74,190 C70,198 68,206 68,214 L77,212 C78,204 80,198 83,194 Z'],
    ['quadriceps', 'M68,214 C63,238 63,262 68,288 C71,294 75,296 78,292 C77,266 76,240 78,214 C75,211 71,211 68,214 Z'],
    ['quadriceps', 'M79,206 C76,232 77,262 80,288 C83,292 87,291 89,286 C90,260 89,232 86,208 C83,204 81,203 79,206 Z'],
    ['quadriceps', 'M89,256 C88,272 87,286 88,298 C92,302 97,298 97,290 C97,278 95,266 91,256 Z'],
    ['quadriceps', 'M87,208 C91,226 94,242 96,256 C98,244 98,228 98,220 C95,214 91,210 87,208 Z'],
    ['mollets', 'M74,314 C70,336 71,362 77,394 L81,394 C80,364 80,338 80,316 Z'],
    ['mollets', 'M82,314 C88,330 90,350 87,374 L84,376 C83,352 82,332 81,316 Z'],
  ],
  dos: [
    ['trapezes', 'M100,46 C97,54 92,60 70,66 C78,72 86,84 92,100 C95,110 98,120 100,128 Z'],
    ['epaules', DELT],
    ['dos', 'M74,78 C70,86 68,96 70,104 C78,104 86,100 92,96 C88,88 82,82 74,78 Z'],
    ['dos', 'M68,106 C70,126 74,148 82,168 C86,174 90,176 93,172 C93,158 95,146 98,136 C92,124 82,112 68,106 Z'],
    ['triceps', BRAS[0]], ['triceps', BRAS[1]],
    ['avantBras', AVB[0]], ['avantBras', AVB[1]],
    ['lombaires', 'M95,134 C93,150 92,170 93,190 L100,194 L100,130 Z'],
    ['fessiers', 'M72,190 C69,198 69,206 71,212 C78,206 86,200 92,196 C86,192 78,190 72,190 Z'],
    ['fessiers', 'M71,212 C69,226 74,240 86,244 C94,246 99,242 100,236 L100,198 C92,198 80,204 71,212 Z'],
    ['ischios', 'M68,246 C64,264 66,286 72,302 L80,302 C78,282 78,264 81,248 C77,244 72,243 68,246 Z'],
    ['ischios', 'M82,248 C81,268 82,286 84,302 L93,302 C96,284 97,264 96,250 C92,246 86,245 82,248 Z'],
    ['mollets', 'M71,314 C65,332 67,354 76,370 C80,366 82,354 82,334 C82,322 78,315 71,314 Z'],
    ['mollets', 'M84,314 C82,332 82,352 85,368 C93,358 96,336 91,318 C89,314 86,313 84,314 Z'],
    ['mollets', 'M76,371 C77,382 78,392 79,398 L85,398 C85,388 85,378 85,370 C82,374 79,374 76,371 Z'],
  ],
};
// Fibres et reliefs
const FIB = {
  face: ['M98,76 C90,76 82,80 75,86', 'M98,88 C90,90 81,94 71,97', 'M98,99 C92,101 84,104 76,104', 'M61,72 C60,82 59,92 57,102', 'M66,76 C64,84 63,90 62,96',
    'M54,112 C51,122 50,132 50,140', 'M42,166 C39,180 37,192 36,204', 'M72,128 L80,131', 'M74,142 L82,145', 'M76,156 L84,158', 'M78,170 L86,172',
    'M72,230 C71,250 71,270 74,286', 'M83,222 C83,244 83,266 85,284', 'M77,330 C77,348 78,366 79,384', 'M85,326 C86,340 86,352 85,366'],
  dos: ['M92,58 C88,70 88,84 92,96', 'M84,70 C84,80 86,90 90,98', 'M60,72 C60,82 59,92 57,102', 'M76,88 L90,94', 'M76,120 C80,136 84,150 88,164', 'M84,116 C88,130 92,142 94,152',
    'M54,112 C51,122 50,132 50,140', 'M42,166 C39,180 37,192 36,204', 'M76,214 C80,226 88,236 96,240', 'M73,262 C72,276 73,290 75,300', 'M89,262 C89,276 89,290 89,300',
    'M75,328 C74,342 75,354 77,364', 'M89,326 C90,338 90,350 88,362'],
};
let svgId = 0;
function corpsSVG(face, couleurs, label, interactif = true) {
  const id = 'b' + (svgId++), cote = face ? 'face' : 'dos';
  const zones = ANAT[cote];
  const muscles = zones.map(([m, d]) => {
    const c = couleurs[m] || BASE, lit = c !== BASE;
    return `<path d="${d}" fill="${c}" class="mz${lit ? ' lit' : ''}${state.muscle === m ? ' sel' : ''}" ${lit ? `filter="url(#g${id})"` : ''} ${interactif ? `data-a="muscle" data-v="${m}"` : ''}/>`;
  }).join('');
  const relief = zones.map(([, d]) => `<path d="${d}" fill="url(#s${id})" class="shine"/>`).join('') + FIB[cote].map(d => `<path d="${d}" class="fib"/>`).join('');
  const moitie = muscles + relief;
  return `<div><svg viewBox="22 2 156 424" role="img" aria-label="${label}">
  <defs><filter id="g${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.6" result="b"/><feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .85 0" result="c"/><feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="s${id}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
  <radialGradient id="h${id}" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="${clair() ? '#e4e7ec' : '#3d414b'}"/><stop offset="1" stop-color="${clair() ? '#c3c8d0' : '#1d1f25'}"/></radialGradient></defs>
  <g class="sil"><ellipse cx="100" cy="27" rx="14" ry="18" fill="url(#h${id})"/><path d="${OUT}"/><path d="${OUT}" transform="matrix(-1 0 0 1 200 0)"/></g>
  <g>${moitie}</g><g transform="matrix(-1 0 0 1 200 0)">${moitie}</g></svg>${label ? `<div class="lab">${label}</div>` : ''}</div>`;
}
function couleursCorps(mode) {
  const c = {};
  if (mode === 'series') {
    const v = seriesParMuscle();
    M.forEach(m => { const n = v[m] || 0; c[m] = n ? `rgba(${clair() ? '27,30,36' : '255,255,255'},${(0.35 + 0.65 * Math.min(1, n / 16)).toFixed(2)})` : BASE; });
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
const icone = (n, col) => `<svg viewBox="0 0 24 24" stroke="${col === '#ffffff' ? encre() : col}">${IC[n] || IC.spark}</svg>`;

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
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="rgba(128,128,128,.22)"/><text x="${L - 4}" y="${yy + 3}" fill="#8a8f99" font-size="9" text-anchor="end">${Math.round(v)}</text>`;
  }
  g += `<text x="${L}" y="${H - 6}" fill="#8a8f99" font-size="9">${fmtDate(x0, { day: 'numeric', month: 'short' })}</text><text x="${W - R}" y="${H - 6}" fill="#8a8f99" font-size="9" text-anchor="end">${fmtDate(x1, { day: 'numeric', month: 'short' })}</text>`;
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
  return { n: dates.length, txt: ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TMSC//FR', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:TMSC', ...ev, 'END:VCALENDAR'].join('\r\n') };
}

// ============================================================
//  Coach IA (Claude, appelé directement depuis le téléphone avec ta clé API)
// ============================================================
const SDK_URL = 'https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.8.0/+esm';
let Anthropic = null;
async function chargerSDK() { if (!Anthropic) Anthropic = (await import(SDK_URL)).default; return Anthropic; }
const SYSTEME = `Tu es le coach de musculation personnel intégré à l'app « TMSC ». Tu parles français et tu tutoies l'utilisateur, avec un ton direct, bienveillant et motivant.
Appuie-toi d'abord sur ses données d'entraînement (fournies plus bas) pour donner des conseils concrets et chiffrés : charges en kg, séries × répétitions, temps de repos, jours de repos.
Adapte chaque conseil à son profil (objectif, niveau, matériel, muscles prioritaires, zones sensibles) : c'est un coaching personnel, pas générique.
Logique de l'app, à respecter : double progression. On garde une charge jusqu'à réussir le haut de la fourchette de répétitions sur toutes les séries, puis on ajoute l'incrément de l'exercice. Deux séances de suite sous le bas de la fourchette → décharge de 10 %. L'app ajuste aussi automatiquement : +2 paliers si c'était très facile (3 reps au-dessus du haut de fourchette), −5 % si l'utilisateur a raté de 2 reps ou plus, et pendant la séance les séries suivantes montent ou baissent selon la série réalisée. 10 à 20 séries par muscle et par semaine. Si tu proposes autre chose, explique pourquoi.
Les « suggestions de l'app » dans les données sont calculées automatiquement : tu peux les confirmer ou les ajuster si l'historique le justifie.
Sécurité : en cas de douleur articulaire, de blessure ou de symptôme inhabituel, conseille de réduire la charge et de consulter un professionnel de santé. Pas de conseils médicaux ni de dopage.
Format : l'écran est celui d'un téléphone. Réponds en 3 à 10 lignes, avec des listes à puces « - » si utile et **gras** pour les chiffres clés. Pas de tableaux ni de titres. Si une donnée manque, dis-le et propose une estimation prudente.`;
function contexteIA() {
  const r = db.reglages, f = finies(), now = Date.now();
  const P = db.poids.slice().sort((a, b) => a.d - b.d);
  const jours = r.jours.map(j => ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'][j]).join(', ');
  const Pf = db.profil;
  let t = `Profil : ${Pf.prenom || 'prénom inconnu'}${Pf.sexe ? ', ' + Pf.sexe : ''}${Pf.age ? ', ' + Pf.age + ' ans' : ''}${Pf.taille ? ', ' + Pf.taille + ' cm' : ''}, objectif « ${OBJECTIFS[Pf.objectif][0]} », niveau ${NIVEAUX[Pf.niveau][0].toLowerCase()}, entraînement ${Pf.lieu === 'maison' ? `aujourd'hui à la maison (matériel : ${Pf.equipMaison.map(e => EQUIP[e].toLowerCase()).join(', ') || 'poids du corps'})` : 'aujourd\'hui en salle'}${Pf.priorites.length ? `, muscles prioritaires : ${Pf.priorites.map(m => MUSCLES[m]).join(', ')}` : ''}${Pf.zones.length ? `, zones sensibles : ${Pf.zones.map(z => ZONES[z][0]).join(', ')}` : ''}${Pf.poidsCible ? `, poids visé : ${kg(Pf.poidsCible)} kg` : ''}.
`;
  const Rm = Object.entries(db.remplacements || {}).filter(([a, b]) => EX[a] && EX[b]);
  if (Rm.length) t += `Exercices qu'il n'aime pas (ne pas les proposer) : ${Rm.map(([a, b]) => `${EX[a].nom} (remplacé par ${EX[b].nom})`).join(', ')}.
`;
  if (db.coachMem.length) t += `Ce que tu as retenu des conversations précédentes (ta mémoire, à utiliser naturellement sans la réciter) :\n${db.coachMem.map(m => '- ' + m.t).join('\n')}\n`;
  t += `Date du jour : ${fmtDate(now, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.\n`;
  t += `Programme : ${r.n} séances/semaine (${PROGS[r.n].map(p => p.nom).join(', ')}), jours prévus : ${jours}, à ${r.heure}, ${r.duree} min.\n`;
  t += P.length ? `Poids corporel : ${kg(P[P.length - 1].kg)} kg (${P.length > 1 ? `${kg(P[0].kg)} kg le ${fmtDate(P[0].d, { day: 'numeric', month: 'short' })}` : 'une seule mesure'}).\n` : 'Poids corporel : inconnu.\n';
  const Cp = compoTriee();
  if (Cp.length) t += `Composition corporelle (${Cp.length} mesures) : ${Cp.slice(-6).map(c => `${fmtDate(c.d, { day: 'numeric', month: 'short', year: '2-digit' })} gras ${kg(c.gras)} %, muscle ${c.muscle == null ? '?' : kg(c.muscle)} %, eau ${c.eau == null ? '?' : kg(c.eau)} %`).join(' | ')}.
`;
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
  if (!chat.msgs.length || !chat.contexte) { chat.contexte = contexteIA(); chat.systeme = SYSTEME; }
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
      betas: ['server-side-fallback-2026-07-01', 'thinking-binding-controls-2026-08-01'],
      fallbacks: 'default',
      // si l'app a été mise à jour en cours de conversation, l'API ignore l'ancien raisonnement au lieu d'échouer
      thinking: { type: 'adaptive', block_binding: { prefix_mismatch_behavior: 'drop_block' } },
      output_config: { effort: 'medium' },
      system: [{ type: 'text', text: chat.systeme || SYSTEME }, { type: 'text', text: 'Données d\'entraînement de l\'utilisateur :\n' + chat.contexte }],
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
const state = { tab: 'accueil', corps: 'fatigue', exo: null, finRepos: null, detail: null, spOuvrir: false };
const TABS = [
  ['accueil', 'Accueil', '<path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/>'],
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
  else if (state.analyse) app.innerHTML = vueAnalyse();
  else if (state.recettes) app.innerHTML = vueRecettes();
  else if (state.programmes) app.innerHTML = vueProgrammes();
  else app.innerHTML = ({ accueil: vueAccueil, apercu: vueApercu, corps: vueCorps, coach: vueCoach, musique: vueMusique, progres: vueProgres, reglages: vueReglages }[state.tab] || vueApercu)();
  $('#nav').innerHTML = TABS.map(([id, l, p]) => `<button data-a="tab" data-v="${id}" class="${state.tab === id || (id === 'accueil' && (state.tab === 'apercu' || state.tab === 'seance')) ? 'on' : ''}"><svg viewBox="0 0 24 24">${p}</svg>${l}</button>`).join('');
  renderMini(); renderRepos();
}

// ---------- Thème clair / sombre ----------
const mqSombre = matchMedia('(prefers-color-scheme: dark)');
function appliquerTheme(redessiner) {
  const t = db.ui.theme || 'auto', sombre = t === 'sombre' || (t === 'auto' && mqSombre.matches);
  document.documentElement.dataset.theme = sombre ? 'dark' : 'light';
  BASE = sombre ? '#3a3d46' : '#c6cad2'; STATUTS.pret[1] = BASE;
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = sombre ? '#0b0c10' : '#eef1f5';
  if (redessiner) { if (typeof Fond !== 'undefined' && Fond.bg) Fond.appliquer(); render(); }
}
mqSombre.addEventListener && mqSombre.addEventListener('change', () => { if ((db.ui.theme || 'auto') === 'auto') appliquerTheme(true); });

// ---------- Identité TMSC ----------
// Symbole : un « T » dont le pied monte en chevrons, comme des paliers de progression
const GLYPHE = `<rect x="12" y="13" width="40" height="10" rx="2.5"/><path d="M26 23h12v9.5l-6-5-6 5z"/><path d="M26 36.5l6-5 6 5v5.5l-6-5-6 5z"/><path d="M26 46l6-5 6 5v5.5l-6-5-6 5z"/>`;
let logoN = 0;
const LOGO = (t = 40) => { const k = 'lg' + (logoN++); return `<svg class="logo" width="${t}" height="${t}" viewBox="0 0 64 64" role="img" aria-label="TMSC"><defs>
  <linearGradient id="${k}a" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient>
  <linearGradient id="${k}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#fff" stop-opacity=".15"/><stop offset=".7" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>
  <filter id="${k}c" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".35"/></filter></defs>
  <rect width="64" height="64" rx="16" fill="#1c1f26" fill-opacity=".55"/><rect width="64" height="64" rx="16" fill="url(#${k}a)"/><rect x=".6" y=".6" width="62.8" height="62.8" rx="15.4" fill="none" stroke="url(#${k}b)" stroke-width="1.2"/>
  <g fill="#fff" filter="url(#${k}c)">${GLYPHE}</g></svg>`; };
// Nom : lettres géométriques dessinées (grille 20 × 24, épaisseur 5)
const LETTRES = {
  T: 'M0 0h20v5h-7.5v19h-5V5H0z',
  M: 'M0 24V0h5.2L10 8.6 14.8 0H20v24h-5V10.4l-5 8.4-5-8.4V24z',
  S: 'M20 0H4a4 4 0 0 0-4 4v6.5a4 4 0 0 0 4 4h11V19H0v5h16a4 4 0 0 0 4-4v-6.5a4 4 0 0 0-4-4H5V5h15z',
  C: 'M20 0H4a4 4 0 0 0-4 4v16a4 4 0 0 0 4 4h16v-5H5V5h15z',
};
const WORDMARK = (h = 16, coul = encre()) => `<svg class="wordmark" height="${h}" viewBox="0 0 98 24" role="img" aria-label="TMSC"><g fill="${coul}">${['T', 'M', 'S', 'C'].map((l, i) => `<path transform="translate(${i * 26} 0)" d="${LETTRES[l]}"/>`).join('')}</g></svg>`;

// ---------- Écran d'accueil ----------
const CITATIONS = ['La discipline bat la motivation.', 'Une série de plus que la dernière fois.', 'Le progrès, pas la perfection.', 'Tu ne regretteras jamais une séance faite.', 'Petits pas, gros résultats.', 'La régularité construit le physique.', 'Ton seul concurrent, c\'est toi d\'hier.'];
function vueAccueil() {
  const P = db.profil, enc = db.encours, prog = planSeance(prochaine()), cj = conseilDuJour(), st = statsWidget();
  const hr = new Date().getHours(), salut = hr < 5 ? 'Bonne nuit' : hr < 18 ? 'Bonjour' : 'Bonsoir';
  const records30 = donneesWidget().prs.filter(k => k >= cleJ(Date.now() - 30 * DAY)).length;
  const series = prog.ex.reduce((a, x) => a + x[1], 0), cit = CITATIONS[new Date().getDate() % CITATIONS.length];
  const ini = (P.prenom || '?').trim().charAt(0).toUpperCase();
  const pi = SP.connecte() ? infoPiste() : null;
  const r = 15, c = 2 * Math.PI * r, f = Math.min(1, st.sem / st.obj);
  const tuile = (a, v, ic, titre, sous, extra = '') => `<button class="tuile2" data-a="${a}" ${v ? `data-v="${v}"` : ''}><span class="ti">${ic}</span><b>${titre}</b><span class="small mute">${sous}</span>${extra}</button>`;
  return `<div class="acc">
  <header class="acc-top">${LOGO(36)}${WORDMARK(15)}<span class="sp"></span><button class="avatar" data-a="profil" aria-label="Mon profil">${esc(ini)}</button></header>
  <div class="acc-salut"><div class="hello" style="margin:0">${fmtDate(Date.now())}</div><h1 style="margin:4px 0 0">${salut}${P.prenom ? ' ' + esc(P.prenom) : ''}</h1></div>
  <div class="seg lieu" style="margin:0">${[['salle', '🏢 Salle'], ['maison', '🏠 Maison']].map(([v, n]) => `<button data-a="lieu" data-v="${v}" class="${(P.lieu || 'salle') === v ? 'on' : ''}">${n}</button>`).join('')}</div>
  <section class="card acc-hero">
    <div class="kicker">${enc ? 'SÉANCE EN COURS' : db.reglages.jours.includes(new Date().getDay()) && !finies().some(x => new Date(x.date).toDateString() === new Date().toDateString()) ? 'AUJOURD\'HUI' : 'PROCHAINE SÉANCE' + prochainCreneauTexte()}</div>
    <div class="acc-titre">${esc(enc ? enc.nom : prog.nom)}</div>
    <div class="small" style="opacity:.8">${enc ? `${nbSeries(enc)} série(s) validée(s)` : `${prog.ex.length} exercices · ${series} séries · ~${db.reglages.duree} min · ${P.lieu === 'maison' ? '🏠 maison' : '🏢 salle'}`}</div>
    ${enc ? '' : `<div class="small" style="opacity:.75;margin-top:6px">${prog.ex.map(([id]) => esc(EX[id].nom)).join(' · ')}</div>`}
    <p class="acc-conseil">${icone(cj.ic, '#ffffff')}<span><b>${esc(cj.titre)}</b> — ${esc(cj.texte)}</span></p>
    <button class="btn acc-go" data-a="${enc ? 'reprendre' : 'demarrer'}">${ICO.play}${enc ? 'Reprendre la séance' : 'Commencer la séance'}</button>
    ${enc ? '' : `<div class="row" style="gap:8px;margin-top:8px"><button class="btn sec" style="min-height:44px;flex:1" data-a="choisirSeance">Autre séance</button><button class="btn sec" style="min-height:44px;flex:1;margin:0" data-a="cible">Séance ciblée</button></div>`}
  </section>
  <section class="acc-stats">
    <div class="stat"><svg viewBox="0 0 36 36" class="mini-ring"><circle cx="18" cy="18" r="${r}" fill="none" stroke="rgba(128,128,128,.25)" stroke-width="4"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="url(#rg2)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 18 18)"/><defs><linearGradient id="rg2"><stop offset="0" stop-color="${encre()}"/><stop offset="1" stop-color="${clair() ? '#5a606c' : '#cfd6e4'}"/></linearGradient></defs></svg><b>${st.sem}/${st.obj}</b><span>cette semaine</span></div>
    <div class="stat"><b class="gros">${st.serie}</b><span>semaine${st.serie > 1 ? 's' : ''} d'affilée</span></div>
    <div class="stat"><b class="gros">${records30}</b><span>record${records30 > 1 ? 's' : ''} en 30 j</span></div>
  </section>
  <section class="acc-grille">
    ${tuile('tab', 'apercu', '📊', 'Mon suivi', 'Semaine, récupération, conseils')}
    ${tuile('analyse', '', '🧭', 'Mon analyse', 'Situation et plan d\'action')}
    ${tuile('tab', 'coach', '🤖', 'Coach IA', db.ia.key ? 'Pose ta question' : 'À activer')}
    ${tuile('recettes', '', '🥗', 'Recettes', `Menu du jour · ~${besoinsJour().kcal.toLocaleString('fr-FR')} kcal`)}
    ${tuile('programmes', '', '📚', 'Programmes', 'Dos, pecs, bras, jambes…')}
    ${tuile('tab', 'corps', '🫀', 'Mes muscles', 'Récupération et volume')}
    ${tuile('tab', 'musique', '🎵', pi ? esc(pi.titre) : 'Musique', pi ? esc(pi.artiste) : (SP.connecte() ? 'Spotify connecté' : 'Connecter Spotify'))}
  </section>
  <p class="acc-cit">« ${cit} »</p></div>`;
}

// ---------- Conseil du jour (personnel) ----------
function conseilDuJour() {
  const P = db.profil, f = finies(), now = new Date(), jour = now.getDay();
  const prevu = db.reglages.jours.includes(jour), faitAuj = f.some(s => new Date(s.date).toDateString() === now.toDateString());
  const prog = planSeance(prochaine()), fa = fatigue();
  const muscles = [...new Set(prog.ex.flatMap(([id]) => EX[id].p))];
  const fatig = muscles.filter(m => statut(fa[m] || 0) === 'fatigue');
  const pc = poidsActuel(), prot = pc ? `${Math.round(pc * (P.objectif === 'seche' ? 2.2 : 1.8))} g` : '1,8 g/kg';
  // l'objectif chiffré du jour : un exercice où la charge doit monter
  let defi = null;
  for (const [id] of prog.ex) { const sg = suggestion(EX[id]), h = historique(id); if (h.length && sg.p > chargeMax(h[h.length - 1].e)) { defi = `${EX[id].nom} à ${kg(sg.p)} kg`; break; } }
  if (!defi) for (const [id] of prog.ex) { const sg = suggestion(EX[id]); if (historique(id).length) { defi = `${EX[id].nom} : ${sg.r} reps à ${kg(sg.p)} kg`; break; } }
  const repos = {
    muscle: `Jour de repos : c'est là que le muscle se construit. Vise ${prot} de protéines et 8 h de sommeil.`,
    force: 'Jour de repos : 10 min de mobilité (hanches, épaules) t\'aideront à mieux placer tes charges lourdes.',
    seche: `Jour de repos actif : 8 000 à 10  000 pas et ${prot} de protéines pour garder ton muscle.`,
    forme: 'Jour de repos actif : 30 min de marche ou de vélo, et pense à t\'étirer.',
  }[P.objectif];
  if (faitAuj) return { ic: 'check', titre: 'Séance faite, bravo !', texte: `Récupère bien : ${prot} de protéines aujourd'hui et une bonne nuit. ${f.length > 1 ? 'Chaque séance compte.' : 'Première pierre posée !'}` };
  if (!f.length) return { ic: 'spark', titre: 'Ta première séance', texte: `On commence en douceur : ${prog.nom}, charges légères pour apprendre les mouvements. L'app ajustera ensuite tout pour toi.` };
  if (!prevu) return { ic: 'moon', titre: 'Aujourd\'hui : récupération', texte: repos };
  if (fatig.length) return { ic: 'alert', titre: `${prog.nom}, mais doucement`, texte: `Tes ${fatig.map(m => MUSCLES[m].replace(' (grand dorsal)', '').toLowerCase()).join(', ')} ne sont pas encore récupérés. Fais 1 série de moins sur ces muscles, ou décale à demain.` };
  return { ic: 'target', titre: `Aujourd'hui : ${prog.nom}`, texte: `Tout est récupéré, c'est le moment de pousser.${defi ? ` Ton défi : ${defi}.` : ''}` };
}

// ---------- Aperçu ----------
function anneau(n, obj) {
  const r = 26, c = 2 * Math.PI * r, f = Math.min(1, n / obj);
  return `<svg class="ring" viewBox="0 0 64 64"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${encre()}"/><stop offset="1" stop-color="${clair() ? '#5a606c' : '#cfd6e4'}"/></linearGradient></defs>
  <circle cx="32" cy="32" r="${r}" fill="none" stroke="rgba(128,128,128,.25)" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="url(#rg)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/>
  <text x="32" y="37" text-anchor="middle" fill="#f4f2f8" font-size="15" font-weight="800">${n}/${obj}</text></svg>`;
}
function vueApercu() {
  const p = planSeance(prochaine()), enc = db.encours, f = finies();
  const deb = debutSemaine(), faitesSem = f.filter(s => s.date >= deb).length;
  const hr = new Date().getHours(), salut = hr < 5 ? 'Bonne nuit' : hr < 18 ? 'Bonjour' : 'Bonsoir';
  const cj = conseilDuJour(), prenom = db.profil.prenom ? ' ' + esc(db.profil.prenom) : '';
  let h = `<div class="topbar" style="position:static;background:none;padding-bottom:0"><button class="pill" data-a="tab" data-v="accueil">‹ Accueil</button></div><div class="hello">Mon suivi · ${fmtDate(Date.now())}</div><h1>${salut}${prenom}</h1>
  <div class="card tip jour"><div class="ic">${icone(cj.ic, '#ffffff')}</div><div class="sp"><div class="kicker">TON CONSEIL DU JOUR · ${OBJECTIFS[db.profil.objectif][0].toUpperCase()}</div><div class="b" style="margin-top:2px">${esc(cj.titre)}</div><div class="small" style="opacity:.85">${esc(cj.texte)}</div>
  ${db.ia.key ? '<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button class="pill" data-a="iaPrep">✨ Préparer ma séance</button><button class="pill" data-a="iaBilan">📊 Mon bilan</button></div>' : ''}</div></div>
  <div class="card hero"><div class="row" style="align-items:flex-start"><div class="sp"><div class="kicker">${enc ? 'SÉANCE EN COURS' : 'PROCHAINE SÉANCE'}</div>
  <div class="big">${esc(enc ? enc.nom : p.nom)}</div>${enc ? '' : `<div class="small mute">${p.ex.length} exercices · ${p.ex.reduce((a, x) => a + x[1], 0)} séries · ~${db.reglages.duree} min</div>`}</div>${prochainCreneau()}</div>
  <div class="list" style="margin:12px 0 16px">`;
  if (!enc) h += p.ex.map(([id, n]) => { const ex = EX[id], s = suggestion(ex); return `<div class="row"><button class="sp exo-lien" data-a="fiche" data-v="${id}">${esc(ex.nom)}</button><span class="mute small" style="font-variant-numeric:tabular-nums">${n} × ${s.r}${s.p ? ' · ' + kg(s.p) + ' kg' : ''}</span></div>`; }).join('');
  h += `</div><button class="btn" data-a="${enc ? 'reprendre' : 'demarrer'}">${ICO.play}${enc ? 'Reprendre la séance' : 'Commencer la séance'}</button>
  ${enc ? '' : `<div class="row" style="gap:10px;margin-top:10px"><button class="btn sec" data-a="choisirSeance">Autre séance</button><button class="btn sec" style="margin:0" data-a="cible">Séance ciblée</button></div>`}</div>`;
  h += `<button class="card row" style="width:100%;text-align:left;color:inherit;font:inherit" data-a="analyse"><span class="ic" style="width:42px;height:42px;border-radius:14px;display:grid;place-items:center;background:var(--grad);flex:none"><svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></span><span class="sp"><b>Mon analyse complète</b><span class="small mute" style="display:block">${esc(analyse().resume.slice(0, 2).join(' · ') || 'Ta situation et ton plan d\'action')}</span></span><span class="mute">›</span></button>`;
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
function prochainCreneauTexte() {
  const r = db.reglages, [hh, mm] = r.heure.split(':').map(Number), now = new Date();
  for (let i = 1; i < 8; i++) { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, hh, mm); if (r.jours.includes(d.getDay())) return ' · ' + fmtDate(d, { weekday: 'long' }).toUpperCase() + ' ' + fmtHeure(d); }
  return '';
}
function prochainCreneau() {
  const r = db.reglages, [hh, mm] = r.heure.split(':').map(Number), now = new Date();
  for (let i = 0; i < 8; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, hh, mm);
    if (r.jours.includes(d.getDay()) && d > now) return `<div class="badge cap">${fmtDate(d, { weekday: 'short' })} ${fmtHeure(d)}</div>`;
  }
  return '';
}

// ---------- Séance ----------
function creerSeance(prog, brut) {
  if (db.encours) { state.tab = 'seance'; render(); toast('Une séance est déjà en cours : termine-la d\'abord'); return; }
  if (!brut) prog = planSeance(prog);
  db.encours = { id: uid(), nom: prog.nom, date: Date.now(), ex: [], lieu: db.profil.lieu };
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
    h += `<div class="card"><div class="row"><div class="sp"><button class="b exo-lien" data-a="fiche" data-v="${e.id}">${esc(ex.nom)} <span class="vid-badge">${(db.videos || {})[e.id] ? '▶︎ démo' : 'ⓘ'}</span></button>
    <div class="small mute">Objectif ${ex.min}–${ex.max} reps · repos ${Math.floor(ex.repos / 60)} min${ex.repos % 60 ? ' ' + ex.repos % 60 : ''}</div>
    ${prev ? `<div class="small mute">Dernière fois : ${resume(prev)}</div>` : ''}
    ${prev && sug.dir && db.reglages.autoCharge !== false ? `<div class="small" style="margin-top:3px;font-weight:600;color:${sug.dir > 0 ? 'var(--ok)' : 'var(--yel)'}">${sug.dir > 0 ? '↑ Charge augmentée' : '↓ Charge baissée'} aujourd'hui : ${kg(sug.p)} kg (${sug.dir > 0 ? '+' : '−'}${kg(Math.abs(sug.p - chargeMax(prev)))} kg)</div>` : ''}
    ${zoneDe(e.id).length ? `<div class="small" style="color:var(--yel);margin-top:4px">⚠️ Zone sensible (${zoneDe(e.id).join(', ').toLowerCase()}) : échauffe-toi bien, charge modérée, arrête si douleur.</div>` : ''}</div><div class="row" style="gap:6px;flex:none"><button class="pill" data-a="altExo" data-i="${i}" aria-label="Remplacer l'exercice">⇄</button><button class="pill" data-a="supprExo" data-i="${i}" aria-label="Supprimer l'exercice">✕</button></div></div>`;
    e.sets.forEach((st, j) => {
      h += `<div class="set ${st.f ? 'done' : ''}"><span class="n">${j + 1}</span>
      <div class="poids-wrap"><input type="text" inputmode="decimal" value="${st.p ? kg(st.p) : ''}" placeholder="kg" data-a="poids" data-i="${i}" data-j="${j}" aria-label="Charge en kg">${st.auto && !st.f ? `<span class="auto ${st.auto > 0 ? 'up' : 'down'}" title="Ajusté automatiquement">${st.auto > 0 ? '↑' : '↓'}</span>` : ''}</div>
      <div class="reps"><button data-a="reps" data-i="${i}" data-j="${j}" data-v="-1">−</button><span>${st.r} reps</span><button data-a="reps" data-i="${i}" data-j="${j}" data-v="1">+</button></div>
      <button class="chk ${st.f ? 'on' : ''}" data-a="valider" data-i="${i}" data-j="${j}" aria-label="Valider la série">✓</button></div>`;
    });
    h += `<div class="row" style="margin-top:6px"><button class="pill" data-a="ajoutSerie" data-i="${i}">+ Série</button>${e.sets.length > 1 ? `<button class="pill" data-a="retirerSerie" data-i="${i}">− Série</button>` : ''}</div>
    ${e.tip ? `<div class="sug tipSerie" id="tip-${i}">${tipHtml(e.tip)}</div>` : `<div class="sug"><span>🎯</span><span class="sp">${esc(sug.msg)}</span></div>`}<button class="pill" style="margin-top:8px;font-size:13px" data-a="askExo" data-i="${i}">Demander au coach IA</button></div>`;
  });
  h += `<button class="btn sec" data-a="pickExo">+ Ajouter un exercice</button><button class="btn sec" data-a="cibleAjout">+ Ajouter par muscle</button>`;
  return h;
}
function terminer() {
  const s = db.encours;
  s.ex.forEach(e => e.sets = e.sets.filter(x => x.f));
  s.ex = s.ex.filter(e => e.sets.length);
  if (!s.ex.length) { modalConfirm('Aucune série validée. Abandonner la séance ?', 'Abandonner', () => { db.encours = null; save(); state.tab = 'accueil'; render(); }); return; }
  s.duree = Date.now() - s.date;
  db.sessions.push(s); db.encours = null; state.finRepos = null; save();
  state.tab = 'apercu'; render(); window.scrollTo(0, 0);
  toast(`Séance terminée 💪 ${nbSeries(s)} séries · ${kg(tonnage(s) / 1000)} t`);
  if ((db.widget || {}).auto) setTimeout(majWidgets, 1500);
}

// ---------- Corps ----------
function vueCorps() {
  const f = fatigue(), v = seriesParMuscle(), d = dernierParMuscle(), face = state.corpsFace !== false;
  const c = couleursCorps(state.corps);
  const liste = M.filter(m => ANAT[face ? 'face' : 'dos'].some(z => z[0] === m));
  return `<div class="hello">Anatomie</div><h1>Tes muscles</h1>
  <div class="seg"><button data-a="corpsMode" data-v="fatigue" class="${state.corps === 'fatigue' ? 'on' : ''}">Récupération</button><button data-a="corpsMode" data-v="series" class="${state.corps === 'series' ? 'on' : ''}">Volume 7 j</button></div>
  <div class="card corpsCard"><div class="seg mini"><button data-a="corpsFace" data-v="1" class="${face ? 'on' : ''}">Face avant</button><button data-a="corpsFace" data-v="0" class="${face ? '' : 'on'}">Face arrière</button></div>
  <div class="corpsGrid"><div class="chips col">${liste.map(m => {
    const st = statut(f[m] || 0), lit = c[m] !== BASE;
    return `<button class="chip ${lit ? 'on' : ''}" data-a="muscle" data-v="${m}"><i>✓</i><span>${MUSCLES[m].replace(' (grand dorsal)', '')}<span class="small mute" style="display:block;font-weight:500;margin-top:2px">${state.corps === 'fatigue' ? STATUTS[st][0] : kg(v[m] || 0) + ' séries'}</span></span></button>`;
  }).join('')}</div><div class="fig1">${corpsSVG(face, c, '')}</div></div>
  <div style="margin-top:12px">${state.corps === 'fatigue' ? legende() : '<p class="small mute" style="text-align:center;margin:0">Plus le violet est intense, plus le muscle a travaillé cette semaine (objectif : 10–20 séries).</p>'}</div></div>
  <p class="small mute" style="text-align:center">Touche un muscle pour voir sa fiche et lancer une séance dessus.</p>`;
}
function ficheMuscle(m) {
  state.muscle = m; render();
  const f = fatigue()[m] || 0, st = statut(f), v = seriesParMuscle()[m] || 0, d = dernierParMuscle()[m];
  const exs = LIB.filter(e => e.p.includes(m));
  const c = {}; c[m] = encre();
  modal(`<div class="row"><div class="sp"><div class="kicker">MUSCLE</div><div class="big">${MUSCLES[m]}</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <div class="bodies" style="max-width:260px;margin:12px auto">${corpsSVG(true, c, 'Face', false)}${corpsSVG(false, c, 'Dos', false)}</div>
  <div class="stat3"><div><b style="color:${st === 'pret' ? 'var(--ink)' : STATUTS[st][1]}">${STATUTS[st][0]}</b><span class="small mute">État</span></div><div><b>${kg(v)}</b><span class="small mute">Séries 7 j</span></div><div><b>${d ? relatif(d) : '—'}</b><span class="small mute">Dernière fois</span></div></div>
  <p class="small mute">${v < 10 ? `Pour progresser, vise 10 à 20 séries par semaine sur ce muscle (il en manque ${kg(10 - v)}).` : v > 20 ? 'Volume élevé cette semaine : laisse-le récupérer.' : 'Volume idéal cette semaine.'}</p>
  <h2>EXERCICES</h2><div class="list">${exs.map(e => `<div class="row"><button class="sp exo-lien" data-a="fiche" data-v="${e.id}">${esc(e.nom)} ⓘ</button><span class="small mute">${e.min}–${e.max} reps</span></div>`).join('')}</div>
  <button class="btn" style="margin-top:14px" data-a="cibleMuscle" data-v="${m}">Créer une séance ${MUSCLES[m].split(' ')[0].toLowerCase()}</button>`);
}
// ---------- Séance ciblée ----------
function modalCible() {
  state.cible = state.cible || [];
  const c = {}; state.cible.forEach(m => c[m] = encre());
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
  fermerModal(); state.cible = []; creerSeance({ nom, ex }, true);
}
function relatif(t) {
  const j = Math.floor((debutJour(Date.now()) - debutJour(t)) / DAY);
  return j === 0 ? "aujourd'hui" : j === 1 ? 'hier' : `il y a ${j} jours`;
}
const debutJour = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

// ---------- Conseil après chaque série ----------
// Après une série validée : ajuste les séries suivantes (celles que tu n'as pas modifiées à la main)
function ajusterSuite(e, j) {
  const ex = EX[e.id], s = e.sets[j], suite = e.sets.slice(j + 1).filter(x => !x.f && x.p === s.p && !x.manuel);
  if (!suite.length || db.reglages.autoCharge === false) return null;
  if (!ex.inc) { if (s.r >= ex.max + 2) { suite.forEach(x => x.r = Math.max(x.r, s.r)); return { dir: 1, reps: s.r }; } return null; }
  if (!s.p) return null;
  let n = null;
  if (s.r >= ex.max + 2) n = s.p + ex.inc * (s.r >= ex.max + 5 ? 2 : 1);
  else if (s.r < ex.min) n = Math.min(s.p - ex.inc, pas(ex, s.p * (s.r <= ex.min - 3 ? 0.85 : 0.92)));
  if (n == null || n < 0) return null;
  const dir = n > s.p ? 1 : -1;
  suite.forEach(x => { x.p = n; x.auto = dir; if (dir < 0) x.r = ex.min; });
  return { dir, p: n, nb: suite.length };
}
function conseilSerie(i, j) {
  const e = db.encours.ex[i], ex = EX[e.id], s = e.sets[j], suiv = e.sets.slice(j + 1).find(x => !x.f);
  const aj = ajusterSuite(e, j), fait = aj && aj.p != null ? ` ${aj.dir > 0 ? '↑' : '↓'} Réglé automatiquement à ${kg(aj.p)} kg pour ${aj.nb > 1 ? `les ${aj.nb} séries suivantes` : 'la série suivante'}.` : '';
  let txt;
  if (!suiv) txt = `Dernière série de ${ex.nom} ✅ ${s.r >= ex.max ? 'Objectif atteint : la charge montera la prochaine fois.' : s.r < ex.min ? 'Sous l\'objectif : la charge sera ajustée la prochaine fois.' : 'Bien joué, passe à la suite.'}`;
  else if (ex.inc && s.r >= ex.max + 2) txt = `Trop facile (${s.r} reps) : on monte.${fait || ` Passe à ${kg(s.p + ex.inc)} kg.`}`;
  else if (s.r >= ex.max) txt = `Haut de fourchette atteint 💪 Garde ${kg(s.p)} kg et vise encore ${ex.max} reps.`;
  else if (s.r >= ex.min) txt = `Bonne série (${s.r} reps). Garde ${kg(s.p)} kg et vise ${Math.min(ex.max, s.r + 1)} reps.`;
  else if (ex.inc && s.p > 0) txt = `Trop lourd (${s.r} < ${ex.min} reps) : on baisse.${fait || ` Passe à ${kg(pas(ex, s.p * .9))} kg.`}`;
  else txt = `${s.r} reps : sous l'objectif (${ex.min}), récupère bien et garde une technique propre.`;
  if (suiv && zoneDe(e.id).length && s.r < ex.min) txt += ' Zone sensible : ne force pas.';
  return txt;
}
async function conseilSerieIA(i, j) {
  const e = db.encours.ex[i], ex = EX[e.id], s = e.sets[j], P = db.profil;
  const hist = historique(e.id).slice(-2).map(h => `${fmtDate(h.date, { day: 'numeric', month: 'short' })} : ${resume(h.e)}`).join(' | ') || 'première fois';
  const restantes = e.sets.filter(x => !x.f).length;
  const prompt = `Profil : objectif « ${OBJECTIFS[P.objectif][0]} », niveau ${NIVEAUX[P.niveau][0].toLowerCase()}${P.zones.length ? ', zones sensibles : ' + P.zones.map(z => ZONES[z][0]).join(', ') : ''}.
Exercice : ${ex.nom} (objectif ${ex.min}-${ex.max} reps, incrément ${kg(inc0(ex))} kg, repos ${Math.round(ex.repos / 60 * 10) / 10} min).
Historique : ${hist}.
Aujourd'hui : ${e.sets.map((x, k) => `S${k + 1} ${x.f ? kg(x.p) + ' kg × ' + x.r : 'à faire (' + kg(x.p) + ' kg prévu)'}`).join(', ')}.
Série qui vient d'être faite : S${j + 1} = ${kg(s.p)} kg × ${s.r} reps. Séries restantes : ${restantes}.
Donne-moi UN conseil pour la suite, en 2 phrases maximum (30 mots) : la charge et les reps pour la prochaine série (ou un bilan si c'est fini), puis un point technique ou une phrase de motivation.`;
  try {
    const A = await chargerSDK();
    const client = new A({ apiKey: db.ia.key, dangerouslyAllowBrowser: true });
    const rep = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 2000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low' },
      system: 'Tu es un coach de musculation qui parle français et tutoie. Tu donnes des conseils très courts, concrets et chiffrés pendant la séance, adaptés au profil. Pas de mise en forme, pas de liste. Sécurité : en cas de douleur, conseille de baisser la charge ou d\'arrêter.',
      messages: [{ role: 'user', content: prompt }],
    });
    if (rep.stop_reason === 'refusal') return null;
    return texteBloc(rep.content).trim() || null;
  } catch (e) { return null; }
}
const inc0 = ex => ex.inc || 0;
function majConseil(i) {
  const e = db.encours && db.encours.ex[i], el = document.getElementById('tip-' + i);
  if (!e || !e.tip) return;
  if (el) el.innerHTML = tipHtml(e.tip);
  const rt = $('#restTip'); if (rt && state.tipEx === i) rt.textContent = (e.tip.src === 'ia' ? '🤖 ' : '💡 ') + e.tip.txt;
}
const tipHtml = t => `<span>${t.src === 'ia' ? '🤖' : '💡'}</span><span class="sp">${esc(t.txt)}${t.attente ? ' <span class="dots"><i></i><i></i><i></i></span>' : ''}</span>`;

// ---------- Import (Basic-Fit ou autre app) ----------
const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const ALIAS = {
  dc_barre: ['developpe couche', 'bench press', 'bankdrukken', 'couche barre'], dc_halteres: ['developpe couche halteres', 'dumbbell bench', 'dumbbell press'],
  dc_incline_halteres: ['incline', 'developpe incline'], chest_press: ['chest press', 'presse pectoraux', 'borstpers', 'presse pecs'],
  pec_deck: ['pec deck', 'butterfly', 'peck deck', 'pec fly', 'vlinder'], ecarte_poulie: ['cable fly', 'crossover', 'ecarte poulie', 'vis a vis'], ecarte_halteres: ['ecarte halteres', 'dumbbell fly'],
  dips: ['dips'], pompes: ['push up', 'pompe', 'pushup', 'opdruk'], tractions: ['pull up', 'traction', 'chin up', 'optrekken'], tractions_assistees: ['assisted pull', 'traction assistee', 'tractions assistees', 'assisted chin'],
  tirage_vertical: ['lat pulldown', 'pulldown', 'tirage vertical', 'lat pull', 'tirage poitrine'], tirage_horizontal: ['seated row', 'cable row', 'tirage horizontal', 'low row', 'roeien', 'row machine'],
  rowing_barre: ['barbell row', 'rowing barre', 'bent over row'], rowing_haltere: ['dumbbell row', 'rowing haltere', 'one arm row'],
  dev_militaire: ['overhead press', 'military press', 'developpe militaire'], shoulder_press_machine: ['shoulder press', 'schouderpers', 'developpe epaules machine'], dev_halteres_assis: ['dumbbell shoulder press', 'developpe halteres'],
  elev_laterales: ['lateral raise', 'elevation laterale', 'elevations laterales', 'side raise'], face_pull: ['face pull'], oiseau: ['reverse fly', 'oiseau', 'rear delt'], shrugs: ['shrug'],
  curl_barre: ['barbell curl', 'curl barre', 'biceps curl', 'curl biceps'], curl_marteau: ['hammer', 'curl marteau'],
  ext_triceps_poulie: ['pushdown', 'extension triceps', 'triceps extension', 'triceps poulie'], barre_front: ['skull', 'barre au front'], ext_triceps_haltere: ['extension triceps haltere', 'overhead triceps'],
  squat: ['squat', 'kniebuiging'], goblet_squat: ['goblet'], presse: ['leg press', 'presse a cuisses', 'beenpers', 'presse jambes'], fentes_bulgares: ['lunge', 'fente', 'bulgarian', 'split squat'],
  leg_extension: ['leg extension', 'extension jambes', 'extension quadriceps'], leg_curl: ['leg curl', 'hamstring curl', 'curl jambes', 'curl ischio'],
  sdt_roumain: ['romanian', 'rdl', 'terre roumain', 'stiff leg'], souleve_terre: ['deadlift', 'souleve de terre'], hip_thrust: ['hip thrust', 'glute bridge'],
  abducteurs: ['abductor', 'abduction', 'abducteur'], adducteurs: ['adductor', 'adduction', 'adducteur'], mollets_debout: ['calf', 'mollet', 'kuit'],
  crunch_machine: ['crunch machine', 'ab crunch', 'abdominal machine', 'abdo machine', 'buikspier'], crunch_poulie: ['cable crunch', 'crunch poulie'], crunch_sol: ['crunch', 'sit up'], releve_jambes: ['leg raise', 'releve de jambes', 'hanging'],
};
function trouverExo(nom) {
  const n = norm(nom); if (!n) return null;
  const exact = LIB.find(e => norm(e.nom) === n); if (exact) return exact.id;
  let best = null, score = 0;
  for (const [id, al] of Object.entries(ALIAS)) for (const a of al) if (n.includes(a) && a.length > score) { best = id; score = a.length; }
  return best;
}
function lireDate(v) {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return new Date(v < 1e11 ? v * 1000 : v);
  const t = String(v).trim();
  let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return new Date(+m[1], m[2] - 1, +m[3], 18);
  m = t.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/); if (m) return new Date(m[3].length === 2 ? 2000 + +m[3] : +m[3], m[2] - 1, +m[1], 18);
  const d = new Date(t); return isNaN(d) ? null : d;
}
const num = v => { const x = parseFloat(String(v ?? '').replace(',', '.').replace(/[^\d.\-]/g, '')); return isNaN(x) ? 0 : x; };
function parseCSV(txt) {
  const l1 = txt.split(/\r?\n/)[0] || '', sep = [';', ',', '\t'].sort((a, b) => l1.split(b).length - l1.split(a).length)[0];
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"' && txt[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true; else if (c === sep) { row.push(cur); cur = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  const head = (rows.shift() || []).map(norm);
  return rows.filter(r => r.some(c => c.trim())).map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
// Lignes (une par série ou par exercice) → séances groupées par jour
function lignesVersSeances(lignes) {
  const cle = (o, mots) => Object.keys(o).find(k => mots.some(m => norm(k).split(' ').includes(m) || norm(k) === m));
  const parJour = new Map();
  for (const o of lignes) {
    const kD = cle(o, ['date', 'datum', 'jour', 'day', 'start']), kE = cle(o, ['exercise', 'exercice', 'oefening', 'name', 'nom', 'machine', 'title']);
    const kP = cle(o, ['weight', 'poids', 'gewicht', 'kg', 'charge', 'load']), kR = cle(o, ['reps', 'rep', 'repetitions', 'herhalingen', 'repetition']);
    const kS = cle(o, ['sets', 'series', 'serie', 'set']), kN = cle(o, ['workout', 'seance', 'training', 'session']);
    const d = lireDate(kD && o[kD]); if (!d || !kE || !o[kE]) continue;
    const jour = d.toDateString();
    if (!parJour.has(jour)) parJour.set(jour, { date: d, nom: (kN && o[kN]) || 'Séance importée', ex: new Map() });
    const se = parJour.get(jour), nomEx = String(o[kE]).trim();
    if (!se.ex.has(nomEx)) se.ex.set(nomEx, []);
    const p = num(kP && o[kP]), rr = Math.round(num(kR && o[kR])), nS = kS ? Math.round(num(o[kS])) : 0;
    const rep = kS && /sets|series/.test(norm(kS)) && nS > 1 && nS < 15 ? nS : 1;
    for (let k = 0; k < rep; k++) if (rr > 0 || p > 0) se.ex.get(nomEx).push({ p, r: rr || 1 });
  }
  return [...parJour.values()].map(s => ({ date: s.date, nom: s.nom, duree: 60, ex: [...s.ex.entries()].map(([nom, sets]) => ({ nom, id: trouverExo(nom), muscle: null, sets })).filter(e => e.sets.length) })).filter(s => s.ex.length);
}
function jsonVersSeances(d) {
  const tab = Array.isArray(d) ? d : (Object.values(d).find(Array.isArray) || []);
  if (tab.length && tab[0] && (tab[0].exercises || tab[0].exercices)) // format « séances » imbriqué
    return tab.map(w => ({ date: lireDate(w.date || w.start || w.startDate), nom: w.name || w.nom || w.title || 'Séance importée', duree: Math.round(num(w.duration || w.duree) / (num(w.duration) > 600 ? 60 : 1)) || 60,
      ex: (w.exercises || w.exercices).map(e => { const nom = e.name || e.nom || e.title || e.exercise; return { nom, id: trouverExo(nom), sets: (e.sets || e.series || []).map(x => ({ p: num(x.weight ?? x.poids ?? x.kg), r: Math.round(num(x.reps ?? x.repetitions)) || 1 })) }; }).filter(e => e.sets.length) })).filter(s => s.date && s.ex.length);
  return lignesVersSeances(tab.map(o => Object.fromEntries(Object.entries(o).map(([k, v]) => [norm(k), v]))));
}
async function imageEnBase64(f) { // réduite à 1568 px max : lisible et légère
  const img = await createImageBitmap(f), k = Math.min(1, 1568 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .85).split(',')[1];
}
async function extraireIA(contenu) {
  const A = await chargerSDK();
  const client = new A({ apiKey: db.ia.key, dangerouslyAllowBrowser: true });
  const ids = LIB.map(e => e.id);
  const serie = { type: 'object', properties: { poids: { type: 'number' }, reps: { type: 'integer' } }, required: ['poids', 'reps'], additionalProperties: false };
  const exo = { type: 'object', properties: { exercice_id: { type: 'string', enum: [...ids, 'autre'] }, nom_original: { type: 'string' }, muscle: { type: 'string', enum: M }, series: { type: 'array', items: serie } }, required: ['exercice_id', 'nom_original', 'muscle', 'series'], additionalProperties: false };
  const seance = { type: 'object', properties: { date: { type: 'string', description: 'AAAA-MM-JJ' }, nom: { type: 'string' }, duree_min: { type: 'number' }, exercices: { type: 'array', items: exo } }, required: ['date', 'nom', 'duree_min', 'exercices'], additionalProperties: false };
  const stream = client.beta.messages.stream({
    model: 'claude-opus-5-5', max_tokens: 32000,
    betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
    output_config: { effort: 'medium', format: { type: 'json_schema', schema: { type: 'object', properties: { seances: { type: 'array', items: seance }, remarque: { type: 'string' } }, required: ['seances', 'remarque'], additionalProperties: false } } },
    system: `Tu extrais des séances de musculation à partir de captures d'écran ou de texte (souvent l'app Basic-Fit, ou une autre app de sport). Aujourd'hui : ${new Date().toISOString().slice(0, 10)}. Si l'année manque, prends la date passée la plus proche.
Pour chaque exercice, choisis l'exercice_id le plus proche parmi la liste (machines comprises) ; sinon « autre » avec son muscle principal. Liste : ${LIB.map(e => e.id + ' = ' + e.nom).join(' ; ')}.
Une entrée « series » par série réalisée (poids en kg, 0 pour le poids du corps). Si seul un total est indiqué (ex. 3×10 à 40 kg), crée 3 séries de 10 reps à 40 kg. Si la durée est inconnue, mets 60. N'invente aucune donnée absente ; signale dans « remarque » ce qui est illisible ou incertain (en français, une phrase).`,
    messages: [{ role: 'user', content: contenu }],
  });
  const fin = await stream.finalMessage();
  if (fin.stop_reason === 'refusal') throw new Error('refus');
  const json = JSON.parse(texteBloc(fin.content));
  return { remarque: json.remarque, seances: json.seances.map(s => ({ date: lireDate(s.date), nom: s.nom || 'Séance importée', duree: s.duree_min || 60, ex: s.exercices.map(e => ({ nom: e.nom_original, id: e.exercice_id === 'autre' ? (trouverExo(e.nom_original) || null) : e.exercice_id, muscle: e.muscle, sets: e.series.map(x => ({ p: x.poids, r: x.reps })) })).filter(e => e.sets.length) })).filter(s => s.date && s.ex.length) };
}
function modalImport(etat) {
  const I = state.imp || (state.imp = {});
  if (etat) Object.assign(I, etat);
  let corpsHtml;
  if (I.attente) corpsHtml = `<div style="text-align:center;padding:30px 0"><span class="dots"><i></i><i></i><i></i></span><p class="mute">${esc(I.attente)}</p></div>`;
  else if (I.seances) {
    const n = I.seances.length, sel = I.seances.filter(x => x.ok).length;
    corpsHtml = n ? `<p class="mute small" style="margin-top:0">${n} séance(s) trouvée(s). Décoche celles que tu ne veux pas importer.</p>${I.remarque ? `<p class="small" style="color:var(--yel)">ℹ️ ${esc(I.remarque)}</p>` : ''}
      <div class="list">${I.seances.map((x, k) => `<div><label class="row" style="align-items:flex-start"><input type="checkbox" data-a="impSel" data-v="${k}" ${x.ok ? 'checked' : ''} style="width:22px;height:22px;accent-color:#34c759;margin-top:2px"><span class="sp"><b>${esc(x.nom)}</b> <span class="small mute">· ${fmtDate(x.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}${x.doublon ? ' · déjà dans l\'app' : ''}</span>
      <span class="small mute" style="display:block">${x.ex.map(e => `${esc(e.id ? EX[e.id].nom : e.nom + ' (nouveau)')} ${e.sets.length}×${e.sets[0].r}${e.sets[0].p ? ' @ ' + kg(e.sets[0].p) + ' kg' : ''}`).join(' · ')}</span></span></label></div>`).join('')}</div>
      <button class="btn" style="margin-top:14px" data-a="impGo">Importer ${sel} séance(s)</button><button class="btn sec" data-a="impReset">Recommencer</button>`
      : `<p>Aucune séance reconnue dans ce fichier.</p>${I.remarque ? `<p class="small mute">${esc(I.remarque)}</p>` : ''}<button class="btn sec" data-a="impReset">Réessayer</button>`;
  } else corpsHtml = `<p class="mute small" style="margin-top:0">Ajoute ton historique Basic-Fit (ou d'une autre app) : tes courbes, records et le coach en tiendront compte.</p>
    <button class="opt" data-a="impPhotos"><span class="oi">📸</span><span class="sp"><b>Captures d'écran</b><span class="small mute" style="display:block">Fais des captures de tes séances dans l'app Basic-Fit, l'IA les lit pour toi${db.ia.key ? '' : ' (nécessite le coach IA)'}</span></span></button>
    <button class="opt" style="margin-top:10px" data-a="impDoc"><span class="oi">📄</span><span class="sp"><b>Fichier</b><span class="small mute" style="display:block">CSV, JSON ou TXT : export de tes données Basic-Fit, Strong, Hevy…</span></span></button>
    <div class="opt" style="margin-top:10px;display:block"><b>📋 Coller du texte</b><textarea id="impTexte" rows="4" placeholder="Ex. : 12/11 – Leg press 3×12 à 80 kg, Chest press 3×10 à 45 kg…" style="width:100%;margin-top:8px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit;font:inherit;font-size:16px"></textarea>
    <button class="btn sec" style="margin-top:8px;min-height:44px" data-a="impTexte">Analyser le texte</button></div>
    <details style="margin-top:12px"><summary class="small">Comment récupérer mes données Basic-Fit ?</summary><ol class="small mute">
    <li><b>Le plus simple</b> : dans l'app Basic-Fit, ouvre l'historique de tes entraînements et fais une capture de chaque séance (charges et répétitions visibles). Tu peux en sélectionner plusieurs d'un coup.</li>
    <li><b>Export complet</b> : tu peux demander à Basic-Fit une copie de tes données personnelles (droit d'accès RGPD, via leur service client ou leur page vie privée). Importe ici le fichier reçu ; s'il est en PDF, fais-en des captures.</li></ol></details>`;
  modal(`<div class="row"><div class="sp"><div class="kicker">IMPORT</div><div class="big">Mes séances Basic-Fit</div></div><button class="pill" data-a="impFermer">Fermer</button></div>
  <input type="file" id="impPhotosIn" accept="image/*" multiple hidden data-a="impPhotosIn"><input type="file" id="impDocIn" accept=".csv,.json,.txt,text/*,application/json" hidden data-a="impDocIn">
  <div style="margin-top:12px">${corpsHtml}</div>`);
}
function preparerImport(res) {
  res.seances.forEach(x => {
    x.doublon = db.sessions.some(s => new Date(s.date).toDateString() === x.date.toDateString() && x.ex.every(e => s.ex.some(y => y.id === e.id)));
    x.ok = !x.doublon;
  });
  res.seances.sort((a, b) => b.date - a.date);
  modalImport({ attente: null, seances: res.seances, remarque: res.remarque || '' });
}
async function analyserIA(contenu, message) {
  if (!db.ia.key) { toast("Active d'abord le coach IA (Réglages) pour lire des captures ou du texte libre"); return; }
  modalImport({ attente: message });
  try { preparerImport(await extraireIA(contenu)); }
  catch (e) { modalImport({ attente: null }); toast(Anthropic && e instanceof Anthropic.AuthenticationError ? 'Clé API invalide' : "L'analyse a échoué, réessaie avec moins d'images à la fois"); }
}
function devinerMuscle(nom) {
  const n = norm(nom), t = [['quadriceps', ['leg', 'jambe', 'quad', 'cuisse', 'squat', 'been']], ['ischios', ['ischio', 'hamstring']], ['fessiers', ['glute', 'fessier', 'hip', 'hanche', 'bil']], ['mollets', ['calf', 'mollet', 'kuit']],
    ['abdos', ['abdo', 'ab ', 'core', 'torso', 'oblique', 'crunch', 'buik', 'gainage', 'plank']], ['dos', ['back', 'dos', 'row', 'lat', 'rug', 'pull']], ['epaules', ['shoulder', 'epaule', 'delt', 'schouder']],
    ['pectoraux', ['chest', 'pec', 'bench', 'borst', 'couche']], ['biceps', ['bicep', 'curl']], ['triceps', ['tricep']], ['lombaires', ['lombaire', 'lower back', 'extension dos']]];
  for (const [m, mots] of t) if (mots.some(w => (' ' + n + ' ').includes(w.trim().length < 3 ? ' ' + w : w))) return m;
  return null;
}
function importer() {
  const I = state.imp, choisies = I.seances.filter(x => x.ok);
  db.exosPerso = db.exosPerso || [];
  for (const x of choisies) {
    const ex = x.ex.map(e => {
      let id = e.id;
      if (!id) { // exercice inconnu : on le crée
        id = 'perso_' + norm(e.nom).replace(/ /g, '_').slice(0, 30);
        if (!EX[id]) { const m = e.muscle && MUSCLES[e.muscle] ? e.muscle : devinerMuscle(e.nom); const n = { id, nom: e.nom, p: m ? [m] : [], s: [], min: 8, max: 12, inc: 2.5, poly: false, repos: 90 }; db.exosPerso.push(n); LIB.push(Object.assign({}, n)); EX[id] = LIB[LIB.length - 1]; }
      }
      return { id, sets: e.sets.map(s => ({ p: s.p || 0, r: s.r || 1, f: true })) };
    });
    db.sessions.push({ id: uid(), nom: x.nom, date: x.date.getTime(), duree: (x.duree || 60) * 60000, ex, src: 'import' });
  }
  appliquerProfil(); save(); state.imp = null; fermerModal(); state.tab = 'progres'; render(); window.scrollTo(0, 0);
  toast(`${choisies.length} séance(s) importée(s) 📥`);
}

// ---------- Widgets d'écran d'accueil (via l'app Scriptable) ----------
const cleJ = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function donneesWidget() {
  const f = finies(), prs = [], limite = Date.now() - 400 * DAY;
  // jours où un record (1RM estimé) a été battu
  const meilleurs = {};
  for (const s of f) for (const e of s.ex) {
    const v = best1rm(e); if (!v) continue;
    if (meilleurs[e.id] && v > meilleurs[e.id] + .01 && s.src !== 'import') prs.push(cleJ(s.date));
    meilleurs[e.id] = Math.max(meilleurs[e.id] || 0, v);
  }
  return { v: 1, nom: db.profil.prenom || '', objectif: db.reglages.n, jours: [...new Set(f.filter(s => s.date > limite).map(s => cleJ(s.date)))], prs, prochaine: planSeance(prochaine()).nom, maj: Date.now() };
}
function majWidgets() {
  const d = encodeURIComponent(JSON.stringify(donneesWidget()));
  db.widget = Object.assign(db.widget || {}, { maj: Date.now() }); save();
  location.href = 'scriptable:///run/' + encodeURIComponent('Muscu Widget') + '?data=' + d;
}
function statsWidget() {
  const d = donneesWidget(), jours = new Set(d.jours), obj = d.objectif, l0 = debutSemaine();
  const nb = deb => { let n = 0; for (let i = 0; i < 7; i++) if (jours.has(cleJ(deb + i * DAY + 3600000))) n++; return n; };
  const sem = nb(l0); let serie = sem >= obj ? 1 : 0;
  for (let w = 1; w < 200; w++) { if (nb(l0 - w * 7 * DAY) >= obj) serie++; else break; }
  return { jours, obj, sem, serie, records: d.prs.filter(k => k >= cleJ(l0)).length, l0 };
}
function apercuWidgets() {
  const s = statsWidget(), auj = cleJ(Date.now());
  let pts = '';
  for (let l = 0; l < 6; l++) for (let c = 0; c < 7; c++) { const t = s.l0 - (5 - l) * 7 * DAY + c * DAY + 3600000, k = cleJ(t); pts += `<i class="${k === auj ? 'auj' : s.jours.has(k) ? 'on' : t > Date.now() ? 'fut' : ''}"></i>`; }
  const f = Math.min(1, s.sem / s.obj), L = Math.PI * 40;
  return `<div class="wgrid">
  <div class="wid"><div class="wdots">${pts}</div></div>
  <div class="wid"><span class="wpt">●</span><b class="wbig">${s.serie}</b><span>semaine${s.serie > 1 ? 's' : ''} d'affilée</span></div>
  <div class="wid"><b>${s.sem} séance${s.sem > 1 ? 's' : ''}</b><span>cette semaine 🗓️</span><b style="margin-top:6px">${s.records} nouveau${s.records > 1 ? 'x' : ''}</b><span>record${s.records > 1 ? 's' : ''} 🏆</span></div>
  <div class="wid" style="align-items:center"><svg viewBox="0 0 100 56" style="width:84%"><path d="M8 52 A42 42 0 0 1 92 52" fill="none" stroke="rgba(128,128,128,.25)" stroke-width="9" stroke-linecap="round"/><path d="M8 52 A42 42 0 0 1 92 52" fill="none" stroke="${encre()}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(f * L * 1.05).toFixed(1)} 400"/></svg><b class="wbig" style="font-size:26px">${s.sem}<small>/${s.obj}</small></b><span>séances</span></div></div>
  <p class="small mute" style="text-align:center;margin:6px 0 10px">Aperçu de tes widgets : points, série, semaine, objectif</p>`;
}
let scriptWidget = null;
function chargerScriptWidget() { if (!scriptWidget) fetch('widget-scriptable.js', { cache: 'no-store' }).then(r => r.text()).then(t => scriptWidget = t).catch(() => { }); }

// ---------- Composition corporelle (scanner Basic-Fit ou balance) ----------
const COMPO = [['gras', 'Masse grasse', '#ff9f8a', -1], ['muscle', 'Masse musculaire', '#7dd3fc', 1], ['eau', 'Eau corporelle', '#6ee7b7', 1]];
const compoTriee = () => db.compo.slice().sort((a, b) => a.d - b.d);
function lireCompoTexte(txt) { // « 11-11-2026 11:18 24.0% 72.0% 53.3% » (masse grasse, musculaire, eau)
  const res = [], re = /(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})(?:[^\d\n]{0,3}(\d{1,2})[:h](\d{2}))?/g;
  const pos = []; let m; while ((m = re.exec(txt))) pos.push({ m, i: m.index, fin: re.lastIndex });
  pos.forEach((p, k) => {
    const bloc = txt.slice(p.fin, k + 1 < pos.length ? pos[k + 1].i : undefined);
    const n = (bloc.match(/\d{1,2}(?:[.,]\d+)?(?=\s*%)|\d{1,2}[.,]\d+/g) || []).map(v => parseFloat(v.replace(',', '.')));
    if (n.length < 3) return;
    const [g, mu, e] = n, an = +p.m[3] < 100 ? 2000 + +p.m[3] : +p.m[3];
    if (g < 3 || g > 60 || mu < 20 || mu > 95 || e < 30 || e > 80) return;
    res.push({ d: new Date(an, p.m[2] - 1, +p.m[1], +(p.m[4] || 12), +(p.m[5] || 0)).getTime(), gras: g, muscle: mu, eau: e });
  });
  return res;
}
async function lireCompoIA(images) {
  const A = await chargerSDK(), client = new A({ apiKey: db.ia.key, dangerouslyAllowBrowser: true });
  const mesure = { type: 'object', properties: { date: { type: 'string', description: 'AAAA-MM-JJ' }, heure: { type: 'string', description: 'HH:MM, ou 12:00 si absente' }, gras: { type: 'number' }, muscle: { type: 'number' }, eau: { type: 'number' } }, required: ['date', 'heure', 'gras', 'muscle', 'eau'], additionalProperties: false };
  const stream = client.beta.messages.stream({
    model: 'claude-opus-5-5', max_tokens: 16000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
    output_config: { effort: 'low', format: { type: 'json_schema', schema: { type: 'object', properties: { mesures: { type: 'array', items: mesure } }, required: ['mesures'], additionalProperties: false } } },
    system: 'Tu lis des captures d\'écran de composition corporelle (scanner Basic-Fit, balance connectée…). Pour chaque mesure visible en entier : date, heure, % de masse grasse, % de masse musculaire, % d\'eau corporelle. Les dates affichées sont au format jour-mois-année. N\'invente rien ; ignore les mesures coupées.',
    messages: [{ role: 'user', content: [...images.map(d => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: d } })), { type: 'text', text: 'Extrais toutes les mesures.' }] }],
  });
  const fin = await stream.finalMessage();
  if (fin.stop_reason === 'refusal') return [];
  return JSON.parse(texteBloc(fin.content)).mesures.map(x => { const [a, mo, j] = x.date.split('-').map(Number), [h, mi] = (x.heure || '12:00').split(':').map(Number); return { d: new Date(a, mo - 1, j, h || 12, mi || 0).getTime(), gras: x.gras, muscle: x.muscle, eau: x.eau }; }).filter(x => x.d && x.gras > 0);
}
function ajouterCompo(liste) {
  let n = 0;
  for (const x of liste) if (!db.compo.some(c => Math.abs(c.d - x.d) < 60000)) { db.compo.push(x); n++; }
  save(); return n;
}
function sectionCompo() {
  const C = compoTriee(), der = C[C.length - 1], av = C[C.length - 2], prem = C[0];
  const delta = (k, ref, sens) => { if (!ref || der[k] == null || ref[k] == null) return ''; const d = der[k] - ref[k]; if (Math.abs(d) < .05) return '<span class="small mute">=</span>'; const bon = d * sens > 0; return `<span class="small" style="color:${bon ? '#6ee7b7' : '#ff8a9a'}">${d > 0 ? '▲' : '▼'} ${kg(Math.abs(d))}</span>`; };
  let h = `<h2>COMPOSITION CORPORELLE</h2><div class="card">`;
  if (!der) h += `<p class="mute small" style="margin-top:0">Suis ta masse grasse, ta masse musculaire et ton eau corporelle (scanner Basic-Fit, balance connectée…).</p>`;
  else {
    h += `<div class="small mute">Dernière mesure · ${fmtDate(der.d, { day: 'numeric', month: 'long', year: 'numeric' })}</div>
    <div class="stat3">${COMPO.map(([k, n, c, sens]) => `<div><b style="color:${c}">${der[k] == null ? '–' : kg(der[k]) + ' %'}</b><span class="small mute" style="display:block">${n}</span>${delta(k, av, sens)}</div>`).join('')}</div>`;
    if (C.length > 1) {
      h += `<p class="small mute" style="margin:12px 0 4px">Depuis le ${fmtDate(prem.d, { day: 'numeric', month: 'short', year: 'numeric' })} : ${COMPO.map(([k, n, c, sens]) => `${n.toLowerCase()} ${delta(k, prem, sens) || '='}`).join(' · ')}</p>`;
      h += COMPO.map(([k, n, c]) => `<div class="small" style="margin-top:12px;color:${c}">${n}</div>${chart([{ col: c, pts: C.filter(x => x[k] != null).map(x => ({ x: x.d, y: x[k] })) }], 110)}`).join('');
    }
    h += `<details style="margin-top:10px"><summary class="small">Toutes les mesures (${C.length})</summary><div class="list small">${C.slice().reverse().map(x => `<div class="row"><span class="sp">${fmtDate(x.d, { day: '2-digit', month: '2-digit', year: 'numeric' })} ${fmtHeure(x.d)}</span><span>${[x.gras, x.muscle, x.eau].map(v => v == null ? '–' : kg(v)).join(' · ')} %</span><button class="pill" style="min-height:30px;padding:2px 10px" data-a="compoSuppr" data-v="${x.d}" aria-label="Supprimer">✕</button></div>`).join('')}</div></details>`;
  }
  h += `<div class="row" style="gap:8px;margin-top:12px"><button class="btn sec" style="flex:1;min-height:46px" data-a="compoAjout">➕ Mesure</button><button class="btn sec" style="flex:1;min-height:46px;margin:0" data-a="compoImport">📥 Importer</button></div>
  <p class="small mute" style="margin-bottom:0">Astuce : mesure-toi toujours dans les mêmes conditions (même heure, à jeun, avant l'entraînement) : l'hydratation fait varier ces chiffres.</p></div>`;
  return h;
}
function modalCompo(mode) {
  if (mode === 'ajout') return modal(`<div class="row"><div class="sp"><div class="kicker">COMPOSITION</div><div class="big">Nouvelle mesure</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
    <label class="small mute" for="cD" style="display:block;margin-top:12px">Date</label><input type="date" id="cD" value="${new Date().toISOString().slice(0, 10)}" style="background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:11px;width:100%;font-size:16px;color:inherit">
    ${COMPO.map(([k, n]) => `<label class="small mute" for="c_${k}" style="display:block;margin-top:10px">${n} (%)</label><input type="text" inputmode="decimal" id="c_${k}" placeholder="ex. 21,5">`).join('')}
    <button class="btn" style="margin-top:16px" data-a="compoSave">Enregistrer</button>`);
  modal(`<div class="row"><div class="sp"><div class="kicker">COMPOSITION</div><div class="big">Importer mes mesures</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <input type="file" id="compoPhotosIn" accept="image/*" multiple hidden data-a="compoPhotosIn">
  <button class="opt" style="margin-top:12px" data-a="compoPhotos"><span class="oi">📸</span><span class="sp"><b>Captures d'écran</b><span class="small mute" style="display:block">Écran « Composition corporelle » de l'app Basic-Fit, l'IA lit chaque mesure${db.ia.key ? '' : ' (nécessite le coach IA)'}</span></span></button>
  <div class="opt" style="margin-top:10px;display:block"><b>📋 Coller du texte</b><span class="small mute" style="display:block">Une mesure par ligne : date, heure, masse grasse, masse musculaire, eau. Lu directement, sans IA.</span>
  <textarea id="compoTexte" rows="6" placeholder="11-11-2026 11:18 24.0% 72.0% 53.3%" style="width:100%;margin-top:8px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit;font:inherit;font-size:16px"></textarea>
  <button class="btn sec" style="margin-top:8px;min-height:44px" data-a="compoTexte">Importer le texte</button></div>`);
}

// ---------- Recettes adaptées à l'objectif ----------
// [quantité, unité, ingrédient] — macros pour la portion de base
const RECETTES = [
  { id: 'porridge', t: 'petitdej', nom: 'Porridge protéiné banane-cacahuète', ic: '🥣', min: 8, tags: ['végé'], k: 600, p: 31, g: 81, l: 16,
    ing: [[60, 'g', "flocons d'avoine"], [250, 'ml', 'lait demi-écrémé'], [1, '', 'banane'], [15, 'g', 'beurre de cacahuète'], [100, 'g', 'skyr nature'], [null, '', 'cannelle']],
    et: ["Fais chauffer les flocons et le lait 3–4 min à feu doux (ou 2 min au micro-ondes) en remuant.", 'Hors du feu, incorpore le skyr pour une texture crémeuse.', 'Ajoute la banane en rondelles, le beurre de cacahuète et la cannelle.'] },
  { id: 'omelette_avocat', t: 'petitdej', nom: 'Omelette, pain complet et avocat', ic: '🍳', min: 10, tags: ['végé', 'salé'], k: 480, p: 25, g: 30, l: 28,
    ing: [[3, '', 'œufs'], [60, 'g', 'pain complet'], [70, 'g', 'avocat (½)'], [null, '', 'tomates cerises, sel, poivre']],
    et: ['Bats les œufs avec sel et poivre, cuis-les 2–3 min à la poêle antiadhésive.', "Toaste le pain et écrase l'avocat dessus.", "Sers avec l'omelette et les tomates."] },
  { id: 'pancakes', t: 'petitdej', nom: 'Pancakes protéinés aux fruits rouges', ic: '🥞', min: 15, tags: ['végé', 'sucré'], k: 435, p: 30, g: 60, l: 8,
    ing: [[50, 'g', "flocons d'avoine mixés"], [1, '', 'œuf'], [2, '', "blancs d'œuf"], [100, 'g', 'fromage blanc 0 %'], [0.5, '', 'banane'], [80, 'g', 'fruits rouges'], [null, '', 'levure chimique (1 pincée)']],
    et: ['Mixe flocons, œuf, blancs, fromage blanc, banane et levure.', 'Verse de petites louches dans une poêle chaude légèrement huilée, 1–2 min par face.', 'Sers avec les fruits rouges.'] },
  { id: 'bowl_skyr', t: 'petitdej', nom: 'Bowl skyr, granola et fruits', ic: '🫐', min: 3, tags: ['végé', 'rapide', 'sucré'], k: 435, p: 27, g: 53, l: 12,
    ing: [[200, 'g', 'skyr nature'], [40, 'g', 'granola'], [100, 'g', 'fruits rouges'], [10, 'g', 'miel'], [10, 'g', 'amandes']],
    et: ['Verse le skyr dans un bol.', 'Ajoute granola, fruits, amandes concassées et un filet de miel.'] },
  { id: 'tartines_saumon', t: 'petitdej', nom: 'Tartines œufs brouillés et saumon fumé', ic: '🥪', min: 10, tags: ['salé'], k: 450, p: 31, g: 34, l: 21,
    ing: [[70, 'g', 'pain complet'], [2, '', 'œufs'], [50, 'g', 'saumon fumé'], [20, 'g', 'fromage frais'], [null, '', 'aneth, citron']],
    et: ['Brouille les œufs à feu doux en remuant sans arrêt.', 'Tartine le pain grillé de fromage frais.', "Ajoute les œufs, le saumon, l'aneth et quelques gouttes de citron."] },
  { id: 'poulet_teriyaki', t: 'midi', nom: 'Poulet teriyaki, riz et brocolis', ic: '🍗', min: 20, tags: [], k: 645, p: 47, g: 78, l: 13,
    ing: [[150, 'g', 'blanc de poulet'], [80, 'g', 'riz (cru)'], [200, 'g', 'brocolis'], [15, 'ml', 'sauce soja'], [10, 'g', 'miel'], [10, 'ml', 'huile'], [null, '', 'ail, gingembre, sésame']],
    et: ['Cuis le riz. Fais cuire les brocolis à la vapeur 6 min.', "Saisis le poulet en dés dans l'huile 6–7 min.", 'Ajoute soja, miel, ail et gingembre, laisse caraméliser 1 min. Parsème de sésame.'] },
  { id: 'bowl_saumon', t: 'midi', nom: 'Bowl saumon, quinoa et avocat', ic: '🍣', min: 20, tags: [], k: 675, p: 41, g: 49, l: 34,
    ing: [[120, 'g', 'pavé de saumon'], [70, 'g', 'quinoa (cru)'], [70, 'g', 'avocat (½)'], [50, 'g', 'edamame'], [null, '', 'concombre, sauce soja, sésame']],
    et: ['Cuis le quinoa 12 min.', 'Cuis le saumon 4 min par face à la poêle (ou 12 min au four à 200 °C).', 'Dresse le bol : quinoa, saumon émietté, avocat, edamame, concombre, soja et sésame.'] },
  { id: 'bolo_dinde', t: 'midi', nom: 'Pâtes complètes bolognaise de dinde', ic: '🍝', min: 25, tags: [], k: 645, p: 52, g: 72, l: 16,
    ing: [[90, 'g', 'pâtes complètes (crues)'], [150, 'g', 'dinde hachée 5 %'], [200, 'g', 'sauce tomate'], [20, 'g', 'parmesan'], [null, '', 'oignon, carotte, herbes']],
    et: ["Fais revenir l'oignon et la carotte râpée, ajoute la dinde et fais-la dorer.", 'Ajoute la sauce tomate et les herbes, laisse mijoter 10 min.', 'Mélange avec les pâtes cuites et le parmesan.'] },
  { id: 'wrap_poulet', t: 'midi', nom: 'Wraps poulet croustillant', ic: '🌯', min: 15, tags: ['rapide'], k: 525, p: 48, g: 48, l: 14,
    ing: [[2, '', 'tortillas complètes'], [130, 'g', 'blanc de poulet'], [30, 'g', 'fromage râpé allégé'], [50, 'g', 'yaourt grec 0 %'], [null, '', 'salade, tomate, paprika, citron']],
    et: ['Saisis le poulet en lanières avec le paprika.', 'Mélange le yaourt avec du citron, sel et poivre.', 'Garnis les tortillas, roule-les et passe-les 1 min à la poêle.'] },
  { id: 'chili', t: 'midi', nom: 'Chili sin carne aux lentilles', ic: '🌶️', min: 30, tags: ['végé'], k: 700, p: 39, g: 112, l: 12,
    ing: [[150, 'g', 'haricots rouges (cuits)'], [40, 'g', 'lentilles corail (crues)'], [60, 'g', 'riz (cru)'], [60, 'g', 'maïs'], [200, 'g', 'tomates concassées'], [30, 'g', 'cheddar râpé'], [null, '', 'oignon, cumin, paprika']],
    et: ["Fais revenir l'oignon avec les épices.", 'Ajoute lentilles, tomates et 150 ml d\'eau, laisse cuire 15 min.', 'Ajoute haricots et maïs 5 min. Sers sur le riz avec le cheddar.'] },
  { id: 'shake', t: 'collation', nom: 'Shake banane et whey', ic: '🥤', min: 2, tags: ['rapide', 'sucré'], k: 340, p: 33, g: 41, l: 6,
    ing: [[30, 'g', 'whey (ou 200 g de skyr)'], [1, '', 'banane'], [250, 'ml', 'lait demi-écrémé'], [null, '', 'glaçons']],
    et: ['Mixe tout 30 secondes.', "Idéal dans l'heure après l'entraînement."] },
  { id: 'fromage_blanc', t: 'collation', nom: 'Fromage blanc, fruits rouges et amandes', ic: '🍓', min: 2, tags: ['végé', 'rapide', 'sucré'], k: 235, p: 20, g: 19, l: 8,
    ing: [[200, 'g', 'fromage blanc 0 %'], [100, 'g', 'fruits rouges'], [15, 'g', 'amandes']],
    et: ['Mélange le tout dans un bol.'] },
  { id: 'galettes', t: 'collation', nom: 'Galettes de riz, cacahuète et banane', ic: '🍌', min: 3, tags: ['végé', 'rapide', 'avant séance'], k: 275, p: 7, g: 39, l: 10,
    ing: [[3, '', 'galettes de riz'], [20, 'g', 'beurre de cacahuète'], [0.5, '', 'banane']],
    et: ['Tartine les galettes de beurre de cacahuète.', 'Ajoute la banane en rondelles. Parfait 1 h avant la séance.'] },
  { id: 'oeufs_durs', t: 'collation', nom: 'Œufs durs, crudités et pomme', ic: '🥚', min: 12, tags: ['végé', 'salé'], k: 235, p: 13, g: 26, l: 10,
    ing: [[2, '', 'œufs'], [1, '', 'pomme'], [null, '', 'carottes, concombre']],
    et: ["Cuis les œufs 9 min dans l'eau bouillante, refroidis-les.", 'Sers avec les crudités et la pomme.'] },
  { id: 'barres', t: 'collation', nom: 'Barres maison avoine-chocolat', ic: '🍫', min: 10, tags: ['végé', 'sucré'], k: 190, p: 10, g: 22, l: 7,
    ing: [[30, 'g', "flocons d'avoine"], [8, 'g', 'beurre de cacahuète'], [10, 'g', 'whey chocolat'], [5, 'g', 'miel'], [5, 'g', 'chocolat noir']],
    et: ['Pour 6 barres : multiplie par 6, mélange tout avec un peu de lait.', 'Tasse dans un plat, ajoute le chocolat fondu.', 'Laisse prendre 1 h au frais et coupe en barres.'] },
  { id: 'saumon_patate', t: 'soir', nom: 'Saumon au four, patate douce et haricots verts', ic: '🐟', min: 30, tags: [], k: 590, p: 34, g: 58, l: 23,
    ing: [[130, 'g', 'pavé de saumon'], [250, 'g', 'patate douce'], [200, 'g', 'haricots verts'], [5, 'ml', "huile d'olive"], [null, '', 'citron, herbes']],
    et: ["Coupe la patate douce en cubes, arrose d'huile et enfourne 25 min à 200 °C.", 'Ajoute le saumon les 12 dernières minutes.', 'Cuis les haricots verts à la vapeur et sers avec du citron.'] },
  { id: 'curry', t: 'soir', nom: 'Curry de poulet et pois chiches', ic: '🍛', min: 25, tags: [], k: 600, p: 44, g: 75, l: 13,
    ing: [[130, 'g', 'blanc de poulet'], [120, 'g', 'pois chiches (cuits)'], [100, 'ml', 'lait de coco léger'], [60, 'g', 'riz basmati (cru)'], [null, '', 'épinards, oignon, curry']],
    et: ["Fais revenir l'oignon et le poulet en dés avec le curry.", 'Ajoute pois chiches et lait de coco, laisse mijoter 10 min.', 'Ajoute les épinards en fin de cuisson et sers avec le riz.'] },
  { id: 'omelette_feta', t: 'soir', nom: 'Omelette aux légumes et feta', ic: '🥗', min: 15, tags: ['végé', 'rapide'], k: 470, p: 30, g: 28, l: 25,
    ing: [[3, '', 'œufs'], [40, 'g', 'feta'], [50, 'g', 'pain complet'], [null, '', 'poivron, épinards, oignon, salade']],
    et: ['Fais revenir les légumes 5 min.', 'Verse les œufs battus, ajoute la feta émiettée, cuis à couvert 4 min.', 'Sers avec une salade et le pain.'] },
  { id: 'steak_puree', t: 'soir', nom: 'Steak haché, purée maison et salade', ic: '🥩', min: 25, tags: [], k: 490, p: 38, g: 47, l: 17,
    ing: [[150, 'g', 'steak haché 5 %'], [250, 'g', 'pommes de terre'], [50, 'ml', 'lait'], [10, 'g', 'beurre'], [null, '', 'salade verte']],
    et: ["Cuis les pommes de terre 20 min dans l'eau salée, écrase-les avec le lait et le beurre.", 'Cuis le steak à la poêle 2–4 min par face.', 'Sers avec la salade.'] },
  { id: 'poke_tofu', t: 'soir', nom: 'Poke bowl tofu mangue', ic: '🥢', min: 20, tags: ['végé'], k: 585, p: 33, g: 73, l: 18,
    ing: [[150, 'g', 'tofu ferme'], [70, 'g', 'riz (cru)'], [50, 'g', 'edamame'], [80, 'g', 'mangue'], [10, 'ml', 'sauce soja'], [5, 'ml', 'huile de sésame']],
    et: ['Cuis le riz. Coupe le tofu en cubes et dore-le 6 min avec le soja.', 'Dresse : riz, tofu, edamame, mangue.', "Arrose d'huile de sésame."] },
];
const REPAS = { petitdej: ['Petit-déjeuner', .25, '☀️'], midi: ['Déjeuner', .35, '🍽️'], collation: ['Collation', .12, '🍏'], soir: ['Dîner', .28, '🌙'] };
// Besoins du jour (mêmes calculs que « Mon analyse »)
function besoinsJour() {
  const P = db.profil, pc = poidsActuel(), o = P.objectif;
  const prot = pc ? Math.round(pc * (o === 'seche' ? 2.2 : o === 'forme' ? 1.6 : 2)) : null;
  if (pc && P.sexe && P.age && P.taille) {
    const bmr = 10 * pc + 6.25 * P.taille - 5 * P.age + (P.sexe === 'homme' ? 5 : -161);
    const tdee = bmr * (db.reglages.n >= 4 ? 1.55 : 1.45);
    return { kcal: Math.round((tdee + { seche: -350, muscle: 200, force: 150, forme: 0 }[o]) / 50) * 50, prot, precis: true };
  }
  const base = pc ? pc * 31 : 2300;
  return { kcal: Math.round((base + { seche: -350, muscle: 200, force: 150, forme: 0 }[o]) / 50) * 50, prot, precis: false };
}
function portion(rec, besoins) { // facteur arrondi au quart pour coller à la part du repas
  const cible = besoins.kcal * REPAS[rec.t][1];
  return Math.max(.75, Math.min(1.75, Math.round(cible / rec.k * 4) / 4));
}
const fmtQ = (q, u) => q == null ? '' : (u ? `${Math.round(q / (u === 'g' || u === 'ml' ? 5 : 1)) * (u === 'g' || u === 'ml' ? 5 : 1)} ${u}` : (Math.round(q * 2) / 2).toLocaleString('fr-FR'));
function recettesFiltrees(t) {
  const o = db.profil.objectif, vege = (db.nutri || {}).vege;
  let l = RECETTES.filter(x => (!t || x.t === t) && (!vege || x.tags.includes('végé')));
  if (o === 'seche') l = l.slice().sort((a, b) => b.p / b.k - a.p / a.k);
  if (o === 'muscle' || o === 'force') l = l.slice().sort((a, b) => b.p - a.p);
  return l;
}
function menuDuJour() {
  const jour = Math.floor(Date.now() / DAY), choix = (db.nutri || {}).menu || {}, fav = (db.nutri || {}).fav || [];
  return Object.keys(REPAS).map((t, k) => {
    const l = recettesFiltrees(t); if (!l.length) return null;
    const def = l.find(x => fav.includes(x.id)) && (jour + k) % 2 === 0 ? l.find(x => fav.includes(x.id)) : l[(jour + k) % l.length];
    return (choix.jour === jour && choix[t] && RECETTES.find(x => x.id === choix[t] && l.includes(x))) || def;
  }).filter(Boolean);
}
function vueRecettes() {
  const B = besoinsJour(), filtre = state.filtreRepas || '', menu = menuDuJour(), N = db.nutri || {};
  const tot = menu.reduce((a, x) => { const f = portion(x, B); return { k: a.k + x.k * f, p: a.p + x.p * f }; }, { k: 0, p: 0 });
  const ligneRec = x => { const f = portion(x, B); return `<button class="pl" data-a="recette" data-v="${x.id}"><span class="art" style="display:grid;place-items:center;font-size:28px">${x.ic}</span><span class="sp" style="overflow:hidden"><b style="display:block">${x.nom}</b><span class="small mute">${x.min} min · ${Math.round(x.k * f)} kcal · ${Math.round(x.p * f)} g protéines${(N.fav || []).includes(x.id) ? ' · ⭐' : ''}</span></span><span class="mute">›</span></button>`; };
  return `<div class="topbar"><button class="pill" data-a="fermerRecettes">‹ Retour</button><b class="sp" style="text-align:center">Recettes</b><span style="width:70px"></span></div>
  <div class="card hero"><div class="kicker">TES BESOINS · ${OBJECTIFS[db.profil.objectif][0].toUpperCase()}</div>
  <div class="row" style="margin-top:6px"><div class="sp"><div class="big">~${B.kcal.toLocaleString('fr-FR')} kcal</div><div class="small mute">par jour${B.prot ? ` · ${B.prot} g de protéines` : ''}</div></div></div>
  ${B.precis ? '' : `<p class="small mute" style="margin:8px 0 0">Estimation approximative : renseigne ton poids, ton sexe, ton âge et ta taille pour des portions précises.</p><button class="pill" style="margin-top:8px" data-a="profil">Compléter mon profil</button>`}</div>
  <h2>TON MENU DU JOUR</h2><div class="card list">${menu.map(x => { const f = portion(x, B); return `<div class="row"><span style="width:28px;font-size:20px">${REPAS[x.t][2]}</span><button class="sp exo-lien" data-a="recette" data-v="${x.id}"><span class="small mute" style="display:block">${REPAS[x.t][0]}</span><b>${x.nom}</b><span class="small mute" style="display:block">${Math.round(x.k * f)} kcal · ${Math.round(x.p * f)} g prot.${f !== 1 ? ` · portion ×${f.toLocaleString('fr-FR')}` : ''}</span></button><button class="pill" data-a="autreRecette" data-v="${x.t}" aria-label="Autre idée">↻</button></div>`; }).join('')}
  <div class="row small" style="padding-top:12px"><span class="sp mute">Total du menu</span><b>${Math.round(tot.k).toLocaleString('fr-FR')} / ${B.kcal.toLocaleString('fr-FR')} kcal</b></div>
  ${B.prot ? `<div class="row small"><span class="sp mute">Protéines</span><b>${Math.round(tot.p)} / ${B.prot} g</b></div>${tot.p < B.prot * .85 ? '<p class="small mute" style="margin:6px 0 0">Il manque un peu de protéines : ajoute un shake ou un fromage blanc.</p>' : ''}` : ''}</div>
  <h2>TOUTES LES RECETTES</h2>
  <div class="seg" style="flex-wrap:wrap">${[['', 'Tout'], ...Object.entries(REPAS).map(([k, v]) => [k, v[0].replace('-déjeuner', '-déj')])].map(([k, n]) => `<button data-a="filtreRepas" data-v="${k}" class="${filtre === k ? 'on' : ''}">${n}</button>`).join('')}</div>
  <label class="row" style="margin:-4px 0 12px 4px"><span class="sp small">Végétarien uniquement</span><input type="checkbox" data-a="vege" ${N.vege ? 'checked' : ''} style="width:22px;height:22px"></label>
  <div class="card list">${recettesFiltrees(filtre).map(x => `<div>${ligneRec(x)}</div>`).join('') || '<p class="mute small">Aucune recette pour ce filtre.</p>'}</div>
  ${db.ia.key ? `<button class="btn" data-a="iaRecette">✨ Une recette avec ce que j'ai dans le frigo</button>` : ''}
  <p class="small mute" style="text-align:center">Valeurs nutritionnelles approximatives, pour une portion.</p>`;
}
function modalRecette(id) {
  const x = RECETTES.find(r => r.id === id); if (!x) return;
  const B = besoinsJour(), f = portion(x, B), fav = ((db.nutri || {}).fav || []).includes(id);
  modal(`<div class="row"><div class="sp"><div class="kicker">${REPAS[x.t][0].toUpperCase()} · ${x.min} MIN${x.tags.length ? ' · ' + x.tags.join(' · ').toUpperCase() : ''}</div><div class="big">${x.ic} ${x.nom}</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <div class="stat3" style="grid-template-columns:repeat(4,1fr)">${[[x.k, 'kcal'], [x.p, 'protéines'], [x.g, 'glucides'], [x.l, 'lipides']].map(([v, n], i) => `<div><b>${Math.round(v * f)}${i ? ' g' : ''}</b><span class="small mute">${n}</span></div>`).join('')}</div>
  <p class="small mute">${f !== 1 ? `Portion adaptée à tes besoins (×${f.toLocaleString('fr-FR')}).` : 'Portion standard, adaptée à tes besoins.'}</p>
  <h2>INGRÉDIENTS</h2><div class="list">${x.ing.map(([q, u, n]) => `<div class="row"><span class="sp">${n}</span><b>${q == null ? '' : fmtQ(q * f, u)}</b></div>`).join('')}</div>
  <h2>PRÉPARATION</h2><ol style="margin:0;padding-left:20px">${x.et.map(e => `<li style="margin:8px 0">${e}</li>`).join('')}</ol>
  <div class="row" style="gap:8px;margin-top:16px"><button class="btn sec" style="flex:1" data-a="favRecette" data-v="${id}">${fav ? '⭐ Favori' : '☆ Ajouter aux favoris'}</button><button class="btn" style="flex:1;margin:0" data-a="choisirRecette" data-v="${id}">Mettre au menu</button></div>`);
}

// ---------- Programmes ----------
function vueProgrammes() {
  const r = db.reglages, fa = fatigue();
  const carte = x => {
    const plan = planSeance({ nom: x.nom, ex: x.ex }), series = plan.ex.reduce((a, e) => a + e[1], 0);
    const etat = x.m.map(m => statut(fa[m] || 0)), pire = etat.includes('fatigue') ? 'fatigue' : etat.includes('recup') ? 'recup' : 'pret';
    return `<button class="tuile2" data-a="voirProgMuscle" data-v="${x.id}"><span class="ti">${x.ic}</span><b>${x.nom}</b><span class="small mute">${plan.ex.length} exos · ${series} séries</span><span class="small" style="margin-top:4px;color:${pire === 'pret' ? 'var(--ok)' : STATUTS[pire][1]}">● ${pire === 'pret' ? 'Prêt' : STATUTS[pire][0]}</span></button>`;
  };
  return `<div class="topbar"><button class="pill" data-a="fermerProgrammes">‹ Retour</button><b class="sp" style="text-align:center">Programmes</b><span style="width:70px"></span></div>
  <h2>TON PROGRAMME DE LA SEMAINE</h2><div class="card"><div class="seg">${[[3, 'Full body ×3'], [4, 'Haut/Bas ×4'], [5, 'Binômes ×5']].map(([n, l]) => `<button data-a="prog" data-v="${n}" class="${r.n === n ? 'on' : ''}">${l}</button>`).join('')}</div>
  <p class="small mute" style="margin-top:0">${NOM_PROG[r.n]}</p>
  <div class="list">${PROGS[r.n].map(planSeance).map(p => `<div class="row"><span class="sp"><b>${esc(p.nom)}</b><span class="small mute" style="display:block">${p.ex.map(([id]) => esc(EX[id].nom)).join(' · ')}</span></span></div>`).join('')}</div></div>
  <h2>SÉANCES EN BINÔME ${aLaMaison() ? '· 🏠 MAISON' : '· 🏢 SALLE'}</h2>
  <p class="small mute" style="margin-top:-4px">Deux groupes musculaires par séance. Lance-en une quand tu veux, en plus ou à la place de ton programme : elle s'adapte à ton matériel ${aLaMaison() ? 'de la maison' : 'de la salle'}.</p>
  ${['Classiques', 'Antagonistes', 'Bras et jambes'].map(g => `<div class="small mute" style="margin:14px 0 8px;font-weight:600">${g}${g === 'Antagonistes' ? ' · muscles opposés, on récupère pendant que l\'autre travaille' : g === 'Classiques' ? ' · muscles qui travaillent ensemble' : ''}</div><div class="acc-grille">${SEANCES_BINOMES.filter(x => x.g === g).map(carte).join('')}</div>`).join('')}
  <details style="margin-top:16px"><summary>Séances sur un seul muscle</summary><div class="acc-grille" style="margin-top:10px">${SEANCES_MUSCLE.map(carte).join('')}</div></details>`;
}
function modalProgMuscle(id) {
  const x = toutesSeances().find(s => s.id === id), plan = planSeance({ nom: x.nom, ex: x.ex }), c = {};
  x.m.forEach(m => c[m] = encre());
  modal(`<div class="row"><div class="sp"><div class="kicker">SÉANCE ${aLaMaison() ? '🏠 MAISON' : '🏢 SALLE'}</div><div class="big">${x.ic} ${x.nom}</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <div class="bodies" style="max-width:220px;margin:10px auto">${corpsSVG(true, c, '', false)}${corpsSVG(false, c, '', false)}</div>
  <div class="list">${plan.ex.map(([e, n]) => { const sg = suggestion(EX[e]); return `<div class="row"><button class="sp exo-lien" data-a="fiche" data-v="${e}"><b>${esc(EX[e].nom)}</b> <span class="mute">ⓘ</span><span class="small mute" style="display:block">${n} × ${EX[e].min}–${EX[e].max} reps${sg.p ? ' · ' + kg(sg.p) + ' kg conseillés' : ''}</span></button></div>`; }).join('')}</div>
  <button class="btn" style="margin-top:14px" data-a="lancerProgMuscle" data-v="${id}">${ICO.play}Commencer la séance ${esc(x.nom.toLowerCase())}</button>`);
}

// ---------- Séance proposée par le coach → séance de l'app ----------
async function seanceDepuisCoach(texte) {
  const A = await chargerSDK(), client = new A({ apiKey: db.ia.key, dangerouslyAllowBrowser: true });
  const ids = LIB.filter(e => faisable(e.id)).map(e => e.id);
  const exo = { type: 'object', properties: { exercice_id: { type: 'string', enum: ids }, series: { type: 'integer' }, reps: { type: 'integer' }, poids: { type: 'number' }, note: { type: 'string' } }, required: ['exercice_id', 'series', 'reps', 'poids', 'note'], additionalProperties: false };
  const stream = client.beta.messages.stream({
    model: 'claude-opus-5-5', max_tokens: 8000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
    output_config: { effort: 'low', format: { type: 'json_schema', schema: { type: 'object', properties: { nom: { type: 'string' }, exercices: { type: 'array', items: exo } }, required: ['nom', 'exercices'], additionalProperties: false } } },
    system: `Tu convertis une séance de musculation proposée par un coach en séance structurée pour l'app. Garde les exercices, séries, répétitions et charges proposés. Associe chaque exercice à l'identifiant le plus proche de cette liste (uniquement faisable avec le matériel du jour) : ${LIB.filter(e => faisable(e.id)).map(e => e.id + ' = ' + e.nom).join(' ; ')}. Si une charge n'est pas donnée, mets 0. « note » : le conseil technique en une courte phrase, ou une chaîne vide. « nom » : un nom court pour la séance.`,
    messages: [{ role: 'user', content: texte }],
  });
  const fin = await stream.finalMessage();
  if (fin.stop_reason === 'refusal') return null;
  const j = JSON.parse(texteBloc(fin.content));
  j.exercices = j.exercices.filter(e => EX[e.exercice_id] && e.series > 0).slice(0, 10);
  return j.exercices.length ? j : null;
}
function modalSeanceCoach(j) {
  state.seanceCoach = j;
  modal(`<div class="row"><div class="sp"><div class="kicker">SÉANCE DU COACH ${aLaMaison() ? '· 🏠' : '· 🏢'}</div><div class="big">${esc(j.nom)}</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <div class="list" style="margin-top:8px">${j.exercices.map(e => `<div><button class="exo-lien" data-a="fiche" data-v="${e.exercice_id}"><b>${esc(EX[e.exercice_id].nom)}</b> <span class="mute">ⓘ</span></button><div class="small mute">${e.series} × ${e.reps} reps${e.poids ? ' · ' + kg(e.poids) + ' kg' : ''}</div>${e.note ? `<div class="small" style="margin-top:2px">💡 ${esc(e.note)}</div>` : ''}</div>`).join('')}</div>
  <button class="btn" style="margin-top:14px" data-a="lancerSeanceCoach">${ICO.play}Commencer cette séance</button>`);
}

// ---------- Mon analyse complète (calculée sur l'appareil) ----------
const mediane = a => { const b = a.slice().sort((x, y) => x - y), m = b.length >> 1; return b.length ? (b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2) : null; };
function zoneGras(g, sexe) {
  const Z = { homme: [[10, 'très sec'], [15, 'athlétique'], [20, 'en forme'], [25, 'moyen'], [99, 'élevé']], femme: [[18, 'très sec'], [23, 'athlétique'], [28, 'en forme'], [33, 'moyen'], [99, 'élevé']] };
  const f = s => Z[s].find(([max]) => g < max)[1];
  return sexe ? f(sexe) : `${f('homme')} pour un homme, ${f('femme')} pour une femme`;
}
function analyse() {
  const P = db.profil, now = Date.now(), f = finies(), A = { blocs: [], actions: [], resume: [] };
  const act = (prio, txt) => A.actions.push({ prio, txt });
  // --- Composition
  const C = compoTriee();
  if (C.length) {
    const med = mediane(C.map(c => c.gras)), der = C[C.length - 1];
    const aberrantes = C.filter(c => Math.abs(c.gras - med) >= 2.5 && c !== der);
    const fiables = C.filter(c => !aberrantes.includes(c) && c !== der);
    const base = fiables.length ? mediane(fiables.map(c => c.gras)) : med;
    const ecart = der.gras - base, eauMed = mediane(C.filter(c => c.eau != null).map(c => c.eau));
    const derivees = C.filter(c => c.muscle != null).length >= 3 && Math.max(...C.filter(c => c.muscle != null).map(c => c.gras + c.muscle)) - Math.min(...C.filter(c => c.muscle != null).map(c => c.gras + c.muscle)) < 1.2;
    const L = [];
    L.push(`Ta masse grasse de référence est d'environ <b>${kg(base)} %</b> (médiane de tes ${fiables.length || C.length} mesures fiables) : niveau <b>${zoneGras(base, P.sexe)}</b>.`);
    if (aberrantes.length) L.push(`${aberrantes.length > 1 ? 'Ces mesures semblent faussées' : 'Cette mesure semble faussée'} : ${aberrantes.map(c => `${fmtDate(c.d, { day: 'numeric', month: 'short' })} (${kg(c.gras)} %)`).join(', ')}. Un tel écart puis un retour à la normale vient presque toujours de l'hydratation ou des conditions de mesure.`);
    if (Math.abs(ecart) >= 1.5) {
      const deshyd = der.eau != null && eauMed != null && der.eau < eauMed - 1;
      L.push(`Dernière mesure (${fmtDate(der.d, { day: 'numeric', month: 'short' })}) : <b>${kg(der.gras)} %</b>, soit ${ecart > 0 ? '+' : '−'}${kg(Math.abs(ecart))} point${Math.abs(ecart) >= 2 ? 's' : ''} par rapport à ta référence.${deshyd ? ` Ton eau corporelle était basse (${kg(der.eau)} % contre ${kg(eauMed)} % d'habitude) : la mesure a probablement été gonflée par une déshydratation.` : ''} <b>À confirmer</b> par une nouvelle mesure avant de conclure.`);
      act(1, `Refais un scan dans les mêmes conditions que d'habitude (même heure, avant l'entraînement, sans gros repas dans les 2–3 h, bien hydraté la veille) pour confirmer le ${kg(der.gras)} %.`);
    } else L.push(`Dernière mesure : <b>${kg(der.gras)} %</b>, cohérente avec ta référence : c'est stable.`);
    if (derivees) L.push(`À savoir : sur ce scanner, masse grasse + masse musculaire ≈ ${kg(mediane(C.filter(c => c.muscle != null).map(c => c.gras + c.muscle)))} % à chaque fois. La « masse musculaire » est donc déduite de la masse grasse : quand elle baisse, ce n'est pas forcément du muscle perdu. <b>Le chiffre à suivre, c'est la masse grasse.</b>`);
    const jours = Math.round((now - der.d) / DAY);
    if (jours > 21) act(2, `Ta dernière mesure date de ${jours} jours : vise un scan toutes les 2 semaines.`);
    A.blocs.push({ t: 'Composition corporelle', ic: 'scale', L });
    A.resume.push(`Masse grasse de référence ~${kg(base)} %${Math.abs(ecart) >= 1.5 ? `, dernière mesure ${ecart > 0 ? 'en hausse' : 'en baisse'} à confirmer` : ', stable'}`);
    A.base = base; A.der = der;
    A.hausse = ecart >= 1.5; A.confirmee = A.hausse && C.length >= 2 && C[C.length - 2].gras - base >= 1.5;
  } else act(3, 'Ajoute tes mesures de composition corporelle (Progrès › Composition) pour suivre ta masse grasse.');
  // --- Poids
  const Pd = db.poids.slice().sort((a, b) => a.d - b.d), pc = poidsActuel();
  if (Pd.length) {
    const L = [], m30 = Pd.filter(p => now - p.d < 30 * DAY), ref = Pd.filter(p => now - p.d >= 25 * DAY).pop();
    L.push(`Poids actuel : <b>${kg(pc)} kg</b>${ref ? `, ${pc - ref.kg >= 0 ? '+' : '−'}${kg(Math.abs(pc - ref.kg))} kg en un mois` : ''}.`);
    if (A.base) { const g = pc * (A.der.gras / 100); L.push(`Avec ${kg(A.der.gras)} % de masse grasse, ça fait environ <b>${kg(g)} kg de gras</b> et <b>${kg(pc - g)} kg de masse maigre</b> (muscles, os, eau, organes).`); }
    if (P.taille) { const imc = pc / (P.taille / 100) ** 2; L.push(`IMC ${kg(imc)} : chez un sportif l'IMC surestime souvent, la masse grasse est plus parlante.`); }
    if (P.poidsCible) L.push(`Objectif ${kg(P.poidsCible)} kg : encore ${kg(Math.abs(pc - P.poidsCible))} kg${Math.abs(pc - P.poidsCible) > 0.5 ? `, soit environ ${Math.ceil(Math.abs(pc - P.poidsCible) / (P.objectif === 'seche' ? .5 : .3))} semaines à un rythme sain` : ''}.`);
    if (m30.length < 4) act(2, 'Pèse-toi 3 fois par semaine le matin à jeun : la moyenne de la semaine est bien plus fiable qu\'une pesée isolée.');
    A.blocs.push({ t: 'Poids', ic: 'scale', L });
  } else act(2, 'Ajoute ton poids (Progrès › Poids, ou import Santé) : il permet de calculer tes kilos de gras et de muscle, et tes calories.');
  // --- Entraînement
  if (f.length) {
    const L = [], obj = db.reglages.n, s28 = f.filter(s => now - s.date < 28 * DAY).length, parSem = s28 / 4;
    L.push(`Régularité : <b>${kg(parSem)} séance(s) par semaine</b> sur les 4 dernières semaines (objectif ${obj}).`);
    if (parSem < obj - .5) act(1, `Ta priorité n°1 : la régularité. Vise tes ${obj} séances chaque semaine, même courtes : c'est ce qui fait progresser.`);
    const progs = [], stag = [];
    for (const id of new Set(f.flatMap(s => s.ex.map(e => e.id)))) {
      const h = historique(id).filter(x => now - x.date < 70 * DAY); if (h.length < 2 || !EX[id]) continue;
      const a = best1rm(h[0].e), b = best1rm(h[h.length - 1].e); if (!a) continue;
      progs.push({ nom: EX[id].nom, g: (b - a) / a });
      if (h.length >= 4 && Math.max(...h.slice(-3).map(x => best1rm(x.e))) <= Math.max(...h.slice(0, -3).map(x => best1rm(x.e)))) stag.push(EX[id].nom);
    }
    if (progs.length) {
      const moy = progs.reduce((x, p) => x + p.g, 0) / progs.length, top = progs.sort((x, y) => y.g - x.g)[0];
      L.push(`Force : <b>${moy >= 0 ? '+' : ''}${Math.round(moy * 100)} %</b> en moyenne sur ${progs.length} exercice(s) ces 10 dernières semaines. Meilleure progression : ${esc(top.nom)} (+${Math.round(top.g * 100)} %).`);
      A.resume.push(`force ${moy >= 0 ? '+' : ''}${Math.round(moy * 100)} % en 10 semaines`);
      if (A.base && A.der.gras - A.base >= 1.5 && moy > .03) L.push('Bon signe : ta force monte, donc ta masse musculaire n\'a très probablement pas baissé, quoi qu\'en dise le scanner.');
    }
    if (stag.length) { L.push(`Stagnation sur : ${stag.slice(0, 3).map(esc).join(', ')}.`); act(2, `Pour ${stag[0]} : passe 2 semaines sur une autre fourchette de reps (ex. 6–8 au lieu de 8–12) ou fais une semaine de décharge.`); }
    const v = seriesParMuscle(7), faibles = ['pectoraux', 'dos', 'epaules', 'quadriceps', 'ischios', 'fessiers'].filter(m => (v[m] || 0) < 8);
    if (f.filter(s => now - s.date < 7 * DAY).length >= 2 && faibles.length) L.push(`Muscles peu travaillés cette semaine (< 8 séries) : ${faibles.map(m => MUSCLES[m].replace(' (grand dorsal)', '').toLowerCase()).join(', ')}.`);
    A.blocs.push({ t: 'Entraînement', ic: 'chart', L });
    A.resume.unshift(`${kg(parSem)} séance(s)/semaine`);
  } else act(1, 'Lance ta première séance (ou importe ton historique Basic-Fit) : l\'analyse de ta progression apparaîtra ici.');
  // --- Nutrition
  {
    const L = [], o = P.objectif;
    if (pc) {
      const prot = o === 'seche' ? 2.2 : o === 'forme' ? 1.6 : 2;
      L.push(`Protéines : <b>${Math.round(pc * prot)} g par jour</b> (${prot} g/kg), réparties sur 3–4 repas.`);
      if (P.sexe && P.age && P.taille) {
        const bmr = 10 * pc + 6.25 * P.taille - 5 * P.age + (P.sexe === 'homme' ? 5 : -161);
        const tdee = bmr * (db.reglages.n >= 4 ? 1.55 : 1.45), ajust = A.confirmee && o !== 'seche' ? (o === 'forme' ? -300 : 0) : { seche: -350, muscle: 200, force: 150, forme: 0 }[o], cible = Math.round((tdee + ajust) / 50) * 50;
        const lip = Math.round(pc * .9), glu = Math.round((cible - Math.round(pc * prot) * 4 - lip * 9) / 4);
        L.push(`Maintien estimé : ~${Math.round(tdee / 50) * 50} kcal. Pour ton objectif « ${OBJECTIFS[o][0].toLowerCase()} » : <b>~${cible} kcal par jour</b> (${ajust > 0 ? '+' : ajust < 0 ? '−' : ''}${Math.abs(ajust) || ''}${ajust ? ' kcal' : 'maintien'}).`);
        L.push(`Répartition indicative : ${Math.round(pc * prot)} g de protéines · ${lip} g de lipides · ${Math.max(0, glu)} g de glucides.`);
        L.push('Ce sont des estimations : ajuste de ±150 kcal selon l\'évolution de ton poids moyen sur 2 semaines.');
        L.push('<b>Idées de repas adaptés</b> : ouvre « Recettes » depuis l\'accueil.');
      } else L.push('Renseigne ton sexe, ton âge et ta taille (Réglages › Mon profil) pour obtenir tes calories et ta répartition.');
    } else L.push('Ajoute ton poids pour obtenir tes besoins en protéines et en calories.');
    A.blocs.push({ t: 'Nutrition', ic: 'food', L });
  }
  // --- Actions selon l'objectif
  const o = P.objectif;
  if (o === 'seche' || A.confirmee) {
    act(2, 'Déficit léger : environ 300–400 kcal sous ton maintien, pas plus (sinon tu perds du muscle). Garde tes charges lourdes.');
    act(3, 'Marche 8 000 à 10 000 pas par jour et ajoute 2 séances de 20–30 min de cardio léger par semaine.');
  } else if (A.hausse) {
    act(2, `Ne change pas encore ton alimentation : si la nouvelle mesure confirme la hausse, passe ${o === 'forme' ? 'en léger déficit (−300 kcal)' : 'au maintien (sans surplus)'} pendant 4 semaines, puis refais le point.`);
    act(3, 'En attendant, vise 8 000 pas par jour : ça aide à garder la masse grasse sous contrôle sans freiner la prise de muscle.');
  }
  if (o === 'muscle') act(3, 'Léger surplus (+200 kcal) et 8 h de sommeil : la prise de muscle se fait surtout en dehors de la salle.');
  if (o === 'force') act(3, 'Garde 3 min de repos sur les gros exercices et note chaque série : la force progresse par petits paliers.');
  act(4, 'Mesure aussi ton tour de taille au nombril chaque semaine : si ton poids est stable et que ta taille diminue, tu perds du gras et tu gagnes du muscle.');
  act(4, 'Dors 7 à 9 h et limite l\'alcool : le manque de sommeil fait stocker du gras et ralentit la récupération.');
  A.actions.sort((a, b) => a.prio - b.prio);
  return A;
}
function vueAnalyse() {
  const A = analyse(), P = db.profil;
  let h = `<div class="topbar"><button class="pill" data-a="fermerAnalyse">‹ Retour</button><b class="sp" style="text-align:center">Mon analyse</b><span style="width:70px"></span></div>
  <div class="card hero"><div class="kicker">${esc(P.prenom ? P.prenom.toUpperCase() + ' · ' : '')}${OBJECTIFS[P.objectif][0].toUpperCase()}</div><div class="big" style="font-size:22px;margin:4px 0">Où tu en es</div>
  <p style="margin:0">${A.resume.length ? A.resume.map(esc).join(' · ') : 'Ajoute des données pour une analyse complète.'}</p>
  <p class="small mute" style="margin:8px 0 0">Calculée le ${fmtDate(Date.now(), { day: 'numeric', month: 'long' })} à partir de tes séances, de ton poids et de ta composition.</p></div>
  <h2>TON PLAN D'ACTION</h2><div class="card"><ol style="margin:0;padding-left:20px">${A.actions.slice(0, 6).map(a => `<li style="margin:8px 0">${esc(a.txt)}</li>`).join('')}</ol></div>`;
  for (const b of A.blocs) h += `<h2>${b.t.toUpperCase()}</h2><div class="card tip"><div class="ic" style="background:rgba(255,255,255,.12)">${icone(b.ic, '#ffffff')}</div><div class="sp">${b.L.map(l => `<p style="margin:0 0 8px">${l}</p>`).join('')}</div></div>`;
  if (!P.sexe || !P.age || !P.taille) h += `<button class="btn sec" data-a="profil">Compléter mon profil (sexe, âge, taille)</button>`;
  h += db.ia.key ? `<button class="btn" style="margin-top:12px" data-a="iaAnalyse">✨ Analyse approfondie par le coach IA</button>` : `<p class="small mute" style="text-align:center">Active le coach IA (Réglages) pour une analyse encore plus détaillée et un plan sur 8 semaines.</p>`;
  h += `<p class="small mute" style="text-align:center">Conseils indicatifs, pas un avis médical.</p>`;
  return h;
}

// ---------- Fiches exercices : technique + vidéo de démonstration ----------
// [nom anglais pour la recherche vidéo, 3 points clés]
const TECH = {
  dc_barre: ['barbell bench press', ['Omoplates serrées et basses, léger cambré, pieds au sol.', 'Descends la barre au bas des pectoraux, coudes à ~45° du buste.', 'Pousse en gardant les fesses sur le banc et les poignets droits.']],
  dc_halteres: ['dumbbell bench press', ['Omoplates serrées, haltères au-dessus des épaules.', 'Descends lentement jusqu\'à sentir l\'étirement des pecs.', 'Pousse en rapprochant légèrement les haltères en haut.']],
  dc_incline_halteres: ['incline dumbbell press', ['Banc incliné à 30°, pas plus.', 'Coudes légèrement sous les épaules, descente contrôlée.', 'Pousse vers le haut sans cogner les haltères.']],
  chest_press: ['chest press machine', ['Règle le siège : poignées à hauteur du milieu des pecs.', 'Dos collé au dossier, omoplates serrées.', 'Pousse sans verrouiller les coudes, retour lent.']],
  pec_deck: ['pec deck fly', ['Coudes légèrement fléchis et fixes.', 'Ramène les bras en serrant les pectoraux.', 'Retour lent jusqu\'à l\'étirement, sans à-coup.']],
  ecarte_poulie: ['cable chest fly', ['Un pied en avant, buste légèrement penché.', 'Bras en arc de cercle, coudes un peu fléchis.', 'Serre les pecs 1 s en fin de mouvement.']],
  ecarte_halteres: ['dumbbell fly', ['Coudes légèrement fléchis tout le long.', 'Descends en arc jusqu\'à hauteur des épaules.', 'Remonte en « serrant un tronc d\'arbre ».']],
  dips: ['chest dips', ['Buste légèrement penché en avant pour les pecs.', 'Descends jusqu\'à ce que les épaules soient au niveau des coudes.', 'Épaules basses, loin des oreilles.']],
  pompes: ['push up proper form', ['Corps gainé, droit des épaules aux talons.', 'Mains un peu plus larges que les épaules.', 'Poitrine près du sol, coudes à ~45°.']],
  tractions: ['pull up proper form', ['Prise un peu plus large que les épaules.', 'Commence en abaissant les omoplates, puis tire les coudes vers les hanches.', 'Menton au-dessus de la barre, descente contrôlée bras tendus.']],
  tractions_assistees: ['assisted pull up machine', ['Plus il y a de poids, plus c\'est facile.', 'Tire les coudes vers le bas et l\'arrière.', 'Descends lentement jusqu\'aux bras tendus.']],
  tirage_vertical: ['lat pulldown', ['Cuisses bloquées, buste légèrement incliné en arrière.', 'Tire la barre vers le haut de la poitrine.', 'Pense « coudes dans les poches », pas avec les bras.']],
  tirage_horizontal: ['seated cable row', ['Dos droit, poitrine sortie, pieds calés.', 'Tire la poignée vers le nombril en serrant les omoplates.', 'Ne balance pas le buste, retour lent.']],
  rowing_barre: ['barbell row', ['Buste penché à ~45°, dos plat, genoux fléchis.', 'Tire la barre vers le bas du ventre.', 'Serre les omoplates en haut, sans te redresser.']],
  rowing_haltere: ['one arm dumbbell row', ['Main et genou en appui sur le banc, dos plat.', 'Tire le coude vers la hanche.', 'Ne tourne pas le buste pour tricher.']],
  dev_militaire: ['overhead press barbell', ['Debout, fessiers et abdos serrés.', 'Barre devant le visage, puis passe la tête sous la barre en haut.', 'Ne te cambre pas : gainage maximal.']],
  shoulder_press_machine: ['shoulder press machine', ['Poignées à hauteur des épaules au départ.', 'Dos collé au dossier.', 'Pousse sans verrouiller, redescends jusqu\'aux oreilles.']],
  dev_halteres_assis: ['seated dumbbell shoulder press', ['Dossier presque vertical, dos collé.', 'Haltères à hauteur des oreilles au départ.', 'Pousse en arc vers le haut, sans cambrer.']],
  elev_laterales: ['dumbbell lateral raise', ['Charge légère : ce sont les épaules qui travaillent, pas l\'élan.', 'Monte les coudes jusqu\'à hauteur des épaules.', 'Petit doigt légèrement plus haut, descente lente.']],
  face_pull: ['face pull cable', ['Poulie à hauteur du visage, corde.', 'Tire vers le front en écartant les mains.', 'Finis coudes hauts, omoplates serrées.']],
  oiseau: ['rear delt dumbbell fly', ['Buste penché presque à l\'horizontale, dos plat.', 'Écarte les bras sur les côtés, coudes légèrement fléchis.', 'Charge légère, mouvement contrôlé.']],
  shrugs: ['dumbbell shrug', ['Bras tendus, haltères le long du corps.', 'Monte les épaules vers les oreilles.', 'Tiens 1 s en haut, sans rouler les épaules.']],
  curl_barre: ['barbell curl', ['Coudes collés au corps et immobiles.', 'Monte sans balancer le buste.', 'Descends lentement jusqu\'aux bras presque tendus.']],
  curl_marteau: ['hammer curl', ['Prise neutre (pouces vers le haut).', 'Coudes fixes le long du corps.', 'Contrôle la descente.']],
  ext_triceps_poulie: ['tricep pushdown', ['Coudes collés au corps et fixes.', 'Pousse jusqu\'aux bras tendus, serre les triceps.', 'Remonte jusqu\'à 90° seulement.']],
  ext_triceps_haltere: ['overhead dumbbell tricep extension', ['Coudes pointés vers le haut, proches de la tête.', 'Descends l\'haltère derrière la tête.', 'Tends les bras sans écarter les coudes.']],
  barre_front: ['skull crusher', ['Allongé, bras verticaux, barre EZ si possible.', 'Descends vers le front en pliant seulement les coudes.', 'Coudes fixes, ne les écarte pas.']],
  squat: ['barbell back squat', ['Barre sur les trapèzes, pieds largeur d\'épaules, pointes légèrement ouvertes.', 'Descends hanches en arrière, genoux dans l\'axe des pieds, dos droit.', 'Remonte en poussant dans tout le pied, cuisses au moins parallèles.']],
  goblet_squat: ['goblet squat', ['Haltère contre la poitrine, coudes vers le bas.', 'Descends entre les genoux, buste droit.', 'Pousse dans les talons pour remonter.']],
  presse: ['leg press', ['Pieds largeur d\'épaules au milieu de la plateforme.', 'Descends jusqu\'à ~90° sans décoller le bas du dos.', 'Pousse sans verrouiller les genoux.']],
  fentes_bulgares: ['bulgarian split squat', ['Pied arrière posé sur un banc.', 'Descends droit, genou avant au-dessus du pied.', 'Pousse dans le talon avant.']],
  leg_extension: ['leg extension machine', ['Genou aligné avec l\'axe de la machine.', 'Tends les jambes et serre les quadriceps 1 s.', 'Redescends lentement.']],
  leg_curl: ['lying leg curl', ['Hanches collées au banc.', 'Ramène les talons vers les fesses.', 'Descente lente et contrôlée.']],
  sdt_roumain: ['romanian deadlift', ['Genoux légèrement fléchis et fixes.', 'Pousse les hanches en arrière, barre le long des cuisses, dos plat.', 'Descends jusqu\'à l\'étirement des ischios, remonte en serrant les fessiers.']],
  sdt_halteres: ['dumbbell romanian deadlift', ['Haltères le long des cuisses, genoux souples.', 'Hanches en arrière, dos plat.', 'Remonte en serrant les fessiers.']],
  souleve_terre: ['conventional deadlift', ['Barre au-dessus du milieu du pied, dos plat, poitrine sortie.', 'Pousse dans le sol, barre collée aux jambes.', 'Verrouille hanches et genoux ensemble, sans te pencher en arrière.']],
  hip_thrust: ['barbell hip thrust', ['Haut du dos sur le banc, pieds à plat.', 'Monte les hanches jusqu\'à l\'alignement épaules-genoux.', 'Serre fort les fessiers 1 s, menton rentré.']],
  abducteurs: ['hip abductor machine', ['Dos collé au dossier.', 'Écarte les jambes en contrôlant.', 'Retour lent sans laisser les charges claquer.']],
  adducteurs: ['hip adductor machine', ['Dos collé au dossier.', 'Rapproche les jambes en serrant.', 'Ouvre lentement.']],
  mollets_debout: ['standing calf raise', ['Avant du pied sur le bord, talons dans le vide.', 'Monte le plus haut possible, tiens 1 s.', 'Descends jusqu\'à l\'étirement complet.']],
  mollets_halteres: ['dumbbell calf raise', ['Sur une marche, haltère en main.', 'Monte haut et tiens 1 s.', 'Descente complète et lente.']],
  crunch_machine: ['ab crunch machine', ['Enroule le buste, ne tire pas avec les bras.', 'Expire en contractant les abdos.', 'Retour lent.']],
  crunch_poulie: ['cable crunch', ['À genoux, corde derrière la tête.', 'Enroule le buste vers les genoux.', 'Les hanches ne bougent pas.']],
  crunch_sol: ['crunch proper form', ['Bas du dos au sol.', 'Décolle les épaules en enroulant.', 'Ne tire pas sur la nuque.']],
  releve_jambes: ['hanging leg raise', ['Suspendu, épaules engagées.', 'Monte les jambes en enroulant le bassin.', 'Pas d\'élan, descente contrôlée.']],
  pullover_poulie: ['cable straight arm pulldown', ['Face à la poulie haute, bras presque tendus, buste légèrement penché.', 'Descends la barre ou la corde vers les cuisses en gardant les bras fixes.', 'Sens le dos travailler, remonte lentement.']],
  tirage_haut_unilateral: ['single arm cable lat pulldown', ['À genoux face à la poulie haute, poignée dans une main.', 'Tire le coude vers la hanche en gardant le buste stable.', 'Remonte lentement jusqu\'à l\'étirement du dos.']],
  curl_poulie_haute: ['high cable curl', ['Face à la poulie haute, bras tendus à hauteur des épaules.', 'Plie les coudes pour amener la poignée vers la tête.', 'Coudes fixes, retour lent.']],
  ecarte_poulie_haute: ['single arm high to low cable fly', ['Poulie haute, de côté, un pas en avant.', 'Descends le bras en arc vers la hanche opposée, coude légèrement fléchi.', 'Serre le pectoral 1 s, retour lent.']],
  dc_incline_barre: ['incline barbell bench press', ['Banc incliné à 30°, omoplates serrées.', 'Descends la barre en haut de la poitrine.', 'Pousse en gardant les fesses sur le banc.']],
  rowing_pendlay: ['pendlay row', ['Barre au sol, buste presque parallèle au sol, dos plat.', 'Tire la barre vers le bas des côtes de façon explosive.', 'Repose la barre au sol à chaque répétition.']],
  leg_curl_haltere: ['dumbbell lying leg curl', ['Allongé sur le ventre sur le banc, haltère tenu entre les pieds.', 'Ramène les talons vers les fesses sans décoller les hanches.', 'Redescends lentement, charge légère au début.']],
  curl_incline: ['incline dumbbell curl', ['Assis sur un banc incliné à 45°, bras pendants derrière le buste.', 'Monte les haltères sans avancer les coudes.', 'Descends lentement jusqu\'à l\'étirement complet.']],
  curl_concentre: ['concentration curl', ['Assis, coude calé contre l\'intérieur de la cuisse.', 'Monte l\'haltère vers l\'épaule en serrant le biceps.', 'Descente lente, bras presque tendu.']],
  step_up: ['dumbbell step up', ['Un pied entier sur le banc, haltères en main, buste droit.', 'Monte en poussant dans le talon du pied posé, sans t\'aider de la jambe arrière.', 'Redescends lentement ; fais toutes les reps d\'une jambe puis change.']],
  releve_jambes_sol: ['lying leg raise', ['Allongé sur le dos, mains sous les fesses, bas du dos plaqué au sol.', 'Monte les jambes tendues à la verticale.', 'Redescends lentement sans toucher le sol.']],
  crunch_bicyclette: ['bicycle crunch', ['Allongé, mains derrière la tête, jambes levées.', 'Amène le coude vers le genou opposé en tendant l\'autre jambe.', 'Alterne lentement les côtés, sans tirer sur la nuque.']],
  dc_serre: ['close grip bench press', ['Mains écartées de la largeur des épaules, pas plus serré.', 'Coudes près du corps en descendant au bas des pecs.', 'Pousse en verrouillant avec les triceps.']],
  gainage_roue: ['ab wheel rollout', ['À genoux, abdos serrés, dos arrondi légèrement.', 'Avance la roue sans creuser le dos.', 'Reviens en contractant les abdos.']],
};
function idVideo(lien) {
  const t = String(lien || '').trim();
  const m = t.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/) || t.match(/^([\w-]{11})$/);
  if (!m) return null;
  const tt = t.match(/[?&](?:t|start)=(\d+)(?:s)?/);
  return { id: m[1], debut: tt ? +tt[1] : 0, court: /shorts\//.test(t) };
}
function rechercheYT(ex, court) {
  const en = (TECH[ex.id] || [])[0], q = court ? `${en || ex.nom} form #shorts` : `${ex.nom} technique exécution`;
  return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) + (court ? '&sp=EgIYAQ%253D%253D' : '');
}
function alternatives(id, n = 6) {
  const ex = EX[id], exclus = new Set(Object.keys(db.remplacements || {}));
  if (!ex) return [];
  const ch = (a, b) => a.filter(m => b.includes(m)).length;
  return LIB.filter(e => e.id !== id && !exclus.has(e.id) && faisable(e.id) && e.p.length)
    .map(e => ({ e, sc: ch(e.p, ex.p) * 3 + (e.p[0] === ex.p[0] ? 2 : 0) + ch(e.s, ex.s) + ch(e.p, ex.s) * .5 + (e.poly === ex.poly ? 1 : 0) }))
    .filter(x => x.sc >= 4).sort((a, b) => b.sc - a.sc).slice(0, n).map(x => x.e);
}
function listeAlternatives(id, iSeance) {
  const alts = alternatives(id), remp = (db.remplacements || {})[id];
  if (!alts.length) return '<p class="small mute">Pas d\'alternative proche dans la bibliothèque.</p>';
  return `${remp && EX[remp] ? `<div class="sug" style="margin:0 0 10px"><span>🔁</span><span class="sp">Dans ton programme, cet exercice est remplacé par <b>${esc(EX[remp].nom)}</b>.</span><button class="pill" data-a="rempAnnuler" data-v="${id}">Annuler</button></div>` : ''}
  <div class="list">${alts.map(e => `<div><div class="row" style="align-items:flex-start"><button class="sp exo-lien" data-a="fiche" data-v="${e.id}"><b>${esc(e.nom)}</b><span class="small mute" style="display:block">${[...e.p, ...e.s].map(m => MUSCLES[m].replace(' (grand dorsal)', '')).join(', ')}${(db.videos || {})[e.id] ? ' · ▶︎ démo' : ''}</span></button></div>
  <div class="row" style="gap:8px;margin-top:6px">${iSeance != null ? `<button class="pill on" style="font-size:13px" data-a="altSeance" data-v="${e.id}" data-i="${iSeance}">Aujourd'hui</button>` : ''}<button class="pill" style="font-size:13px" data-a="altToujours" data-v="${e.id}" data-o="${id}">${remp === e.id ? '✓ Dans mon programme' : 'Toujours à la place'}</button></div></div>`).join('')}</div>`;
}
function modalAlternatives(i) {
  const id = db.encours.ex[i].id, ex = EX[id];
  modal(`<div class="row"><div class="sp"><div class="kicker">ALTERNATIVES</div><div class="big">Remplacer ${esc(ex.nom)}</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <p class="small mute">« Aujourd'hui » change seulement cette séance. « Toujours à la place » le remplace aussi dans ton programme pour les prochaines séances.</p>
  ${listeAlternatives(id, i)}`);
}
function ficheExo(id) {
  const ex = EX[id]; if (!ex) return;
  const v = (db.videos || {})[id], c = {};
  ex.s.forEach(m => c[m] = '#9aa3b5'); ex.p.forEach(m => c[m] = encre());
  const tech = TECH[id];
  const lecteur = v ? `<div class="video ${v.court ? 'vert' : ''}"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?playsinline=1&rel=0&modestbranding=1${v.debut ? '&start=' + v.debut : ''}" title="Démonstration ${esc(ex.nom)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
    <button class="pill" style="margin-top:8px" data-a="videoSuppr" data-v="${id}">Changer de vidéo</button>` :
    `<div class="card" style="background:var(--card2);margin:0"><b>🎬 Démo vidéo</b><p class="small mute" style="margin:6px 0 10px">Trouve une vidéo qui te plaît sur YouTube, copie son lien (Partager › Copier le lien) et colle-le ici : elle se lira ensuite directement dans l'app.</p>
    <div class="row" style="gap:8px"><a class="btn sec" style="flex:1;min-height:44px;text-decoration:none" href="${rechercheYT(ex)}" target="_blank" rel="noopener">▶︎ Vidéos</a><a class="btn sec" style="flex:1;min-height:44px;text-decoration:none;margin:0" href="${rechercheYT(ex, true)}" target="_blank" rel="noopener">⚡ Shorts</a></div>
    <div class="row" style="gap:8px;margin-top:10px"><input type="text" id="lienYT" placeholder="Colle le lien YouTube ici" autocomplete="off" autocapitalize="off"><button class="pill on" style="min-height:46px" data-a="videoColler" data-v="${id}">OK</button></div></div>`;
  modal(`<div class="row"><div class="sp"><div class="kicker">${ex.p.map(m => MUSCLES[m]).join(' · ').toUpperCase() || 'EXERCICE'}</div><div class="big">${esc(ex.nom)}</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <div style="margin-top:12px">${lecteur}</div>
  ${tech ? `<h2>TECHNIQUE</h2><ol style="margin:0;padding-left:20px">${tech[1].map(t => `<li style="margin:6px 0">${t}</li>`).join('')}</ol>` : ''}
  <h2>MUSCLES</h2><div class="row" style="align-items:center;gap:12px"><div class="bodies" style="width:150px;flex:none">${corpsSVG(true, c, '', false)}${corpsSVG(false, c, '', false)}</div>
  <div class="small"><div><span style="color:${encre()}">●</span> Principaux : ${ex.p.map(m => MUSCLES[m]).join(', ') || '—'}</div>${ex.s.length ? `<div style="margin-top:4px"><span style="color:#9aa3b5">●</span> Secondaires : ${ex.s.map(m => MUSCLES[m]).join(', ')}</div>` : ''}
  <div class="mute" style="margin-top:8px">Matériel : ${(EQ_EX[id] || []).map(e => EQUIP[e]).join(', ') || 'poids du corps'}${(EQ_EX[id] || []).length ? (faisable(id, true) ? ' · 🏠 faisable à la maison' : ' · salle uniquement') : ''}</div>
  <div class="mute" style="margin-top:4px">${ex.min}–${ex.max} reps · repos ${Math.floor(ex.repos / 60)} min${ex.repos % 60 ? ' ' + ex.repos % 60 : ''}</div></div></div>
  <h2>ALTERNATIVES 👎 TU N'AIMES PAS CET EXERCICE ?</h2>${listeAlternatives(id, db.encours ? (i => i < 0 ? null : i)(db.encours.ex.findIndex(e => e.id === id)) : null)}`);
}

// ---------- Mémoire du coach (les messages sont effacés, l'essentiel est retenu) ----------
const Memoire = {
  enCours: false,
  async retenir() {
    const msgs = db.chat.msgs;
    if (!db.ia.key || !msgs.length || this.enCours) return false;
    this.enCours = true;
    try {
      const A = await chargerSDK(), client = new A({ apiKey: db.ia.key, dangerouslyAllowBrowser: true });
      const transcription = msgs.map(m => (m.role === 'user' ? 'Utilisateur : ' : 'Coach : ') + texteBloc(m.content)).join('\n\n');
      const stream = client.beta.messages.stream({
        model: 'claude-opus-5-5', max_tokens: 4000, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
        output_config: { effort: 'low', format: { type: 'json_schema', schema: { type: 'object', properties: { memoire: { type: 'array', items: { type: 'string' } } }, required: ['memoire'], additionalProperties: false } } },
        system: `Tu tiens la mémoire à long terme d'un coach de musculation. À partir de la mémoire actuelle et de la dernière conversation, renvoie la mémoire mise à jour : au plus 20 points très courts (une phrase chacun), en français, à la 2e personne (« Tu… »).
Garde uniquement ce qui sera utile plus tard : objectifs et motivations, préférences (exercices aimés ou détestés, horaires, style), douleurs ou blessures, contraintes (temps, matériel, travail), habitudes (sommeil, alimentation), ressentis récurrents, conseils importants que le coach a donnés et que l'utilisateur a acceptés.
N'enregistre pas ce que l'app connaît déjà (séances, charges, poids, programme). Fusionne les doublons, mets à jour ce qui a changé, supprime ce qui est obsolète ou contredit. Si l'utilisateur demande d'oublier quelque chose, retire-le. Ne garde aucune donnée sensible inutile.`,
        messages: [{ role: 'user', content: `Mémoire actuelle :\n${db.coachMem.map(m => '- ' + m.t).join('\n') || '(vide)'}\n\nDernière conversation :\n${transcription}` }],
      });
      const fin = await stream.finalMessage();
      if (fin.stop_reason === 'refusal') return false;
      const anciens = new Map(db.coachMem.map(m => [m.t, m.d]));
      db.coachMem = JSON.parse(texteBloc(fin.content)).memoire.slice(0, 20).map(t => ({ t: String(t).slice(0, 220), d: anciens.get(t) || Date.now() }));
      save(); return true;
    } catch (e) { return false; } finally { this.enCours = false; }
  },
  // retient puis efface la conversation
  async effacer(silencieux) {
    if (!db.chat.msgs.length || IA.busy) return;
    const ok = await this.retenir();
    db.chat = { msgs: [], contexte: null }; save();
    if (state.tab === 'coach') render();
    if (!silencieux) toast(ok ? 'Messages effacés · le coach a retenu l\'essentiel 🧠' : 'Messages effacés');
  },
};
let quitteLe = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') quitteLe = Date.now();
  else if (quitteLe && Date.now() - quitteLe > 10 * 60000 && db.chat.msgs.length && db.coachMem !== undefined && (db.ia.effacer ?? 'quitter') === 'quitter') Memoire.effacer(true);
});
function modalMemoire() {
  const L = db.coachMem;
  modal(`<div class="row"><div class="sp"><div class="kicker">COACH IA</div><div class="big">🧠 Mémoire du coach</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <p class="small mute">Les messages sont effacés, mais le coach retient l'essentiel pour mieux te conseiller. Cette mémoire reste sur ton téléphone ; elle n'est envoyée qu'à Anthropic avec tes questions.</p>
  ${L.length ? `<div class="list">${L.map((m, i) => `<div class="row"><span class="sp">${esc(m.t)}<span class="small mute" style="display:block">${fmtDate(m.d, { day: 'numeric', month: 'short' })}</span></span><button class="pill" style="min-height:32px;padding:4px 10px" data-a="memSuppr" data-v="${i}" aria-label="Oublier">✕</button></div>`).join('')}</div>
  <button class="btn red" style="margin-top:14px" data-a="memTout">Tout oublier</button>` : '<p class="mute">Rien pour l\'instant. Discute avec le coach : il retiendra tes objectifs, tes préférences et tes contraintes.</p>'}
  <div class="small mute" style="margin:16px 0 8px">Effacer les messages</div>
  <div class="seg">${[['quitter', 'En quittant l\'app'], ['manuel', 'Seulement avec 🗑️']].map(([v, n]) => `<button data-a="memMode" data-v="${v}" class="${(db.ia.effacer ?? 'quitter') === v ? 'on' : ''}">${n}</button>`).join('')}</div>`);
}

// ---------- Coach IA ----------
const QUESTIONS = ['Crée-moi une séance pour aujourd\'hui', 'Quelles charges pour ma prochaine séance ?', 'Analyse ma semaine', 'Je stagne, que faire ?', 'Comment progresser plus vite ?', 'Combien de protéines par jour ?'];
function vueCoach() {
  let h = `<div class="hello">Intelligence artificielle</div><div class="row"><h1 class="sp">Coach IA</h1>${db.ia.key ? `<button class="pill" data-a="memoire">🧠 ${db.coachMem.length || ''}</button>` : ''}${db.chat.msgs.length ? '<button class="pill" data-a="chatReset" aria-label="Effacer les messages">🗑️</button>' : ''}</div>`;
  if (!db.ia.key) return h + `<div class="card hero"><div class="kicker">ACTIVER LE COACH</div><p style="margin:6px 0 12px">Pose tes questions sur tes charges, ta progression ou ta récupération. Le coach connaît tout ton historique.</p><button class="btn" data-a="tab" data-v="reglages">Configurer (2 min)</button></div>`;
  const msgs = db.chat.msgs;
  if (!msgs.length && !IA.busy) h += `<div class="card hero"><div class="kicker">TON COACH PERSONNEL</div><p style="margin:6px 0 0">Il voit tes séances, tes charges, ta fatigue musculaire et ton poids. Demande-lui par exemple :</p></div>`;
  h += '<div class="chat">' + msgs.map((m, i) => m.role === 'user' ? `<div class="bul moi">${esc(m.content)}</div>` : `<div class="bul ia">${mdLite(texteBloc(m.content))}${/(\d+\s*[x×]\s*\d+)|séries?|reps|répétitions/i.test(texteBloc(m.content)) ? `<button class="pill" style="margin-top:10px;font-size:13px" data-a="iaVersSeance" data-v="${i}">🏋️ Lancer cette séance</button>` : ''}</div>`).join('');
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
  h += `<button class="btn" style="margin-bottom:10px" data-a="analyse">📋 Mon analyse complète</button><button class="btn sec" style="margin-bottom:12px" data-a="import">📥 Importer mes séances Basic-Fit</button>`;
  if (!f.length) h += '<div class="card mute">Termine ta première séance ou importe ton historique pour voir ta progression.</div>';
  else {
    const ids = [...new Set(f.flatMap(s => s.ex.map(e => e.id)))].filter(id => EX[id]);
    if (!ids.includes(state.exo)) state.exo = ids[0];
    const hh = historique(state.exo), vals = hh.map(x => best1rm(x.e)), rec = Math.max(0, ...vals);
    h += `<div class="card"><select data-a="exo" aria-label="Exercice">${ids.map(id => `<option value="${id}" ${id === state.exo ? 'selected' : ''}>${EX[id].nom}</option>`).join('')}</select>
    <div style="margin-top:12px">${chart([{ col: encre(), pts: hh.map(x => ({ x: x.date, y: best1rm(x.e) })) }, { col: '#7dd3fc', dash: 1, pts: hh.map(x => ({ x: x.date, y: chargeMax(x.e) })) }])}</div>
    <div class="legend"><span><i style="background:${encre()}"></i>1RM estimé</span><span><i style="background:#7dd3fc"></i>Charge max</span></div>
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
    h += `<h2>HISTORIQUE</h2><div class="card list">${f.slice().reverse().map(s => `<div><button class="row" style="width:100%;text-align:left" data-a="detail" data-v="${s.id}"><div class="sp"><div class="b">${esc(s.nom)}</div><div class="small mute">${fmtDate(s.date)} · ${nbSeries(s)} séries · ${Math.round((s.duree || 0) / 60000)} min${s.src === 'import' ? ' · importée' : ''}</div></div><span class="mute">›</span></button></div>`).join('')}</div>`;
  }
  h += sectionCompo();
  const P = db.poids.slice().sort((a, b) => a.d - b.d);
  h += `<h2>POIDS CORPOREL</h2><div class="card">${chart([{ col: '#7dd3fc', pts: P.map(p => ({ x: p.d, y: p.kg })) }], 150)}
  <div class="row" style="margin-top:10px"><input type="text" inputmode="decimal" placeholder="Ton poids (kg)" id="poidsIn" aria-label="Poids en kg"><button class="pill on" data-a="ajoutPoids" style="min-height:44px">Ajouter</button></div>
  ${P.length && db.profil.poidsCible ? (() => { const dep = P[0].kg, cur = P[P.length - 1].kg, cib = db.profil.poidsCible, pct = dep === cib ? 100 : Math.max(0, Math.min(100, (dep - cur) / (dep - cib) * 100)); return `<div class="row small" style="margin-top:10px"><span class="sp">Objectif ${kg(cib)} kg</span><span class="mute">${Math.abs(cur - cib) < 0.3 ? 'atteint 🎉' : 'encore ' + kg(Math.abs(cur - cib)) + ' kg'}</span></div><div class="bar"><i style="width:${pct.toFixed(0)}%"></i></div>`; })() : ''}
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
  chargerScriptWidget();
  const pf = db.profil;
  return `<div class="hello">Préférences</div><h1>Réglages</h1>
  <h2>MON PROFIL</h2><div class="card"><div class="row"><div class="sp"><div class="b">${esc(pf.prenom || 'Sans prénom')}</div><div class="small mute">${OBJECTIFS[pf.objectif][2]} ${OBJECTIFS[pf.objectif][0]} · ${NIVEAUX[pf.niveau][0]} · ${pf.lieu === 'maison' ? 'Maison' : 'Salle'}</div>
  <div class="small mute">Maison : ${pf.equipMaison.map(e => EQUIP[e].toLowerCase()).join(', ') || 'poids du corps'}</div>
  ${pf.priorites.length ? `<div class="small mute">Priorités : ${pf.priorites.map(m => MUSCLES[m].replace(' (grand dorsal)', '')).join(', ')}</div>` : ''}${pf.zones.length ? `<div class="small mute">Zones sensibles : ${pf.zones.map(z => ZONES[z][0]).join(', ')}</div>` : ''}</div><button class="pill" data-a="profil">Modifier</button></div></div>
  <h2>ÉCRAN DE VEILLE</h2><div class="card">
  <label class="row"><span class="sp">Écran de veille <span class="small mute" style="display:block">Horloge épurée sur ton fond d'écran quand tu n'utilises pas l'app</span></span><input type="checkbox" data-a="veilleOn" ${db.veille.on ? 'checked' : ''} style="width:24px;height:24px"></label>
  ${db.veille.on ? `<div class="small mute" style="margin:14px 0 8px">S'affiche après</div>
  <div class="seg">${[[30, '30 s'], [60, '1 min'], [120, '2 min'], [300, '5 min'], [0, 'Jamais']].map(([v, n]) => `<button data-a="veilleDelai" data-v="${v}" class="${db.veille.delai === v ? 'on' : ''}">${n}</button>`).join('')}</div>
  <label class="row"><span class="sp">Aussi à l'ouverture de l'app</span><input type="checkbox" data-a="veilleOuv" ${db.veille.ouverture ? 'checked' : ''} style="width:24px;height:24px"></label>
  <label class="row" style="margin-top:12px"><span class="sp">Afficher la séance, la semaine et la musique</span><input type="checkbox" data-a="veilleInfos" ${db.veille.infos ? 'checked' : ''} style="width:24px;height:24px"></label>
  <div class="small mute" style="margin:14px 0 8px">Fond d'écran</div>
  <div class="seg">${[['app', 'Fond de l\'app'], ['perso', 'Ma photo / vidéo']].map(([v, n]) => `<button data-a="veilleFond" data-v="${v}" class="${db.veille.fond === v ? 'on' : ''}">${n}</button>`).join('')}</div>
  ${db.veille.fond === 'perso' ? `<button class="btn sec" data-a="veilleChoisir">🖼️ ${db.veille.media ? 'Changer de photo ou vidéo' : 'Choisir une photo ou une vidéo'}</button>` : ''}
  <input type="file" id="veilleFichier" accept="image/*,video/*" hidden data-a="veilleFichier">
  <button class="btn" style="margin-top:10px" data-a="veilleApercu">Voir l'écran de veille</button>` : ''}</div>
  <h2>AMBIANCE</h2><div class="card"><div class="small mute" style="margin-bottom:8px">Apparence</div>
  <div class="seg">${[['auto', 'Automatique'], ['clair', 'Clair'], ['sombre', 'Sombre']].map(([v, n]) => `<button data-a="theme" data-v="${v}" class="${(db.ui.theme || 'auto') === v ? 'on' : ''}">${n}</button>`).join('')}</div><button class="row" style="width:100%;text-align:left" data-a="fond"><span class="apercuFond" style="background:${(SCENES[db.ui.fond].ciel) || 'linear-gradient(135deg,#2a2d35,#15171c)'}"></span><span class="sp"><b>Fond d'écran</b><span class="small mute" style="display:block">${SCENES[db.ui.fond].nom}</span></span><span class="mute">›</span></button></div>
  <h2>PROGRAMME</h2><div class="card"><div class="seg">${[[3, 'Full body ×3'], [4, 'Haut/Bas ×4'], [5, 'Binômes ×5']].map(([n, l]) => `<button data-a="prog" data-v="${n}" class="${r.n === n ? 'on' : ''}">${l}</button>`).join('')}</div>
  <p class="small mute" style="margin-top:0">${NOM_PROG[r.n]}</p>
  ${PROGS[r.n].map(planSeance).map(p => `<details><summary>${p.nom}</summary><div class="list small">${p.ex.map(([id, n]) => `<div class="row"><button class="sp exo-lien" data-a="fiche" data-v="${id}">${esc(EX[id].nom)} <span class="mute">⇄</span></button><span class="mute">${n} × ${EX[id].min}–${EX[id].max}</span></div>`).join('')}</div></details>`).join('')}</div>
  ${Object.keys(db.remplacements || {}).length ? `<h2>EXERCICES REMPLACÉS</h2><div class="card list">${Object.entries(db.remplacements).filter(([a, b]) => EX[a] && EX[b]).map(([a, b]) => `<div class="row"><span class="sp"><s class="mute">${esc(EX[a].nom)}</s> → <b>${esc(EX[b].nom)}</b></span><button class="pill" style="font-size:13px" data-a="rempAnnuler" data-v="${a}">Rétablir</button></div>`).join('')}</div>` : ''}
  <h2>PROGRESSION</h2><div class="card"><label class="row"><span class="sp">Ajustement automatique des charges <span class="small mute" style="display:block">La charge monte quand tu réussis toutes tes reps (de 2 paliers si c'est très facile) et baisse quand tu n'atteins pas le minimum, pendant la séance et d'une séance à l'autre.</span></span><input type="checkbox" data-a="autoCharge" ${db.reglages.autoCharge !== false ? 'checked' : ''} style="width:24px;height:24px"></label></div>
  <h2>JOURS ET HORAIRE</h2><div class="card"><div class="row" style="justify-content:space-between">${[1, 2, 3, 4, 5, 6, 0].map((j, k) => `<button class="pill ${r.jours.includes(j) ? 'on' : ''}" style="width:40px;padding:0;height:40px" data-a="jour" data-v="${j}">${'LMMJVSD'[k]}</button>`).join('')}</div>
  ${r.jours.length !== r.n ? `<p class="small" style="color:var(--yel)">⚠️ ${r.jours.length} jour(s) choisi(s) pour ${r.n} séances</p>` : ''}
  <div class="row" style="margin-top:12px"><label class="sp" for="heure">Heure</label><input type="time" id="heure" value="${r.heure}" data-a="heure" style="width:130px"></div>
  <div class="row" style="margin-top:10px"><label class="sp" for="duree">Durée (min)</label><input type="number" id="duree" value="${r.duree}" data-a="duree" style="width:130px" inputmode="numeric"></div></div>
  <h2>CALENDRIER IPHONE</h2><div class="card"><p class="small mute" style="margin-top:0">Crée un fichier avec tes séances des 4 prochaines semaines (rappel 30 min avant). iPhone propose alors de toutes les ajouter à ton Calendrier.</p>
  <button class="btn" data-a="ics">📅 Ajouter au Calendrier</button></div>
  <h2>SPOTIFY</h2><div class="card">${SP.connecte() ? `<p style="margin-top:0">✅ Connecté</p><button class="btn red" data-a="spLogout">Déconnecter Spotify</button>` : `
  <ol class="small">
    <li>Va sur <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a> et connecte-toi avec ton compte Spotify.</li>
    <li>« Create app » : nom <b>TMSC</b>, description au choix, coche <b>Web API</b>.</li>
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
  ${db.ia.key ? `<div class="card"><label class="row"><span class="sp">Conseil du coach IA après chaque série <span class="small mute" style="display:block">Environ 1 centime par série. Sans IA, l'app donne quand même un conseil.</span></span><input type="checkbox" data-a="iaSerie" ${db.ia.serie !== false ? 'checked' : ''} style="width:24px;height:24px;accent-color:#34c759"></label></div>` : ''}
  <h2>WIDGETS ÉCRAN D'ACCUEIL</h2><div class="card">
  ${apercuWidgets()}
  <p class="small mute" style="margin-top:0">Comme dans les apps de muscu : ta régularité, tes semaines d'affilée, tes records et ton objectif de la semaine sur l'écran d'accueil (et l'écran verrouillé).</p>
  <details><summary>Installer les widgets (une fois, 3 min)</summary><ol class="small">
  <li>Installe l'app gratuite <b>Scriptable</b> depuis l'App Store.</li>
  <li>Touche <b>Copier le script</b> ci-dessous.</li>
  <li>Dans Scriptable : <b>+</b> en haut à droite, colle le script, puis touche le titre et renomme-le exactement <code>Muscu Widget</code>. Touche <b>Done</b>.</li>
  <li>Reviens ici et touche <b>Mettre à jour les widgets</b> (Scriptable s'ouvre et confirme).</li>
  <li>Sur l'écran d'accueil : appui long › <b>Modifier › Ajouter un widget</b> › <b>Scriptable</b>, choisis une taille, puis touche le widget : <b>Script</b> = Muscu Widget, <b>Parameter</b> = <code>points</code>, <code>serie</code>, <code>semaine</code> ou <code>objectif</code>. Le grand format affiche tout.</li></ol></details>
  <button class="btn sec" style="margin-top:10px" data-a="copierScript">📋 Copier le script</button>
  <button class="btn" data-a="majWidgets">🔄 Mettre à jour les widgets</button>
  <label class="row" style="margin-top:12px"><span class="sp">Mettre à jour après chaque séance <span class="small mute" style="display:block">Scriptable s'ouvre une seconde à la fin de la séance</span></span><input type="checkbox" data-a="widgetAuto" ${(db.widget || {}).auto ? 'checked' : ''} style="width:24px;height:24px;accent-color:#34c759"></label>
  ${(db.widget || {}).maj ? `<p class="small mute">Dernière mise à jour : ${relatif((db.widget || {}).maj)} à ${fmtHeure(db.widget.maj)}</p>` : ''}</div>
  <h2>APPLE SANTÉ</h2><div class="card"><p class="small mute" style="margin-top:0">Une web app ne peut pas accéder directement à Santé : on passe par l'app <b>Raccourcis</b> d'Apple. Crée ces 2 raccourcis une seule fois :</p>
  <details><summary>1. « ${RACC_LIRE} » (Santé → TMSC)</summary><ol class="small">
  <li>Ouvre <b>Raccourcis</b> › <b>+</b>, renomme-le exactement <code>${RACC_LIRE}</code>.</li>
  <li>Ajoute l'action <b>Rechercher des échantillons de santé</b> : type <b>Poids</b>, trier par <b>Date de début</b>, <b>Plus récent en premier</b>, limite <b>1</b>.</li>
  <li>Ajoute l'action <b>Copier dans le presse-papiers</b>.</li>
  <li>Dans TMSC : Progrès › <b>Importer depuis Santé</b>, reviens dans l'app et touche <b>Coller le poids de Santé</b>.</li></ol></details>
  <details><summary>2. « ${RACC_ECRIRE} » (TMSC → Santé)</summary><ol class="small">
  <li>Nouveau raccourci nommé exactement <code>${RACC_ECRIRE}</code>.</li>
  <li>Ajoute <b>Obtenir les nombres de l'entrée</b>, avec « Entrée du raccourci ».</li>
  <li>Ajoute <b>Enregistrer un échantillon de santé</b> : type <b>Poids</b>, valeur = <b>Nombres</b>, unité <b>kg</b>.</li>
  <li>Active l'option ci-dessous : chaque poids saisi dans TMSC sera ajouté à Santé.</li></ol></details>
  <label class="row" style="margin-top:12px"><span class="sp">Envoyer mes pesées vers Santé</span><input type="checkbox" data-a="santeExport" ${db.sante.export ? 'checked' : ''} style="width:24px;height:24px;accent-color:#34c759"></label></div>
  <h2>SAUVEGARDE</h2><div class="card"><p class="small mute" style="margin-top:0">Tes données restent sur ton téléphone. Fais une sauvegarde de temps en temps.</p>
  <button class="btn sec" data-a="import">📥 Importer mes séances Basic-Fit / autre app</button>
  <button class="btn sec" data-a="export">Exporter mes données</button><label class="btn sec" style="margin-top:10px">Importer une sauvegarde<input type="file" accept="application/json,.json" data-a="import" hidden></label></div>
  <div style="text-align:center;margin-top:28px;opacity:.7">${LOGO(40)}<div style="margin-top:8px">${WORDMARK(12, clair() ? 'rgba(27,30,36,.55)' : 'rgba(235,238,245,.62)')}</div><p class="small mute" style="margin:6px 0 0">version ${VERSION}</p></div>
  <h2>LE COACH</h2><div class="card small mute">Reste sur une charge jusqu'à faire le haut de la fourchette de reps sur toutes les séries, puis augmente. Deux séances ratées de suite → décharge de 10 %.</div>`;
}

// ---------- Profil (questionnaire) ----------
const ETAPES = ['prenom', 'objectif', 'niveau', 'materiel', 'priorites', 'rythme'];
function modalProfil() {
  const P = db.profil, k = state.etape || 0, e = ETAPES[k];
  const carte = (a, v, on, titre, desc, ic) => `<button class="opt ${on ? 'on' : ''}" data-a="${a}" data-v="${v}">${ic ? `<span class="oi">${ic}</span>` : ''}<span class="sp"><b>${titre}</b><span class="small mute" style="display:block">${desc}</span></span><i>✓</i></button>`;
  let corpsHtml = '';
  if (e === 'prenom') corpsHtml = `<div class="big" style="margin:4px 0 6px">Bienvenue 👋</div><p class="mute">Quelques questions pour créer <b>ton</b> programme et des conseils vraiment adaptés à toi.</p>
    <label class="small mute" for="pfPrenom">Ton prénom</label><input type="text" id="pfPrenom" value="${esc(P.prenom)}" placeholder="Ton prénom" autocomplete="given-name" style="margin-top:6px">
    <p class="small mute" style="margin:16px 0 6px">Pour situer ta masse grasse et calculer tes calories (facultatif) :</p>
    <div class="seg" style="margin-bottom:10px">${[['homme', 'Homme'], ['femme', 'Femme'], ['', 'Non précisé']].map(([v, n]) => `<button data-a="pfSet" data-v="sexe:${v}" class="${(P.sexe || '') === v ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="row" style="gap:10px"><input type="text" inputmode="numeric" id="pfAge" value="${P.age || ''}" placeholder="Âge"><input type="text" inputmode="numeric" id="pfTaille" value="${P.taille || ''}" placeholder="Taille (cm)"></div>`;
  if (e === 'objectif') corpsHtml = `<div class="big">Ton objectif</div><div class="opts">${Object.entries(OBJECTIFS).map(([v, [t, d, ic]]) => carte('pfSet', 'objectif:' + v, P.objectif === v, t, d, ic)).join('')}</div>`;
  if (e === 'niveau') corpsHtml = `<div class="big">Ton niveau</div><div class="opts">${Object.entries(NIVEAUX).map(([v, [t, d]]) => carte('pfSet', 'niveau:' + v, P.niveau === v, t, d)).join('')}</div>`;
  if (e === 'materiel') corpsHtml = `<div class="big">Où t'entraînes-tu ?</div><p class="small mute">Tu pourras changer chaque jour depuis l'accueil.</p><div class="opts">${carte('pfSet', 'lieu:salle', P.lieu === 'salle', 'Surtout en salle', 'Tout le matériel', '🏢')}${carte('pfSet', 'lieu:maison', P.lieu === 'maison', 'Surtout à la maison', 'Avec ton matériel', '🏠')}</div>
    <p class="small mute" style="margin-top:16px">Ton matériel à la maison :</p><div class="chips">${Object.entries(EQUIP).filter(([k]) => k !== 'machine').map(([k, n]) => `<button class="chip ${P.equipMaison.includes(k) ? 'on' : ''}" data-a="pfTog" data-v="equipMaison:${k}"><i>✓</i>${n}</button>`).join('')}</div>`;
  if (e === 'priorites') corpsHtml = `<div class="big">Tes priorités</div><p class="small mute">Muscles que tu veux développer en priorité (facultatif) : l'app leur ajoute du travail.</p>
    <div class="chips">${M.map(m => `<button class="chip ${P.priorites.includes(m) ? 'on' : ''}" data-a="pfTog" data-v="priorites:${m}"><i>✓</i>${MUSCLES[m].replace(' (grand dorsal)', '')}</button>`).join('')}</div>
    <p class="small mute" style="margin-top:16px">Zones sensibles ou anciennes blessures :</p><div class="chips">${Object.entries(ZONES).map(([z, [n]]) => `<button class="chip ${P.zones.includes(z) ? 'on' : ''}" data-a="pfTog" data-v="zones:${z}"><i>✓</i>${n}</button>`).join('')}</div>`;
  if (e === 'rythme') corpsHtml = `<div class="big">Ton rythme</div><div class="opts">${carte('pfN', '3', db.reglages.n === 3, '3 séances / semaine', 'Full body : chaque muscle 3 fois', '3️⃣')}${carte('pfN', '4', db.reglages.n === 4, '4 séances / semaine', 'Haut / Bas : plus de volume', '4️⃣')}${carte('pfN', '5', db.reglages.n === 5, '5 séances / semaine', 'Binômes : pecs + triceps, dos + biceps…', '5️⃣')}</div>
    <label class="small mute" for="pfCible" style="display:block;margin-top:14px">Poids visé (facultatif, kg)</label><input type="text" inputmode="decimal" id="pfCible" value="${P.poidsCible ? kg(P.poidsCible) : ''}" placeholder="ex. 78" style="margin-top:6px">`;
  modal(`<div class="row"><div class="steps sp">${ETAPES.map((_, i) => `<i class="${i <= k ? 'on' : ''}"></i>`).join('')}</div>${P.ok ? '<button class="pill" data-a="fermerModal">Fermer</button>' : ''}</div>
  <div style="margin-top:14px">${corpsHtml}</div>
  <div class="row" style="margin-top:18px;gap:10px">${k ? '<button class="btn sec" style="flex:1" data-a="pfPrev">Retour</button>' : ''}<button class="btn" style="flex:2;margin:0" data-a="pfNext">${k === ETAPES.length - 1 ? 'Créer mon programme' : 'Continuer'}</button></div>`);
}
function lireChampsProfil() {
  const n = $('#pfPrenom'); if (n) db.profil.prenom = n.value.trim().slice(0, 30);
  const ag = $('#pfAge'); if (ag) { const x = parseInt(ag.value); db.profil.age = x >= 12 && x <= 95 ? x : null; }
  const ta = $('#pfTaille'); if (ta) { const x = parseInt(ta.value); db.profil.taille = x >= 120 && x <= 230 ? x : null; }
  const c = $('#pfCible'); if (c) { const x = parseFloat(c.value.replace(',', '.')); db.profil.poidsCible = x > 30 && x < 250 ? x : null; }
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
  return M.map(m => { const l = LIB.filter(e => e.p[0] === m && e.nom.toLowerCase().includes(q) && faisable(e.id)); return l.length ? `<div class="kicker" style="margin-top:12px">${MUSCLES[m].toUpperCase()}</div>${l.map(e => `<button class="pl" data-a="addExo" data-v="${e.id}" style="padding:10px 0"><div><div>${e.nom}</div><div class="small mute">${[...e.p, ...e.s].map(x => MUSCLES[x]).join(', ')}</div></div></button>`).join('')}` : ''; }).join('');
}

// ---------- Minuteur de repos ----------
function renderRepos() {
  const el = $('#rest');
  if (!state.finRepos || !db.encours) { el.style.display = 'none'; return; }
  el.style.display = 'block';
  const r = Math.max(0, Math.ceil((state.finRepos - Date.now()) / 1000));
  const tipEl = $('#restTip'), et = db.encours.ex[state.tipEx];
  if (tipEl) { const t = et && et.tip; tipEl.textContent = t ? (t.src === 'ia' ? '🤖 ' : '💡 ') + t.txt : ''; tipEl.style.display = t ? 'block' : 'none'; }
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
  if (a === 'fermerModal' && t.classList.contains('modal') && !db.profil.ok) return;
  switch (a) {
    case 'tab': state.detail = null; state.analyse = false; state.recettes = false; state.programmes = false; state.tab = v; render(); window.scrollTo(0, 0); break;
    case 'demarrer': creerSeance(prochaine()); break;
    case 'reprendre': state.tab = 'seance'; render(); break;
    case 'choisirSeance': modal(`<b>Choisir une séance</b>${PROGS[db.reglages.n].map((p, k) => `<button class="btn sec" style="margin-top:10px" data-a="startProg" data-v="${k}">${p.nom}</button>`).join('')}<button class="btn" style="margin-top:10px" data-a="startVide">Séance libre</button>`); break;
    case 'startProg': fermerModal(); creerSeance(PROGS[db.reglages.n][+v]); break;
    case 'startVide': fermerModal(); creerSeance({ nom: 'Séance libre', ex: [] }, true); break;
    case 'reps': { const s = db.encours.ex[i].sets[j]; s.r = Math.max(0, Math.min(50, s.r + +v)); save(); render(); break; }
    case 'valider': {
      const e = db.encours.ex[i], s = e.sets[j]; s.f = !s.f;
      if (s.f) {
        state.finRepos = Date.now() + EX[e.id].repos * 1000; state.vibre = false;
        const ia = db.ia.key && db.ia.serie !== false;
        e.tip = { txt: conseilSerie(i, j), src: 'local', attente: ia }; state.tipEx = i;
        if (ia) {
          const jeton = e.tip;
          conseilSerieIA(i, j).then(t => {
            if (e.tip !== jeton) return; // une autre série a été validée entre-temps
            e.tip = t ? { txt: t, src: 'ia' } : Object.assign(jeton, { attente: false });
            save(); majConseil(i);
          });
        }
      }
      save(); render(); majConseil(i); break;
    }
    case 'ajoutSerie': { const sets = db.encours.ex[i].sets, l = sets[sets.length - 1] || { p: 0, r: EX[db.encours.ex[i].id].min }; sets.push({ p: l.p, r: l.r, f: false }); save(); render(); break; }
    case 'retirerSerie': db.encours.ex[i].sets.pop(); save(); render(); break;
    case 'supprExo': modalConfirm(`Retirer ${EX[db.encours.ex[i].id].nom} ?`, 'Retirer', () => { db.encours.ex.splice(i, 1); save(); render(); }); break;
    case 'pickExo': modalExos(); break;
    case 'addExo': ajouterExo(v); save(); fermerModal(); render(); break;
    case 'abandon': modalConfirm('Abandonner la séance sans enregistrer ?', 'Abandonner', () => { db.encours = null; state.finRepos = null; save(); state.tab = 'accueil'; render(); }); break;
    case 'terminer': terminer(); break;
    case 'rest30': state.finRepos = Math.max(Date.now(), state.finRepos) + 30000; state.vibre = false; renderRepos(); break;
    case 'restSkip': state.finRepos = null; renderRepos(); break;
    case 'corpsMode': state.corps = v; render(); break;
    case 'corpsFace': state.corpsFace = v === '1'; render(); break;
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
    case 'profil': state.etape = 0; modalProfil(); break;
    case 'fond': modalFond(); break;
    case 'veilleDelai': db.veille.delai = +v; save(); render(); break;
    case 'veilleFond': db.veille.fond = v; save(); render(); if (v === 'perso' && !db.veille.media) $('#veilleFichier').click(); break;
    case 'veilleChoisir': $('#veilleFichier').click(); break;
    case 'veilleApercu': Veille.montrer(); break;
    case 'lieu': db.profil.lieu = v; save(); render(); toast(v === 'maison' ? 'Séance adaptée à ton matériel de la maison 🏠' : 'Séance en salle 🏢'); break;
    case 'theme': db.ui.theme = v; save(); appliquerTheme(true); break;
    case 'majWidgets': majWidgets(); break;
    case 'programmes': state.programmes = true; state.recettes = false; state.analyse = false; state.detail = null; render(); window.scrollTo(0, 0); break;
    case 'fermerProgrammes': state.programmes = false; render(); window.scrollTo(0, 0); break;
    case 'voirProgMuscle': modalProgMuscle(v); break;
    case 'lancerProgMuscle': fermerModal(); state.programmes = false; creerSeance(seanceMuscle(v)); break;
    case 'iaVersSeance': {
      const txt = texteBloc(db.chat.msgs[+v].content);
      modal('<div style="text-align:center;padding:30px 0"><span class="dots"><i></i><i></i><i></i></span><p class="mute">Le coach prépare ta séance…</p></div>');
      seanceDepuisCoach(txt).then(j => { if (j) modalSeanceCoach(j); else { fermerModal(); toast('Aucune séance trouvée dans ce message'); } })
        .catch(() => { fermerModal(); toast('Impossible de créer la séance, réessaie'); });
      break;
    }
    case 'lancerSeanceCoach': {
      const j = state.seanceCoach; if (!j) break;
      if (db.encours) { toast('Termine ou abandonne d\'abord la séance en cours'); break; }
      fermerModal(); state.tab = 'seance';
      creerSeance({ nom: j.nom, ex: j.exercices.map(e => [e.exercice_id, e.series]) }, true);
      j.exercices.forEach((e, k) => { const x = db.encours.ex[k]; if (x) x.sets.forEach(st => { st.r = e.reps; if (e.poids > 0) st.p = e.poids; }); });
      save(); render(); toast('Séance du coach lancée 💪'); break;
    }
    case 'recettes': state.recettes = true; state.analyse = false; state.detail = null; render(); window.scrollTo(0, 0); break;
    case 'fermerRecettes': state.recettes = false; render(); window.scrollTo(0, 0); break;
    case 'recette': modalRecette(v); break;
    case 'filtreRepas': state.filtreRepas = v; render(); break;
    case 'autreRecette': {
      const l = recettesFiltrees(v), cur = menuDuJour().find(x => x.t === v), jour = Math.floor(Date.now() / DAY);
      const suiv = l[(l.indexOf(cur) + 1) % l.length];
      db.nutri = db.nutri || {}; const m = db.nutri.menu && db.nutri.menu.jour === jour ? db.nutri.menu : { jour };
      m[v] = suiv.id; db.nutri.menu = m; save(); render(); break;
    }
    case 'choisirRecette': {
      const x = RECETTES.find(r => r.id === v), jour = Math.floor(Date.now() / DAY);
      db.nutri = db.nutri || {}; const m = db.nutri.menu && db.nutri.menu.jour === jour ? db.nutri.menu : { jour };
      m[x.t] = v; db.nutri.menu = m; save(); fermerModal(); render(); toast(`${x.nom} : ajouté au menu ${{ petitdej: 'du petit-déjeuner', midi: 'du déjeuner', collation: 'de la collation', soir: 'du dîner' }[x.t]} ✅`); break;
    }
    case 'favRecette': { db.nutri = db.nutri || {}; const f = db.nutri.fav || []; db.nutri.fav = f.includes(v) ? f.filter(x => x !== v) : [...f, v]; save(); modalRecette(v); render(); break; }
    case 'iaRecette': state.recettes = false; demanderCoach(`Propose-moi une recette simple adaptée à mon objectif et à mes besoins (environ ${besoinsJour().kcal} kcal par jour${besoinsJour().prot ? ', ' + besoinsJour().prot + ' g de protéines' : ''}). Demande-moi d'abord ce que j'ai dans mon frigo si je ne l'ai pas dit, puis donne les quantités, les étapes et les macros.`); break;
    case 'fiche': ficheExo(v); break;
    case 'altExo': modalAlternatives(i); break;
    case 'altSeance': {
      const e = db.encours.ex[i], faites = e.sets.filter(x => x.f).length, sug = suggestion(EX[v]);
      const remplacer = () => { db.encours.ex[i] = { id: v, sets: e.sets.map(() => ({ p: sug.p, r: sug.r, f: false })) }; save(); fermerModal(); render(); toast(`Remplacé par ${EX[v].nom} pour aujourd'hui`); };
      if (faites) modalConfirm(`${faites} série(s) déjà validée(s) sur ${EX[e.id].nom} seront retirées. Continuer ?`, 'Remplacer', remplacer); else remplacer();
      break;
    }
    case 'altToujours': {
      const o = t.dataset.o; db.remplacements = Object.assign(db.remplacements || {}, { [o]: v });
      // la séance en cours suit aussi le choix, si l'exercice n'est pas commencé
      if (db.encours) { const k = db.encours.ex.findIndex(e => e.id === o); if (k >= 0 && !db.encours.ex[k].sets.some(x => x.f)) { const sug = suggestion(EX[v]); db.encours.ex[k] = { id: v, sets: db.encours.ex[k].sets.map(() => ({ p: sug.p, r: sug.r, f: false })) }; } }
      save(); fermerModal(); render(); toast(`${EX[o].nom} → ${EX[v].nom} dans ton programme ✅`); break;
    }
    case 'rempAnnuler': delete (db.remplacements || {})[v]; save(); fermerModal(); render(); toast(`${EX[v].nom} revient dans ton programme`); break;
    case 'videoColler': {
      const vid = idVideo($('#lienYT').value);
      if (!vid) { toast('Lien YouTube non reconnu'); break; }
      db.videos = Object.assign(db.videos || {}, { [v]: vid }); save(); ficheExo(v); render(); toast('Vidéo enregistrée pour cet exercice 🎬'); break;
    }
    case 'videoSuppr': delete (db.videos || {})[v]; save(); ficheExo(v); render(); break;
    case 'analyse': state.analyse = true; state.detail = null; render(); window.scrollTo(0, 0); break;
    case 'fermerAnalyse': state.analyse = false; render(); window.scrollTo(0, 0); break;
    case 'iaAnalyse': state.analyse = false; demanderCoach("Fais une analyse complète de ma situation (composition corporelle, poids, régularité, progression de mes charges, volume par muscle) par rapport à mon objectif, puis donne-moi un plan précis pour les 8 prochaines semaines : entraînement, calories et protéines, cardio, et quand refaire mes mesures. Sois concret et chiffré."); break;
    case 'compoAjout': modalCompo('ajout'); break;
    case 'compoImport': modalCompo('import'); break;
    case 'compoSave': {
      const v = k => parseFloat(($('#c_' + k).value || '').replace(',', '.')), d = $('#cD').value;
      const x = { d: d ? new Date(d + 'T12:00').getTime() : Date.now(), gras: v('gras'), muscle: v('muscle'), eau: v('eau') };
      if (!(x.gras > 2 && x.gras < 70)) { toast('Entre au moins ta masse grasse'); break; }
      ['muscle', 'eau'].forEach(k => { if (!(x[k] > 0)) x[k] = null; });
      ajouterCompo([x]); fermerModal(); render(); toast('Mesure enregistrée'); break;
    }
    case 'compoSuppr': modalConfirm('Supprimer cette mesure ?', 'Supprimer', () => { db.compo = db.compo.filter(c => c.d !== +v); save(); render(); }); break;
    case 'compoTexte': {
      const l = lireCompoTexte($('#compoTexte').value);
      if (!l.length) { toast('Aucune mesure reconnue : date puis 3 pourcentages par ligne'); break; }
      const n = ajouterCompo(l); fermerModal(); render(); toast(`${n} mesure(s) importée(s)${l.length > n ? ` (${l.length - n} déjà présentes)` : ''} 📈`); break;
    }
    case 'compoPhotos': if (!db.ia.key) { toast("Active d'abord le coach IA, ou colle tes mesures en texte"); break; } $('#compoPhotosIn').click(); break;
    case 'copierScript': {
      if (!scriptWidget) { toast('Chargement du script, réessaie dans 2 secondes'); chargerScriptWidget(); break; }
      navigator.clipboard.writeText(scriptWidget).then(() => toast('Script copié ✅ Colle-le dans Scriptable')).catch(() => toast('Copie impossible : ouvre ' + location.origin + location.pathname + 'widget-scriptable.js'));
      break;
    }
    case 'import': state.imp = null; modalImport(); break;
    case 'impFermer': state.imp = null; fermerModal(); break;
    case 'impReset': state.imp = null; modalImport(); break;
    case 'impPhotos': if (!db.ia.key) { toast("Active d'abord le coach IA dans Réglages"); break; } $('#impPhotosIn').click(); break;
    case 'impDoc': $('#impDocIn').click(); break;
    case 'impTexte': { const t = $('#impTexte').value.trim(); if (!t) { toast('Colle d\'abord ton texte'); break; } analyserIA([{ type: 'text', text: 'Voici mon historique :\n' + t }], 'Le coach lit ton texte…'); break; }
    case 'impGo': if (state.imp && state.imp.seances.some(x => x.ok)) importer(); else toast('Coche au moins une séance'); break;
    case 'fondSet': {
      const sc = SCENES[v];
      if (sc.perso && !(db.ui.medias || {})[sc.perso]) { const inp = $('#fondFichier'); inp.accept = sc.perso + '/*'; inp.click(); break; }
      db.ui.fond = v; save(); Fond.appliquer(); modalFond(); render(); break;
    }
    case 'fondChoisir': { const inp = $('#fondFichier'); inp.accept = v + '/*'; inp.click(); break; }
    case 'pfSet': { lireChampsProfil(); const [k2, v2] = v.split(':'); db.profil[k2] = v2; save(); modalProfil(); break; }
    case 'pfTog': { const [k2, v2] = v.split(':'), l = db.profil[k2]; db.profil[k2] = l.includes(v2) ? l.filter(x => x !== v2) : [...l, v2]; save(); modalProfil(); break; }
    case 'pfN': db.reglages.n = +v; db.reglages.jours = JOURS_DEFAUT[+v].slice(); save(); modalProfil(); break;
    case 'pfPrev': lireChampsProfil(); state.etape = Math.max(0, (state.etape || 0) - 1); modalProfil(); break;
    case 'pfNext': lireChampsProfil();
      if ((state.etape || 0) < ETAPES.length - 1) { state.etape = (state.etape || 0) + 1; modalProfil(); }
      else { const premier = !db.profil.ok; db.profil.ok = true; appliquerProfil(); save(); $('#modal').innerHTML = ''; state.tab = 'accueil'; render(); window.scrollTo(0, 0); toast(premier ? `Ton programme est prêt${db.profil.prenom ? ', ' + db.profil.prenom : ''} 💜` : 'Profil mis à jour'); }
      break;
    case 'iaPrep': demanderCoach(`Prépare ma séance d'aujourd'hui (${planSeance(prochaine()).nom}) selon mon objectif, ma fatigue et mon historique : pour chaque exercice, la charge et les reps à viser, et un point technique clé. Termine par une phrase de motivation.`); break;
    case 'iaBilan': demanderCoach(`Fais mon bilan personnalisé : ce qui progresse, ce qui stagne, mes points faibles par rapport à mon objectif, et 3 actions concrètes pour la semaine prochaine.`); break;
    case 'chatSend': ev.preventDefault(); { const inp = $('#chatIn'); const q = inp.value; inp.value = ''; demanderCoach(q); } break;
    case 'chatQ': demanderCoach(v); break;
    case 'chatReset': Memoire.effacer(); break;
    case 'memoire': modalMemoire(); break;
    case 'memSuppr': db.coachMem.splice(+v, 1); save(); modalMemoire(); render(); break;
    case 'memTout': modalConfirm('Effacer toute la mémoire du coach ?', 'Tout oublier', () => { db.coachMem = []; save(); render(); toast('Mémoire effacée'); }); break;
    case 'memMode': db.ia.effacer = v; save(); modalMemoire(); break;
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
  if (a === 'poids') {
    const x = parseFloat(String(t.value).replace(',', '.')), sets = db.encours.ex[+t.dataset.i].sets, j = +t.dataset.j;
    sets[j].p = x >= 0 ? x : 0; sets[j].manuel = true; sets[j].auto = 0;
    let copie = false; for (let k = j + 1; k < sets.length; k++) if (!sets[k].f && !sets[k].p) { sets[k].p = sets[j].p; copie = true; }
    save(); if (copie) render();
  }
  else if (a === 'exo') { state.exo = t.value; render(); }
  else if (a === 'santeExport') { db.sante.export = t.checked; save(); }
  else if (a === 'compoPhotosIn' && t.files.length) {
    const fichiers = [...t.files].slice(0, 12);
    modal('<div style="text-align:center;padding:30px 0"><span class="dots"><i></i><i></i><i></i></span><p class="mute">Le coach lit tes mesures…</p></div>');
    Promise.all(fichiers.map(imageEnBase64)).then(lireCompoIA).then(l => { const n = ajouterCompo(l); fermerModal(); render(); toast(l.length ? `${n} mesure(s) importée(s)${l.length > n ? `, ${l.length - n} déjà présentes` : ''} 📈` : 'Aucune mesure lue sur ces captures'); })
      .catch(() => { fermerModal(); toast("La lecture a échoué, réessaie"); });
  }
  else if (a === 'impSel') { state.imp.seances[+t.dataset.v].ok = t.checked; modalImport(); }
  else if (a === 'impPhotosIn' && t.files.length) {
    const fichiers = [...t.files].slice(0, 12);
    Promise.all(fichiers.map(imageEnBase64)).then(b64 => analyserIA([...b64.map(d => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: d } })), { type: 'text', text: 'Extrais toutes les séances visibles sur ces captures.' }], `Le coach lit tes ${fichiers.length} capture(s)…`))
      .catch(() => toast('Impossible de lire ces images'));
    if (t.files.length > 12) toast('12 captures max à la fois : importe le reste ensuite');
  }
  else if (a === 'impDocIn' && t.files[0]) {
    t.files[0].text().then(txt => {
      let res = null;
      try { res = { seances: jsonVersSeances(JSON.parse(txt)) }; } catch (e) { }
      if (!res || !res.seances.length) { try { const lg = parseCSV(txt); if (lg.length) res = { seances: lignesVersSeances(lg) }; } catch (e) { } }
      if (res && res.seances.length) preparerImport(res);
      else if (db.ia.key) analyserIA([{ type: 'text', text: 'Voici un export de mon historique :\n' + txt.slice(0, 150000) }], 'Format inconnu : le coach analyse le fichier…');
      else modalImport({ seances: [], remarque: "Format non reconnu. Active le coach IA pour qu'il lise ce fichier, ou essaie les captures d'écran." });
    });
  }
  else if (a === 'widgetAuto') { db.widget = Object.assign(db.widget || {}, { auto: t.checked }); save(); }
  else if (a === 'vege') { db.nutri = Object.assign(db.nutri || {}, { vege: t.checked }); save(); render(); }
  else if (a === 'autoCharge') { db.reglages.autoCharge = t.checked; save(); toast(t.checked ? 'Ajustement automatique activé' : 'Ajustement automatique désactivé'); }
  else if (a === 'iaSerie') { db.ia.serie = t.checked; save(); }
  else if (a === 'fondEco') { db.ui.eco = t.checked; save(); }
  else if (a === 'pluieSur') { db.ui.pluieSur = t.checked; save(); Fond.appliquer(); modalFond(); }
  else if (a === 'veilleOn') { db.veille.on = t.checked; save(); render(); }
  else if (a === 'veilleOuv') { db.veille.ouverture = t.checked; save(); }
  else if (a === 'veilleInfos') { db.veille.infos = t.checked; save(); }
  else if (a === 'veilleFichier' && t.files[0]) {
    const f = t.files[0];
    if (f.size > 150e6) { toast('Fichier trop lourd (max 150 Mo)'); return; }
    Media.set('veille', f).then(() => { if (Veille.url) { URL.revokeObjectURL(Veille.url); Veille.url = null; } db.veille.media = 1; db.veille.fond = 'perso'; save(); render(); toast('Fond de l\'écran de veille enregistré'); Veille.montrer(); })
      .catch(() => toast("Impossible d'enregistrer ce fichier"));
  }
  else if (a === 'fondFichier' && t.files[0]) {
    const f = t.files[0], type = f.type.startsWith('video') ? 'video' : 'image';
    if (f.size > 150e6) { toast('Fichier trop lourd (max 150 Mo)'); return; }
    Media.set(type, f).then(() => { db.ui.medias = Object.assign(db.ui.medias || {}, { [type]: 1 }); if (Fond.url[type]) { URL.revokeObjectURL(Fond.url[type]); delete Fond.url[type]; } db.ui.fond = type; save(); Fond.appliquer(); modalFond(); render(); toast(type === 'video' ? 'Vidéo en fond 🎬' : 'Image en fond 🖼️'); })
      .catch(() => toast("Impossible d'enregistrer ce fichier"));
  }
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
document.addEventListener('input', ev => {
  if (ev.target.dataset.a === 'fondInt') { db.ui.intensite = +ev.target.value; save(); clearTimeout(Fond.tInt); Fond.tInt = setTimeout(() => Fond.appliquer(), 150); return; }
  if (ev.target.dataset.a === 'fondSombre') { db.ui.sombre = +ev.target.value; save(); Fond.bg.style.setProperty('--sombre', SCENES[db.ui.fond].perso ? db.ui.sombre : db.ui.sombre * .6); return; } if (ev.target.id === 'rechExo') $('#listeExos').innerHTML = listeExos(ev.target.value); });

// ============================================================
//  Fonds d'écran animés (façon Wallpaper Engine) + image / vidéo perso
// ============================================================
const rnd = (a, b) => a + Math.random() * (b - a);
// Générateur aléatoire à graine : le même paysage à chaque ouverture
const graine = n => () => { n |= 0; n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const PI2 = Math.PI * 2;
function degV(x, y0, y1, stops) { const g = x.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function glow(x, cx, cy, r, col, a) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.35, `rgba(${col},${a * .35})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); }
// Crête de montagne (bruit « en arête » pour des sommets pointus)
function crete(x, W, H, y0, amp, couleur, sd, freq = 1) {
  const R = graine(sd), f = [1.3, 3.1, 7.3, 15].map(v => v * freq), ph = f.map(() => R() * PI2), a = [.5, .28, .14, .08];
  x.beginPath(); x.moveTo(0, H);
  for (let xx = 0; xx <= W + 4; xx += 3) {
    let v = 0; for (let i = 0; i < 4; i++) v += a[i] * (1 - Math.abs(Math.sin(xx / W * f[i] * Math.PI + ph[i])));
    x.lineTo(xx, y0 - amp * v);
  }
  x.lineTo(W, H); x.closePath(); x.fillStyle = couleur; x.fill();
}
function etoilesFixes(x, W, H, n, yMax, sd, liste) {
  const R = graine(sd);
  for (let i = 0; i < n; i++) {
    const sx = R() * W, sy = R() * H * yMax, r = R() ** 3 * 1.6 + .3, a = .3 + R() * .7;
    x.fillStyle = `rgba(240,236,255,${a})`; x.beginPath(); x.arc(sx, sy, r, 0, PI2); x.fill();
    if (liste && r > 1.2) liste.push({ x: sx, y: sy, r: r * 4, ph: R() * 6 });
  }
}
function brume(x, W, y, h, a) { x.fillStyle = degV(x, y - h, y + h * .3, [[0, 'rgba(220,210,240,0)'], [.7, `rgba(220,210,240,${a})`], [1, 'rgba(220,210,240,0)']]); x.fillRect(0, y - h, W, h * 1.3); }
const DECORS = {
  montagnes(x, W, H, F) {
    glow(x, W * .5, H * .58, W * .9, '255,180,140', .55);
    x.fillStyle = 'rgba(255,224,190,.95)'; x.beginPath(); x.arc(W * .5, H * .58, W * .1, 0, PI2); x.fill();
    etoilesFixes(x, W, H, 90, .35, 7, F.brill);
    [[.52, .16, '#a07aa8', 1], [.58, .18, '#7d5690', 2], [.65, .2, '#583c74', 3], [.74, .2, '#38264f', 4], [.86, .18, '#1c1430', 5]].forEach(([y, a, c, sd], i) => {
      crete(x, W, H, H * y, H * a, c, sd * 11, .8 + i * .15); if (i < 4) brume(x, W, H * (y + .035), H * .05, .1);
    });
  },
  ocean(x, W, H, F) {
    const hy = H * .6, mx = W * .68, my = H * .24;
    etoilesFixes(x, W, H, 160, .58, 3, F.brill);
    glow(x, mx, my, W * .7, '200,190,255', .35);
    const g = x.createRadialGradient(mx - W * .02, my - W * .02, 0, mx, my, W * .075); g.addColorStop(0, '#fbf8ff'); g.addColorStop(1, '#cfc6ee');
    x.fillStyle = g; x.beginPath(); x.arc(mx, my, W * .075, 0, PI2); x.fill();
    x.fillStyle = 'rgba(150,140,190,.25)'; [[-.02, -.01, .015], [.025, .02, .01], [.01, -.03, .008]].forEach(([a, b, r]) => { x.beginPath(); x.arc(mx + W * a, my + W * b, W * r, 0, PI2); x.fill(); });
    crete(x, W, hy + 1, hy, H * .025, '#1b1a3a', 21, 2.5);
    x.fillStyle = degV(x, hy, H, [[0, '#26295a'], [.4, '#141638'], [1, '#05061a']]); x.fillRect(0, hy, W, H - hy);
    const r = x.createLinearGradient(mx - W * .25, 0, mx + W * .25, 0); r.addColorStop(0, 'rgba(210,200,255,0)'); r.addColorStop(.5, 'rgba(210,200,255,.14)'); r.addColorStop(1, 'rgba(210,200,255,0)');
    x.fillStyle = r; x.fillRect(mx - W * .25, hy, W * .5, H - hy);
    F.reflet = { x: mx, hy };
  },
  ville(x, W, H, F) {
    glow(x, W * .5, H * .95, W * 1.1, '255,90,190', .35);
    glow(x, W * .15, H * .7, W * .6, '90,200,255', .18);
    F.fen = []; F.ant = [];
    const R = graine(42), cols = ['255,214,140', '140,220,255', '255,150,225'];
    [[.55, .3, '#2b1d4c', .12], [.42, .22, '#1a1234', .28], [.3, .14, '#0c0919', .45]].forEach(([hMax, hMin, coul, allum], plan) => {
      let bx = -R() * 30;
      while (bx < W) {
        const bw = 26 + R() * (plan === 2 ? 70 : 50), bh = H * (hMin + R() * (hMax - hMin)), by = H - bh;
        x.fillStyle = coul; x.fillRect(bx, by, bw, bh);
        if (R() < .35) { x.fillRect(bx + bw * .45, by - 14 - R() * 20, 2, 30); F.ant.push({ x: bx + bw * .45 + 1, y: by - 16, ph: R() * 6 }); }
        for (let wy = by + 8; wy < H - 6; wy += 9 + plan) for (let wx = bx + 4; wx < bx + bw - 5; wx += 7 + plan) {
          if (R() < allum) { const c = cols[Math.floor(R() * 3)], a = .4 + R() * .5; x.fillStyle = `rgba(${c},${a})`; x.fillRect(wx, wy, 3 + plan * .5, 4 + plan * .5); if (plan > 0 && R() < .06) F.fen.push({ x: wx, y: wy, w: 3 + plan * .5, h: 4 + plan * .5, ph: R() * 6, sp: 300 + R() * 900, c: coul }); }
        }
        if (plan === 2 && R() < .4) { const nc = R() < .5 ? '255,60,200' : '60,220,255', nx = bx + 6, ny = by + 20 + R() * 40; glow(x, nx + 3, ny + 25, 40, nc, .45); x.fillStyle = `rgb(${nc})`; x.fillRect(nx, ny, 5, 50); }
        bx += bw + 2 + R() * 6;
      }
    });
    x.fillStyle = degV(x, H * .9, H, [[0, 'rgba(255,90,190,0)'], [1, 'rgba(255,90,190,.18)']]); x.fillRect(0, H * .9, W, H * .1);
  },
  foret(x, W, H, F) {
    glow(x, W * .7, H * .3, W * .8, '220,200,255', .3);
    const R = graine(5);
    const pins = (yb, hmin, hmax, pas, c) => {
      x.fillStyle = c; x.fillRect(0, yb, W, H - yb);
      for (let px = -10; px < W + 20; px += pas * (.6 + R() * .8)) {
        const h = hmin + R() * (hmax - hmin), w = h * .28; x.beginPath();
        for (let k = 0; k < 4; k++) { const ty = yb - h + k * h * .2, ww = w * (.45 + k * .22); x.moveTo(px, ty); x.lineTo(px - ww, ty + h * .32); x.lineTo(px + ww, ty + h * .32); }
        x.fill();
      }
    };
    [[.5, .1, .16, 14, '#6d6a92'], [.6, .14, .22, 18, '#4f4b78'], [.72, .18, .3, 24, '#33305a'], [.88, .26, .4, 34, '#17152e']].forEach(([yb, a, b, pas, c], i) => {
      pins(H * yb, H * a, H * b, pas, c); brume(x, W, H * (yb + .02), H * .06, i < 3 ? .16 : .1);
    });
  },
  desert(x, W, H, F) {
    const R = graine(9);
    for (let i = 0; i < 220; i++) { const t = R(), px = t * W, py = H * (.12 + t * .3) + (R() - .5) * H * .14; glow(x, px, py, 18 + R() * 40, R() < .5 ? '170,140,255' : '120,170,255', .05); }
    for (let i = 0; i < 700; i++) { const t = R(), px = t * W, py = H * (.12 + t * .3) + (R() + R() + R() - 1.5) * H * .08; x.fillStyle = `rgba(245,240,255,${.25 + R() * .6})`; x.beginPath(); x.arc(px, py, R() * 1.1 + .2, 0, PI2); x.fill(); }
    etoilesFixes(x, W, H, 160, .65, 13, F.brill);
    [[.66, '#4b3150', 1.2], [.76, '#33213b', 1.8], [.87, '#1c1222', 2.4]].forEach(([y, c, f], i) => {
      const ph = R() * 6; x.beginPath(); x.moveTo(0, H);
      for (let xx = 0; xx <= W + 4; xx += 4) x.lineTo(xx, H * y + Math.sin(xx / W * f * Math.PI + ph) * H * .035 + Math.sin(xx / W * f * 2.7 + ph) * H * .012);
      x.lineTo(W, H); x.fillStyle = c; x.fill();
      x.strokeStyle = 'rgba(255,190,170,.12)'; x.lineWidth = 1.2; x.stroke();
    });
  },
  espace(x, W, H, F) {
    const R = graine(77);
    x.globalCompositeOperation = 'lighter';
    const nc = ['150,80,255', '255,80,190', '70,140,255', '60,220,210'];
    for (let i = 0; i < 26; i++) { const t = R(); glow(x, W * (.1 + t * .8) + (R() - .5) * W * .3, H * (.15 + t * .45) + (R() - .5) * H * .15, W * (.15 + R() * .35), nc[Math.floor(R() * 4)], .12 + R() * .1); }
    x.globalCompositeOperation = 'source-over';
    etoilesFixes(x, W, H, 420, 1, 31, F.brill);
    const px = W * .92, py = H * 1.02, pr = W * .55;
    glow(x, px, py, pr * 1.3, '140,110,255', .3);
    const g = x.createRadialGradient(px - pr * .45, py - pr * .55, pr * .1, px, py, pr); g.addColorStop(0, '#8d74ff'); g.addColorStop(.55, '#3a2a7a'); g.addColorStop(1, '#100a26');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, pr, 0, PI2); x.fill();
    x.save(); x.translate(px, py); x.rotate(-.35); x.strokeStyle = 'rgba(220,200,255,.35)'; x.lineWidth = 6;
    x.beginPath(); x.ellipse(0, 0, pr * 1.55, pr * .28, 0, Math.PI * 1.02, Math.PI * 1.98); x.stroke();
    x.strokeStyle = 'rgba(220,200,255,.15)'; x.lineWidth = 14; x.beginPath(); x.ellipse(0, 0, pr * 1.75, pr * .34, 0, Math.PI * 1.02, Math.PI * 1.98); x.stroke(); x.restore();
  },
  japon(x, W, H, F) {
    const hy = H * .66, sx = W * .74, sy = H * .5;
    glow(x, sx, sy, W * 1.1, '255,170,130', .5);
    x.fillStyle = 'rgba(255,222,172,.95)'; x.beginPath(); x.arc(sx, sy, W * .12, 0, PI2); x.fill();
    crete(x, W, hy + 1, hy, H * .05, '#9a4a74', 61, 1.5);
    // volcan
    x.beginPath(); x.moveTo(-W * .15, hy); x.quadraticCurveTo(W * .2, hy - H * .05, W * .38, H * .37); x.lineTo(W * .47, H * .37); x.quadraticCurveTo(W * .66, hy - H * .06, W * 1.05, hy); x.closePath();
    x.fillStyle = degV(x, H * .37, hy, [[0, '#6a3a6e'], [1, '#3e2246']]); x.fill();
    x.beginPath(); x.moveTo(W * .38, H * .37); x.lineTo(W * .47, H * .37); x.lineTo(W * .51, H * .415);
    const R = graine(4); for (let i = 0; i <= 6; i++) x.lineTo(W * (.51 - i * .03), H * (.415 + (i % 2 ? .02 : -.002) + R() * .01));
    x.lineTo(W * .33, H * .42); x.closePath(); x.fillStyle = 'rgba(255,232,240,.85)'; x.fill();
    x.fillStyle = degV(x, hy, H, [[0, '#a8587a'], [.3, '#4a2a52'], [1, '#160c1e']]); x.fillRect(0, hy, W, H - hy);
    const rf = x.createLinearGradient(sx - W * .2, 0, sx + W * .2, 0); rf.addColorStop(0, 'rgba(255,200,160,0)'); rf.addColorStop(.5, 'rgba(255,200,160,.22)'); rf.addColorStop(1, 'rgba(255,200,160,0)'); x.fillStyle = rf; x.fillRect(sx - W * .2, hy, W * .4, H * .2);
    // colline et portique
    x.fillStyle = '#140a18'; x.beginPath(); x.moveTo(W * .55, H); x.quadraticCurveTo(W * .78, H * .74, W * 1.1, H * .72); x.lineTo(W, H); x.fill();
    const tx = W * .8, ty = H * .74, tw = W * .2, th = H * .1;
    x.fillRect(tx - tw * .38, ty - th, tw * .07, th); x.fillRect(tx + tw * .31, ty - th, tw * .07, th);
    x.fillRect(tx - tw * .48, ty - th * .78, tw * .96, th * .07);
    x.beginPath(); x.moveTo(tx - tw * .6, ty - th * 1.02); x.quadraticCurveTo(tx, ty - th * .9, tx + tw * .6, ty - th * 1.02); x.lineTo(tx + tw * .55, ty - th * .9); x.quadraticCurveTo(tx, ty - th * .82, tx - tw * .55, ty - th * .9); x.fill();
    F.reflet = { x: sx, hy, chaud: 1 };
  },
};

const SCENES = {
  montagnes: { nom: 'Montagnes au crépuscule', g: 'Paysages', ciel: 'linear-gradient(180deg,#2a1b4a 0%,#5c3478 30%,#c96c84 52%,#f0a582 60%,#2a1b3a 75%)', decor: 1, dens: 0 },
  ocean: { nom: 'Océan au clair de lune', g: 'Paysages', ciel: 'linear-gradient(180deg,#0c0f2c 0%,#1c1a48 40%,#3a2c66 60%,#0a0b1e 61%)', decor: 1 },
  ville: { nom: 'Ville néon sous la pluie', g: 'Paysages', ciel: 'linear-gradient(180deg,#120a26 0%,#2e1248 45%,#5a1a5e 80%,#2a0c30 100%)', decor: 1, dens: 9000 },
  foret: { nom: 'Forêt dans la brume', g: 'Paysages', ciel: 'linear-gradient(180deg,#3a4468 0%,#6f6f98 40%,#8e86a8 55%,#2a2844 100%)', decor: 1 },
  desert: { nom: 'Désert et Voie lactée', g: 'Paysages', ciel: 'linear-gradient(180deg,#070920 0%,#141336 45%,#3a2448 70%,#1c1222 100%)', decor: 1 },
  espace: { nom: 'Espace et nébuleuse', g: 'Paysages', ciel: 'linear-gradient(180deg,#04030c 0%,#0b0a1e 60%,#08061a 100%)', decor: 1 },
  japon: { nom: 'Coucher de soleil au Japon', g: 'Paysages', ciel: 'linear-gradient(180deg,#2c1f4f 0%,#7a3a78 32%,#e57f70 55%,#ffc08a 65%,#3a2240 67%)', decor: 1, dens: 26000 },
  pluie: { nom: 'Pluie douce', cielClair: 'linear-gradient(180deg,#eef2f7 0%,#e3e9f1 45%,#d3dbe7 100%)', ciel: 'linear-gradient(180deg,#1f2531 0%,#171b25 38%,#10131a 70%,#0a0b0f 100%)', c: ['#33405a', '#2b3a4a', '#4a5468'], lune: 'rgba(210,220,240,.25)', vitres: 1, dens: 7000 },
  orage: { nom: 'Orage lointain', ciel: 'linear-gradient(180deg,#1b1d33 0%,#14152a 45%,#0b0b16 100%)', c: ['#3a3f7a', '#272b5c', '#5b4a9a'], lune: 'rgba(150,170,255,.18)', vitres: 1, dens: 5000 },
  neige: { nom: 'Neige', cielClair: 'linear-gradient(180deg,#dfe7f2 0%,#cfd9e8 50%,#b9c6da 100%)', ciel: 'linear-gradient(180deg,#1d2546 0%,#161c38 45%,#0d1124 100%)', c: ['#2d4a8a', '#3a3a8a', '#6a5ab8'], lune: 'rgba(190,210,255,.28)', dens: 9000 },
  etoiles: { nom: 'Nuit étoilée', ciel: 'linear-gradient(180deg,#0f1030 0%,#14113a 50%,#0a0918 100%)', c: ['#3b2a8a', '#1f2f6a', '#5a2f8a'], lune: 'rgba(220,210,255,.25)', dens: 2500 },
  aurore: { nom: 'Aurore boréale', ciel: 'linear-gradient(180deg,#081a24 0%,#0c1630 50%,#080b18 100%)', c: ['#1d5a6a', '#2b2f7a', '#4a2a7a'], lune: 'rgba(120,255,210,.12)', dens: 3000 },
  lucioles: { nom: 'Lucioles', ciel: 'linear-gradient(180deg,#141a2a 0%,#10192a 45%,#0a0f14 100%)', c: ['#2a4a3a', '#2a2f5a', '#4a3a6a'], lune: 'rgba(255,230,150,.14)', dens: 22000 },
  sakura: { nom: 'Sakura', ciel: 'linear-gradient(180deg,#3a1f3f 0%,#2a1736 45%,#140c1c 100%)', c: ['#8a3a6a', '#5a2a7a', '#b8577a'], lune: 'rgba(255,180,220,.3)', dens: 16000 },
  calme: { nom: 'Calme (fixe)', cielClair: 'linear-gradient(180deg,#f1f4f8 0%,#e4e9f0 50%,#d6dde8 100%)', ciel: 'linear-gradient(180deg,#1f2531 0%,#171b25 45%,#0a0b0f 100%)', c: ['#33405a', '#2b3a4a', '#4a5468'], lune: 'rgba(210,220,240,.25)', fixe: 1 },
  image: { nom: 'Mon image', perso: 'image' },
  video: { nom: 'Ma vidéo', perso: 'video' },
};
// Stockage des médias perso (IndexedDB : supporte les grosses vidéos)
const Media = {
  db() { return new Promise((ok, ko) => { const q = indexedDB.open('muscu-media', 1); q.onupgradeneeded = () => q.result.createObjectStore('m'); q.onsuccess = () => ok(q.result); q.onerror = () => ko(q.error); }); },
  async set(k, v) { const d = await this.db(); return new Promise((ok, ko) => { const t = d.transaction('m', 'readwrite'); t.objectStore('m').put(v, k); t.oncomplete = ok; t.onerror = () => ko(t.error); }); },
  async get(k) { const d = await this.db(); return new Promise((ok, ko) => { const q = d.transaction('m').objectStore('m').get(k); q.onsuccess = () => ok(q.result); q.onerror = () => ko(q.error); }); },
};
// Petites images pré-rendues (sprites) : dessinées une fois, puis copiées → fluide même à 60 i/s
function sprite(taille, dessin) {
  const c = document.createElement('canvas'); c.width = c.height = taille;
  dessin(c.getContext('2d'), taille); return c;
}
const halo = (col, a0) => sprite(128, (x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, `rgba(${col},${a0})`); g.addColorStop(.18, `rgba(${col},${a0 * .55})`); g.addColorStop(.45, `rgba(${col},${a0 * .12})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(0, 0, n, n); });
const SPR = {};
function sprites() {
  if (SPR.ok) return;
  SPR.flocon = halo('245,248,255', 1);
  SPR.etoile = halo('236,232,255', 1);
  SPR.lucJ = halo('255,226,140', 1); SPR.lucV = halo('206,170,255', 1);
  SPR.petale = sprite(64, (x, n) => { const g = x.createLinearGradient(0, 0, n, n); g.addColorStop(0, '#ffe1ef'); g.addColorStop(1, '#ff9fcb'); x.fillStyle = g; x.beginPath(); x.moveTo(n * .5, n * .08); x.bezierCurveTo(n * .95, n * .25, n * .9, n * .8, n * .5, n * .95); x.bezierCurveTo(n * .1, n * .8, n * .05, n * .25, n * .5, n * .08); x.fill(); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(n * .5, n * .2); x.lineTo(n * .5, n * .85); x.stroke(); });
  SPR.ok = 1;
}
const Fond = {
  on: false, raf: 0, last: 0, p: [], flash: 0, prochainEclair: 0, filante: null, url: {},
  init() {
    this.bg = $('#bg'); this.c = $('#rain'); this.x = this.c.getContext('2d');
    sprites();
    let tR; addEventListener('resize', () => { clearTimeout(tR); tR = setTimeout(() => this.appliquer(), 120); });
    document.addEventListener('visibilitychange', () => this.boucle());
    this.appliquer();
  },
  get sc() { return SCENES[db.ui.fond] || SCENES.pluie; },
  get anim() { const s = this.sc; return s.perso ? (db.ui.pluieSur ? 'pluie' : null) : (s.fixe ? null : db.ui.fond); },
  get dpr() { return Math.min(3, devicePixelRatio || 1); }, // résolution native de l'écran (Retina 3x)
  async appliquer() {
    const s = this.sc, base = s.perso ? SCENES.pluie : s, st = this.bg.style;
    this.clair = clair() && !!base.cielClair;
    st.background = this.clair ? base.cielClair : base.ciel;
    const cc = this.clair ? ['#c9d4e6', '#d6dce8', '#e2e7f0'] : (base.c || ['#33405a', '#2b3a4a', '#4a5468']);
    st.setProperty('--c1', cc[0]); st.setProperty('--c2', cc[1]); st.setProperty('--c3', cc[2]); st.setProperty('--lune', base.lune || 'transparent');
    st.setProperty('--sombre', s.perso ? db.ui.sombre : db.ui.sombre * 0.6);
    this.bg.classList.toggle('perso', !!s.perso);
    const img = $('#bgImg'), vid = $('#bgVid');
    img.hidden = s.perso !== 'image'; vid.hidden = s.perso !== 'video';
    if (s.perso) {
      try {
        const f = await Media.get(s.perso);
        if (f) {
          if (!this.url[s.perso]) this.url[s.perso] = URL.createObjectURL(f);
          if (s.perso === 'image') img.src = this.url.image; else { if (vid.src !== this.url.video) vid.src = this.url.video; vid.play().catch(() => { }); }
        }
      } catch (e) { }
    } else { vid.pause(); }
    const d = this.dpr;
    this.W = innerWidth; this.H = innerHeight;
    this.c.width = Math.round(this.W * d); this.c.height = Math.round(this.H * d); this.x.setTransform(d, 0, 0, d, 0, 0);
    this.x.imageSmoothingQuality = 'high';
    const verre = $('#glass');
    this.brill = []; this.reflet = null;
    if (s.decor) { // paysage : décor peint une fois en pleine résolution
      this.vitres(false);
      const gx = verre.getContext('2d'); DECORS[db.ui.fond](gx, this.W, this.H, this);
      verre.style.opacity = 1; verre.style.filter = 'none';
    } else { verre.style.opacity = ''; verre.style.filter = ''; this.vitres(this.anim === 'pluie' || this.anim === 'orage'); }
    this.bg.classList.toggle('paysage', !!s.decor);
    this.c.style.filter = '';
    $('#aurora').hidden = this.anim !== 'aurore'; $('#aurora').getContext('2d').clearRect(0, 0, 9999, 9999);
    this.creer();
    this.x.clearRect(0, 0, this.W, this.H);
    if (this.anim) this.dessiner(performance.now(), 1);
    this.boucle();
  },
  creer() {
    const a = this.anim; this.p = [];
    if (!a) return;
    const typeP = { ville: 'pluie', japon: 'sakura' }[a] || a;
    const n = SCENES[a].dens ? Math.round(this.W * this.H / SCENES[a].dens * db.ui.intensite) : 0;
    for (let i = 0; i < n; i++) this.p.push(this.nouveau(typeP, true));
    const W = this.W, H = this.H;
    if (a === 'montagnes' || a === 'foret') this.brumes = Array.from({ length: a === 'foret' ? 9 : 6 }, () => ({ x: rnd(-.3, 1) * W, y: H * rnd(a === 'foret' ? .5 : .5, .85), w: W * rnd(.6, 1.2), v: rnd(.08, .25) * (Math.random() < .5 ? 1 : -1), o: rnd(.05, .12) * db.ui.intensite }));
    if (a === 'foret') this.lucs = Array.from({ length: Math.round(16 * db.ui.intensite) }, () => this.nouveau('lucioles', true)).map(l => Object.assign(l, { y: rnd(H * .7, H), r: rnd(6, 12) }));
    if (this.reflet) this.eclats = Array.from({ length: Math.round(160 * db.ui.intensite) }, () => ({ u: (Math.random() + Math.random() + Math.random() - 1.5), y: rnd(0, 1) ** 1.5, l: rnd(4, 26), ph: rnd(0, 6), sp: rnd(.5, 2) }));
    if (a === 'aurore') {
      this.etoiles = Array.from({ length: 90 }, () => ({ x: rnd(0, this.W), y: rnd(0, this.H * .65), r: rnd(1.5, 4), ph: rnd(0, 6) }));
      // l'aurore est calculée en basse résolution puis agrandie : rendu soyeux et léger
      this.au = $('#aurora'); this.au.width = Math.ceil(this.W / 4); this.au.height = Math.ceil(this.H / 4);
    }
  },
  nouveau(a, init) {
    const W = this.W, H = this.H, z = Math.random();
    if (a === 'pluie' || a === 'orage') { const c = z < .5 ? 0 : z < .85 ? 1 : 2; return { c, x: rnd(-.2, 1.15) * W, y: init ? rnd(0, H) : rnd(-260, -30), l: [9, 16, 28][c] * rnd(.8, 1.2), v: [7, 11, 17][c] * rnd(.85, 1.15) * (a === 'orage' ? 1.35 : 1) }; }
    if (a === 'neige') return { x: rnd(0, W), y: init ? rnd(0, H) : rnd(-40, -5), r: 1.2 + z * z * 4.5, v: .35 + z * 1.3, ph: rnd(0, 6), o: .35 + z * .6 };
    if (a === 'etoiles') return { x: rnd(0, W), y: rnd(0, H), r: rnd(1.4, 4.2) * (Math.random() < .08 ? 1.8 : 1), ph: rnd(0, 6), sp: rnd(.6, 2), o: rnd(.35, 1) };
    if (a === 'lucioles') return { x: rnd(0, W), y: rnd(H * .2, H), vx: rnd(-.3, .3), vy: rnd(-.3, .3), r: rnd(9, 20), ph: rnd(0, 6), j: Math.random() < .7 };
    if (a === 'sakura') return { x: rnd(-.1, 1.1) * W, y: init ? rnd(0, H) : rnd(-60, -10), s: 7 + z * 9, v: .5 + z * 1.2, ph: rnd(0, 6), rot: rnd(0, 6), vr: rnd(-.03, .03), o: .55 + z * .45 };
    return { x: 0, y: 0 };
  },
  pluieDessin(a, k) {
    const x = this.x, H = this.H, vent = a === 'orage' ? .26 : a === 'ville' ? .1 : .15;
    const plans = a === 'ville' ? [[.1, .6], [.18, 1], [.3, 1.5]] : [[.12, .6], [.22, 1], [.38, 1.6]];
    x.lineCap = 'round';
    for (let c = 0; c < 3; c++) {
      x.strokeStyle = a === 'ville' ? `rgba(230,200,255,${plans[c][0]})` : this.clair ? `rgba(70,86,112,${plans[c][0] * 1.3})` : `rgba(222,230,242,${plans[c][0]})`; x.lineWidth = plans[c][1]; x.beginPath();
      for (const d of this.p) {
        if (d.c !== c) continue;
        x.moveTo(d.x, d.y); x.lineTo(d.x + d.l * vent, d.y + d.l);
        d.y += d.v * k; d.x += d.v * k * vent;
        if (d.y > H + 30) Object.assign(d, this.nouveau('pluie', false));
      }
      x.stroke();
    }
  },
  vitres(oui) {
    const c = $('#glass'), x = c.getContext('2d'), d = this.dpr, W = innerWidth, H = innerHeight;
    c.width = Math.round(W * d); c.height = Math.round(H * d); x.setTransform(d, 0, 0, d, 0, 0);
    if (!oui) return;
    for (let i = 0; i < Math.round(W * H / 8000 * db.ui.intensite); i++) {
      const gx = rnd(0, W), gy = rnd(0, H), r = 1.2 + Math.random() ** 3 * 6, ry = r * rnd(1.05, 1.35);
      // corps de la goutte (léger assombrissement, comme une lentille)
      let g = x.createRadialGradient(gx, gy + r * .2, 0, gx, gy, r);
      g.addColorStop(0, 'rgba(14,16,22,.05)'); g.addColorStop(.75, 'rgba(14,16,22,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.ellipse(gx, gy, r, ry, 0, 0, 7); x.fill();
      // reflet
      g = x.createRadialGradient(gx - r * .35, gy - ry * .4, 0, gx - r * .35, gy - ry * .4, r * .6);
      g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.ellipse(gx - r * .35, gy - ry * .4, r * .6, r * .6, 0, 0, 7); x.fill();
      // liseré bas
      x.strokeStyle = 'rgba(225,232,245,.22)'; x.lineWidth = .6; x.beginPath(); x.ellipse(gx, gy, r * .92, ry * .92, 0, .2, Math.PI - .2); x.stroke();
    }
  },
  boucle() {
    const doit = !!this.anim && document.visibilityState === 'visible' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (doit && !this.on) { this.on = true; this.last = 0; this.raf = requestAnimationFrame(t => this.frame(t)); }
    if (!doit) { this.on = false; cancelAnimationFrame(this.raf); }
    const vid = $('#bgVid');
    if (vid && this.sc.perso === 'video') { if (document.visibilityState === 'visible') vid.play().catch(() => { }); else vid.pause(); }
  },
  frame(t) {
    if (!this.on) return;
    this.raf = requestAnimationFrame(tt => this.frame(tt));
    if (db.ui.eco && t - this.last < 31) return; // mode éco : 30 i/s
    const k = this.last ? Math.min(3, (t - this.last) / 16.667) : 1; // mouvement indépendant de la fréquence d'écran
    this.last = t; this.dessiner(t, k);
  },
  dessiner(t, k) {
    const a = this.anim, x = this.x, W = this.W, H = this.H;
    x.clearRect(0, 0, W, H);
    if (a === 'pluie' || a === 'orage') {
      this.pluieDessin(a, k);
      if (a === 'orage') {
        if (t > this.prochainEclair) { this.flash = 1; this.prochainEclair = t + rnd(5000, 13000); }
        if (this.flash > 0.01) {
          const g = x.createRadialGradient(W * .7, -H * .1, 0, W * .7, -H * .1, H * 1.1);
          g.addColorStop(0, `rgba(215,220,255,${this.flash * .45})`); g.addColorStop(1, `rgba(215,220,255,${this.flash * .05})`);
          x.fillStyle = g; x.fillRect(0, 0, W, H);
          this.flash *= Math.random() < .12 ? 1.5 : Math.pow(.84, k); this.flash = Math.min(this.flash, 1);
        }
      }
    } else if (a === 'ville') {
      this.pluieDessin(a, k);
      for (const f of this.fen) if (Math.sin(t / f.sp + f.ph) > .9) { x.fillStyle = f.c; x.fillRect(f.x - .5, f.y - .5, f.w + 1, f.h + 1); }
      for (const n of this.ant) { x.globalAlpha = Math.sin(t / 450 + n.ph) > 0 ? .95 : .15; x.drawImage(SPR.lucR || (SPR.lucR = halo('255,60,80', 1)), n.x - 7, n.y - 7, 14, 14); }
      x.globalAlpha = 1;
    } else if (a === 'montagnes' || a === 'foret') {
      for (const e of this.brill) { x.globalAlpha = .3 + .4 * Math.sin(t / 900 + e.ph); x.drawImage(SPR.etoile, e.x - e.r / 2, e.y - e.r / 2, e.r, e.r); }
      for (const b of this.brumes) {
        x.globalAlpha = b.o; x.drawImage(SPR.flocon, b.x, b.y - b.w * .12, b.w, b.w * .24);
        b.x += b.v * k; if (b.x > this.W + 40) b.x = -b.w; if (b.x < -b.w - 40) b.x = this.W;
      }
      if (this.lucs) { x.globalCompositeOperation = 'lighter'; for (const d of this.lucs) { x.globalAlpha = .2 + .8 * Math.max(0, Math.sin(t / 900 + d.ph)); x.drawImage(SPR.lucJ, d.x - d.r, d.y - d.r, d.r * 2, d.r * 2); d.vx += rnd(-.04, .04) * k; d.vy += rnd(-.04, .04) * k; d.vx *= .98; d.vy *= .98; d.x += d.vx * k; d.y += d.vy * k; if (d.x < 0 || d.x > this.W) d.vx *= -1; if (d.y < this.H * .6 || d.y > this.H) d.vy *= -1; } x.globalCompositeOperation = 'source-over'; }
      x.globalAlpha = 1;
    } else if (a === 'ocean' || a === 'japon') {
      if (a === 'ocean') for (const e of this.brill) { x.globalAlpha = .3 + .5 * Math.sin(t / 900 + e.ph); x.drawImage(SPR.etoile, e.x - e.r / 2, e.y - e.r / 2, e.r, e.r); }
      const R = this.reflet, hauteur = H - R.hy, coul = R.chaud ? '255,215,175' : '235,228,255';
      x.lineCap = 'round';
      for (const e of this.eclats) {
        const y = R.hy + 2 + e.y * hauteur, larg = W * (.03 + e.y * .16), xx = R.x + e.u * larg + Math.sin(t / 1100 + e.ph) * 3;
        const al = Math.max(0, Math.sin(t / 1000 * e.sp + e.ph)) * (.65 - e.y * .35);
        if (al < .03) continue;
        x.strokeStyle = `rgba(${coul},${al})`; x.lineWidth = .8 + e.y * 1.6; x.beginPath(); x.moveTo(xx - e.l / 2, y); x.lineTo(xx + e.l / 2, y); x.stroke();
      }
      x.strokeStyle = 'rgba(200,190,255,.07)'; x.lineWidth = 1;
      for (let i = 0; i < 18; i++) { const y = R.hy + (i / 18) ** 1.6 * hauteur + 4; x.beginPath(); for (let xx = 0; xx <= W; xx += 12) x.lineTo(xx, y + Math.sin(xx / (40 + i * 6) + t / (900 + i * 40) + i) * (1 + i * .25)); x.stroke(); }
      if (a === 'japon') for (const d of this.p) {
        x.save(); x.translate(d.x, d.y); x.rotate(d.rot); x.scale(1, .5 + .5 * Math.abs(Math.sin(t / 600 + d.ph)));
        x.globalAlpha = d.o; x.drawImage(SPR.petale, -d.s / 2, -d.s / 2, d.s, d.s); x.restore();
        d.y += d.v * k; d.x += (Math.sin(t / 1300 + d.ph) * .7 + .35) * k; d.rot += d.vr * k;
        if (d.y > H + 20) Object.assign(d, this.nouveau('sakura', false));
      }
      x.globalAlpha = 1;
    } else if (a === 'desert' || a === 'espace') {
      for (const e of this.brill) { x.globalAlpha = .25 + .55 * Math.max(0, Math.sin(t / 1000 + e.ph)); x.drawImage(SPR.etoile, e.x - e.r / 2, e.y - e.r / 2, e.r, e.r); }
      x.globalAlpha = 1;
      if (!this.filante && Math.random() < .004 * k) this.filante = { x: rnd(.1, .9) * W, y: rnd(0, .35) * H, v: rnd(10, 15), vie: 1 };
      const f = this.filante;
      if (f) {
        const g = x.createLinearGradient(f.x, f.y, f.x - 120, f.y - 60); g.addColorStop(0, `rgba(255,255,255,${f.vie})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.strokeStyle = g; x.lineWidth = 1.8; x.lineCap = 'round'; x.beginPath(); x.moveTo(f.x, f.y); x.lineTo(f.x - 120, f.y - 60); x.stroke();
        f.x += f.v * k; f.y += f.v / 2 * k; f.vie -= .025 * k; if (f.vie <= 0) this.filante = null;
      }
    } else if (a === 'neige') {
      for (const d of this.p) {
        const s = d.r * 4; x.globalAlpha = d.o;
        x.drawImage(SPR.flocon, d.x - s / 2, d.y - s / 2, s, s);
        d.y += d.v * k; d.x += Math.sin(t / 1400 + d.ph) * .45 * k;
        if (d.y > H + 10) Object.assign(d, this.nouveau(a, false));
      }
      x.globalAlpha = 1;
    } else if (a === 'etoiles') {
      for (const d of this.p) { x.globalAlpha = d.o * (.5 + .5 * Math.sin(t / 1000 * d.sp + d.ph)); const s = d.r * 3; x.drawImage(SPR.etoile, d.x - s / 2, d.y - s / 2, s, s); }
      x.globalAlpha = 1;
      if (!this.filante && Math.random() < .005 * k) this.filante = { x: rnd(.1, .9) * W, y: rnd(0, .4) * H, v: rnd(10, 15), vie: 1 };
      const f = this.filante;
      if (f) {
        const g = x.createLinearGradient(f.x, f.y, f.x - 120, f.y - 60); g.addColorStop(0, `rgba(255,255,255,${f.vie})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.strokeStyle = g; x.lineWidth = 1.8; x.lineCap = 'round'; x.beginPath(); x.moveTo(f.x, f.y); x.lineTo(f.x - 120, f.y - 60); x.stroke();
        x.globalAlpha = f.vie; x.drawImage(SPR.etoile, f.x - 8, f.y - 8, 16, 16); x.globalAlpha = 1;
        f.x += f.v * k; f.y += f.v / 2 * k; f.vie -= .025 * k; if (f.vie <= 0) this.filante = null;
      }
    } else if (a === 'aurore') {
      for (const e of this.etoiles) { x.globalAlpha = .35 + .35 * Math.sin(t / 900 + e.ph); x.drawImage(SPR.etoile, e.x - e.r, e.y - e.r, e.r * 2, e.r * 2); }
      x.globalAlpha = 1;
      const c = this.au, ax = c.getContext('2d'), w = c.width, h = c.height;
      this.auN = (this.auN || 0) + 1;
      if (this.auN % 2 === 1) { // l'aurore bouge lentement : recalculée une image sur deux
      ax.clearRect(0, 0, w, h); ax.globalCompositeOperation = 'lighter';
      if (!this.bandes) { // dégradés verticaux pré-calculés, un par ruban
        this.bandes = [['90,255,190', .3], ['150,110,255', .28], ['80,200,255', .18]].map(([col, al]) => sprite(64, (g2, n) => { const g = g2.createLinearGradient(0, 0, 0, n); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.1, `rgba(${col},${al})`); g.addColorStop(1, `rgba(${col},0)`); g2.fillStyle = g; g2.fillRect(0, 0, n, n); }));
      }
      const hb = h * .24;
      this.bandes.forEach((bande, i) => {
        const dec = i * 2, base = h * (.17 + dec * .03), A = h * .07 * db.ui.intensite;
        for (let xx = 0; xx <= w; xx++) {
          const y = base + Math.sin(xx * 4 / 170 + t / 2600 + dec) * A + Math.sin(xx * 4 / 61 - t / 1700 + dec) * A * .35;
          ax.drawImage(bande, 0, 0, 64, 64, xx, y - 3, 1.5, hb);
        }
      });
      ax.globalCompositeOperation = 'source-over';
      }
      // le canvas de l'aurore est agrandi par la carte graphique (CSS), sans coût de calcul
    } else if (a === 'lucioles') {
      x.globalCompositeOperation = 'lighter';
      for (const d of this.p) {
        x.globalAlpha = .2 + .8 * Math.max(0, Math.sin(t / 900 + d.ph));
        x.drawImage(d.j ? SPR.lucJ : SPR.lucV, d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
        d.vx += rnd(-.05, .05) * k; d.vy += rnd(-.05, .05) * k; d.vx *= .98; d.vy *= .98; d.x += d.vx * k; d.y += d.vy * k;
        if (d.x < -20) d.x = W + 20; if (d.x > W + 20) d.x = -20; if (d.y < -20) d.y = H + 20; if (d.y > H + 20) d.y = -20;
      }
      x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    } else if (a === 'sakura') {
      for (const d of this.p) {
        x.save(); x.translate(d.x, d.y); x.rotate(d.rot); x.scale(1, .5 + .5 * Math.abs(Math.sin(t / 600 + d.ph)));
        x.globalAlpha = d.o; x.drawImage(SPR.petale, -d.s / 2, -d.s / 2, d.s, d.s); x.restore();
        d.y += d.v * k; d.x += (Math.sin(t / 1300 + d.ph) * .7 + .25) * k; d.rot += d.vr * k;
        if (d.y > H + 20) Object.assign(d, this.nouveau(a, false));
      }
      x.globalAlpha = 1;
    }
  },
};
// Choix du fond (fenêtre)
const MINI = {};
function miniature(k) { // aperçu du paysage, calculé une fois
  if (MINI[k]) return MINI[k];
  const c = document.createElement('canvas'), w = 170, h = 104; c.width = w * 2; c.height = h * 2;
  const x = c.getContext('2d'); x.scale(2, 2);
  try { DECORS[k](x, w, h, { brill: [] }); MINI[k] = c.toDataURL('image/png'); } catch (e) { MINI[k] = ''; }
  return MINI[k];
}
function modalFond() {
  const u = db.ui, tuile = ([k, s]) => {
    const fondT = s.perso ? 'linear-gradient(135deg,#2a2d35,#15171c)' : (s.decor ? `url(${miniature(k)}) center/cover, ${s.ciel}` : s.ciel);
    return `<button class="tuile ${u.fond === k ? 'on' : ''}" data-a="fondSet" data-v="${k}" style="background:${fondT}">${s.decor ? '' : `<span class="tv tv-${k}"></span>`}<b>${s.nom}</b>${s.perso ? `<span class="small mute">${s.perso === 'image' ? 'Photo de ta galerie' : 'Vidéo en boucle'}</span>` : ''}</button>`;
  };
  const groupe = g => Object.entries(SCENES).filter(([, s]) => (s.g || (s.perso ? 'Perso' : 'Ambiances')) === g);
  modal(`<div class="row"><div class="sp"><div class="kicker">AMBIANCE</div><div class="big">Fond d'écran</div></div><button class="pill" data-a="fermerModal">Fermer</button></div>
  <h2>PAYSAGES ANIMÉS</h2><div class="tuiles">${groupe('Paysages').map(tuile).join('')}</div>
  <h2>AMBIANCES</h2><div class="tuiles">${groupe('Ambiances').map(tuile).join('')}</div>
  <h2>TES FONDS (IMAGE, FILM, VIDÉO…)</h2><div class="tuiles">${groupe('Perso').map(tuile).join('')}</div>
  <input type="file" id="fondFichier" accept="image/*,video/*" hidden data-a="fondFichier">
  ${SCENES[u.fond].perso ? `<button class="btn sec" style="margin-top:12px" data-a="fondChoisir" data-v="${SCENES[u.fond].perso}">Changer ${SCENES[u.fond].perso === 'image' ? "d'image" : 'de vidéo'}</button>
  <label class="row" style="margin-top:12px"><span class="sp">Ajouter la pluie par-dessus</span><input type="checkbox" data-a="pluieSur" ${u.pluieSur ? 'checked' : ''} style="width:24px;height:24px;accent-color:#34c759"></label>` : ''}
  ${!SCENES[u.fond].fixe && !(SCENES[u.fond].perso && !u.pluieSur) ? `<label class="small mute" style="display:block;margin-top:14px" for="fInt">Intensité de l'animation</label><input type="range" id="fInt" min="0.3" max="2" step="0.1" value="${u.intensite}" data-a="fondInt">` : ''}
  <label class="row" style="margin-top:12px"><span class="sp">Mode éco batterie <span class="small mute" style="display:block">30 images/s au lieu de la fluidité maximale</span></span><input type="checkbox" data-a="fondEco" ${u.eco ? 'checked' : ''} style="width:24px;height:24px;accent-color:#34c759"></label>
  <label class="small mute" style="display:block;margin-top:10px" for="fSom">Assombrir (lisibilité)</label><input type="range" id="fSom" min="0" max="0.85" step="0.05" value="${u.sombre}" data-a="fondSombre">
  <p class="small mute">Astuce : une vidéo courte (10–30 s) et légère tourne mieux. Elle reste sur ton téléphone.</p>`);
}

// ============================================================
//  Écran de veille (horloge épurée sur fond perso)
// ============================================================
const Veille = {
  visible: false, dernier: Date.now(), url: null,
  init() {
    ['pointerdown', 'keydown', 'touchstart', 'scroll', 'wheel'].forEach(e => addEventListener(e, () => { if (!this.visible) this.dernier = Date.now(); }, { passive: true, capture: true }));
    const el = $('#veille');
    let y0 = null, dy = 0;
    el.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; dy = 0; el.style.transition = 'none'; }, { passive: true });
    el.addEventListener('touchmove', e => { if (y0 == null) return; dy = Math.min(0, e.touches[0].clientY - y0); el.style.transform = `translateY(${dy}px)`; el.style.opacity = String(1 + dy / 600); }, { passive: true });
    el.addEventListener('touchend', () => { el.style.transition = ''; if (dy < -70 || Math.abs(dy) < 6) this.cacher(); else { el.style.transform = ''; el.style.opacity = ''; } y0 = null; });
    el.addEventListener('click', () => this.cacher());
    setInterval(() => this.tic(), 1000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && db.veille.on && db.veille.ouverture && Date.now() - this.dernier > 5 * 60000) this.montrer(); });
    if (db.veille.on && db.veille.ouverture) this.montrer(true);
  },
  async fond() {
    const img = $('#veilleImg'), vid = $('#veilleVid'), V = db.veille;
    img.hidden = vid.hidden = true;
    if (V.fond !== 'perso') return;
    try {
      const f = await Media.get('veille'); if (!f) return;
      if (!this.url) this.url = URL.createObjectURL(f);
      if ((f.type || '').startsWith('video')) { vid.hidden = false; if (vid.src !== this.url) vid.src = this.url; vid.play().catch(() => { }); }
      else { img.hidden = false; img.src = this.url; }
    } catch (e) { }
  },
  montrer(lancement) {
    if (this.visible) return;
    this.visible = true;
    const el = $('#veille');
    el.style.transform = ''; el.style.opacity = '';
    el.classList.toggle('perso', db.veille.fond === 'perso');
    el.hidden = false; document.body.classList.add('en-veille');
    this.fond(); this.tic();
    requestAnimationFrame(() => el.classList.add('on'));
    if (!lancement) fermerModal && document.activeElement && document.activeElement.blur();
  },
  cacher() {
    if (!this.visible) return;
    const el = $('#veille');
    el.classList.remove('on'); el.style.transform = 'translateY(-40px)'; el.style.opacity = '0';
    document.body.classList.remove('en-veille');
    setTimeout(() => { el.hidden = true; el.style.transform = ''; el.style.opacity = ''; const v = $('#veilleVid'); v.pause(); }, 450);
    this.visible = false; this.dernier = Date.now();
  },
  tic() {
    const V = db.veille;
    if (!this.visible) {
      if (V.on && V.delai && Date.now() - this.dernier > V.delai * 1000 && !$('#splash') && document.visibilityState === 'visible') this.montrer();
      return;
    }
    const d = new Date();
    $('#vHeure').textContent = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    $('#vDate').textContent = fmtDate(d, { weekday: 'long', day: 'numeric', month: 'long' });
    let infos = '';
    if (state.finRepos && db.encours) {
      const r = Math.max(0, Math.ceil((state.finRepos - Date.now()) / 1000));
      infos += `<div class="v-chip v-repos"><b>${r ? `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}` : 'C\'est reparti !'}</b><span>${r ? 'repos' : 'série suivante 💪'}</span></div>`;
    }
    if (V.infos) {
      const st = statsWidget(), prog = db.encours ? null : planSeance(prochaine());
      infos += `<div class="v-chip"><b>${esc(db.encours ? db.encours.nom : prog.nom)}</b><span>${db.encours ? 'séance en cours' : 'prochaine séance' + prochainCreneauTexte().toLowerCase()}</span></div>`;
      infos += `<div class="v-chip"><b>${st.sem}/${st.obj}</b><span>séances cette semaine</span></div>`;
      const pi = SP.connecte() ? infoPiste() : null;
      if (pi) infos += `<div class="v-chip v-musique">${pi.petite ? `<img src="${esc(pi.petite)}" alt="">` : '🎵'}<span><b>${esc(pi.titre)}</b><span>${esc(pi.artiste)}</span></span></div>`;
    }
    const box = $('#vInfos'); if (box.dataset.h !== infos) { box.innerHTML = infos; box.dataset.h = infos; }
  },
};

// ============================================================
//  Actualisation de la date et de l'heure
// ============================================================
const cleTemps = () => { const d = new Date(); return [d.toDateString(), d.getHours() < 5 ? 0 : d.getHours() < 18 ? 1 : 2, debutSemaine()].join('|'); };
let tempsAffiche = cleTemps();
setInterval(() => {
  const k = cleTemps();
  if (k === tempsAffiche) return;
  // on attend que l'utilisateur ne soit pas en train de saisir ou dans une fenêtre
  const occupe = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || $('#modal').innerHTML;
  if (occupe || document.visibilityState !== 'visible') return;
  tempsAffiche = k; render();
}, 20000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tempsAffiche = cleTemps(); });

// ============================================================
//  Démarrage
// ============================================================
appliquerTheme();
if (db.encours) state.tab = 'seance';
render();
{ // animation de lancement
  const sp = $('#splash');
  if (sp) { sp.querySelector('.sp-logo').innerHTML = LOGO(96); sp.querySelector('.sp-nom').innerHTML = WORDMARK(26); setTimeout(() => sp.classList.add('fin'), matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : 1100); setTimeout(() => sp.remove(), 1700); }
}
Fond.init();
Veille.init();
if (!db.profil.ok) { state.etape = 0; setTimeout(modalProfil, 300); }
SP.callback();
if (SP.connecte()) SP.maj();
setInterval(() => { if (document.visibilityState === 'visible' && SP.connecte()) SP.maj(); }, 5000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { SP.maj(); render(); } });
// Mise à jour automatique : dès qu'une nouvelle version est installée, on recharge une fois
if ('serviceWorker' in navigator) {
  const avaitCtrl = !!navigator.serviceWorker.controller;
  let recharge = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (avaitCtrl && !recharge && !db.encours) { recharge = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    reg.update().catch(() => { });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => { }); });
  }).catch(() => { });
}
}
