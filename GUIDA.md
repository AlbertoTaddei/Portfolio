# Guida al tuo portfolio

Questa guida spiega come aggiornare il sito da solo, senza toccare il codice.
In breve: **modifichi i file nella cartella `contenuti/`, li carichi su GitHub e il sito si aggiorna da solo in un paio di minuti.**

---

## 1. Com'è fatta la cartella

```
Portfolio/
  contenuti/               ← QUI lavori tu
    impostazioni.json      ← nome, email, LinkedIn, curriculum, categorie e colori
    testi.json             ← le scritte fisse del sito ("Tutti i progetti", "← Precedente"…)
    about.md               ← la pagina About
    progetti/              ← una cartella per ogni progetto
      _modello/            ← modello da copiare (non compare nel sito)
  stile/stile.css          ← l'aspetto del sito (colori, misure, font)
  modelli/                 ← l'HTML delle pagine: di solito non serve toccarlo
  strumenti/, test/, script/  ← il "motore": non toccare
  GUIDA.md                 ← questa guida
```

Puoi aprire e modificare i file con qualsiasi editor di testo. Il Blocco note va bene; [Visual Studio Code](https://code.visualstudio.com/) è più comodo perché colora il testo.

> **Il formato `.md` (Markdown)** è testo normale con poche regole: una riga vuota separa i paragrafi, `## ` all'inizio della riga crea un titoletto, `**parola**` mette in grassetto.

---

## 2. Aggiungere un progetto

1. Dentro `contenuti/progetti/` **copia** la cartella `_modello`.
2. **Rinomina** la copia con un nome breve: solo lettere minuscole, numeri e trattini, senza spazi né accenti. Esempio: `corto-notturno`. Questo nome diventa l'indirizzo della pagina (`…/progetti/corto-notturno/`).
3. Metti nella cartella la **copertina** e le altre **immagini** (jpg, png o webp). Puoi usarle grandi come escono dal programma: il sito le ridimensiona da solo.
4. Apri `progetto.md` e compila l'intestazione, cioè la parte tra le due righe `---`:

| Campo | Obbligatorio | Cosa scrivere |
|---|---|---|
| `titolo` | sì | il titolo del progetto |
| `categoria` | sì | `Film Making`, `Renders`, `Videogames`, `Tech Art & VFX` oppure `Others` (scritte esattamente così) |
| `anno` | sì | 4 cifre, es. `2025` |
| `copertina` | sì | il nome del file, es. `copertina.jpg` |
| `intro` | no | una o due righe che compaiono sotto il titolo. Se la togli, il sito usa il primo paragrafo del testo |
| `evidenza` | no | `sì` = casella grande in cima alla home |
| `ordine` | no | un numero: i progetti con il numero più basso vengono prima |
| `software` | no | separati da virgole: `Blender, DaVinci Resolve` |
| `crediti` | no | testo libero: `Regia — Alberto · Fotografia — Nome` |
| `ruolo` | no | cosa hai fatto tu, es. `Regia · Montaggio`: compare nella home sotto i progetti in evidenza e nella scheda |
| `contesto` | no | es. il corso o l'università |
| `breve` | no | `sì` = scheda breve: copertina e intro affiancate, poche righe sotto. Per i progetti minori |
| `bozza` | no | `sì` = il progetto resta nascosto finché non è pronto |

   Le righe che iniziano con `#` sono solo note: puoi cancellarle.

5. Sotto la seconda riga `---` scrivi il **testo** del progetto (vedi la sezione 4).
6. Controlla il sito sul PC (sezione 6), poi pubblica (sezione 7).

**Esempio completo:**

```
---
titolo: Corto notturno
categoria: Film Making
anno: 2025
evidenza: sì
copertina: copertina.jpg
intro: Un cortometraggio girato in una notte, solo con luci pratiche.
software: Blender, DaVinci Resolve
crediti: Regia — Alberto · Fotografia — Giulia
contesto: Corso di regia, Università di …
---
https://www.youtube.com/watch?v=XXXXXXXXXXX

## L'idea

Qui racconti da dove sei partito.

![Lo storyboard della scena 2](storyboard.jpg)

## Il processo

Come l'hai fatto.
```

---

## 3. Modificare, nascondere o mettere in evidenza

- **Modificare:** apri il `progetto.md` e cambia quello che vuoi.
- **Nascondere** senza cancellare: aggiungi `bozza: sì`.
- **Cancellare:** elimina la cartella del progetto.
- **In evidenza:** `evidenza: sì` (casella grande); `evidenza: no` per toglierla. Conviene averne 2 o 3.
- **Ordine:** di base vengono prima quelli in evidenza, poi dal più recente. Per decidere tu, aggiungi `ordine: 1`, `ordine: 2`… Lo stesso ordine vale per i link "Precedente / Successivo".
- **I 3 progetti `[ESEMPIO]`** servono solo a vedere com'è il sito: quando hai messo i tuoi, cancella le cartelle `esempio-cortometraggio`, `esempio-render` ed `esempio-videogioco`.

---

## 4. Il testo del progetto: tre tipi di blocco

Scrivi i blocchi nell'ordine in cui vuoi vederli, separati da una riga vuota.

**Testo:** paragrafi normali. Per un titoletto: `## Titolo` (o `### Titolo più piccolo`).

**Immagine con didascalia:**

```
![Didascalia che compare sotto l'immagine](nome-file.jpg)
```

Il nome del file deve essere uguale a quello nella cartella, maiuscole comprese. Se le parentesi quadre sono vuote, `![](nome-file.jpg)`, l'immagine compare senza didascalia.

**Video YouTube:** incolla il link **da solo su una riga**, con una riga vuota prima e dopo:

```
https://www.youtube.com/watch?v=XXXXXXXXXXX
```

Funzionano anche i link `youtu.be/…` e `youtube.com/shorts/…`. Per far partire il video da un certo punto, usa il link "condividi dal minuto…" di YouTube (`?t=90`). Un link YouTube dentro una frase resta un normale link.

---

## 5. About, contatti, categorie, scritte

- **About:** `contenuti/about.md`. In alto `sottotitolo`, `frase` (la frase in grande), `software` e `foto` (il nome di un'immagine messa in `contenuti/`, oppure vuoto se non vuoi la foto). Sotto, il testo di presentazione.
- **Nome, email, LinkedIn, curriculum:** `contenuti/impostazioni.json`. Il curriculum è un link (per esempio a Google Drive) che si apre in una nuova scheda: il sito non fa scaricare niente. Se lasci `"linkedin": ""` o `"curriculum": ""`, quel link sparisce.
- **Categorie e colori:** sempre in `impostazioni.json`, nella lista `categorie`. L'ordine della lista è l'ordine dei bottoni del filtro. Se rinomini una categoria, aggiorna anche i progetti che la usano.
- **Scritte fisse** ("Tutti i progetti", "← Precedente", il messaggio della pagina che non esiste…): `contenuti/testi.json`.
- **Cursore:** i disegni sono in `stile/cursore/` (`freccia.svg` normale, `freccia-link.svg` sopra le cose cliccabili). Puoi sostituirli con altri `.svg` o `.png` con lo stesso nome, al massimo 32×32 pixel. Se la punta del nuovo disegno non è in alto a sinistra, cambia i due numeri accanto a `--cursore` e `--cursore-link` all'inizio di `stile/stile.css`: sono la posizione in pixel del punto che clicca.

> Nei file `.json` fai attenzione alle **virgolette** e alle **virgole** tra una riga e l'altra (l'ultima riga di un elenco non ha la virgola). Se sbagli, il sito te lo dice (sezione 8).

---

## 6. Vedere il sito sul PC prima di pubblicarlo (facoltativo)

**Una volta sola:**
1. Installa [Node.js](https://nodejs.org/) (versione "LTS").
2. Apri un terminale nella cartella `Portfolio`. In Esplora file: clic destro nella cartella → "Apri nel terminale".
3. Scrivi `npm install` e premi Invio.

**Ogni volta:**
1. Nel terminale scrivi `npm start`.
2. Apri nel browser l'indirizzo che compare (di solito `http://localhost:8080`).
3. Il sito si aggiorna da solo quando salvi un file. Per fermarlo: `Ctrl + C` nel terminale.

---

## 7. Pubblicare

Il sito vive su **GitHub Pages**: ogni volta che carichi le modifiche sul ramo `main`, GitHub controlla i contenuti, costruisce il sito e lo pubblica.

**La prima volta:**
1. Crea un repository su GitHub e caricaci la cartella `Portfolio` (con [GitHub Desktop](https://desktop.github.com/): *File → Add local repository*, poi *Publish repository*).
2. Su github.com, nel repository: **Settings → Pages → Source: GitHub Actions**.
   Il primo tentativo di pubblicazione, partito prima di questa impostazione, fallisce: vai in **Actions**, apri il tentativo e premi **Re-run all jobs**.
3. Indirizzo del sito: `https://<tuo-utente>.github.io/<nome-repository>/`. Se chiami il repository `<tuo-utente>.github.io`, l'indirizzo è direttamente `https://<tuo-utente>.github.io/`.

**Ogni volta (con GitHub Desktop):**
1. Scrivi due parole su cosa hai cambiato (in basso a sinistra) → **Commit to main**.
2. **Push origin**.
3. Su github.com, scheda **Actions**: dopo un paio di minuti compare una spunta verde ✓. Il sito è aggiornato.

**Google e anteprime social**: il sito crea da solo `sitemap.xml` (l'elenco delle pagine), l'indirizzo canonico e l'immagine di anteprima per LinkedIn e WhatsApp (la copertina del progetto o, per la home, `apertura.jpg`). Per farti trovare prima su Google: [Search Console](https://search.google.com/search-console) → aggiungi l'indirizzo del sito → *Sitemap* → scrivi `sitemap.xml`.

**Dominio personalizzato** (es. `albertonome.it`): compralo da un registrar, poi su GitHub **Settings → Pages → Custom domain** e segui le istruzioni per i record DNS. Non serve nessun file `CNAME`: il dominio si imposta solo lì. Dopo averlo impostato, ripubblica (Actions → Re-run all jobs): il sito si adatta da solo al nuovo indirizzo.

---

## 8. Se qualcosa va storto

Se c'è un errore nei contenuti, il sito **non** si rompe: la costruzione si ferma e online resta la versione precedente.

- **Sul PC:** il messaggio compare nel terminale.
- **Su GitHub:** scheda **Actions**, X rossa → clicca sul tentativo fallito → apri il passaggio in rosso.

Il messaggio dice **quale file** correggere e **cosa** non va. I più comuni:

| Messaggio | Cosa fare |
|---|---|
| `manca "titolo"` (o `categoria`, `anno`, `copertina`) | aggiungi il campo nell'intestazione |
| `categoria "Render" non esiste. Valori possibili: …` | scrivi la categoria esattamente come nella lista |
| `anno "…" non valido` | scrivi 4 cifre |
| `immagine "02.jpg" non trovata` | controlla che il file sia nella cartella e che il nome sia identico, maiuscole ed estensione comprese (`.JPG` ≠ `.jpg`) |
| `nome della cartella non valido … Rinominala in "…"` | rinomina la cartella come suggerito |
| `errore di formato nell'intestazione (riga N)` | alla riga indicata c'è una virgoletta non chiusa o un rientro sbagliato |
| `impostazioni.json: JSON non valido` / `testi.json: JSON non valido` | manca o avanza una virgola o una virgoletta |

Gli **avvisi** (`Avviso: …`) non bloccano niente: ti segnalano possibili errori di battitura (un campo scritto male, un'intro troppo lunga).

---

## 9. Controlli prima di pubblicare (quando cambi molte cose)

- [ ] La home si vede bene sul telefono, su un tablet e sul computer: nel browser `F12` → icona del telefono, prova 360, 800 e 1440 px di larghezza.
- [ ] I bottoni del filtro funzionano e "Tutti" mostra tutto.
- [ ] Con il tasto **Tab** si arriva a ogni link e bottone, e si vede dove si è.
- [ ] Un progetto con video: il video parte.
- [ ] Un indirizzo inventato (es. `/pagina-che-non-esiste`) mostra la pagina "Questa pagina non esiste."

---

## 10. Per le prossime versioni (strati 2–4)

- **Aspetto:** tutto in `stile/stile.css`. Le variabili all'inizio del file (`--sfondo`, `--testo`…) cambiano colori e misure in tutto il sito.
- **Struttura delle pagine:** in `modelli/` (`index.njk` = home, `progetto.njk`, `about.njk`, `404.njk`, `_base/base.njk` = parti comuni).
- **Filtro:** `script/filtro.js`.
- Prima di pubblicare modifiche al codice: `npm test` (devono passare tutti i test).

---

## 11. Showreel, video di apertura ed effetti dei monitor

**Showreel e video di apertura** stanno in `contenuti/media/` e si impostano in `impostazioni.json`:

```
"showreel": { "video": "media/showreel.mp4", "immagine": "media/showreel.jpg", "durata": "1:39" },
"apertura": { "video": "media/apertura.mp4", "immagine": "media/apertura.jpg" }
```

- Lo showreel si apre a tutto schermo dal bottone in apertura e dalla voce **► Showreel** del menu; l'indirizzo `…/#showreel` lo apre direttamente (comodo da mandare).
- Il video di apertura è un loop breve e leggero (10–15 secondi, 960 px, pochi MB). Il suo audio si sente solo con **Suono acceso**, passato attraverso un "vecchio nastro".
- Si pubblicano solo i video che il sito usa: con `"attivo": false` lo showreel resta sul tuo PC ma non va online (ora sono 20 MB risparmiati). Per un video lungo conviene comunque YouTube o Vimeo.
- Sull'apertura c'è il pulsante **❚❚ Pausa**, che ferma video e disturbi (serve per l'accessibilità). Le sue scritte sono `pausaApertura` e `riprendiApertura` in `testi.json`.
- Per cambiarli basta sostituire i file con lo stesso nome. Usa MP4 H.264 (non HEVC/H.265: Firefox e molti browser non lo riproducono). Se togli `showreel` o `apertura` dal file, il sito li nasconde da solo.
- **Interruttori** (in `impostazioni.json`): `"attivo": false` dentro `showreel` nasconde lo showreel (bottone, menu e lettore) senza cancellare niente; `"versioneCompatta": false` toglie la pagina compatta e i suoi link. Per riaccenderli scrivi `true`.

**Effetto dei monitor**: ogni categoria in `impostazioni.json` ha un `"effetto"`. L'effetto è pieno da lontano, si dirada quando il mouse si avvicina e sparisce sopra il monitor.

| Effetto | Com'è |
|---|---|
| `found-footage` | bianco e nero, frange rosso/blu, graffi verticali, data e ora in basso |
| `pixel` | pixel a scalini che diventano nitidi |
| `fuori-fuoco` | sfocato con i colori sdoppiati |
| `nastro` | nastro consumato: strappi laterali e trattini bianchi |

**Versione compatta** (`/compatta/`, link "▣ Versione compatta" nel menu e in apertura): indice del Televideo, anteprima su un televisore e telecomando con i filtri. Si aggiorna da sola con i progetti: non c'è niente da modificare a mano. Si spegne con `"versioneCompatta": false` in `impostazioni.json`. Le sue scritte (titolo, frase, aiuto) sono in `testi.json` e iniziano con `compatta…`.

**Piè di pagina**: a ogni visita compare una frase a caso "da Televideo", presa dall'elenco `piedeFrasi` in `contenuti/testi.json`. Per aggiungerne una scrivila tra virgolette, separata dalle altre da una virgola:

```
"piedeFrasi": [
  "Sottotitoli a pagina 777",
  "La tua nuova frase"
]
```

Email, LinkedIn e curriculum stanno solo nella sezione Contatti (`impostazioni.json`), per non ripeterli.


**Home, griglia "Tutti i progetti":** dopo i progetti in evidenza c'è il filtro per categoria e la griglia con *tutti* i progetti (anche quelli in evidenza). Sotto ogni casella compaiono categoria, anno e, se c'è, il `ruolo` del progetto (una riga; se è lungo viene tagliato con "…").

**Condensa sulla foto "Chi sono":** la foto parte appannata e si pulisce passando il mouse (o il dito, in orizzontale); la condensa torna piano. Lo script è `script/condensa.js`, la scritta "Pulisci il vetro" è `condensaAiuto` in `testi.json`. Con "riduci movimento" attivo nel sistema l'effetto non parte e la foto resta nitida.

**Magnete sui monitor:** passando il mouse su un monitor o su una copertina, attorno al cursore i colori si separano in rosso/verde/blu e tornano insieme quando ti fermi. Solo con il mouse (non su touch) e non con "riduci movimento". Script: `script/magnete.js`; stile: `.magnete` in `stile.css`. Per toglierlo basta cancellare la riga di `magnete.js` in `modelli/_base/base.njk`.

**Magnete su tutto:** il magnete (`script/magnete.js`) funziona sui monitor e su ogni testo o immagine che il mouse tocca: attorno al cursore compaiono due copie rossa e azzurra che si separano con la velocità e tornano unite quando ti fermi. Solo con il mouse (non su touch) e non con "riduci movimento". Per toglierlo cancella la riga `magnete.js` in `modelli/_base/base.njk`.
Le *celle da Televideo* (blocchi di testo che diventano colore pieno al passaggio) sono **messe da parte**: il codice c'è ancora in `stile.css`, ma spento (per riaccenderle cambia `(min-width: 99999px)` in `(hover: hover)` nella sezione "Magnete sul testo e celle").

**Guida alla navigazione** (`script/guida.js`, tutto automatico):
- *Contanastro*: la riga gialla sotto la barra in alto si allunga mentre scorri la pagina.
- *Menu*: nella home si accende la voce della sezione che stai guardando (Progetti, Chi sono, Contatti).
- *Numeri di pagina da Televideo*: digitando tre cifre sulla tastiera si va a quella pagina (100 home, 200 chi sono, 300 contatti, 101… i progetti nell'ordine della home). I numeri si aggiornano da soli; il suggerimento nel piè di pagina è `piedeAiuto` in `testi.json`.
- *Pagina progetto*: sotto la copertina compare l'indice delle sezioni (se nel testo ci sono almeno tre titoli `##`); in fondo c'è "A seguire" con il progetto successivo, e con le frecce ← → della tastiera si cambia progetto.
- *Contatti*: il tasto "Copia indirizzo" copia l'email negli appunti.
- *Cambio pagina*: lo schermo si chiude in una riga e si riaccende (solo nei browser che lo supportano; regola `@view-transition` in `stile.css`).

**Suoni (con "Suono acceso"):** all'ingresso il sottofondo del video di apertura "parte come un nastro": il video è un po' più lento e grave e prende velocità, mentre un filtro risonante si apre piano (stile synthwave). Scorrendo via dall'apertura non si spegne: scende a volume di sottofondo, ovattato e con più chorus. Le card dei progetti, al passaggio, fanno il suono della cassetta. Tutto in `script/tv.js` (`collegaSottofondo`, `volumeSottofondo`, `effetto`).

**Torcia sul vetro:** attorno al cursore le righe di scansione si accendono appena e compare un leggero bagliore verde (`script/torcia.js`, stile `.torcia` in `stile.css`). Per renderla più o meno forte cambia i valori di opacità (`.16` righe, `.07` bagliore) in `.torcia`; per toglierla cancella la riga `torcia.js` in `modelli/_base/base.njk`. Solo con il mouse e non con "riduci movimento".
