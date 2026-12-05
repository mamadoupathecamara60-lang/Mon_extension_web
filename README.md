# 🇬🇳 ScolaGuinée - Gestion Scolaire Hors-Ligne

**ScolaGuinée** est une extension navigateur (Chrome / Edge / Brave) conçue par Mamadou pathe camara Etudiant a l'universite general lansana conte de sonfonia  comme une solution complète de gestion scolaire, administrative et financière, spécialement adaptée aux établissements scolaires privés en Guinée. 

L'application fonctionne **100 % hors-ligne** (aucune connexion internet requise) et s'ouvre en plein écran dans un nouvel onglet pour offrir une expérience fluide et rapide.

---

## ✨ Fonctionnalités Principales

### 📊 Tableau de Bord & Statistiques en Direct
* Vue d'ensemble instantanée : effectif total (répartition Garçons / Filles), total encaissé en Francs Guinéens (GNF), montant global des impayés et nombre d'enseignants actifs.
* Suivi des derniers paiements enregistrés et alertes de retards de scolarité.

### 🎓 Gestion des Élèves & Inscriptions
* **Génération automatique de matricules** uniques au format guinéen (ex. `GN-2026-016`).
* **Parcours complet** : de la Maternelle à la Terminale.
* **Fiche individuelle détaillée** : informations d'état civil, photo de l'élève, coordonnées du tuteur, historique financier et statut de paiement (*À jour*, *En cours*, *Non payé*).
* **Recherche et filtrage instantanés** par nom, prénom, matricule ou classe.

### 💰 Scolarité & Caisse (Francs Guinéens - GNF)
* **Grille tarifaire personnalisable** par classe (frais d'inscription + 3 tranches avec calcul automatique du total annuel).
* **Paiements libres sans contrainte** : accepte les versements dès **500 GNF** avec recalcul automatique du solde restant.
* **Modes de règlement locaux intégrés** : Espèces, Orange Money Guinée, MTN Mobile Money.
* **Reçus officiels double souche (Format A4)** : génération automatique avec *Souche École* et *Exemplaire Parent* prêts à imprimer (à l'unité, par élève ou en lot).

### 📝 Pédagogie, Notes & Bulletins Officiels A4
* **Saisie rapide des notes** par classe et par trimestre (Note de classe /20 et Note de composition /20).
* **Calculs automatiques** : moyennes par matière, points coefficientés, moyenne générale, rang officiel et mentions.
* **Édition des bulletins A4 en 1 clic** : impression individuelle ou groupée pour toute une classe avec en-tête officiel (DPE/DCE) et logo de l'école.

### 👨‍🏫 Corps Enseignant & Matières
* Gestion des professeurs (spécialité, statut plein temps ou vacataire, salaire/forfait en GNF).
* Configuration des matières et coefficients adaptés au programme officiel guinéen.

### 🔒 Sécurité & Sauvegarde Locale
* **Stockage 100 % local** : toutes les données restent confidentielles sur l'ordinateur de l'école (`chrome.storage` / stockage local).
* **Sauvegarde & Restauration sur clé USB** : exportation et importation des données en un clic via un fichier `.json` pour prévenir toute perte de données.

---

## 🚀 Installation (Mode Développeur)

1. Téléchargez ou clonez ce dépôt sur votre ordinateur.
2. Ouvrez votre navigateur (Google Chrome, Microsoft Edge ou Brave) et accédez à la page des extensions :
   * Chrome : `chrome://extensions/`
   * Edge : `edge://extensions/`
3. Activez le **Mode développeur** (interrupteur en haut à droite).
4. Cliquez sur **Charger l'extension non empaquetée** et sélectionnez le dossier racine contenant le fichier `manifest.json`.
5. Cliquez sur l'icône **ScolaGuinée** dans la barre d'extensions pour lancer l'application en plein écran.

---

## 🛠️ Architecture Technique

* **Manifest V3** (`manifest.json`)
* **Service Worker** (`background.js`) : ouverture dédiée en plein écran dans un nouvel onglet (`index.html`).
* **Permissions requises** : `storage` (sauvegarde locale hors-ligne).
* **Compatibilité** : Navigateurs basés sur Chromium (Chrome, Edge, Brave, Opera).

---

## 📄 Licence & Utilisation

Logiciel conçu pour faciliter la digitalisation des écoles en République de Guinée. Pensez à effectuer une sauvegarde régulière de votre base de données au format JSON sur une clé USB depuis le menu **Paramètres & Sauvegarde**.
