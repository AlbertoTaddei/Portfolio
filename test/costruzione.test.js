import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { mkdtemp, cp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { costruisci } from "./aiuti.js";

const leggi = (out, f) => readFileSync(join(out, f), "utf8");

async function copiaEsempio() {
  const dir = await mkdtemp(join(tmpdir(), "esempio-"));
  await cp("test/esempio", dir, { recursive: true });
  return dir;
}

test("la costruzione produce la home (showreel e versione compatta accesi)", async () => {
  const dir = await mkdtemp(join(tmpdir(), "contenuti-"));
  await cp("contenuti", dir, { recursive: true });
  const imp = JSON.parse(readFileSync(join(dir, "impostazioni.json"), "utf8"));
  imp.versioneCompatta = true;
  imp.showreel = { ...imp.showreel, attivo: true };
  await writeFile(join(dir, "impostazioni.json"), JSON.stringify(imp));
  const out = await costruisci({ contenuti: dir });
  assert.ok(existsSync(join(out, "index.html")));
  const home = leggi(out, "index.html");
  // Showreel: link da menu e apertura, lettore a tutto schermo, file copiati nel sito.
  assert.match(home, /id="showreel"/);
  assert.match(home, /data-showreel/);
  assert.ok(existsSync(join(out, "media/showreel.mp4")));
  // Versione compatta: una riga dell'indice per progetto, con i dati per l'anteprima.
  const compatta = leggi(out, "compatta/index.html");
  assert.match(compatta, /class="riga riga--scelta"/);
  assert.match(compatta, /data-effetto="(found-footage|pixel|fuori-fuoco|nastro)"/);
  assert.match(home, /href="\/compatta\/"/);
  // Tutti i progetti finiscono anche nella griglia, con il filtro dopo quelli in evidenza.
  assert.ok(home.indexOf("elenco-evidenza") < home.indexOf('class="filtro"'));
  assert.equal((home.match(/<a class="casella hit"/g) || []).length, (home.match(/class="riga[ "]/g) || []).length || (compatta.match(/class="riga[ "]/g) || []).length);
  assert.match(home, /class="casella-ruolo"/);
});

