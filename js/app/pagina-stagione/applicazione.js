class SeasonPageApp {
  constructor() {
    // Elementi UI principali
    this.calendarContainer = document.getElementById("calendar");
    this.leaderboardBody = document.getElementById("leaderboard-body");
    this.legendList = document.getElementById("legend-list");
    this.themeToggle = document.getElementById("theme-toggle");

    // Percorsi dei file JSON della stagione (impostati in JSON/<stagione>/)
    this.dataUrl = document.getElementById("resultsdata").getAttribute("link");
    this.configUrl = document.getElementById("configdata").getAttribute("link");

    // Elementi per lo switch della vista
    this.showCalendarBtn = document.getElementById("show-calendar-btn");
    this.showSidebarBtn = document.getElementById("show-sidebar-btn");
    this.calendarSection = document.querySelector(".calendar-section");
    this.sidebarSection = document.querySelector(".sidebar");

    // Dati
    this.data = null;
    this.config = null;
    this.leaderboardData = [];
    this.leaderboardDataHome = [];
    this.leaderboardDataAway = [];

    // Stato filtri classifica
    this.activeFilter = "globale"; // globale | casa | trasferta
    this.searchQuery = "";
    const savedMin = localStorage.getItem("minRound");
    const savedMax = localStorage.getItem("maxRound");
    this.minRound = savedMin ? parseInt(savedMin) : null; // null = dalla prima
    this.maxRound = savedMax ? parseInt(savedMax) : null; // null = all'ultima

    // Stato ordinamento classifica — default: punti decrescente
    this.sortColumn = localStorage.getItem("sortColumn") || "punti";
    this.sortDirection = localStorage.getItem("sortDirection") || "desc";
  }

  async init() {
    console.log("Inizializzazione pagina Stagione");
    this.initTheme();
    this.renderDateline();
    this.initViewSwitcher();
    await this.loadDataAndRender();
    this.initFloatingButton();
    this.initWhatsAppButtons();
    this.initLeaderboardFilters();
    this.initLeaderboardSearch();
    this.initLeaderboardSort();
    this.initLeaderboardRoundFilter();
  }

  // --- Helper: percorso logo normalizzato ---
  _getLogoPath(rawPath) {
    if (!rawPath) return "";
    if (rawPath.startsWith("http") || rawPath.startsWith("data:"))
      return rawPath;
    // Rimuove eventuali ../../ già presenti, poi li riaggunge sempre
    const cleaned = rawPath.replace(/^(\.\.\/)+/, "");
    return `../../${cleaned}`;
  }
}
