// Ricerca squadra nella classifica
Object.assign(SeasonPageApp.prototype, {
  initLeaderboardSearch() {
    const searchContainer = document.getElementById(
      "leaderboard-search-container",
    );
    if (!searchContainer) return;

    searchContainer.addEventListener("input", (e) => {
      this.searchQuery = e.target.value.trim();
      if (this.data) this._applyLeaderboardView();
    });

    searchContainer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchContainer.value = "";
        this.searchQuery = "";
        if (this.data) this._applyLeaderboardView();
      }
    });
  },
});
