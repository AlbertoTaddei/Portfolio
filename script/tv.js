// Comportamento "analogico" del sito: monitor che reagiscono alla vicinanza del mouse,
// effetti per categoria, suoni sintetizzati (nessun file audio), sottofondo dell'apertura
// e lettore dello showreel. Tutto è facoltativo: senza JavaScript il sito funziona lo stesso.

const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $$ = (sel, dove = document) => [...dove.querySelectorAll(sel)];
const limita = (v, a, b) => Math.max(a, Math.min(b, v));
const due = (n) => String(n).padStart(2, "0");
const leggi = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const scrivi = (k, v) => { try { localStorage.setItem(k, v); } catch { /* niente */ } };

// Nota di ogni effetto per il suono della cassetta che entra (più acuta = più chiara).
const NOTA = { "found-footage": 392, "fuori-fuoco": 523, pixel: 440, nastro: 330 };


/* 1. Suono --------------------------------------------------------------- */

const suono = { ac: null, uscita: null, rumore: null, acceso: false };

function preparaAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  if (!suono.ac) {
    const ac = (suono.ac = new AC());
    const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    suono.rumore = buf;
    const comp = ac.createDynamicsCompressor();
    comp.connect(ac.destination);
    suono.uscita = ac.createGain();
    suono.uscita.gain.value = 0.55;
    suono.uscita.connect(comp);
  }
  suono.ac.resume?.();
  return true;
}

function fruscio(t, durata, volume, freq, tipo, q = 0.8) {
  const { ac } = suono;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = suono.rumore; f.type = tipo; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(volume, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + durata);
  s.connect(f); f.connect(g); g.connect(suono.uscita); s.start(t, Math.random() * 0.5); s.stop(t + durata + 0.02);
}

function tono(t, f0, f1, durata, volume, tipo, attacco = 0.006) {
  const { ac } = suono;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + durata);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(volume, t + attacco); g.gain.exponentialRampToValueAtTime(0.0001, t + durata);
  o.connect(g); g.connect(suono.uscita); o.start(t); o.stop(t + durata + 0.02);
}

function effetto(nome, nota = 440) {
  if (!suono.ac || !suono.acceso) return;
  const t = suono.ac.currentTime;
  if (nome === "cassetta") {
    // Cassetta VHS nel videoregistratore: sfregamento, colpo, motorino, scatto.
    const b = 70 + (nota - 330) / 8;
    fruscio(t, 0.16, 0.08, 1100, "bandpass", 0.6);
    tono(t + 0.11, b * 1.7, b, 0.16, 0.34, "sine"); fruscio(t + 0.11, 0.09, 0.19, 500, "lowpass", 0.7);
    tono(t + 0.2, 115, 195, 0.34, 0.05, "triangle", 0.14); fruscio(t + 0.2, 0.3, 0.03, 2400, "bandpass", 3);
    fruscio(t + 0.54, 0.02, 0.14, 3200, "highpass", 0.7); tono(t + 0.54, 260, 150, 0.05, 0.12, "triangle");
  } else if (nome === "giu") {
    fruscio(t, 0.02, 0.09, 1800, "bandpass", 1); tono(t, 160, 80, 0.06, 0.12, "sine");
  } else if (nome === "su") {
    fruscio(t, 0.012, 0.04, 2800, "bandpass", 1); tono(t, 210, 150, 0.035, 0.04, "sine");
  } else if (nome === "nastro") {
    fruscio(t + 0.03, 0.24, 0.035, 700, "bandpass", 0.5); tono(t + 0.03, 90, 150, 0.22, 0.018, "triangle", 0.1);
  } else if (nome === "accendi") {
    tono(t, 58, 38, 0.7, 0.2, "sine"); fruscio(t, 0.5, 0.08, 350, "lowpass", 0.7); tono(t + 0.05, 1500, 5200, 0.25, 0.01, "sine", 0.2);
  } else if (nome === "spegni") {
    tono(t, 320, 38, 0.26, 0.08, "triangle"); fruscio(t, 0.06, 0.05, 3000, "highpass", 0.7);
  } else if (nome === "riavvolgi") {
    tono(t, 300, 900, 0.35, 0.02, "sawtooth", 0.05); fruscio(t, 0.35, 0.03, 1600, "bandpass", 2);
  }
}


