// Guida alla navigazione: contanastro di scorrimento, voce di menu della sezione in cui sei,
// numeri di pagina da Televideo (digita 101…), frecce per cambiare progetto, indice della pagina
// progetto, tasto "copia indirizzo". Senza JavaScript il sito funziona lo stesso.

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const scrivendo = (e) => e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.("input, textarea, select, [contenteditable]") || $("dialog[open]");

// 1. Contanastro: quanto della pagina hai scorso ----------------------------------------
const riga = $(".barra-avanzamento");
if (riga) {
  let inAttesa = false;
  const aggiorna = () => {
    inAttesa = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    riga.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener("scroll", () => { if (!inAttesa) { inAttesa = true; requestAnimationFrame(aggiorna); } }, { passive: true });
  addEventListener("resize", aggiorna);
  aggiorna();
}

// 2. Nel menu si accende la sezione che stai guardando (solo dove le sezioni esistono) ---
const voci = $$(".voce[data-spia]").map((v) => [v, document.getElementById(v.dataset.spia)]).filter(([, s]) => s);
if (voci.length > 1 && "IntersectionObserver" in window) {
  $(".barra-menu")?.classList.add("barra-menu--spia");
  // "Progetti" comprende anche l'elenco che segue il titolo.
  const zone = voci.map(([v, s]) => [v, s.id === "progetti" && $(".elenco") ? [s, $(".elenco")] : [s]]);
  const visibili = new Set();
  // Vale l'ultima sezione (in ordine di menu) che attraversa il centro dello schermo.
  const scegli = () => {
    let attiva = null;
    for (const [v, els] of zone) if (els.some((el) => visibili.has(el))) attiva = v;
    for (const [v] of zone) v.classList.toggle("voce--qui", v === attiva);
  };
  const oss = new IntersectionObserver((voltate) => {
    for (const x of voltate) x.isIntersecting ? visibili.add(x.target) : visibili.delete(x.target);
    scegli();
  }, { rootMargin: "-45% 0px -45% 0px" });
  for (const [, els] of zone) for (const el of els) oss.observe(el);
}

// 3. Numeri di pagina da Televideo: digita tre cifre e vai lì -----------------------------
const dati = $("#pagine"), osd = $(".osd-pagina");
if (dati && osd) {
  const pagine = JSON.parse(dati.textContent);
  let cifre = "", timer = 0;
  const mostra = (testo, classe) => {
    osd.hidden = false;
    osd.textContent = testo;
    osd.className = `osd-pagina${classe ? ` ${classe}` : ""}`;
  };
  const azzera = (dopo) => { clearTimeout(timer); timer = setTimeout(() => { cifre = ""; osd.hidden = true; }, dopo); };
  addEventListener("keydown", (e) => {
    if (scrivendo(e) || !/^\d$/.test(e.key)) return;
    cifre += e.key;
    if (cifre.length < 3) { mostra(`P${cifre.padEnd(3, "_")}`); azzera(2500); return; }
    const indirizzo = pagine[cifre];
    if (indirizzo) { mostra(`P${cifre} ►`, "osd-pagina--ok"); azzera(1500); location.href = indirizzo; }
    else { mostra(`P${cifre} · ${osd.dataset.errore || "?"}`, "osd-pagina--no"); azzera(1600); }
    cifre = "";
  });
}

// 4. Pagina progetto: frecce ← → per cambiare progetto ----------------------------------
const vicini = { ArrowLeft: $('[data-vicino="precedente"]'), ArrowRight: $('[data-vicino="successivo"]') };
if (vicini.ArrowLeft || vicini.ArrowRight) {
  addEventListener("keydown", (e) => {
    if (scrivendo(e) || e.shiftKey || e.target.closest?.("video, iframe, button")) return;
    const link = vicini[e.key];
    if (link) { e.preventDefault(); link.click(); }
  });
}

// 5. Pagina progetto: indice delle sezioni (se ce ne sono almeno tre) ---------------------
const corpo = $(".corpo");
if (corpo && osd) {
  const titoli = $$(":scope > h2", corpo);
  if (titoli.length >= 3) {
    const nav = document.createElement("nav");
    nav.className = "indice-pagina";
    nav.setAttribute("aria-label", osd.dataset.indice || "In questa pagina");
    const etichetta = document.createElement("span");
    etichetta.className = "indice-pagina-titolo";
    etichetta.textContent = osd.dataset.indice || "In questa pagina";
    nav.append(etichetta);
    titoli.forEach((h, i) => {
      if (!h.id) h.id = `sezione-${i + 1}`;
      const a = document.createElement("a");
      a.className = "tab";
      a.href = `#${h.id}`;
      a.textContent = h.textContent;
      nav.append(a);
    });
    corpo.before(nav);
  }
}

// 6. Contatti: copia l'indirizzo email negli appunti ---------------------------------------
if (navigator.clipboard) {
  for (const b of $$(".copia")) {
    const scritta = b.textContent;
    b.hidden = false;
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copia);
        b.textContent = b.dataset.fatto;
        b.classList.add("copia--fatto");
        setTimeout(() => { b.textContent = scritta; b.classList.remove("copia--fatto"); }, 1600);
      } catch { /* niente: resta il link mailto accanto */ }
    });
  }
}
