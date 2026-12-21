// Rendering della card di una singola partita
Object.assign(SeasonPageApp.prototype, {
  _createMatchCard(match, teamLogos) {
    return `
      <div class="match-card-wrap">
        <div class="italy-flag-badge" aria-hidden="true" title="Italia"></div>
        <div class="match-card">
          <div class="teams">
            <div class="team">
              <img src="${this._getLogoPath(teamLogos[match.home])}" alt="${match.home}" class="team-logo" loading="lazy" decoding="async">
              <span class="team-name">${match.home}</span>
            </div>
            <span class="vs">VS</span>
            <div class="team">
              <img src="${this._getLogoPath(teamLogos[match.away])}" alt="${match.away}" class="team-logo" loading="lazy" decoding="async">
              <span class="team-name">${match.away}</span>
            </div>
          </div>
          <div class="score-wrap">
            <div class="score">
              ${match.homeScore ?? "?"} - ${match.awayScore ?? "?"}
            </div>
          </div>
        </div>
      </div>
    `;
  },
});
