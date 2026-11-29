// TMSC – widgets pour l'app Scriptable (iPhone)
// 1. Installe « Scriptable » (gratuit) depuis l'App Store.
// 2. Crée un script nommé exactement « Muscu Widget » et colle tout ce code.
// 3. Dans TMSC : Réglages › Widgets › « Mettre à jour les widgets ».
// 4. Ajoute un widget Scriptable sur l'écran d'accueil, choisis le script « Muscu Widget »
//    et, dans « Parameter », écris : points, serie, semaine ou objectif (vide = automatique).

const SOMBRE = Device.isUsingDarkAppearance();
const VIOLET = new Color("#ff453a"), BLANC = new Color(SOMBRE ? "#f5f6f8" : "#16181d"), GRIS = new Color(SOMBRE ? "#9a9ea8" : "#6b707a"), ETEINT = new Color(SOMBRE ? "#33363e" : "#d9dce2");
const fm = FileManager.local();
const fichier = fm.joinPath(fm.documentsDirectory(), "muscu.json");

// --- Appel depuis TMSC : on enregistre les données
if (args.queryParameters && args.queryParameters.data) {
  fm.writeString(fichier, args.queryParameters.data);
  if (!config.runsInWidget) {
    const a = new Alert();
    a.title = "Widgets TMSC à jour ✅";
    a.message = "Tes widgets afficheront tes dernières séances. Reviens dans TMSC.";
    a.addAction("OK");
    await a.present();
  }
  Script.complete();
} else {
  await afficher();
}

function cleJour(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function lundi(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }

function stats(data) {
  const jours = new Set(data.jours || []), obj = data.objectif || 3, now = new Date(), l0 = lundi(now);
  const nbSemaine = deb => { let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(deb); d.setDate(d.getDate() + i); if (jours.has(cleJour(d))) n++; } return n; };
  const cetteSemaine = nbSemaine(l0);
  let serie = cetteSemaine >= obj ? 1 : 0;
  for (let w = 1; w < 200; w++) { const d = new Date(l0); d.setDate(d.getDate() - 7 * w); if (nbSemaine(d) >= obj) serie++; else break; }
  const records = (data.prs || []).filter(k => k >= cleJour(l0)).length;
  return { jours, obj, cetteSemaine, serie, records, aujourdhui: jours.has(cleJour(now)), l0 };
}

function fond(w) {
  const g = new LinearGradient();
  g.colors = SOMBRE ? [new Color("#262930"), new Color("#0e0f13")] : [new Color("#ffffff"), new Color("#eceff3")];
  g.locations = [0, 1];
  w.backgroundGradient = g;
}
function texte(parent, t, taille, couleur, gras = true) {
  const x = parent.addText(t);
  x.font = gras ? Font.boldSystemFont(taille) : Font.mediumSystemFont(taille);
  x.textColor = couleur;
  return x;
}

// Grille de points : 6 dernières semaines × 7 jours
function imagePoints(s, taille) {
  const dc = new DrawContext(); dc.size = new Size(taille, taille); dc.opaque = false; dc.respectScreenScale = true;
  const cols = 7, lignes = 6, pas = taille / cols, r = pas * 0.62, auj = cleJour(new Date());
  for (let l = 0; l < lignes; l++) for (let c = 0; c < cols; c++) {
    const d = new Date(s.l0); d.setDate(d.getDate() - 7 * (lignes - 1 - l) + c);
    const k = cleJour(d), futur = d > new Date();
    dc.setFillColor(k === auj ? VIOLET : s.jours.has(k) ? BLANC : futur ? new Color(SOMBRE ? "#1c1e24" : "#eef0f3") : ETEINT);
    dc.fillEllipse(new Rect(c * pas + (pas - r) / 2, l * pas + (pas - r) / 2, r, r));
  }
  return dc.getImage();
}

// Jauge en arc
function imageJauge(fait, total, l, h, epais) {
  const dc = new DrawContext(); dc.size = new Size(l, h); dc.opaque = false; dc.respectScreenScale = true;
  const cx = l / 2, cy = h * 0.92, R = Math.min(l / 2, h) - epais;
  const arc = (de, a, couleur) => {
    const p = new Path(), n = 60;
    for (let i = 0; i <= n; i++) { const t = Math.PI + (a - de) * Math.PI * (i / n) + de * Math.PI; const pt = new Point(cx + R * Math.cos(t), cy + R * Math.sin(t)); i ? p.addLine(pt) : p.move(pt); }
    dc.addPath(p); dc.setStrokeColor(couleur); dc.setLineWidth(epais); dc.strokePath();
  };
  arc(0, 1, ETEINT);
  if (fait > 0) arc(0, Math.min(1, fait / total), BLANC);
  return dc.getImage();
}

