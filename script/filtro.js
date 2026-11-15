// Filtro dei progetti per categoria (griglia della home e indice compatto), con i tasti OSD.
// Senza JavaScript i tasti restano nascosti e si vedono tutti i progetti.

export function scegliCategoria(search, slugValidi) {
  const scelta = new URLSearchParams(search).get("categoria");
  return scelta && slugValidi.includes(scelta) ? scelta : "tutti";
}

if (typeof document !== "undefined") {
  const filtro = document.querySelector(".filtro");
  if (filtro) {
    const bottoni = [...filtro.querySelectorAll(".filtro-bottone")];
    const caselle = [...document.querySelectorAll(".griglia .casella, .indice .riga")];
    const stato = filtro.querySelector(".filtro-stato");
    const elenco = document.querySelector(".griglia");
    const slugValidi = bottoni.map((b) => b.dataset.categoria).filter((s) => s !== "tutti");
    let volte = 0;

    const applica = (categoria, daClic) => {
      for (const b of bottoni) b.setAttribute("aria-pressed", String(b.dataset.categoria === categoria));
      let visibili = 0;
      for (const c of caselle) {
        c.hidden = categoria !== "tutti" && c.dataset.categoria !== categoria;
        if (!c.hidden) visibili++;
      }
      const conta = document.querySelector(".indice-conta");
      if (conta) conta.textContent = String(visibili);
      if (stato) {
        const nome = bottoni.find((b) => b.dataset.categoria === categoria)?.firstChild?.textContent?.trim();
        stato.textContent = `${visibili === 1 ? "1 progetto" : `${visibili} progetti`}${categoria === "tutti" ? "" : ` · ${nome}`}`;
      }
      if (daClic && elenco) {
        elenco.classList.remove("cambio-a", "cambio-b");
        elenco.classList.add(++volte % 2 ? "cambio-a" : "cambio-b");
      }
      const url = new URL(window.location.href);
      if (categoria === "tutti") url.searchParams.delete("categoria");
      else url.searchParams.set("categoria", categoria);
      history.replaceState(null, "", url);
    };

    for (const b of bottoni) b.addEventListener("click", () => applica(b.dataset.categoria, true));
    filtro.hidden = false;
    applica(scegliCategoria(window.location.search, slugValidi), false);
  }
}
