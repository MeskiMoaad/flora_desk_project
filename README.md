# 🌱 FloraDesk — Gestion de Pépinière & Météo Agricole

## 📌 Description du projet

**FloraDesk** est une application web de gestion de pépinière conçue pour faciliter le suivi des plantes et la gestion des stocks.

L'application permet de gérer un inventaire de plantes, de suivre les quantités disponibles et d'anticiper les besoins d'arrosage grâce à l'intégration d'une API météo en temps réel.

L'objectif est de remplacer une gestion manuelle sur papier par une interface simple, moderne et responsive.

## ✨ Fonctionnalités

### 🌿 Gestion des plantes

- Affichage dynamique des plantes à partir d'un fichier JSON.
- Ajout de nouvelles plantes.
- Modification des informations d'une plante.
- Suppression de plantes.
- Affichage des informations : nom, catégorie, prix, quantité et image.
- Alerte visuelle pour les stocks faibles.

### 🔍 Recherche et filtrage

- Recherche de plantes par nom.
- Filtrage par catégorie.
- Tri des plantes selon différents critères.

### 📊 Tableau de bord

- Nombre total de références.
- Quantité totale de plantes disponibles.
- Valeur totale du stock.

### 🌤️ Météo agricole

- Recherche météo par ville.
- Récupération des coordonnées géographiques avec l'API Geocoding d'Open-Meteo.
- Affichage des informations météorologiques.
- Gestion des états de chargement et des erreurs API.

### 📱 Interface utilisateur

- Design moderne et intuitif.
- Interface responsive (mobile, tablette et ordinateur).
- Navigation simple entre les différentes sections.

## 🛠️ Technologies utilisées

| Technologie             | Utilisation                              |
| ----------------------- | ---------------------------------------- |
| HTML5                   | Structure de l'application               |
| Tailwind CSS            | Mise en forme et design responsive       |
| JavaScript (Vanilla JS) | Logique et interactions                  |
| JSON                    | Stockage initial des données des plantes |
| Fetch API               | Récupération des données externes        |
| Open-Meteo API          | Données météorologiques                  |
| Git & GitHub            | Versionnement et gestion du code         |
| VS Code                 | Environnement de développement           |

## 📸 Captures d'écran

### Tableau de bord



### Gestion des plantes



### Météo agricole



> Remarque : ajoute tes captures d'écran dans le dossier `assets/screenshots/` en utilisant les noms indiqués ci-dessus.

## 🚀 Instructions de lancement

### Prérequis

- Un navigateur web moderne.
- Visual Studio Code (recommandé).
- L'extension **Live Server** de VS Code.

### 1. Cloner le repository

```bash
git clone https://github.com/MeskiMoaad/flora_desk_project.git
```

### 2. Accéder au dossier du projet

```bash
cd flora_desk_project
```

### 3. Ouvrir le projet

```bash
code .
```

### 4. Lancer l'application

- Ouvrir le fichier `index.html`.
- Faire un clic droit.
- Sélectionner **Open with Live Server**.

L'application sera accessible dans ton navigateur à l'adresse locale fournie par Live Server.

**Important :** utilisez un serveur local pour lancer l'application afin de permettre le chargement du fichier JSON avec Fetch API.

## 🌍 API utilisée

**Open-Meteo**

- Geocoding API : recherche des coordonnées d'une ville.
- Weather API : récupération des données météorologiques.

Documentation : [https://open-meteo.com/](https://open-meteo.com/)

## 👨‍💻 Auteur

**Moaad Meski**

Étudiant en développement web et mobile à YouCode.

---

⭐ *FloraDesk — Simplifier la gestion de votre pépinière.*