// Ricerca veloce (avanti/indietro): ronzio continuo del motorino + fruscio che sale o scende.
let ricercaSuono = null;
function suonoRicerca(dir) {
  if (ricercaSuono) { ricercaSuono.ferma(); ricercaSuono = null; }
  if (!dir || !suono.ac || !suono.acceso) return;
  const { ac } = suono, t = ac.currentTime;
  const rum = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  rum.buffer = suono.rumore; rum.loop = true; f.type = "bandpass"; f.Q.value = 1.4;
  f.frequency.setValueAtTime(dir > 0 ? 900 : 1700, t);
  f.frequency.linearRampToValueAtTime(dir > 0 ? 1900 : 800, t + 0.9);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.06, t + 0.08);
  const motore = ac.createOscillator(), mg = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
  motore.type = "sawtooth"; motore.frequency.value = dir > 0 ? 150 : 110;
  mg.gain.value = 0.014; lfo.frequency.value = 17; lg.gain.value = 0.008; lfo.connect(lg); lg.connect(mg.gain);
  rum.connect(f); f.connect(g); g.connect(suono.uscita); motore.connect(mg); mg.connect(suono.uscita);
  rum.start(); motore.start(); lfo.start();
  ricercaSuono = {
    ferma() {
      const u = ac.currentTime;
      g.gain.cancelScheduledValues(u); g.gain.setTargetAtTime(0.0001, u, 0.04); mg.gain.setTargetAtTime(0.0001, u, 0.04);
      for (const n of [rum, motore, lfo]) n.stop(u + 0.25);
    },
  };
}

/* 2. Sottofondo dell'apertura: l'audio del video passa per un "vecchio nastro" ---- */

const sottofondo = { gain: null, video: document.querySelector(".apertura-video"), zitto: false, inizio: 0, nodi: null };

// Ingresso "da nastro che parte": il video rallentato che prende velocità (la nota sale, come una
// cassetta che si avvia) e un filtro risonante che si apre piano, alla synthwave. Allontanandosi
// dall'apertura il suono non si spegne: scende a volume di sottofondo, ovattato e con più chorus.
function collegaSottofondo() {
  const { video } = sottofondo;
  if (!video || sottofondo.gain || !suono.ac) return;
  const ac = suono.ac;
  const sorgente = ac.createMediaElementSource(video);
  const bassi = ac.createBiquadFilter(); bassi.type = "highpass"; bassi.frequency.value = 90;
  const filtro = ac.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = 7000; filtro.Q.value = 0.7;
  // Saturazione morbida, da nastro.
  const c = new Float32Array(256);
  for (let i = 0; i < 256; i++) c[i] = Math.tanh((i / 128 - 1) * 2.2) / Math.tanh(2.2);
  const nastro = ac.createWaveShaper(); nastro.curve = c; nastro.oversample = "2x";
  // Chorus lento: due copie leggermente ritardate che ondeggiano piano (allarga il suono, niente vibrato).
  const secco = ac.createGain(), bagnato = ac.createGain();
  secco.gain.value = 1; bagnato.gain.value = 0.35;
  for (const [ms, freq] of [[14, 0.23], [21, 0.31]]) {
    const d = ac.createDelay(0.05); d.delayTime.value = ms / 1000;
    const lfo = ac.createOscillator(), g = ac.createGain();
    lfo.frequency.value = freq; g.gain.value = 0.0018; lfo.connect(g); g.connect(d.delayTime); lfo.start();
    nastro.connect(d); d.connect(bagnato);
  }
  sottofondo.gain = ac.createGain(); sottofondo.gain.gain.value = 0;
  sorgente.connect(bassi); bassi.connect(filtro); filtro.connect(nastro);
  nastro.connect(secco); secco.connect(sottofondo.gain); bagnato.connect(sottofondo.gain);
  sottofondo.gain.connect(suono.uscita);
  sottofondo.nodi = { filtro, bagnato };
  video.preservesPitch = false; video.mozPreservesPitch = false; video.webkitPreservesPitch = false;
  video.muted = false; // da qui in poi l'audio esce solo dal "nastro"
}

