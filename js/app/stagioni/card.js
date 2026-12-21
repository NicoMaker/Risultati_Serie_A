// Costruzione dell'HTML della card di una stagione
Object.assign(SerieAApp.prototype, {
  createSeasonCard(season, isCurrent) {
    const statusBadge = isCurrent
      ? '<div class="current-badge">In corso</div>'
      : season.champion
        ? `<div class="champion-badge">${season.champion}</div>`
        : "";

    // Se la stagione ha un campione, mostra lo stemma della squadra
    // vincitrice al posto del logo generico Serie A.
    const hasChampionCrest = Boolean(season.champion && season.championLogo);
    const crestSrc = hasChampionCrest ? season.championLogo : season.logo;
    const crestAlt = hasChampionCrest
      ? `Scudetto ${season.champion}`
      : `Stagione ${season.year}`;
    const crestClass = hasChampionCrest
      ? "crest-wrap crest-wrap--champion"
      : "crest-wrap";

    return `
      <div class="season-card-wrap">
        <div class="italy-flag-badge" aria-hidden="true" title="Italia"></div>
        <a href="${season.url}" class="season-card">
          <div class="season-card-main">
            <div class="${crestClass}">
              <img src="${crestSrc}" alt="${crestAlt}" class="season-logo" loading="lazy" decoding="async">
            </div>
            <div class="season-card-body">
              <span class="season-tag">Stagione</span>
              <h3 class="season-title">${season.title}</h3>
              <span class="season-year">${season.year}</span>
              ${statusBadge}
              <span class="season-cta">Vai alla stagione <span class="season-cta-arrow" aria-hidden="true">→</span></span>
            </div>
          </div>
          <div class="ticket-perforation" aria-hidden="true"></div>
          <div class="ticket-stub">
            <span class="ticket-stub-year">${season.year}</span>
          </div>
        </a>
      </div>
    `;
  },
});
