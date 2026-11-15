// Magnete: sui monitor, passando il mouse su un monitor, attorno al cursore i colori si separano
// in rosso, verde e blu e tornano insieme appena ti fermi. Solo con il mouse (non su touch) e
// non con "riduci movimento". Il livello si crea la prima volta che ci passi sopra.

const adatto = matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof document !== "undefined" && adatto) {
  for (const tubo of document.querySelectorAll(".tubo")) {
    if (tubo.closest(".about-foto, .vcr-tubo") || tubo.classList.contains("about-foto") || !tubo.querySelector("img")) continue;
    tubo.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") magnete(tubo).entra(); });
  }
}

// Magnete sul resto: come sui monitor, sul testo (e sulle immagini fuori dai monitor) che il mouse
// tocca compaiono due copie rossa e azzurra solo in un cerchio attorno al cursore; si separano con la
// velocità e tornano unite appena ti fermi. Il testo non viene cambiato: le copie sono aggiunte e tolte.
if (typeof document !== "undefined" && adatto) {
  const ESCLUSI = "dialog, .tubo, .condensa, .vcr, video, iframe, canvas, .osd-pagina, .mg-immagine, .mg-fantasma, input, textarea, select";
  const INLINE = new Set(["A", "B", "I", "EM", "STRONG", "SPAN", "CODE", "SMALL", "BR", "MARK", "SUB", "SUP"]);
  const proprio = (el) => {
    if (!(el instanceof Element) || el.closest(ESCLUSI)) return null;
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      if (e.tagName === "IMG") return e;
      if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
        // Solo testo con al massimo elementi "in linea" dentro: la copia ha lo stesso aspetto.
        const figli = [...e.children].filter((c) => !c.classList.contains("mg-fantasma"));
        return figli.every((c) => INLINE.has(c.tagName)) && e.textContent.length < 700 ? e : null;
      }
    }
    return null;
  };

  let vx = 0, vy = 0, ult = null, attivo = null, rid = 0, tolto = null;
  const preparaTesto = (el) => {
    const stile = getComputedStyle(el);
    const r = { el, posizione: stile.position === "static" ? "" : null, fantasmi: [] };
    if (r.posizione === "") el.style.position = "relative";
    const testo = el.textContent;
    for (const c of ["r", "c"]) {
      const f = document.createElement("span");
      f.className = `mg-fantasma mg-fantasma--${c}`;
      f.setAttribute("aria-hidden", "true");
      f.textContent = testo;
      el.append(f);
      r.fantasmi.push(f);
    }
    return r;
  };
  const preparaImmagine = (img) => {
    const strato = document.createElement("div");
    strato.className = "mg-immagine";
    strato.setAttribute("aria-hidden", "true");
    const canali = ["r", "g", "b"].map((c) => {
      const i = document.createElement("img");
      i.className = `magnete-${c}`; i.alt = ""; i.src = img.currentSrc || img.src;
      strato.append(i);
      return i;
    });
    document.body.append(strato);
    return { el: img, strato, canali };
  };
  const togli = (r) => {
    if (!r) return;
    if (r.fantasmi) { r.fantasmi.forEach((f) => f.remove()); if (r.posizione === "") r.el.style.position = ""; r.el.style.removeProperty("--mx"); r.el.style.removeProperty("--my"); }
    if (r.strato) r.strato.remove();
  };
  let ultimoPunto = [0, 0];
  const posiziona = () => {
    if (!attivo) return;
    const r = attivo.el.getBoundingClientRect();
    const x = ultimoPunto[0] - r.left, y = ultimoPunto[1] - r.top;
    if (attivo.strato) {
      Object.assign(attivo.strato.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      attivo.strato.style.setProperty("--mx", `${x}px`); attivo.strato.style.setProperty("--my", `${y}px`);
    } else {
      attivo.el.style.setProperty("--mx", `${x}px`); attivo.el.style.setProperty("--my", `${y}px`);
    }
  };
  const ciclo = () => {
    vx *= 0.86; vy *= 0.86;
    if (attivo) {
      posiziona();
      if (attivo.fantasmi) {
        const dx = Math.max(-6, Math.min(6, vx * 0.6)), dy = Math.max(-3, Math.min(3, vy * 0.3));
        const o = Math.min(1, Math.hypot(vx, vy) / 1.5).toFixed(2);  // a riposo le copie spariscono
        attivo.fantasmi[0].style.opacity = attivo.fantasmi[1].style.opacity = o;
        attivo.fantasmi[0].style.transform = `translate(${-dx}px, ${-dy}px)`;
        attivo.fantasmi[1].style.transform = `translate(${dx}px, ${dy}px)`;
      } else {
        const dx = Math.max(-12, Math.min(12, vx * 1.1)), dy = Math.max(-6, Math.min(6, vy * 0.6));
        attivo.canali[0].style.transform = `translate(${-dx}px, ${-dy}px)`;
        attivo.canali[2].style.transform = `translate(${dx}px, ${dy}px)`;
      }
    }
    rid = attivo && (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05 || true) ? requestAnimationFrame(ciclo) : 0;
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (ult) { vx = 0.7 * vx + 0.3 * (e.clientX - ult[0]); vy = 0.7 * vy + 0.3 * (e.clientY - ult[1]); }
    ult = ultimoPunto = [e.clientX, e.clientY];
    const el = proprio(e.target);
    if (!attivo || el !== attivo.el) {
      togli(attivo);
      attivo = el ? (el.tagName === "IMG" ? preparaImmagine(el) : preparaTesto(el)) : null;
    }
    if (attivo && !rid) rid = requestAnimationFrame(ciclo);
  }, { passive: true });
  const via = () => { togli(attivo); attivo = null; ult = null; };
  document.documentElement.addEventListener("mouseleave", via);
  addEventListener("blur", via);
}

