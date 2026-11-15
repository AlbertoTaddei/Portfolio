// Torcia sul vetro: attorno al cursore le righe di scansione si accendono appena e c'è un leggero
// bagliore verde, come se il tubo fosse un po' più luminoso lì. Molto leggera. Solo con il mouse
// e non con "riduci movimento".

const adatto = matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof document !== "undefined" && adatto) {
  const torcia = document.createElement("div");
  torcia.className = "torcia";
  torcia.setAttribute("aria-hidden", "true");
  document.body.append(torcia);
  let x = 0, y = 0, rid = 0;
  const applica = () => { rid = 0; torcia.style.setProperty("--tx", `${x}px`); torcia.style.setProperty("--ty", `${y}px`); };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX; y = e.clientY;
    torcia.classList.add("torcia--su");
    if (!rid) rid = requestAnimationFrame(applica);
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => torcia.classList.remove("torcia--su"));
}