async function afficher() {
  let data = null;
  if (fm.fileExists(fichier)) { try { data = JSON.parse(fm.readString(fichier)); } catch (e) { } }
  const w = new ListWidget(); fond(w);
  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
  const famille = config.widgetFamily || "small";
  if (!data) {
    texte(w, "TMSC", 14, VIOLET); w.addSpacer(6);
    texte(w, "Ouvre TMSC › Réglages › Widgets pour connecter tes données.", 12, GRIS, false);
    return finir(w, famille);
  }
  const s = stats(data);
  let type = (args.widgetParameter || "").trim().toLowerCase();
  if (!type) type = famille === "medium" ? "complet" : famille === "accessoryCircular" ? "objectif" : famille === "accessoryRectangular" ? "semaine" : "objectif";

  if (famille === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const st = w.addStack(); st.layoutVertically(); st.centerAlignContent();
    texte(st, `${s.cetteSemaine}/${s.obj}`, 16, BLANC); texte(st, "séances", 9, GRIS, false);
    return finir(w, famille);
  }
  if (famille === "accessoryRectangular") {
    texte(w, "💪 TMSC", 12, BLANC);
    texte(w, `${s.cetteSemaine}/${s.obj} séances · ${s.serie} sem. d'affilée`, 12, BLANC, false);
    if (s.records) texte(w, `${s.records} nouveau${s.records > 1 ? "x" : ""} record${s.records > 1 ? "s" : ""} 🏆`, 12, BLANC, false);
    return finir(w, famille);
  }

  if (type === "points") {
    w.setPadding(14, 14, 14, 14);
    const img = w.addImage(imagePoints(s, 130)); img.centerAlignImage();
  } else if (type === "serie") {
    w.setPadding(14, 16, 14, 16);
    const haut = w.addStack(); haut.addSpacer();
    if (s.aujourdhui || s.cetteSemaine > 0) { const pt = haut.addText("●"); pt.font = Font.systemFont(12); pt.textColor = VIOLET; }
    w.addSpacer();
    texte(w, String(s.serie), 46, BLANC);
    texte(w, s.serie > 1 ? "semaines d'affilée" : "semaine d'affilée", 13, GRIS, false);
  } else if (type === "semaine") {
    w.setPadding(16, 16, 16, 16);
    texte(w, `${s.cetteSemaine} séance${s.cetteSemaine > 1 ? "s" : ""}`, 19, BLANC);
    texte(w, "cette semaine 🗓️", 15, GRIS, false);
    w.addSpacer(6);
    texte(w, `${s.records} nouveau${s.records > 1 ? "x" : ""}`, 19, s.records ? BLANC : GRIS);
    texte(w, `record${s.records > 1 ? "s" : ""} 🏆`, 15, GRIS, false);
  } else if (type === "complet") {
    w.setPadding(14, 14, 14, 14);
    const ligne = w.addStack(); ligne.centerAlignContent();
    ligne.addImage(imagePoints(s, 120)).imageSize = new Size(120, 120);
    ligne.addSpacer(16);
    const col = ligne.addStack(); col.layoutVertically();
    texte(col, String(s.serie), 34, BLANC); texte(col, "semaines d'affilée", 11, GRIS, false);
    col.addSpacer(8);
    texte(col, `${s.cetteSemaine}/${s.obj} séances`, 15, BLANC); texte(col, s.records ? `${s.records} record${s.records > 1 ? "s" : ""} 🏆` : (data.prochaine ? "Prochaine : " + data.prochaine : "cette semaine"), 11, GRIS, false);
  } else { // objectif
    w.setPadding(12, 12, 12, 12);
    const img = w.addImage(imageJauge(s.cetteSemaine, s.obj, 130, 70, 12)); img.centerAlignImage();
    w.addSpacer(2);
    const st = w.addStack(); st.addSpacer(); texte(st, `${s.cetteSemaine}`, 30, BLANC); texte(st, `/${s.obj}`, 18, GRIS); st.addSpacer();
    const st2 = w.addStack(); st2.addSpacer(); texte(st2, "séances cette semaine", 10, GRIS, false); st2.addSpacer();
  }
  return finir(w, famille);
}

function finir(w, famille) {
  if (config.runsInWidget) Script.setWidget(w);
  else if (famille === "medium") w.presentMedium();
  else w.presentSmall();
  Script.complete();
}
