// Caricamento dati stagione (index.json -> squadre, config, giornate)
Object.assign(SeasonPageApp.prototype, {
  // --- Caricamento e Rendering Dati ---
  async loadDataAndRender() {
    this._renderSkeletons();

    const index = await this._loadJSON(this.dataUrl);
    const [data, config] = index
      ? await Promise.all([
          this._loadSeasonData(index, this.dataUrl),
          this._loadJSON(this._resolve(index.config, this.dataUrl)),
        ])
      : [null, null];

    if (!data || !config) {
      this.calendarContainer.innerHTML = `<div class="error-message">Errore nel caricamento dei dati della stagione.</div>`;
      return;
    }

    this.data = data;
    this.config = config;

    this._renderAll();
  },

  // Risolve un percorso relativo all'index.json della stagione
  _resolve(relPath, indexUrl) {
    return new URL(relPath, new URL(indexUrl, window.location.href)).href;
  },

  // Legge squadre.json e tutti i file giornata-XX.json elencati nell'index
  async _loadSeasonData(index, indexUrl) {
    this.seasonIndex = index;
    const [squadre, giornate] = await Promise.all([
      this._loadJSON(this._resolve(index.squadre, indexUrl)),
      Promise.all(
        index.giornate.map((g) =>
          this._loadJSON(this._resolve(g.file, indexUrl)),
        ),
      ),
    ]);
    if (!squadre || giornate.some((g) => !g)) return null;

    return {
      teams: squadre.teams,
      teamLogos: squadre.teamLogos,
      calendar: giornate.sort((a, b) => a.giornata - b.giornata),
    };
  },

  async _loadJSON(filePath) {
    try {
      const response = await fetch(filePath);
      if (!response.ok) {
        throw new Error(`Errore HTTP! Status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Errore nel caricamento di ${filePath}:`, error);
      return null;
    }
  },

  _renderAll() {
    this._renderCalendar();
    this._renderLeaderboard();
    this._renderLegend();
  },
});
