// Filtro classifica globale / casa / trasferta
Object.assign(SeasonPageApp.prototype, {
  _getActiveLeaderboardData() {
    if (this.activeFilter === "casa") return this.leaderboardDataHome;
    if (this.activeFilter === "trasferta") return this.leaderboardDataAway;
    return this.leaderboardData;
  },

  initLeaderboardFilters() {
    // Ripristina filtro salvato
    const savedFilter = localStorage.getItem("leaderboardFilter") || "globale";
    this.activeFilter = savedFilter;
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === savedFilter);
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".filter-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.activeFilter = btn.dataset.filter;
        localStorage.setItem("leaderboardFilter", this.activeFilter);
        if (this.data) this._applyLeaderboardView();
      });
    });
  },
});
