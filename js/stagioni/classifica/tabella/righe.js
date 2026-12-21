// Rendering delle righe della classifica (filtri, ricerca e ordinamento applicati)
Object.assign(SeasonPageApp.prototype, {
  // ─────────────────────────────────────────────────────────────────────────────

  _createLeaderboardRow(team, position, teamLogos) {
    const tr = document.createElement("tr");
    for (const key in this.config.positions) {
      const posConfig = this.config.positions[key];
      if (posConfig.positions.includes(position)) {
        tr.dataset.zone = key;
        tr.style.setProperty("--zone", posConfig.borderColor);
        if (key === "scudetto") tr.classList.add("scudetto-row");
        break;
      }
    }

    // Calcolo differenza reti con segno
    const goalDifference = team.differenzaReti;
    const goalDiffText =
      goalDifference > 0 ? `+${goalDifference}` : goalDifference.toString();

    tr.innerHTML = `
      <td><div class="position">${position}</div></td>
      <td>
        <div class="team-cell">
          <img src="${this._getLogoPath(teamLogos[team.squadra])}" alt="${team.squadra}" class="team-logo-small" loading="lazy" decoding="async">
          <span>${team.squadra}</span>
        </div>
      </td>
      <td><strong style="color: var(--accent-green);">${team.punti}</strong></td>
      <td>${team.giocate}</td>
      <td>${team.vinte}</td>
      <td>${team.pareggiate}</td>
      <td>${team.perse}</td>
      <td>${team.golFatti}</td>
      <td>${team.golSubiti}</td>
      <td class="col-gd" data-value="${goalDiffText}">${goalDiffText}</td>
    `;
    return tr;
  },

  _applyLeaderboardView() {
    const { teamLogos } = this.data;
    let data = [...this._getActiveLeaderboardData()];

    const titleEl = document.getElementById("leaderboard-title");
    if (titleEl) {
      const labels = {
        globale: "CLASSIFICA",
        casa: "CLASSIFICA CASA",
        trasferta: "CLASSIFICA TRASFERTA",
      };
      titleEl.textContent = labels[this.activeFilter] || "CLASSIFICA";
    }

    // Applica filtro ricerca
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      data = data.filter((t) => t.squadra.toLowerCase().includes(q));
    }

    // Applica ordinamento personalizzato per colonna (sempre attivo)
    const col = this.sortColumn || "punti";
    const dir = this.sortDirection === "asc" ? 1 : -1;
    data.sort((a, b) => {
      let valA = a[col];
      let valB = b[col];
      if (col === "squadra") return dir * valA.localeCompare(valB);
      return dir * (valA - valB);
    });

    this.leaderboardBody.innerHTML = "";
    data.forEach((team, index) => {
      const pos = index + 1;
      const tr = this._createLeaderboardRow(team, pos, teamLogos);
      this.leaderboardBody.appendChild(tr);
    });

    this._updateSortUI();
  },
});
