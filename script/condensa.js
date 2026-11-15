// Condensa sul vetro della foto "Chi sono": la foto parte appannata, il mouse (o il dito) la pulisce
// e la condensa torna piano. Senza JavaScript o con "riduci movimento" la foto resta sempre nitida.

if (typeof document !== "undefined" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const tubo of document.querySelectorAll(".about-foto")) condensa(tubo);
}

function condensa(tubo) {
  const img = tubo.querySelector("img");
  const vetro = tubo.querySelector(".vetro");
  const tela = document.createElement("canvas");
  tela.className = "condensa";
  tela.setAttribute("aria-hidden", "true");
  tubo.insertBefore(tela, vetro);
  const aiuto = tubo.dataset.aiuto;
  let scritta = null;
  if (aiuto) {
    scritta = document.createElement("span");
    scritta.className = "condensa-aiuto";
    scritta.setAttribute("aria-hidden", "true");
    scritta.textContent = aiuto;
    tubo.insertBefore(scritta, vetro);
  }

  const ctx = tela.getContext("2d");
  const nebbia = document.createElement("canvas"); // la condensa "intera", disegnata una volta
  let L = 0, A = 0, pronto = false, ultimo = null, visibile = false, rid = 0, frame = 0, pulito = false;

  const prepara = () => {
    const d = Math.min(2, window.devicePixelRatio || 1);
    L = tubo.clientWidth; A = tubo.clientHeight;
    if (!L || !A) return;
    tela.width = nebbia.width = Math.round(L * d);
    tela.height = nebbia.height = Math.round(A * d);
    const n = nebbia.getContext("2d");
    n.fillStyle = "#9fb0bd";
    n.fillRect(0, 0, nebbia.width, nebbia.height);
    if (img && img.complete && img.naturalWidth) {
      // Sfocatura: l'immagine viene ridotta e poi riallargata (funziona in tutti i browser).
      const piccola = document.createElement("canvas");
      piccola.width = Math.max(8, Math.round(nebbia.width / 14));
      piccola.height = Math.max(8, Math.round(nebbia.height / 14));
      const s = Math.max(piccola.width / img.naturalWidth, piccola.height / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      piccola.getContext("2d").drawImage(img, (piccola.width - w) / 2, (piccola.height - h) / 2, w, h);
      n.imageSmoothingQuality = "high";
      n.drawImage(piccola, 0, 0, nebbia.width, nebbia.height);
    }
    n.fillStyle = "rgba(214, 228, 238, .38)";
    n.fillRect(0, 0, nebbia.width, nebbia.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.drawImage(nebbia, 0, 0);
    ctx.setTransform(nebbia.width / L, 0, 0, nebbia.height / A, 0, 0);
    pronto = true;
  };

  const pulisci = (x, y) => {
    if (!pronto) return;
    const da = ultimo || [x, y];
    const passi = Math.max(1, Math.ceil(Math.hypot(x - da[0], y - da[1]) / 8));
    ctx.globalCompositeOperation = "destination-out";
    for (let i = 0; i <= passi; i++) {
      const X = da[0] + ((x - da[0]) * i) / passi, Y = da[1] + ((y - da[1]) * i) / passi;
      const g = ctx.createRadialGradient(X, Y, 6, X, Y, 42);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(X - 44, Y - 44, 88, 88);
    }
    ctx.globalCompositeOperation = "source-over";
    ultimo = [x, y];
    if (!pulito && scritta) { pulito = true; scritta.classList.add("condensa-aiuto--via"); }
  };

  // La condensa torna piano: ogni tanto si ridisegna la nebbia con poca opacità.
  const ciclo = () => {
    rid = visibile ? requestAnimationFrame(ciclo) : 0;
    if (pronto && ++frame % 6 === 0) {
      ctx.globalAlpha = 0.02;
      ctx.drawImage(nebbia, 0, 0, L, A);
      ctx.globalAlpha = 1;
    }
  };

  const punto = (e) => { const r = tela.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * L, ((e.clientY - r.top) / r.height) * A]; };
  tela.addEventListener("pointermove", (e) => pulisci(...punto(e)));
  tela.addEventListener("pointerdown", (e) => { ultimo = null; pulisci(...punto(e)); });
  tela.addEventListener("pointerleave", () => { ultimo = null; });

  new IntersectionObserver(([v]) => {
    visibile = v.isIntersecting;
    if (visibile && !rid) rid = requestAnimationFrame(ciclo);
  }).observe(tubo);
  new ResizeObserver(prepara).observe(tubo);
  if (img && !img.complete) img.addEventListener("load", prepara, { once: true });
  prepara();
}
