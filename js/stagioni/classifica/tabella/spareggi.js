// Ordinamento delle squadre e spareggi a pari punti (scontri diretti)
Object.assign(SeasonPageApp.prototype, {
  // ─────────────────────────────────────────────────────────────────────────────
  // SORTING — versione corretta con scontri diretti calcolati per gruppi
  // ─────────────────────────────────────────────────────────────────────────────
  /**
   * Ordina i team applicando:
   *   1. Punti (desc)
   *   2. Differenza reti globale (desc)
   *   3. Gol fatti globali (desc)
   *   4. Gol subiti globali (asc)
   *   5. Scontri diretti (punti, poi diff reti, poi gol fatti, poi gol subiti)
   *      — calcolati per blocco, non coppia per coppia
   *   6. Nome alfabetico (asc)
   */

  _sortTeams(teams, allMatches) {
    // Fase 1: ordine generale senza scontri diretti
    const sorted = [...teams].sort((a, b) => {
      if (b.punti !== a.punti) return b.punti - a.punti;
      if (b.differenzaReti !== a.differenzaReti)
        return b.differenzaReti - a.differenzaReti;
      if (b.golFatti !== a.golFatti) return b.golFatti - a.golFatti;
      if (a.golSubiti !== b.golSubiti) return a.golSubiti - b.golSubiti;
      return a.squadra.localeCompare(b.squadra);
    });

    // Fase 2: per ogni gruppo a pari punti, applica scontri diretti
    const result = [];
    let i = 0;
    while (i < sorted.length) {
      let j = i + 1;
      while (j < sorted.length && sorted[j].punti === sorted[i].punti) j++;

      const group = sorted.slice(i, j);
      if (group.length > 1) {
        result.push(...this._resolveByHeadToHead(group, allMatches));
      } else {
        result.push(group[0]);
      }
      i = j;
    }
    return result;
  },

  /**
   * Risolve l'ordine interno di un gruppo di squadre a pari punti
   * seguendo i criteri ufficiali della Lega Serie A ("classifica avulsa"):
   *   1) punti negli scontri diretti
   *   2) differenza reti negli scontri diretti
   *   3) gol fatti negli scontri diretti
   *   4) gol subiti negli scontri diretti
   *   5) differenza reti in classifica generale   (fallback se gli scontri
   *      diretti non bastano, es. squadre che non si sono ancora affrontate,
   *      o che restano comunque in parità dopo i punti 1-4)
   *   6) gol fatti in classifica generale
   *   7) gol subiti in classifica generale
   *   8) sorteggio (qui: ordine alfabetico, come ultima istanza)
   */
  _resolveByHeadToHead(group, allMatches) {
    const names = group.map((t) => t.squadra);
    const h2h = {};
    names.forEach((n) => {
      h2h[n] = { punti: 0, golFatti: 0, golSubiti: 0 };
    });

    // Considera solo le partite tra squadre del gruppo
    allMatches.forEach((m) => {
      if (
        m.homeScore !== null &&
        m.awayScore !== null &&
        names.includes(m.home) &&
        names.includes(m.away)
      ) {
        h2h[m.home].golFatti += m.homeScore;
        h2h[m.home].golSubiti += m.awayScore;
        h2h[m.away].golFatti += m.awayScore;
        h2h[m.away].golSubiti += m.homeScore;

        if (m.homeScore > m.awayScore) {
          h2h[m.home].punti += 3;
        } else if (m.homeScore < m.awayScore) {
          h2h[m.away].punti += 3;
        } else {
          h2h[m.home].punti += 1;
          h2h[m.away].punti += 1;
        }
      }
    });

    return [...group].sort((a, b) => {
      const ha = h2h[a.squadra];
      const hb = h2h[b.squadra];

      // 1. Punti negli scontri diretti
      if (hb.punti !== ha.punti) return hb.punti - ha.punti;

      // 2. Differenza reti negli scontri diretti
      const drA = ha.golFatti - ha.golSubiti;
      const drB = hb.golFatti - hb.golSubiti;
      if (drB !== drA) return drB - drA;

      // 3. Gol fatti negli scontri diretti
      if (hb.golFatti !== ha.golFatti) return hb.golFatti - ha.golFatti;

      // 4. Gol subiti negli scontri diretti
      if (ha.golSubiti !== hb.golSubiti) return ha.golSubiti - hb.golSubiti;

      // 5. Differenza reti in classifica generale (fallback: es. squadre
      //    che non si sono ancora affrontate, quindi 0 partite fra loro)
      if (b.differenzaReti !== a.differenzaReti)
        return b.differenzaReti - a.differenzaReti;

      // 6. Gol fatti in classifica generale
      if (b.golFatti !== a.golFatti) return b.golFatti - a.golFatti;

      // 7. Gol subiti in classifica generale
      if (a.golSubiti !== b.golSubiti) return a.golSubiti - b.golSubiti;

      // 8. Sorteggio (fallback finale: ordine alfabetico)
      return a.squadra.localeCompare(b.squadra);
    });
  },
});
