// Data in stile testata giornale (pagina stagione)
Object.assign(SeasonPageApp.prototype, {
  // --- Dateline in stile testata giornale ---
  renderDateline() {
    const el = document.getElementById("dateline");
    if (!el) return;
    const formatted = new Date().toLocaleDateString("it-IT", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    el.textContent = formatted;
  },
});
