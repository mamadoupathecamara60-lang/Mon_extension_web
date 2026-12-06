/**
 * ScolaGuinée - Service Worker (Manifest V3)
 * Ouvre l'application de gestion scolaire en plein écran dans un nouvel onglet
 */

chrome.action.onClicked.addListener((tab) => {
  chrome.tabs.create({
    url: chrome.runtime.getURL("index.html")
  });
});