const creati = new WeakMap();

function magnete(tubo) {
  if (creati.has(tubo)) return creati.get(tubo);
  const sorgente = tubo.querySelector("img");
  const strato = document.createElement("span");
  strato.className = "magnete";
  strato.setAttribute("aria-hidden", "true");
  const canali = ["r", "g", "b"].map((c) => {
    const i = document.createElement("img");
    i.className = `magnete-${c}`;
    i.alt = "";
    i.decoding = "async";
    i.src = sorgente.currentSrc || sorgente.src;
    strato.append(i);
    return i;
  });
  tubo.insertBefore(strato, tubo.querySelector(".strato, .data-ora, .vetro"));

  let vx = 0, vy = 0, ultimo = null, rid = 0, dentro = false;
  const cicla = () => {
    vx *= 0.88; vy *= 0.88;
    const dx = Math.max(-14, Math.min(14, vx * 1.1)), dy = Math.max(-7, Math.min(7, vy * 0.6));
    canali[0].style.transform = `translate(${-dx}px, ${-dy}px)`;
    canali[2].style.transform = `translate(${dx}px, ${dy}px)`;
    if (dentro || Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05) rid = requestAnimationFrame(cicla);
    else { rid = 0; strato.style.setProperty("--mx", "-999px"); }
  };
  tubo.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = tubo.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * tubo.clientWidth, y = ((e.clientY - r.top) / r.height) * tubo.clientHeight;
    if (ultimo) { vx = 0.7 * vx + 0.3 * (x - ultimo[0]); vy = 0.7 * vy + 0.3 * (y - ultimo[1]); }
    ultimo = [x, y];
    strato.style.setProperty("--mx", `${x}px`);
    strato.style.setProperty("--my", `${y}px`);
    if (!rid) rid = requestAnimationFrame(cicla);
  });
  tubo.addEventListener("pointerleave", () => { dentro = false; ultimo = null; });
  const api = { entra() { dentro = true; } };
  creati.set(tubo, api);
  // Se l'immagine principale cambia grandezza (srcset), il livello usa comunque quella già scelta.
  return api;
}
