// Selettore vista Calendario / Classifica
Object.assign(SeasonPageApp.prototype, {
  // --- Gestione Vista (Calendario/Classifica) ---
  initViewSwitcher() {
    this.showCalendarBtn.addEventListener("click", () =>
      this.switchView("calendar"),
    );
    this.showSidebarBtn.addEventListener("click", () =>
      this.switchView("sidebar"),
    );

    const savedView = localStorage.getItem("currentView") || "calendar";
    this.switchView(savedView);
  },

  switchView(view) {
    if (view === "calendar") {
      this.calendarSection.classList.remove("hidden");
      this.sidebarSection.classList.add("hidden");
      this.showCalendarBtn.classList.add("active");
      this.showSidebarBtn.classList.remove("active");
      localStorage.setItem("currentView", "calendar");
    } else {
      this.calendarSection.classList.add("hidden");
      this.sidebarSection.classList.remove("hidden");
      this.showSidebarBtn.classList.add("active");
      this.showCalendarBtn.classList.remove("active");
      localStorage.setItem("currentView", "sidebar");
    }
  },
});
