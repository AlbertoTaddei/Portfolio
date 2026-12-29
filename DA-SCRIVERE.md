# Frasi da scrivere o sostituire

Ogni voce dice **quale file aprire** e **cosa fare**. Nei file, i punti da completare sono segnati
con `DA COMPLETARE`: cerca questa parola (Ctrl+F) e scrivi al suo posto.
Le note `<!-- … -->` e le righe che iniziano con `#` non si vedono sul sito: cancellale quando hai scritto il testo.

Regola generale: scrivi come parleresti a un collega. Un fatto concreto (una scelta, un errore,
un numero) vale più di tre aggettivi. Evita le liste di tre cose e i trattini lunghi `—`.

**Dove si vede cosa:** nelle immagini in [`docs/guida-testi/`](docs/guida-testi/) ogni riquadro rosa dice
in quale file e in quale campo si cambia quel testo. ★ = da completare o riscrivere.

| Immagine | Pagina |
|---|---|
| [1-home-apertura](docs/guida-testi/1-home-apertura.jpg) | Home, prima schermata |
| [2-home-progetti](docs/guida-testi/2-home-progetti.jpg) | Home, progetti in evidenza |
| [3-home-chi-sono-contatti](docs/guida-testi/3-home-chi-sono-contatti.jpg) | Home, "Chi sono" |
| [4-progetto-lungo-kima](docs/guida-testi/4-progetto-lungo-kima.jpg) | Pagina progetto lunga |
| [5-progetto-breve-vhs](docs/guida-testi/5-progetto-breve-vhs.jpg) | Scheda breve (`breve: sì`) |

I nomi dei file sono abbreviati: `testi.json`, `impostazioni.json` e `about.md` stanno in `contenuti/`;
`progetto.md` sta in `contenuti/progetti/<nome-progetto>/`.

---

## 1. Frasi della home e di "Chi sono" (le più viste)

| File | Dove | Cosa fare |
|---|---|---|
| `contenuti/testi.json` | `"aperturaTesto"` | È la frase grande della home. Ora: *"…storytelling, worldbuilding e game design sono il filo che li tiene insieme"*: suona generica. Scrivi cosa fai, in concreto: es. "Scrivo storie e poi costruisco i mondi in cui succedono: in Blender, in Unity o su carta." |
| `contenuti/about.md` | `frase:` | Ora: *"Risolvo problemi: è quello che mi piace fare."*: è un motto da CV. Meglio una frase solo tua, anche ironica. |
| `contenuti/about.md` | testo sotto `---` | Il secondo paragrafo ripete la frase della home: cambialo o toglilo. Al posto del `DA COMPLETARE` scrivi cosa cerchi (tirocinio, collaborazioni, lavori su commissione) e da quando. |
| `contenuti/about.md` | `foto:` | Fatto: `foto.jpg`. Per cambiarla sostituisci `contenuti/foto.jpg` con un file con lo stesso nome. |

## 2. Progetti da completare

Le pagine con `breve: sì` sono **schede brevi**: bastano una o due righe e un'immagine.

| Cartella in `contenuti/progetti/` | Formato | Cosa manca |
|---|---|---|
| `la-voie-en-rouge` | lungo (in evidenza) | ~~Di cosa parla il corto~~ (fatto); come è nata la sceneggiatura; i crediti (regia, fotografia, montaggio, cast); una copertina vera |
| `fenice-citoplasmatica` | breve | Un esempio concreto di enigma; il resto del gruppo nei crediti; una copertina vera. Controlla anche che i 3 link dei materiali siano condivisi con "Chiunque abbia il link" |
| `ricordo-in-vhs` | breve | Una riga su cosa vedeva il visitatore; il resto del gruppo; una copertina vera |
| `serious-game-campeggio` | breve | Una riga su una meccanica e a che punto è; il resto del gruppo; una copertina vera (anche uno screenshot da Unity) |
| `stanza-del-viaggiatore` | breve | I render della moto e della spada; il resto del gruppo |
| `narrativa` | breve | Una copertina vera |
| Kima, Luna, Trash it up, Suono in Blender, Mademoiselle Lenormand | lungo | Il link Canva `/view`: vedi [LINK-DA-CARICARE.md](LINK-DA-CARICARE.md) |
| `videogioco-post-mortem` (Kima) | lungo | Controlla che le sezioni "Il movimento" e "Il level design" (prese dal pitch *Ray Runaway*) corrispondano al gioco finito |

**Copertine segnaposto** (rettangolo colorato con il titolo): `la-voie-en-rouge`, `fenice-citoplasmatica`,
`ricordo-in-vhs`, `serious-game-campeggio`, `narrativa`. Sostituisci il file `copertina.jpg` con un fotogramma o un'immagine vera, con lo stesso nome.

## 2b. Nuovi progetti Tech Art & VFX (nascosti finché non li pubblichi)

Sono quattro bozze con `bozza: sì`, quindi **non compaiono sul sito**. Per pubblicarne una: completa i punti `DA COMPLETARE`
e cancella la riga `bozza: sì`. La nuova categoria **Tech Art & VFX** compare nel filtro solo quando c'è almeno un progetto pubblicato.

| Cartella | Cosa c'è già | Cosa manca |
|---|---|---|
| `unreal-worldbuilding` | Il processo dall'Assignment 1 (terreno, materiali, vegetazione, vita, luce, set dressing) | Controlla il ruolo, screenshot (concept b/n e risultato), video "Tech Overview" |
| `ronin-motion-capture` | Stile, personaggi, animazione, cinematica e VFX (dagli Assignment 2 e 5) | Se hai indossato tu la tuta, video finale, screenshot |
| `gaussian-splatting` | Scheda breve: lavoro di Simone, tu alle riprese | Screenshot dello splat, link al video; valuta se tenerla |
| `vfx-fanny` | Solo il tuo ruolo (supervisor VFX sul set, Unreal) | Trama, gruppo, cosa hai fatto, prima/dopo, video finale |

Le copertine sono segnaposto viola: sostituisci `copertina.jpg` con un fotogramma vero.

**Nota:** i commenti `<!-- ... -->` nei file dei progetti non finiscono più nelle pagine pubblicate (prima restavano nel codice sorgente).

---|---|---|
| `gaussian-splatting` | Cos'è la tecnica, la proposta al Comune di Venaria (dal documento di proposta) | Com'è andata davvero, il tuo ruolo, software, immagini, link al video |
| `ronin-motion-capture` | La scena (dalla sceneggiatura) | Chi l'ha scritta, come l'avete realizzata, il tuo ruolo, un video |
| `vfx-fanny` | La struttura e l'elenco di cosa c'è su Drive | Tutto il testo: trama, cosa hai fatto tu, prima/dopo, crediti |

Le tre copertine sono segnaposto viola: sostituisci `copertina.jpg` con un fotogramma vero.

---

## 3. Intro dei progetti (campo `intro:` in ogni `progetto.md`)

Quasi tutte finiscono con *"Ho curato…"* / *"Mi sono occupato di…"*: il ruolo compare già nel riquadro "Ruolo",
quindi puoi toglierlo dall'intro e usare quello spazio per un dettaglio che incuriosisce.

## 4. Titoli con il trattino lungo

`Fenice Citoplasmatica — ARG`, `Un ricordo in VHS — quartiere Aurora`, `Trash it up! — riciclare giocando`,
`Simulazioni acustiche in Blender — AuVi a confronto con Odeon`: tieni solo il nome
(es. `Fenice Citoplasmatica`) e sposta il resto nell'intro.
