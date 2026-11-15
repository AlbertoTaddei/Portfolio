// Versione compatta: passando su una riga dell'indice il televisore "cambia canale"
// e mostra la copertina con l'effetto della sua categoria, che si schiarisce in un attimo.
// Senza JavaScript le righe restano semplici link e il televisore mostra il primo progetto.

const righe = [...document.querySelectorAll(".indice .riga")];
const anteprima = document.querySelector(".anteprima");
const telecomando = document.querySelector(".telecomando");

if (righe.length && anteprima) {
  const tubo = anteprima.querySelector(".tubo");
  const pic = anteprima.querySelector(".pic");
  const immagini = [...pic.querySelectorAll("img")];
  const numero = anteprima.querySelector(".anteprima-numero");
  const meta = anteprima.querySelector(".anteprima-meta");
  const titolo = anteprima.querySelector(".anteprima-titolo .doppia");
  const intro = anteprima.querySelector(".anteprima-intro");
  const ruolo = anteprima.querySelector(".anteprima-ruolo");
  const lcd = telecomando?.querySelector(".lcd");
  const apri = telecomando?.querySelector(".telecomando-apri");
  let scelta = righe[0];

  const scegli = (riga) => {
    if (!riga || riga === scelta) return;
    scelta?.classList.remove("riga--scelta");
    scelta = riga;
    riga.classList.add("riga--scelta");
    const d = riga.dataset;
    for (const img of immagini) { img.srcset = d.srcset; img.src = d.src; }
    tubo.className = `tubo e-${d.effetto}`;
    for (const el of [anteprima, telecomando]) el?.style.setProperty("--c", riga.style.getPropertyValue("--c"));
    numero.textContent = `P${d.numero}`;
    meta.textContent = d.meta;
    titolo.textContent = d.titolo;
    intro.textContent = d.intro;
    ruolo.hidden = !d.ruolo;
    ruolo.querySelector("span").textContent = d.ruolo;
    if (lcd) lcd.textContent = `P${d.numero}`;
    if (apri) apri.href = riga.href;
    // Cambio di canale: l'immagine salta e l'effetto parte pieno e si dirada.
    anteprima.classList.remove("canale");
    void anteprima.offsetWidth;
    anteprima.classList.add("canale");
  };

  for (const r of righe) {
    r.addEventListener("pointerenter", () => scegli(r));
    r.addEventListener("focus", () => scegli(r));
  }

  // Frecce su/giù per scorrere l'indice come col telecomando.
  document.querySelector(".indice")?.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const visibili = righe.filter((r) => !r.hidden);
    const i = visibili.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    visibili[(i + (e.key === "ArrowDown" ? 1 : visibili.length - 1)) % visibili.length].focus();
  });

  // Se il filtro nasconde la riga scelta, passa alla prima visibile.
  telecomando?.addEventListener("click", (e) => {
    if (!e.target.closest(".tab")) return;
    setTimeout(() => { if (scelta.hidden) scegli(righe.find((r) => !r.hidden)); }, 0);
  });
}
