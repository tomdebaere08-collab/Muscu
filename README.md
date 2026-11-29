<p align="center"><img src="docs/logo.png" alt="TMSC" width="720"></p>

# TMSC — ton coach de musculation personnel

Web app pour iPhone (à installer depuis Safari), au style **verre liquide** d'iOS.

**👉 Ouvrir l'app : https://tomdebaere08-collab.github.io/Muscu/**
Dans Safari : **Partager › Sur l'écran d'accueil**.

<p align="center">
  <img src="docs/accueil.png" alt="Accueil" width="250">
  <img src="docs/corps.png" alt="Muscles" width="250">
  <img src="docs/seance.png" alt="Séance" width="250">
</p>

## Fonctionnalités

- **Programme personnalisé** : 3 ou 4 séances par semaine, adapté à ton objectif, ton niveau, ton matériel, tes muscles prioritaires et tes zones sensibles.
- **Séances guidées** : charges pré-remplies, minuteur de repos, conseil après chaque série (calculé ou par le coach IA).
- **Alternatives** : remplace un exercice pour la séance ou définitivement dans ton programme.
- **Fiches exercices** : technique en 3 points, muscles travaillés, démo vidéo YouTube intégrée.
- **Carte anatomique** : récupération et volume par muscle, face et dos.
- **Progrès** : courbes de force, records, volume hebdomadaire, poids, composition corporelle.
- **Mon analyse** : situation complète et plan d'action, calories et protéines.
- **Coach IA** (Claude, avec ta clé API) : questions, préparation de séance, bilan.
- **Imports** : séances et composition corporelle Basic-Fit (captures, fichiers, texte).
- **Intégrations** : Apple Santé (via Raccourcis), Calendrier, Spotify, widgets (via Scriptable).
- **Fonds animés** : pluie, neige, aurore, paysages, ou ta propre image / vidéo.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page et styles (thème verre liquide) |
| `app.js` | Toute l'application |
| `sw.js` | Mise à jour automatique et fonctionnement hors ligne |
| `manifest.webmanifest` | Installation sur l'écran d'accueil |
| `widget-scriptable.js` | Script des widgets pour l'app Scriptable |

Les données restent sur le téléphone (exportables depuis Réglages › Sauvegarde).
