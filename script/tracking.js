// Banda di tracking: una fascia di disturbo (righe, neve, contrasto in più) segue l'altezza del mouse
// su tutta la pagina, come quando un nastro perde il tracking. Solo con il mouse e non con
// "riduci movimento". Sparisce sopra i monitor (lì c'è il magnete), sopra la foto "Chi sono" e a riposo.

const adatto = matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof document !== "undefined" && adatto) {
  const ALTEZZA = 46;
  const banda = document.createElement("div");
  banda.className = "tracking";
  banda.setAttribute("aria-hidden", "true");
  const neve = document.createElement("canvas");
  neve.width = 240; neve.height = ALTEZZA;
  banda.append(neve);
  document.body.append(banda);
  const ctx = neve.getContext("2d");

  let y = -100, mira = -100, rid = 0, ultimaMossa = 0, acceso = false, t = 0;

  const ciclo = () => {
    t++;
    y += (mira - y) * 0.25;
    banda.style.transform = `translateY(${Math.round(y - ALTEZZA / 2)}px)`;
    if (t % 2 === 0) {
      ctx.clearRect(0, 0, 240, ALTEZZA);
      for (let i = 0; i < 60; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.55})`;
        ctx.fillRect(Math.random() * 240, Math.random() * ALTEZZA, 2 + Math.random() * 16, 1);
      }
    }
    // Ferma il ciclo quando la banda è spenta e ferma.
    if (acceso || performance.now() - ultimaMossa < 400) rid = requestAnimationFrame(ciclo);
    else rid = 0;
  };

  const spegni = () => { acceso = false; banda.classList.remove("tracking--su"); };

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const sopra = e.target instanceof Element && e.target.closest(".tubo, .condensa, dialog");
    if (sopra) { spegni(); return; }
    mira = e.clientY;
    if (!acceso) { y = mira; acceso = true; banda.classList.add("tracking--su"); }
    ultimaMossa = performance.now();
    if (!rid) rid = requestAnimationFrame(ciclo);
  }, { passive: true });
  document.addEventListener("pointerleave", spegni);
  document.documentElement.addEventListener("mouseleave", spegni);
}