test("con gli interruttori spenti niente showreel e niente versione compatta", async () => {
  const dir = await mkdtemp(join(tmpdir(), "contenuti-"));
  await cp("contenuti", dir, { recursive: true });
  const imp = JSON.parse(readFileSync(join(dir, "impostazioni.json"), "utf8"));
  imp.versioneCompatta = false;
  imp.showreel = { ...imp.showreel, attivo: false };
  await writeFile(join(dir, "impostazioni.json"), JSON.stringify(imp));
  const out = await costruisci({ contenuti: dir });
  const home = leggi(out, "index.html");
  assert.doesNotMatch(home, /id="showreel"|data-showreel/);
  assert.doesNotMatch(home, /\/compatta\//);
  assert.ok(!existsSync(join(out, "compatta/index.html")));
  // Lo showreel spento non viene pubblicato; il video di apertura sì, con il pulsante Pausa.
  assert.ok(!existsSync(join(out, "media/showreel.mp4")));
  assert.ok(existsSync(join(out, "media/apertura.mp4")));
  assert.match(home, /class="apertura-pausa"/);
});

test("sitemap, indirizzo canonico e anteprima social con l'indirizzo pubblico", async () => {
  const out = await costruisci({ contenuti: "test/esempio", prefisso: "/Portfolio/", sitoUrl: "https://nome.github.io/Portfolio" });
  const mappa = leggi(out, "sitemap.xml");
  assert.match(mappa, /^<\?xml/);
  assert.match(mappa, /<loc>https:\/\/nome\.github\.io\/Portfolio\/progetti\/alfa\/<\/loc>/);
  assert.doesNotMatch(mappa, /gamma/);
  assert.match(leggi(out, "robots.txt"), /Sitemap: https:\/\/nome\.github\.io\/Portfolio\/sitemap\.xml/);
  const alfa = leggi(out, "progetti/alfa/index.html");
  assert.match(alfa, /<link rel="canonical" href="https:\/\/nome\.github\.io\/Portfolio\/progetti\/alfa\/">/);
  assert.match(alfa, /<meta property="og:image" content="https:\/\/nome\.github\.io\/Portfolio\/img\//);
  assert.match(alfa, /rel="icon"/);
  assert.doesNotMatch(leggi(out, "404.html"), /rel="canonical"/);
});

test("senza showreel e senza video di apertura la home funziona lo stesso", async () => {
  const out = await costruisci({ contenuti: "test/esempio" });
  const home = leggi(out, "index.html");
  assert.doesNotMatch(home, /id="showreel"/);
  assert.match(home, /class="barre"/);
  // Ogni monitor ha l'effetto della sua categoria.
  assert.match(home, /class="tubo e-(found-footage|pixel|fuori-fuoco|nastro)"/);
});

test("pagine generate dai contenuti di prova", async () => {
  const out = await costruisci({ contenuti: "test/esempio" });
  for (const f of ["index.html", "progetti/alfa/index.html", "progetti/beta/index.html", "about/index.html", "404.html"]) {
    assert.ok(existsSync(join(out, f)), f);
  }
  assert.ok(!existsSync(join(out, "progetti/gamma")));
  assert.ok(!existsSync(join(out, "progetti/_modello")));
  assert.equal(readdirSync(join(out, "stile/font")).filter((f) => f.endsWith(".woff2")).length, 4);

  const home = leggi(out, "index.html");
  assert.match(home, /casella--evidenza/);
  assert.match(home, /data-categoria="film-making"/);
  assert.match(home, /aria-current="page"/);
  assert.match(home, /<html lang="it">/);

  const alfa = leggi(out, "progetti/alfa/index.html");
  assert.match(alfa, /<h1[^>]*>Alfa<\/h1>/);
  assert.match(alfa, /youtube-nocookie/);
  assert.match(alfa, /<title>Alfa — Nome Cognome<\/title>/);
  // A fine pagina c'è il prossimo progetto in grande ("a seguire") e il numero di pagina da Televideo.
  assert.match(alfa, /class="seguire hit"[\s\S]*Beta/);
  assert.match(home, /id="pagine">\{"100":"\/"/);

  // "breve: sì" → scheda breve; senza, pagina normale.
  assert.doesNotMatch(alfa, /progetto--breve/);
  assert.match(leggi(out, "progetti/beta/index.html"), /class="progetto progetto--breve"/);

  const about = leggi(out, "about/index.html");
  assert.match(about, /rel="noopener"/);
  assert.match(about, /mailto:nome@esempio\.it/);

  for (const f of ["index.html", "progetti/alfa/index.html", "about/index.html", "404.html"]) {
    assert.doesNotMatch(leggi(out, f), /fonts\.googleapis/);
  }
});

test("un solo progetto: niente precedente né successivo", async () => {
  const dir = await copiaEsempio();
  await rm(join(dir, "progetti/beta"), { recursive: true });
  const out = await costruisci({ contenuti: dir });
  const alfa = leggi(out, "progetti/alfa/index.html");
  assert.doesNotMatch(alfa, /← Precedente/);
  assert.doesNotMatch(alfa, /Successivo →/);
});

test("la costruzione fallisce con un messaggio chiaro", async () => {
  const dir = await copiaEsempio();
  await writeFile(join(dir, "progetti/alfa/progetto.md"), "---\ntitolo: A\ncategoria: Boh\nanno: 2024\ncopertina: copertina.jpg\n---\nx\n");
  await assert.rejects(costruisci({ contenuti: dir }), /non esiste\. Valori possibili/);
});

test("contenuti reali con sottopercorso (GitHub Pages)", async () => {
  const out = await costruisci({ contenuti: "contenuti", prefisso: "/portfolio/" });
  const home = leggi(out, "index.html");
  assert.match(home, /href="\/portfolio\/stile\/stile\.css"/);
  assert.match(home, /href="\/portfolio\/progetti\//);
  assert.match(home, /src="\/portfolio\/img\//);
  assert.doesNotMatch(home, /(href|src)="\/(?!portfolio\/)/);
});

test("Final #1: titoli con apostrofo e & escapati una volta sola", async () => {
  const dir = await copiaEsempio();
  await writeFile(join(dir, "progetti/alfa/progetto.md"), "---\ntitolo: L'altro & co\ncategoria: Film Making\nanno: 2024\ncopertina: copertina.jpg\nintro: È \"bello\" & strano\n---\nx\n");
  const out = await costruisci({ contenuti: dir });
  const html = leggi(out, "progetti/alfa/index.html");
  assert.doesNotMatch(html, /&amp;#|&amp;amp;|&amp;quot;/);
  assert.match(html, /<title>L(&#39;|')altro &amp; co — Nome Cognome<\/title>/);
});

test("Final #4: og:image assoluta quando SITO_URL è noto", async () => {
  const out = await costruisci({ contenuti: "test/esempio", prefisso: "/Portfolio/", sitoUrl: "https://alberto.github.io/Portfolio" });
  assert.match(leggi(out, "progetti/alfa/index.html"), /property="og:image" content="https:\/\/alberto\.github\.io\/Portfolio\/img\//);
});

test("Final #3: il workflow usa il percorso calcolato da GitHub Pages", () => {
  const wf = readFileSync(".github/workflows/pubblica.yml", "utf8");
  assert.match(wf, /steps\.pages\.outputs\.base_path/);
  assert.match(wf, /steps\.pages\.outputs\.base_url/);
  assert.ok(wf.indexOf("configure-pages") < wf.indexOf("npm run build"));
});

test("i commenti HTML dei contenuti non arrivano nelle pagine pubblicate", async () => {
  const dir = await copiaEsempio();
  const f = join(dir, "progetti", "alfa", "progetto.md");
  const orig = readFileSync(f, "utf8");
  await writeFile(f, `${orig}\n\n<!-- NOTA-PRIVATA-DI-ALBY -->\n`);
  const out = await costruisci({ contenuti: dir });
  assert.ok(!leggi(out, "progetti/alfa/index.html").includes("NOTA-PRIVATA-DI-ALBY"));
  assert.ok(leggi(out, "progetti/alfa/index.html").includes("<html"));
  await rm(dir, { recursive: true });
});
