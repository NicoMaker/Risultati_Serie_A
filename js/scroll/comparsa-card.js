// Serie A · Modern: reveal allo scroll delle card + indice righe tabella
(() => {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach(
        (e) =>
          e.isIntersecting &&
          (e.target.classList.add("in"), io.unobserve(e.target)),
      ),
    { threshold: 0.08 },
  );
  const watch = () => {
    document
      .querySelectorAll(
        ".season-card-wrap,.day-card,.leaderboard-card,.legend-card,.table-wrapper,.controls-section",
      )
      .forEach(
        (el) =>
          !el.dataset.sa &&
          ((el.dataset.sa = 1), el.classList.add("sa-reveal"), io.observe(el)),
      );
    document
      .querySelectorAll("tbody tr")
      .forEach((tr, i) => tr.style.setProperty("--i", Math.min(i, 30)));
  };
  new MutationObserver(watch).observe(document.body, {
    childList: true,
    subtree: true,
  });
  watch();
})();
