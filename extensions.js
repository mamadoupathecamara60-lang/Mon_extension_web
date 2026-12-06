/**
 * ============================================================================
 * CONFIGURATION DES EXTENSIONS (extensions.js)
 * ============================================================================
 * Pour ajouter ou modifier une extension :
 * 1. Déposez vos paquets (.zip pour Chrome/Edge/Brave, .xpi pour Firefox) dans ./files/
 * 2. Déposez votre icône et vos captures d'écran dans ./assets/
 * 3. Remplissez un objet dans le tableau EXTENSIONS ci-dessous en utilisant
 *    uniquement des chemins relatifs (ex: "./files/...", "./assets/...").
 */

const EXTENSIONS = [
  {
    nom: "ScolaGuinée - Gestion Scolaire Hors-Ligne",
    version: "1.0.0",
    icone: "./assets/scolaguinee-icon.png",
    descriptionCourte:
      "Solution complète et 100% hors-ligne de gestion scolaire pour les écoles privées en Guinée (Inscriptions, Scolarité GNF, Reçus double souche, Notes et Bulletins officiels A4).",
    descriptionComplete:
      "ScolaGuinée est une application autonome fonctionnant 100% hors-ligne directement depuis votre navigateur. Conçue spécialement pour les établissements scolaires privés en Guinée (de la Maternelle au Lycée), elle permet de gérer le tableau de bord, les inscriptions et dossiers élèves, les enseignants et matières, le suivi de la scolarité et de la caisse en Francs Guinéens (GNF) avec impression de reçus à double souche, ainsi que la saisie des notes et l'édition de bulletins officiels au format A4.",
    captures: [
      // Ajoutez vos captures dans ./assets/ puis listez-les ici, par exemple :
      // "./assets/scolaguinee-capture-1.png",
      // "./assets/scolaguinee-capture-2.png"
    ],
    permissions: [
      "storage"
    ],
    // Laissez vide ("") si vous n'avez pas encore de paquet .xpi signé pour Firefox
    fichierFirefox: "",
    // Archive ZIP prête pour Chrome / Edge / Brave (Mode développeur)
    fichierChromeZip: "./files/scolaguinee-v1.0.0.zip",
    // Optionnel : lien vers le Chrome Web Store ou Firefox Add-ons s'il est publié
    lienStoreOfficiel: ""
  }

  /* ==========================================================================
   * EXEMPLE COMMENTÉ — COPIEZ ET REMPLACEZ LES VALEURS POUR AJOUTER UNE EXTENSION
   * ==========================================================================
   * ,
   * {
   *   nom: "Mon Super Outil",
   *   version: "1.2.0",
   *   icone: "./assets/mon-outil-icon.png",
   *   descriptionCourte: "Résumé court affiché sur la carte du catalogue (1 à 2 phrases).",
   *   descriptionComplete: "Description détaillée affichée dans la fenêtre Détails : expliquez les fonctionnalités principales, le fonctionnement hors-ligne ou les raccourcis.",
   *   captures: [
   *     "./assets/capture-1.png",
   *     "./assets/capture-2.png"
   *   ],
   *   permissions: [
   *     "storage",
   *     "activeTab"
   *   ],
   *   fichierFirefox: "./files/mon-extension.xpi",
   *   fichierChromeZip: "./files/mon-extension.zip",
   *   lienStoreOfficiel: "" // Laissez vide pour télécharger le .zip, ou mettez l'URL du Web Store
   * }
   */
];
