// Calcolo delle statistiche di classifica (globale, casa, trasferta)
Object.assign(SeasonPageApp.prototype, {
  _renderLeaderboard() {
    this._computeAndApplyLeaderboard();
    this._initRoundRangeSlider();
  },

  // Calcola le statistiche fino alla giornata maxRound (null = tutte)
  _computeAndApplyLeaderboard() {
    const { calendar, teams, teamLogos } = this.data;

    const makeStats = () =>
      Object.fromEntries(
        teams.map((team) => [
          team,
          {
            squadra: team,
            punti: 0,
            giocate: 0,
            vinte: 0,
            pareggiate: 0,
            perse: 0,
            golFatti: 0,
            golSubiti: 0,
            differenzaReti: 0,
          },
        ]),
      );

    const teamsStats = makeStats();
    const homeStats = makeStats();
    const awayStats = makeStats();

    // Filtra per range di giornate
    const filteredCalendar = calendar.filter((day) => {
      const g = day.giornata;
      const aboveMin = this.minRound === null || g >= this.minRound;
      const belowMax = this.maxRound === null || g <= this.maxRound;
      return aboveMin && belowMax;
    });

    const allMatches = filteredCalendar.flatMap((day) =>
      day.partite.filter(
        (match) => teams.includes(match.home) && teams.includes(match.away),
      ),
    );

    allMatches.forEach((match) => {
      if (match.homeScore !== null && match.awayScore !== null) {
        const updateStats = (stats, homeName, awayName, hGoal, aGoal) => {
          const h = stats[homeName];
          const a = stats[awayName];
          h.giocate++;
          a.giocate++;
          h.golFatti += hGoal;
          h.golSubiti += aGoal;
          a.golFatti += aGoal;
          a.golSubiti += hGoal;
          if (hGoal > aGoal) {
            h.punti += 3;
            h.vinte++;
            a.perse++;
          } else if (hGoal < aGoal) {
            a.punti += 3;
            a.vinte++;
            h.perse++;
          } else {
            h.punti++;
            a.punti++;
            h.pareggiate++;
            a.pareggiate++;
          }
        };

        updateStats(
          teamsStats,
          match.home,
          match.away,
          match.homeScore,
          match.awayScore,
        );

        const hHome = homeStats[match.home];
        hHome.giocate++;
        hHome.golFatti += match.homeScore;
        hHome.golSubiti += match.awayScore;
        if (match.homeScore > match.awayScore) {
          hHome.punti += 3;
          hHome.vinte++;
        } else if (match.homeScore < match.awayScore) {
          hHome.perse++;
        } else {
          hHome.punti++;
          hHome.pareggiate++;
        }

        const aAway = awayStats[match.away];
        aAway.giocate++;
        aAway.golFatti += match.awayScore;
        aAway.golSubiti += match.homeScore;
        if (match.awayScore > match.homeScore) {
          aAway.punti += 3;
          aAway.vinte++;
        } else if (match.awayScore < match.homeScore) {
          aAway.perse++;
        } else {
          aAway.punti++;
          aAway.pareggiate++;
        }
      }
    });

    [teamsStats, homeStats, awayStats].forEach((s) =>
      Object.values(s).forEach((t) => {
        t.differenzaReti = t.golFatti - t.golSubiti;
      }),
    );

    this.leaderboardData = this._sortTeams(
      Object.values(teamsStats),
      allMatches,
    );
    this.leaderboardDataHome = this._sortTeams(
      Object.values(homeStats),
      allMatches,
    );
    this.leaderboardDataAway = this._sortTeams(
      Object.values(awayStats),
      allMatches,
    );

    this._applyLeaderboardView();
  },
});