function volumeSottofondo() {
  if (!sottofondo.gain) return;
  const ac = suono.ac, t = ac.currentTime, n = sottofondo.nodi;
  const h = document.querySelector(".apertura");
  const attivo = suono.acceso && !sottofondo.zitto;
  // 1 = apertura tutta a schermo, 0 = scorsa via.
  const v = h ? limita(h.getBoundingClientRect().bottom / (innerHeight * 0.6), 0, 1) : 1;
  const lontano = 1 - v;
  // Ingresso: da 1 a 0 in circa 4 secondi.
  const dopo = t - sottofondo.inizio;
  const ingresso = dopo < 0.3 ? 1 : Math.exp(-(dopo - 0.3) / 1.3);
  const T = 0.12;
  sottofondo.gain.gain.setTargetAtTime(attivo ? 0.2 * (0.2 + 0.8 * v) : 0, t, 0.25);
  // Filtro: all'ingresso parte chiuso e risonante (300 Hz) e si apre; lontano resta ovattato.
  const aperto = 300 * Math.pow(7000 / 300, 1 - ingresso);
  n.filtro.frequency.setTargetAtTime(Math.min(aperto, 7000 - 5600 * lontano), t, T);
  n.filtro.Q.setTargetAtTime(0.7 + 6 * ingresso + 1.5 * lontano, t, T);
  n.bagnato.gain.setTargetAtTime(0.35 + 0.5 * lontano, t, T);
  // Il nastro prende velocità: il video parte più lento (e più grave) e arriva a velocità normale.
  const vel = 1 - 0.2 * ingresso;
  if (sottofondo.video && Math.abs(sottofondo.video.playbackRate - vel) > 0.002) sottofondo.video.playbackRate = ingresso < 0.01 ? 1 : vel;
}


/* 3. Interruttore del suono (ricorda la scelta tra le pagine) ----------- */

const interruttore = document.querySelector(".suono");

function mostraInterruttore() {
  if (!interruttore) return;
  interruttore.setAttribute("aria-pressed", String(suono.acceso));
  interruttore.querySelector(".suono-scritta").textContent = suono.acceso ? interruttore.dataset.acceso : interruttore.dataset.spento;
}

function accendi() {
  if (!preparaAudio()) return;
  suono.acceso = true;
  collegaSottofondo();
  if (sottofondo.gain) {
    // Ogni volta che il suono si accende riparte l'ingresso distorto, e per qualche secondo si aggiorna spesso.
    sottofondo.inizio = suono.ac.currentTime;
    let giri = 0;
    const lento = setInterval(() => { volumeSottofondo(); if (++giri > 110) clearInterval(lento); }, 60);
  }
  effetto("accendi");
  volumeSottofondo();
  mostraInterruttore();
}

function spegni() {
  effetto("spegni");
  suono.acceso = false;
  volumeSottofondo();
  mostraInterruttore();
}

if (interruttore) {
  interruttore.hidden = false;
  interruttore.addEventListener("click", () => {
    if (suono.acceso) spegni(); else accendi();
    scrivi("suono", suono.acceso ? "1" : "0");
  });
  // Il browser permette l'audio solo dopo un gesto: se era acceso, riparte al primo clic.
  if (leggi("suono") === "1") {
    const alPrimoGesto = (e) => { if (!e.target.closest?.(".suono") && !suono.acceso) accendi(); };
    addEventListener("pointerdown", alPrimoGesto, { once: true, capture: true });
    addEventListener("keydown", alPrimoGesto, { once: true, capture: true });
  }
}

const CLIC = ".etichetta,.voce,.tab,.suono,.hit,.riga,.tasto,.torna,.vicini a";
addEventListener("pointerdown", (e) => { if (e.target.closest?.(CLIC)) effetto("giu"); }, { passive: true });
addEventListener("pointerup", (e) => { if (e.target.closest?.(CLIC)) effetto("su"); }, { passive: true });
addEventListener("click", (e) => { if (e.target.closest?.(".tab")) effetto("nastro"); });


/* 4. Monitor: inclinazione verso il mouse e effetto che si dirada avvicinandosi ---- */

let mx = null, my = 0, raf = 0, sopra = null;

function fotogramma() {
  raf = 0;
  volumeSottofondo();
  if (mx === null) return;
  const vh = innerHeight;
  for (const el of $$(".tilt")) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -300 || r.top > vh + 300 || !r.width) continue;
    const ox = Math.max(r.left - mx, 0, mx - r.right), oy = Math.max(r.top - my, 0, my - r.bottom);
    const fuori = Math.hypot(ox, oy);
    const k = Math.max(0, 1 - fuori / (Math.max(r.width, 260) * 1.5));
    const m = parseFloat(el.dataset.m) || 9;
    el.style.setProperty("--ry", (limita((mx - r.left - r.width / 2) / (r.width * 0.9), -1, 1) * m * k).toFixed(2));
    el.style.setProperty("--rx", (-limita((my - r.top - r.height / 2) / (r.height * 0.9), -1, 1) * m * k).toFixed(2));
    // 0 = sopra al monitor (immagine pulita), 1 = lontano (effetto pieno). Comincia a ~0,35 schermi.
    el.style.setProperty("--st", limita(fuori / Math.max(60, r.width * 0.24), 0, 1).toFixed(3));
  }
}
const chiediFotogramma = () => { if (!raf) raf = requestAnimationFrame(fotogramma); };

