// Serie A · Modern: barra di progresso dello scroll + pulsante "torna su"
(() => {
  const bar = Object.assign(document.createElement("div"), {
    className: "sa-progress",
  });
  const top = Object.assign(document.createElement("button"), {
    className: "sa-top",
    type: "button",
    textContent: "↑",
  });
  top.setAttribute("aria-label", "Torna su");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  document.body.append(bar, top);
  top.onclick = () =>
    scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
  const onScroll = () => {
    const h = document.documentElement,
      max = h.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    top.classList.toggle("show", scrollY > 500);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
