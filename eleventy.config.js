// Configurazione di Eleventy: dice come trasformare i file in sito.
// Di solito non serve modificarla: i contenuti stanno in "contenuti/".

import { leggiDati, caricaProgetti, caricaAbout } from "./strumenti/contenuti.js";
import { slugCategoria } from "./strumenti/testo.js";
import { existsSync } from "node:fs";
import { join } from "node:path";

// Cartella dei contenuti (i test ne usano una diversa).
const CONTENUTI = process.env.CONTENUTI || "contenuti";
const PREFISSO = process.env.PATH_PREFIX || "/";
// Indirizzo pubblico del sito (lo imposta GitHub): serve per le anteprime social.
const SITO_URL = process.env.SITO_URL || "";

// Font copiati da node_modules nel sito (niente Google Fonts esterni).
// VT323: titoli e scritte "da televideo" · IBM Plex Mono: testi · Permanent Marker: etichette.
const FONT = {
  "vt323": ["400"],
  "ibm-plex-mono": ["400", "500"],
  "permanent-marker": ["400"],
};

export default function (eleventyConfig) {
  eleventyConfig.setNunjucksEnvironmentOptions({ autoescape: true });

  // Rende assoluto un indirizzo (es. l'immagine di anteprima per LinkedIn).
  eleventyConfig.addFilter("assoluto", (indirizzo) =>
    SITO_URL && indirizzo ? new URL(indirizzo, SITO_URL.endsWith("/") ? SITO_URL : `${SITO_URL}/`).href : indirizzo
  );

  // Le note `<!-- ... -->` che scrivi nei file dei contenuti servono a te: non finiscono nelle pagine pubblicate.
  eleventyConfig.addTransform("senza-commenti", function (contenuto) {
    return (this.page.outputPath || "").endsWith(".html") ? contenuto.replace(/<!--(?!\[if)[\s\S]*?-->/g, "") : contenuto;
  });

  eleventyConfig.addPassthroughCopy({ stile: "stile" });
  eleventyConfig.addPassthroughCopy({ script: "script" });
  for (const [famiglia, pesi] of Object.entries(FONT)) {
    for (const peso of pesi) {
      eleventyConfig.addPassthroughCopy({
        [`node_modules/@fontsource/${famiglia}/files/${famiglia}-latin-${peso}-normal.woff2`]: `stile/font/${famiglia}-${peso}.woff2`,
      });
    }
    eleventyConfig.addPassthroughCopy({ [`node_modules/@fontsource/${famiglia}/LICENSE`]: `stile/font/LICENSE-${famiglia}.txt` });
  }

  // Video e immagini dell'apertura e dello showreel (contenuti/media/).
  // Si pubblicano solo i file usati: lo showreel spento non finisce online.
  {
    const { apertura, showreel } = leggiDati(CONTENUTI).sito;
    const usati = [apertura?.video, apertura?.immagine];
    if (showreel?.attivo) usati.push(showreel.video, showreel.immagine);
    for (const file of usati) {
      if (file && existsSync(join(CONTENUTI, file))) eleventyConfig.addPassthroughCopy({ [join(CONTENUTI, file)]: file });
    }
  }

  eleventyConfig.addWatchTarget(CONTENUTI);

  // Versione compatta spenta in impostazioni.json → la pagina non viene creata.
  if (!leggiDati(CONTENUTI).sito.versioneCompatta) eleventyConfig.ignores.add("modelli/compatta.njk");

  // I contenuti vengono letti una volta per costruzione.
  const opzioni = () => ({ prefisso: PREFISSO, uscita: eleventyConfig.directories.output });
  let progetti;
  const caricaUnaVolta = () => (progetti ??= caricaProgetti(CONTENUTI, opzioni()));
  eleventyConfig.on("eleventy.before", () => { progetti = undefined; });

  eleventyConfig.addGlobalData("sito", () => leggiDati(CONTENUTI).sito);
  // Indirizzo pubblico (vuoto in locale): serve per sitemap e indirizzo canonico.
  eleventyConfig.addGlobalData("sitoUrl", () => SITO_URL);
  eleventyConfig.addGlobalData("testi", () => leggiDati(CONTENUTI).testi);
  eleventyConfig.addGlobalData("progetti", () => caricaUnaVolta());
  eleventyConfig.addGlobalData("about", () => caricaAbout(CONTENUTI, opzioni()));
  // Categorie che hanno almeno un progetto (per i bottoni del filtro).
  eleventyConfig.addGlobalData("categorieUsate", async () => {
    const tutti = await caricaUnaVolta();
    const usate = new Set(tutti.map((p) => p.categoria));
    return leggiDati(CONTENUTI).sito.categorie
      .filter((c) => usate.has(c.nome))
      .map((c) => ({ ...c, slug: slugCategoria(c.nome), quanti: tutti.filter((p) => p.categoria === c.nome).length }));
  });
  // Effetto "materico" di ogni categoria sui monitor (vedi stile.css, sezione Monitor).
  eleventyConfig.addGlobalData("effetti", () =>
    Object.fromEntries(leggiDati(CONTENUTI).sito.categorie.map((c) => [c.nome, c.effetto || "nastro"]))
  );

  return {
    dir: { input: "modelli", includes: "_base", output: "_site" },
    pathPrefix: PREFISSO,
    markdownTemplateEngine: false,
    templateFormats: ["njk"],
  };
}
