/**
 * ============================================================================
 * LOGIQUE DYNAMIQUE DU STORE (app.js)
 * ============================================================================
 * Stack 100% statique (Vanilla ES6+ & Bootstrap 5) compatible GitHub Pages.
 */

(() => {
  "use strict";

  // Dictionnaire descriptif des permissions WebExtension courantes
  const PERMISSION_LABELS = {
    storage: "Stockage local (sauvegarde hors-ligne des données et préférences)",
    tabs: "Accès aux onglets ouverts (ouverture ou gestion des onglets)",
    activeTab: "Accès temporaire à l'onglet actif lors d'un clic sur l'extension",
    scripting: "Exécution de scripts sur les pages autorisées",
    notifications: "Affichage de notifications dans le navigateur",
    downloads: "Gestion des téléchargements de fichiers",
    contextMenus: "Ajout d'options dans le menu contextuel (clic droit)",
    alarms: "Planification de tâches périodiques en arrière-plan"
  };

  // État applicatif
  const state = {
    searchQuery: "",
    activeFilter: "all",
    browser: detectBrowserSync()
  };

  // Références DOM
  const dom = {
    html: document.documentElement,
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),
    themeLabel: document.getElementById("themeLabel"),
    detectedBrowserIcon: document.getElementById("detectedBrowserIcon"),
    detectedBrowserName: document.getElementById("detectedBrowserName"),
    filterButtons: document.querySelectorAll(".btn-filter"),
    resultsCount: document.getElementById("resultsCount"),
    extensionsGrid: document.getElementById("extensionsGrid"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    openInstallHelpFooter: document.getElementById("openInstallHelpFooter"),

    // Modale Détails
    detailsModalEl: document.getElementById("detailsModal"),
    modalIcon: document.getElementById("modalIcon"),
    detailsModalLabel: document.getElementById("detailsModalLabel"),
    modalVersion: document.getElementById("modalVersion"),
    modalCompatibility: document.getElementById("modalCompatibility"),
    modalFullDescription: document.getElementById("modalFullDescription"),
    modalPermissions: document.getElementById("modalPermissions"),
    modalScreenshots: document.getElementById("modalScreenshots"),
    modalInstallBtn: document.getElementById("modalInstallBtn"),

    // Modale Guide Chromium
    installGuideModalEl: document.getElementById("installGuideModal"),
    guideExtensionName: document.getElementById("guideExtensionName"),
    guideNoticeAlert: document.getElementById("guideNoticeAlert"),
    guideZipFilename: document.getElementById("guideZipFilename"),
    guideFallbackLink: document.getElementById("guideFallbackLink"),
    browserExtensionsUrlInput: document.getElementById("browserExtensionsUrlInput"),
    copyExtensionsUrlBtn: document.getElementById("copyExtensionsUrlBtn"),

    // Modale Info Firefox
    firefoxInfoModalEl: document.getElementById("firefoxInfoModal"),
    firefoxInfoExtName: document.getElementById("firefoxInfoExtName"),
    firefoxFallbackZipBtn: document.getElementById("firefoxFallbackZipBtn")
  };

  // Instances Modales Bootstrap
  const detailsModal = new bootstrap.Modal(dom.detailsModalEl);
  const installGuideModal = new bootstrap.Modal(dom.installGuideModalEl);
  const firefoxInfoModal = new bootstrap.Modal(dom.firefoxInfoModalEl);

  /* --------------------------------------------------------------------------
     1. DÉTECTION DU NAVIGATEUR (navigator.userAgent + navigator.brave)
     -------------------------------------------------------------------------- */
  function detectBrowserSync() {
    const ua = navigator.userAgent || "";

    if (/Firefox\//i.test(ua)) {
      return {
        id: "firefox",
        name: "Mozilla Firefox",
        shortName: "Firefox",
        iconClass: "bi-browser-firefox",
        buttonText: "Ajouter à Firefox",
        extensionsUrl: "about:debugging#/runtime/this-firefox"
      };
    }

    if (/Edg\//i.test(ua)) {
      return {
        id: "edge",
        name: "Microsoft Edge",
        shortName: "Edge",
        iconClass: "bi-browser-edge",
        buttonText: "Ajouter à Edge",
        extensionsUrl: "edge://extensions"
      };
    }

    if (/Brave/i.test(ua)) {
      return {
        id: "brave",
        name: "Brave",
        shortName: "Brave",
        iconClass: "bi-shield-fill",
        buttonText: "Ajouter à Brave",
        extensionsUrl: "brave://extensions"
      };
    }

    if (/Chrome\//i.test(ua)) {
      return {
        id: "chrome",
        name: "Google Chrome",
        shortName: "Chrome",
        iconClass: "bi-browser-chrome",
        buttonText: "Ajouter à Chrome",
        extensionsUrl: "chrome://extensions"
      };
    }

    return {
      id: "chrome",
      name: "Navigateur compatible",
      shortName: "Navigateur",
      iconClass: "bi-globe",
      buttonText: "Ajouter au navigateur",
      extensionsUrl: "chrome://extensions"
    };
  }

  async function refineBraveDetection() {
    if (navigator.brave && typeof navigator.brave.isBrave === "function") {
      try {
        const isBrave = await navigator.brave.isBrave();
        if (isBrave && state.browser.id !== "brave") {
          state.browser = {
            id: "brave",
            name: "Brave",
            shortName: "Brave",
            iconClass: "bi-shield-fill",
            buttonText: "Ajouter à Brave",
            extensionsUrl: "brave://extensions"
          };
          updateDetectedBrowserBanner();
          renderExtensions();
        }
      } catch {
        // Ignorer si l'API n'est pas accessible
      }
    }
  }

  function updateDetectedBrowserBanner() {
    dom.detectedBrowserName.textContent = state.browser.name;
    dom.detectedBrowserIcon.innerHTML = `<i class="bi ${state.browser.iconClass} fs-4"></i>`;
  }

  /* --------------------------------------------------------------------------
     2. MODE CLAIR / MODE SOMBRE (data-bs-theme)
     -------------------------------------------------------------------------- */
  function initTheme() {
    const savedTheme = localStorage.getItem("extstore_theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

    dom.themeToggleBtn.addEventListener("click", () => {
      const current = dom.html.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  function applyTheme(theme) {
    dom.html.setAttribute("data-bs-theme", theme);
    localStorage.setItem("extstore_theme", theme);

    if (theme === "dark") {
      dom.themeIcon.className = "bi bi-sun-fill text-warning";
      dom.themeLabel.textContent = "Mode clair";
    } else {
      dom.themeIcon.className = "bi bi-moon-stars-fill";
      dom.themeLabel.textContent = "Mode sombre";
    }
  }

  /* --------------------------------------------------------------------------
     3. UTILITAIRES & COMPATIBILITÉ
     -------------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSupportedBrowsers(ext) {
    const supported = [];
    const hasChromium = Boolean((ext.fichierChromeZip && ext.fichierChromeZip.trim()) || (ext.lienStoreOfficiel && ext.lienStoreOfficiel.trim()));
    const hasFirefox = Boolean(ext.fichierFirefox && ext.fichierFirefox.trim());

    if (hasChromium) {
      supported.push("chrome", "edge", "brave");
    }
    if (hasFirefox) {
      supported.push("firefox");
    }
    return supported;
  }

  function getBrowserMeta(browserId) {
    const map = {
      chrome: { label: "Chrome", icon: "bi-browser-chrome" },
      firefox: { label: "Firefox", icon: "bi-browser-firefox" },
      edge: { label: "Edge", icon: "bi-browser-edge" },
      brave: { label: "Brave", icon: "bi-shield-fill" }
    };
    return map[browserId] || { label: browserId, icon: "bi-globe" };
  }

  function getInstallActionMeta(ext) {
    const isFirefox = state.browser.id === "firefox";
    const hasOfficialStore = Boolean(ext.lienStoreOfficiel && ext.lienStoreOfficiel.trim());
    const hasFirefoxFile = Boolean(ext.fichierFirefox && ext.fichierFirefox.trim());
    const hasZipFile = Boolean(ext.fichierChromeZip && ext.fichierChromeZip.trim());

    if (isFirefox) {
      if (hasFirefoxFile) {
        return {
          mode: "firefox-xpi",
          label: "Ajouter à Firefox",
          icon: "bi-browser-firefox",
          url: ext.fichierFirefox.trim()
        };
      }
      if (hasOfficialStore) {
        return {
          mode: "official-store",
          label: "Ajouter à Firefox",
          icon: "bi-box-arrow-up-right",
          url: ext.lienStoreOfficiel.trim()
        };
      }
      return {
        mode: "firefox-missing",
        label: "Ajouter à Firefox",
        icon: "bi-browser-firefox",
        url: hasZipFile ? ext.fichierChromeZip.trim() : ""
      };
    }

    // Chrome / Edge / Brave
    if (hasOfficialStore) {
      return {
        mode: "official-store",
        label: state.browser.buttonText,
        icon: "bi-box-arrow-up-right",
        url: ext.lienStoreOfficiel.trim()
      };
    }

    if (hasZipFile) {
      return {
        mode: "chromium-zip",
        label: state.browser.buttonText,
        icon: "bi-download",
        url: ext.fichierChromeZip.trim()
      };
    }

    return {
      mode: "unavailable",
      label: "Bientôt disponible",
      icon: "bi-hourglass-split",
      url: ""
    };
  }

  /* --------------------------------------------------------------------------
     4. RENDU DU CATALOGUE & FILTRAGE
     -------------------------------------------------------------------------- */
  function getFilteredExtensions() {
    const list = Array.isArray(EXTENSIONS) ? EXTENSIONS : [];
    const query = state.searchQuery.trim().toLowerCase();

    return list
      .map((ext, index) => ({ ext, index }))
      .filter(({ ext }) => {
        const supported = getSupportedBrowsers(ext);
        const matchesBrowser =
          state.activeFilter === "all" || supported.includes(state.activeFilter);

        if (!matchesBrowser) return false;
        if (!query) return true;

        const haystack = [
          ext.nom,
          ext.version,
          ext.descriptionCourte,
          ext.descriptionComplete,
          ...(ext.permissions || [])
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(query);
      });
  }

  function renderExtensions() {
    const items = getFilteredExtensions();
    dom.resultsCount.textContent = String(items.length);

    if (items.length === 0) {
      dom.extensionsGrid.innerHTML = "";
      dom.emptyState.classList.remove("d-none");
      return;
    }

    dom.emptyState.classList.add("d-none");
    dom.extensionsGrid.innerHTML = items.map(({ ext, index }) => createExtensionCardHTML(ext, index)).join("");
  }

  function createExtensionCardHTML(ext, index) {
    const supported = getSupportedBrowsers(ext);
    const installMeta = getInstallActionMeta(ext);
    const isDisabled = installMeta.mode === "unavailable";

    const compatBadges = supported
      .map((id) => {
        const meta = getBrowserMeta(id);
        return `<span class="compat-pill" title="Compatible ${escapeHtml(meta.label)}">
          <i class="bi ${meta.icon}"></i> ${escapeHtml(meta.label)}
        </span>`;
      })
      .join("");

    // Pour Firefox avec .xpi, un lien <a> direct vers ./files/...xpi déclenche l'invite native Firefox
    const installButtonHTML =
      installMeta.mode === "firefox-xpi"
        ? `<a href="${escapeHtml(installMeta.url)}" class="btn btn-primary rounded-pill flex-grow-1 fw-semibold d-inline-flex align-items-center justify-content-center gap-2">
            <i class="bi ${installMeta.icon}"></i>
            <span>${escapeHtml(installMeta.label)}</span>
          </a>`
        : `<button
            type="button"
            class="btn btn-primary rounded-pill flex-grow-1 fw-semibold d-inline-flex align-items-center justify-content-center gap-2 js-install-btn"
            data-ext-index="${index}"
            ${isDisabled ? "disabled" : ""}
          >
            <i class="bi ${installMeta.icon}"></i>
            <span>${escapeHtml(installMeta.label)}</span>
          </button>`;

    return `
      <div class="col">
        <article class="extension-card h-100 p-4 d-flex flex-column">
          <div class="d-flex align-items-start gap-3 mb-3">
            <div class="extension-icon-wrap">
              <img src="${escapeHtml(ext.icone || "./assets/scolaguinee-icon.png")}" alt="Icône de ${escapeHtml(ext.nom)}" loading="lazy">
            </div>
            <div class="min-w-0 flex-grow-1">
              <div class="d-flex align-items-start justify-content-between gap-2">
                <h2 class="h5 fw-bold mb-1 text-break">${escapeHtml(ext.nom)}</h2>
                <span class="badge rounded-pill text-bg-primary bg-opacity-10 text-primary border border-primary-subtle flex-shrink-0">
                  v${escapeHtml(ext.version)}
                </span>
              </div>
              <div class="d-flex flex-wrap gap-1 mt-2">
                ${compatBadges}
              </div>
            </div>
          </div>

          <p class="text-body-secondary small mb-4 flex-grow-1 extension-desc-short">
            ${escapeHtml(ext.descriptionCourte)}
          </p>

          <div class="d-flex align-items-center gap-2 pt-2 border-top">
            ${installButtonHTML}
            <button
              type="button"
              class="btn btn-outline-secondary rounded-pill px-3 js-details-btn"
              data-ext-index="${index}"
              title="Voir les détails, permissions et captures"
            >
              <i class="bi bi-info-circle me-1"></i>Détails
            </button>
          </div>
        </article>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     5. GESTION DES ACTIONS : INSTALLATION & MODALES
     -------------------------------------------------------------------------- */
  function triggerFileDownload(relativeUrl) {
    const link = document.createElement("a");
    link.href = relativeUrl;
    link.download = relativeUrl.split("/").pop() || "extension.zip";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function handleInstallClick(ext) {
    const meta = getInstallActionMeta(ext);

    if (meta.mode === "official-store") {
      window.open(meta.url, "_blank", "noopener,noreferrer");
      return;
    }

    if (meta.mode === "firefox-xpi") {
      window.location.href = meta.url;
      return;
    }

    if (meta.mode === "firefox-missing") {
      dom.firefoxInfoExtName.textContent = ext.nom;
      if (meta.url) {
        dom.firefoxFallbackZipBtn.href = meta.url;
        dom.firefoxFallbackZipBtn.classList.remove("d-none");
      } else {
        dom.firefoxFallbackZipBtn.classList.add("d-none");
      }
      firefoxInfoModal.show();
      return;
    }

    if (meta.mode === "chromium-zip") {
      triggerFileDownload(meta.url);
      openInstallGuideModal(ext.nom, meta.url, true);
    }
  }

  function openInstallGuideModal(extName, zipUrl, showDownloadAlert) {
    dom.guideExtensionName.textContent = extName || "l'extension";
    dom.browserExtensionsUrlInput.value = state.browser.extensionsUrl;

    if (showDownloadAlert && zipUrl) {
      dom.guideNoticeAlert.classList.remove("d-none");
      dom.guideZipFilename.textContent = zipUrl.split("/").pop() || "extension.zip";
      dom.guideFallbackLink.href = zipUrl;
    } else {
      dom.guideNoticeAlert.classList.add("d-none");
    }

    installGuideModal.show();
  }

  function openDetailsModal(ext) {
    dom.modalIcon.src = ext.icone || "./assets/scolaguinee-icon.png";
    dom.modalIcon.alt = `Icône de ${ext.nom}`;
    dom.detailsModalLabel.textContent = ext.nom;
    dom.modalVersion.textContent = `v${ext.version}`;
    dom.modalFullDescription.textContent = ext.descriptionComplete || ext.descriptionCourte;

    // Badges de compatibilité
    const supported = getSupportedBrowsers(ext);
    dom.modalCompatibility.innerHTML = supported
      .map((id) => {
        const meta = getBrowserMeta(id);
        return `<span class="compat-pill">
          <i class="bi ${meta.icon}"></i> ${escapeHtml(meta.label)}
        </span>`;
      })
      .join("");

    // Permissions
    const perms = Array.isArray(ext.permissions) ? ext.permissions : [];
    if (perms.length === 0) {
      dom.modalPermissions.innerHTML = `<div class="text-body-secondary small">Aucune permission particulière requise.</div>`;
    } else {
      dom.modalPermissions.innerHTML = perms
        .map((perm) => {
          const desc = PERMISSION_LABELS[perm] || "Permission déclarée dans manifest.json";
          return `
            <div class="d-flex align-items-start gap-2 p-2 rounded-3 border bg-body-tertiary">
              <i class="bi bi-check-circle-fill text-success mt-1"></i>
              <div class="small">
                <code class="fw-semibold">${escapeHtml(perm)}</code>
                <span class="text-body-secondary"> — ${escapeHtml(desc)}</span>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Captures d'écran
    const shots = Array.isArray(ext.captures) ? ext.captures.filter(Boolean) : [];
    if (shots.length === 0) {
      dom.modalScreenshots.innerHTML = `
        <div class="p-4 text-center rounded-4 border border-dashed text-body-secondary small">
          <i class="bi bi-image fs-3 d-block mb-2"></i>
          Aucune capture d'écran ajoutée pour le moment.<br>
          Déposez vos images dans <code>./assets/</code> et ajoutez leurs chemins dans <code>extensions.js</code>.
        </div>
      `;
    } else {
      dom.modalScreenshots.innerHTML = `
        <div class="row g-3">
          ${shots
            .map(
              (src, idx) => `
              <div class="col-sm-6">
                <a href="${escapeHtml(src)}" target="_blank" rel="noopener noreferrer" title="Ouvrir la capture ${idx + 1}">
                  <img src="${escapeHtml(src)}" alt="Capture ${idx + 1} de ${escapeHtml(ext.nom)}" class="screenshot-thumb" loading="lazy">
                </a>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }

    // Bouton d'installation dans le pied de modale
    const installMeta = getInstallActionMeta(ext);
    dom.modalInstallBtn.innerHTML = `<i class="bi ${installMeta.icon} me-2"></i>${escapeHtml(installMeta.label)}`;
    dom.modalInstallBtn.disabled = installMeta.mode === "unavailable";
    dom.modalInstallBtn.onclick = () => {
      detailsModal.hide();
      handleInstallClick(ext);
    };

    detailsModal.show();
  }

  /* --------------------------------------------------------------------------
     6. ÉCOUTEURS D'ÉVÉNEMENTS & INITIALISATION
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Recherche instantanée
    dom.searchInput.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      dom.clearSearchBtn.classList.toggle("d-none", state.searchQuery.length === 0);
      renderExtensions();
    });

    dom.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      dom.searchInput.value = "";
      dom.clearSearchBtn.classList.add("d-none");
      dom.searchInput.focus();
      renderExtensions();
    });

    // Filtres par navigateur
    dom.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        dom.filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeFilter = btn.dataset.filter || "all";
        renderExtensions();
      });
    });

    // Réinitialisation des filtres depuis l'état vide
    dom.resetFiltersBtn.addEventListener("click", () => {
      state.searchQuery = "";
      state.activeFilter = "all";
      dom.searchInput.value = "";
      dom.clearSearchBtn.classList.add("d-none");
      dom.filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      renderExtensions();
    });

    // Délégation de clics sur les cartes (Installer / Détails)
    dom.extensionsGrid.addEventListener("click", (event) => {
      const installBtn = event.target.closest(".js-install-btn");
      if (installBtn) {
        const idx = Number(installBtn.dataset.extIndex);
        if (EXTENSIONS[idx]) handleInstallClick(EXTENSIONS[idx]);
        return;
      }

      const detailsBtn = event.target.closest(".js-details-btn");
      if (detailsBtn) {
        const idx = Number(detailsBtn.dataset.extIndex);
        if (EXTENSIONS[idx]) openDetailsModal(EXTENSIONS[idx]);
      }
    });

    // Copier l'URL chrome://extensions dans la modale
    dom.copyExtensionsUrlBtn.addEventListener("click", async () => {
      const urlText = dom.browserExtensionsUrlInput.value;
      try {
        await navigator.clipboard.writeText(urlText);
        dom.copyExtensionsUrlBtn.innerHTML = '<i class="bi bi-check-lg text-success"></i>';
        setTimeout(() => {
          dom.copyExtensionsUrlBtn.innerHTML = '<i class="bi bi-clipboard"></i>';
        }, 1800);
      } catch {
        dom.browserExtensionsUrlInput.select();
      }
    });

    // Aide rapide depuis le footer
    dom.openInstallHelpFooter.addEventListener("click", (event) => {
      event.preventDefault();
      openInstallGuideModal("une extension", "", false);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    updateDetectedBrowserBanner();
    bindEvents();
    renderExtensions();
    refineBraveDetection();
  });
})();
