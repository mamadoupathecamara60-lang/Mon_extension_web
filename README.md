# 🇬🇳 ScolaGuinée — Gestion Scolaire 100% Hors-Ligne (Extension Navigateur)

**ScolaGuinée** est une solution complète, autonome et **100 % hors-ligne** de gestion scolaire conçue spécialement pour les établissements d'enseignement privé en **République de Guinée** (de la Maternelle à la Terminale).

Elle fonctionne directement dans votre navigateur sans connexion Internet et sans abonnement mensuel.

---

## 👨‍💻 À propos des Auteurs

Projet conçu et développé par :
* **Mamadou Pathé Camara** — Étudiant en **Licence 1 (Lettres Modernes)** à l'**Université Général Lansana Conté (UGLC)**
* **Mamadi Condé** — Associé et étudiant

📞 **Téléphone / WhatsApp :** **+224 628 42 51 29**  
📧 **Email :** **mamadoupathecamara60@gmail.com**

---

## ✨ Fonctionnalités Principales

* **📊 Tableau de Bord & Statistiques :** Vue globale des effectifs (garçons/filles), du total encaissé en GNF, des impayés et des alertes de retard.
* **👨‍🎓 Gestion des Élèves & Inscriptions :**
  * Génération automatique de matricules uniques (`GN-ANNÉE-XXX`).
  * Gestion complète de tous les cycles guinéens : **Maternelle** (PS, MS, GS), **Élémentaire/Primaire** (CP1 au CM2), **Collège** (7ème à 10ème Année) et **Lycée** (11ème, 12ème, Terminales SM/SE/SS).
  * Fiches individuelles détaillées avec photo et bilan financier.
* **💰 Comptabilité, Scolarité (GNF) & Reçus Double Souche :**
  * Encaissement libre dès **500 FG** (Espèces, Orange Money Guinée, MTN Mobile Money).
  * Calcul automatique du reste à payer et attribution du badge **« L'élève est à jour »**.
  * Génération et impression directe au format **A4** d'un **reçu officiel à double souche** (*Souche École* + *Exemplaire Parent*).
  * Impression groupée de tous les reçus d'un élève ou de l'école en un clic.