addEventListener("pointermove", (e) => {
  if (e.pointerType && e.pointerType !== "mouse") return;
  mx = e.clientX; my = e.clientY;
  if (!calmo) chiediFotogramma();
  const h = e.target.closest?.(".hit, .riga") || null;
  if (h !== sopra) {
    sopra = h;
    if (h) {
      const tubo = h.querySelector(".tubo");
      const nome = h.dataset.effetto || (tubo && [...tubo.classList].find((c) => c.startsWith("e-"))?.slice(2));
      effetto("cassetta", NOTA[nome] || 440);
    }
  }
}, { passive: true });
addEventListener("scroll", () => { if (mx !== null && !calmo) chiediFotogramma(); else volumeSottofondo(); }, { passive: true });


/* 5. Animazione dei filtri, data e contatore -------------------------------- */

const ci = (sel) => document.querySelector(sel);
if (!calmo && ci('.tubo[class*="e-"]')) {
  let seme = 1;
  setInterval(() => {
    if (document.hidden) return;
    seme = (seme % 900) + 1;
    for (const el of $$(".xv-t,.xf-t")) el.setAttribute("seed", seme);
    for (const el of $$(".xv-d")) el.setAttribute("scale", (24 + Math.random() * 40).toFixed(0));
    for (const el of $$(".xf-d")) el.setAttribute("scale", (8 + Math.random() * 12).toFixed(0));
    if (seme % 2 === 0) for (const el of $$(".xd-t")) el.setAttribute("seed", seme);
  }, 110);
}

const MESI = ["GEN", "FEB", "MAR", "APR", "MAG", "GIU", "LUG", "AGO", "SET", "OTT", "NOV", "DIC"];
const avvio = Date.now();
function orologio() {
  const d = new Date();
  const dataOra = `${d.getFullYear()}/${due(d.getMonth() + 1)}/${due(d.getDate())} ${due(d.getHours())}:${due(d.getMinutes())}:${due(d.getSeconds())}`;
  for (const el of $$(".data-ora")) el.textContent = dataOra;
  for (const el of $$(".osd-data")) el.textContent = `${d.getDate()} ${MESI[d.getMonth()]} ${d.getFullYear()}`;
  const s = Math.floor((Date.now() - avvio) / 1000);
  for (const el of $$(".contatore")) el.textContent = `0:${due(Math.floor(s / 60) % 60)}:${due(s % 60)}`;
}
orologio();
setInterval(orologio, 1000);

// Piè di pagina: una frase "da Televideo" a caso (si cambiano in contenuti/testi.json → piedeFrasi).
const frase = ci(".piede-frase");
if (frase?.dataset.frasi) {
  const frasi = frase.dataset.frasi.split("|").filter(Boolean);
  frase.textContent = frasi[Math.floor(Math.random() * frasi.length)];
}

// Con "riduci movimento" il video dell'apertura resta fermo sul primo fotogramma.
if (calmo && sottofondo.video) { sottofondo.video.removeAttribute("autoplay"); sottofondo.video.pause(); }

// Pulsante Pausa dell'apertura: ferma video e disturbi (chi vuole leggere senza movimento).
const pausaApertura = document.querySelector(".apertura-pausa");
function segnaPausa(ferma) {
  sottofondo.fermo = ferma;
  pausaApertura.setAttribute("aria-pressed", String(ferma));
  pausaApertura.textContent = ferma ? pausaApertura.dataset.riprendi : pausaApertura.dataset.pausa;
  document.querySelector(".apertura")?.classList.toggle("apertura--ferma", ferma);
}
if (pausaApertura && sottofondo.video) {
  if (calmo) segnaPausa(true);
  pausaApertura.addEventListener("click", () => {
    const ferma = !sottofondo.fermo;
    segnaPausa(ferma);
    if (ferma) sottofondo.video.pause(); else sottofondo.video.play().catch(() => {});
  });
}


/* 6. Showreel: videoregistratore a tutto schermo --------------------------- */

