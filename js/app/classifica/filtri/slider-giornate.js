// Filtro classifica per intervallo di giornate (range slider)
Object.assign(SeasonPageApp.prototype, {
  _initRoundRangeSlider() {
    const rounds = [...new Set(this.data.calendar.map((d) => d.giornata))].sort(
      (a, b) => a - b,
    );
    if (rounds.length === 0) return;

    const minPossible = rounds[0];
    const maxPossible = rounds[rounds.length - 1];

    const sliderMin = document.getElementById("round-range-min");
    const sliderMax = document.getElementById("round-range-max");
    if (!sliderMin || !sliderMax) return;

    sliderMin.min = minPossible;
    sliderMin.max = maxPossible;
    sliderMax.min = minPossible;
    sliderMax.max = maxPossible;

    // Ripristina da stato o usa valori di default
    sliderMin.value = this.minRound !== null ? this.minRound : minPossible;
    sliderMax.value = this.maxRound !== null ? this.maxRound : maxPossible;

    this._updateRangeUI(minPossible, maxPossible);

    const onInput = () => {
      let vMin = parseInt(sliderMin.value);
      let vMax = parseInt(sliderMax.value);
      if (vMin > vMax) {
        if (document.activeElement === sliderMin) {
          vMin = vMax;
          sliderMin.value = vMin;
        } else {
          vMax = vMin;
          sliderMax.value = vMax;
        }
      }
      this.minRound = vMin === minPossible ? null : vMin;
      this.maxRound = vMax === maxPossible ? null : vMax;
      // Salva in localStorage
      if (this.minRound !== null)
        localStorage.setItem("minRound", this.minRound);
      else localStorage.removeItem("minRound");
      if (this.maxRound !== null)
        localStorage.setItem("maxRound", this.maxRound);
      else localStorage.removeItem("maxRound");
      this._updateRangeUI(minPossible, maxPossible);
      if (this.data) this._computeAndApplyLeaderboard();
    };

    sliderMin.addEventListener("input", onInput);
    sliderMax.addEventListener("input", onInput);
  },

  _updateRangeUI(minPossible, maxPossible) {
    const sliderMin = document.getElementById("round-range-min");
    const sliderMax = document.getElementById("round-range-max");
    const fill = document.getElementById("round-range-fill");
    const labelEl = document.getElementById("round-range-label");
    const minVal = document.getElementById("round-min-val");
    const maxVal = document.getElementById("round-max-val");
    if (!sliderMin || !sliderMax) return;

    const vMin = parseInt(sliderMin.value);
    const vMax = parseInt(sliderMax.value);
    const range = maxPossible - minPossible || 1;
    const leftPct = ((vMin - minPossible) / range) * 100;
    const rightPct = ((vMax - minPossible) / range) * 100;

    if (fill) {
      fill.style.left = leftPct + "%";
      fill.style.width = rightPct - leftPct + "%";
    }
    if (minVal) minVal.textContent = `G${vMin}`;
    if (maxVal) maxVal.textContent = `G${vMax}`;
    if (labelEl) {
      const isAll = vMin === minPossible && vMax === maxPossible;
      labelEl.textContent = isAll ? "Tutte" : `G${vMin} → G${vMax}`;
      labelEl.classList.toggle("active", !isAll);
    }
  },

  initLeaderboardRoundFilter() {
    const resetBtn = document.getElementById("round-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        this.minRound = null;
        this.maxRound = null;
        localStorage.removeItem("minRound");
        localStorage.removeItem("maxRound");
        // Ripristina slider ai valori min/max
        const rounds = [
          ...new Set(this.data.calendar.map((d) => d.giornata)),
        ].sort((a, b) => a - b);
        const sliderMin = document.getElementById("round-range-min");
        const sliderMax = document.getElementById("round-range-max");
        if (sliderMin) sliderMin.value = rounds[0];
        if (sliderMax) sliderMax.value = rounds[rounds.length - 1];
        this._updateRangeUI(rounds[0], rounds[rounds.length - 1]);
        if (this.data) this._computeAndApplyLeaderboard();
      });
    }
  },
});