* **📝 Saisie des Notes & Bulletins Officiels A4 :**
  * Saisie rapide avec calcul automatique des moyennes, points coefficientés, mentions et rangs (gestion des ex æquo).
  * Sauvegarde automatique instantanée à chaque frappe.
  * Édition et impression groupée au format **A4** des **Bulletins Officiels** (en-tête MEPUA, devise de la Guinée, logo de l'école et signatures).
* **👩‍🏫 Corps Enseignant & Matières :** Gestion des professeurs, spécialités, salaires en GNF et matières officielles pré-configurées avec leurs coefficients.
* **💾 Sauvegarde Locale & Export Clé USB :**
  * Double stockage sécurisé (`localStorage` + `chrome.storage.local`).
  * Exportation et restauration en 1 clic via un fichier `.json` pour sauvegarder vos données sur clé USB.

---

## 🚀 Procédure d'Installation sur Tous les Navigateurs

Cette extension utilise la norme **Manifest V3**, compatible avec tous les navigateurs modernes basés sur Chromium ainsi que Firefox.

### 1. Télécharger le projet
1. Sur cette page GitHub, cliquez sur le bouton vert **`<> Code`** puis sur **`Download ZIP`**.
2. Extrayez (décompressez) le fichier ZIP dans un dossier fixe sur votre ordinateur (ex : `C:\ScolaGuinee`).
   > ⚠️ **Important :** Ne supprimez pas et ne déplacez pas ce dossier après l'installation.

---

### 2. Installation sur Google Chrome
1. Ouvrez Google Chrome et tapez **`chrome://extensions/`** dans la barre d'adresse, puis appuyez sur **Entrée**.
2. Activez le **« Mode développeur »** en haut à droite.
3. Cliquez sur le bouton **« Charger l'extension non empaquetée »** (en haut à gauche).
4. Sélectionnez le dossier décompressé **`ScolaGuinee`** (celui qui contient `manifest.json`).
5. Cliquez sur l'icône des extensions (🧩) en haut à droite de Chrome, épinglez **ScolaGuinée**, puis cliquez sur son icône pour lancer l'application en plein écran.

---

### 3. Installation sur Microsoft Edge
1. Ouvrez Microsoft Edge et tapez **`edge://extensions/`** dans la barre d'adresse.
2. Activez le **« Mode développeur »** dans le menu de gauche (ou en bas à gauche).
3. Cliquez sur **« Charger l'élément décompressé »**.
4. Sélectionnez le dossier **`ScolaGuinee`**.
5. Cliquez sur l'icône **ScolaGuinée** dans la barre d'outils pour démarrer.

---

### 4. Installation sur Brave Browser
1. Ouvrez Brave et allez à l'adresse **`brave://extensions/`**.
2. Activez l'interrupteur **« Mode développeur »** en haut à droite.
3. Cliquez sur **« Charger l'extension non empaquetée »**.
4. Sélectionnez le dossier **`ScolaGuinee`**.
5. Épinglez l'extension via l'icône 🧩 et cliquez dessus pour ouvrir ScolaGuinée.

---

### 5. Installation sur Opera / Opera GX
1. Ouvrez Opera et tapez **`opera://extensions`** dans la barre d'adresse.
2. Activez le **« Mode développeur »** en haut à droite.
3. Cliquez sur **« Charger l'extension non empaquetée »**.
4. Sélectionnez le dossier **`ScolaGuinee`**.
5. Cliquez sur l'icône du cube en haut à droite pour ouvrir **ScolaGuinée**.

---

### 6. Installation sur Mozilla Firefox (Mode Temporaire / Développement)
1. Ouvrez Firefox et tapez **`about:debugging#/runtime/this-firefox`** dans la barre d'adresse.
2. Cliquez sur le bouton **« Charger un module complémentaire temporaire… »**.
3. Ouvrez le dossier **`ScolaGuinee`** et sélectionnez le fichier **`manifest.json`**.
4. L'extension s'ajoute à la barre d'outils Firefox.
   > 💡 *Note : Sur Firefox, les extensions non signées chargées via `about:debugging` se désactivent à la fermeture du navigateur. Pour une utilisation permanente au quotidien, privilégiez **Chrome, Edge ou Brave**.*

---

## 🛡️ Sécurité & Sauvegarde des Données

* **Confidentialité totale :** Aucune donnée n'est envoyée sur Internet. Toutes les informations (élèves, paiements, notes) restent strictement sur l'ordinateur de l'école.
* **Sauvegarde hebdomadaire recommandée :** Allez dans **Paramètres & Sauvegarde** → **Exporter la Sauvegarde (Fichier JSON)** et copiez le fichier généré sur une clé USB.

---

## 📁 Structure du Projet

```text
ScolaGuinee/
├── manifest.json       # Configuration de l'extension (Manifest V3)
├── background.js       # Service Worker d'ouverture en plein écran
├── index.html          # Interface principale et modèles d'impression A4
├── css/
│   └── style.css       # Styles personnalisés et mise en page impression A4
├── js/
│   ├── db.js           # Gestion de la base de données locale (LocalStorage + Storage API)
│   └── app.js          # Logique métier (élèves, caisse GNF, reçus, notes, bulletins)
├── assets/             # Ressources locales (Bootstrap, icônes)
└── icons/              # Icônes de l'application (16x16, 48x48, 128x128)
```

---

## 📄 Licence & Crédits

© 2026 **Mamadou Pathé Camara** & **Mamadi Condé** — Université Général Lansana Conté (Guinée).  
📞 Téléphone / WhatsApp : **+224 628 42 51 29** • 📧 Email : **mamadoupathecamara60@gmail.com**  
Tous droits réservés.