const vcr = document.getElementById("showreel");
if (vcr && typeof vcr.showModal === "function") {
  const video = vcr.querySelector(".vcr-video");
  const stato = vcr.querySelector(".vcr-stato");
  const tempo = vcr.querySelector(".vcr-tempo");
  const tubo = vcr.querySelector(".vcr-tubo");
  let ricerca = 0;
  const scritta = (s) => { stato.textContent = s; };
  const salto = () => { tubo.classList.remove("vcr--salto"); void tubo.offsetWidth; tubo.classList.add("vcr--salto"); };

  // Rumore per le bande: una piccola texture disegnata una volta sola (niente filtri SVG animati).
  if (!vcr.style.getPropertyValue("--rumore")) {
    const c = document.createElement("canvas");
    c.width = c.height = 96;
    const x = c.getContext("2d"), d = x.createImageData(96, 96);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() < .5 ? 255 : 40 + Math.random() * 120; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0);
    vcr.style.setProperty("--rumore", `url(${c.toDataURL()})`);
  }

  const apri = () => {
    if (vcr.open) return;
    vcr.showModal();
    effetto("cassetta", 392);
    sottofondo.zitto = true; volumeSottofondo();
    sottofondo.video?.pause();
    scritta("► PLAY");
    salto();
    video.play().catch(() => scritta("❚❚ PAUSA"));
    if (location.hash !== "#showreel") history.replaceState(null, "", "#showreel");
  };
  const chiudi = () => { if (vcr.open) vcr.close(); };

  vcr.addEventListener("close", () => {
    video.pause();
    effetto("spegni");
    sottofondo.zitto = false; volumeSottofondo();
    if (!calmo && !sottofondo.fermo) sottofondo.video?.play().catch(() => {});
    if (location.hash === "#showreel") history.replaceState(null, "", location.pathname + location.search);
  });
  // Clic fuori dal lettore (sullo sfondo scuro) = chiudi.
  vcr.addEventListener("click", (e) => { if (e.target === vcr) chiudi(); });

  for (const a of $$("[data-showreel]")) a.addEventListener("click", (e) => { e.preventDefault(); apri(); });
  if (location.hash === "#showreel") addEventListener("load", apri, { once: true });

  video.addEventListener("play", () => { if (!ricerca) scritta("► PLAY"); });
  video.addEventListener("pause", () => { if (!video.ended && !ricerca) scritta("❚❚ PAUSA"); });
  video.addEventListener("ended", () => { scritta("■ FINE"); });
  video.addEventListener("timeupdate", () => {
    const s = Math.floor(video.currentTime);
    tempo.textContent = `0:${due(Math.floor(s / 60))}:${due(s % 60)}`;
  });

  // Avanti/indietro veloce come su un vero videoregistratore: si preme il tasto e il nastro corre
  // (con le bande di disturbo e il rumore del motorino) finché non si preme di nuovo o si preme Play.
  const VELOCITA = 4;
  let giro = 0;
  const tastiRicerca = $$("[data-vcr='indietro'],[data-vcr='avanti']", vcr);
  const fermaRicerca = (riprendi) => {
    if (!ricerca) return;
    ricerca = 0;
    clearInterval(giro);
    video.playbackRate = 1; video.muted = false;
    tubo.classList.remove("vcr--ricerca", "vcr--avanti", "vcr--indietro");
    for (const t of tastiRicerca) t.setAttribute("aria-pressed", "false");
    suonoRicerca(0);
    if (riprendi) video.play().catch(() => {});
    scritta(riprendi ? "► PLAY" : "❚❚ PAUSA");
  };
  const avviaRicerca = (dir) => {
    fermaRicerca(false);
    ricerca = dir;
    tubo.classList.add("vcr--ricerca", dir > 0 ? "vcr--avanti" : "vcr--indietro");
    for (const t of tastiRicerca) t.setAttribute("aria-pressed", String((t.dataset.vcr === "avanti") === (dir > 0)));
    scritta(dir > 0 ? "►► AVANTI" : "◄◄ INDIETRO");
    video.muted = true;
    suonoRicerca(dir);
    if (dir > 0) { video.playbackRate = VELOCITA; video.play().catch(() => {}); }
    else {
      video.pause();
      giro = setInterval(() => {
        video.currentTime = Math.max(0, video.currentTime - VELOCITA * 0.12);
        if (video.currentTime <= 0) fermaRicerca(true);
      }, 120);
    }
  };
  video.addEventListener("ended", () => { if (ricerca) fermaRicerca(false); });
  vcr.addEventListener("close", () => fermaRicerca(false));

  vcr.querySelector(".vcr-tasti").addEventListener("click", (e) => {
    const tasto = e.target.closest("[data-vcr]");
    if (!tasto) return;
    const azione = tasto.dataset.vcr;
    if (azione === "esci") return chiudi();
    if (azione === "play") {
      if (ricerca) return fermaRicerca(true);
      if (video.paused) video.play(); else video.pause();
      return;
    }
    const dir = azione === "avanti" ? 1 : -1;
    if (ricerca === dir) fermaRicerca(true); else avviaRicerca(dir);
  });
}
