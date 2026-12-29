// Sviluppo AI — app di studio personale.
// Per ora: solo la prima lezione del Livello 1, da provare.
// Il resto del percorso si costruisce dopo l'ok di Gianmarco.
const STATE_KEY = "sviluppo-ai-app-v1";
let state = loadState();
let step = 0;
let answered = {};      // esercizio -> true se risposto giusto al primo colpo
let stepDone = false;   // il passo corrente permette di continuare
let touched = false;    // interazione obbligatoria del passo 2
let eta = 30;
let order = shuffledOrder();
let singleExercise = null;  // id esercizio in ripasso singolo, o null

function shuffledOrder() {
  // Permutazione casuale delle 3 righe, mai già in ordine.
  let a;
  do {
    a = [0, 1, 2];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
  } while (a.join(",") === "0,1,2");
  return a;
}
function shuffleChildren(container) {
  const items = [...container.children];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  items.forEach(el => container.appendChild(el));
}
const ORDER_LINES = ["punti = 0", "punti = punti + 10", "print(punti)"];

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "{}");
    return { completed: !!raw.completed, errors: raw.errors || {}, best: raw.best || 0,
             xp: raw.xp || 0, streak: raw.streak || 0, lastDay: raw.lastDay || null,
             dailyXp: raw.dailyXp || 0, dailyDay: raw.dailyDay || null,
             soundOn: raw.soundOn !== false, resume: raw.resume || null };
  } catch (e) { return { completed: false, errors: {}, best: 0, xp: 0, streak: 0, lastDay: null, dailyXp: 0, dailyDay: null, soundOn: true, resume: null }; }
}
function saveState() { localStorage.setItem(STATE_KEY, JSON.stringify(state)); }
function todayKey(offsetDays) {
  const d = new Date(); d.setDate(d.getDate() + (offsetDays || 0));
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function addXp(points) {
  state.xp += points;
  if (state.dailyDay !== todayKey()) { state.dailyDay = todayKey(); state.dailyXp = 0; }
  state.dailyXp += points;
  if (state.lastDay !== todayKey()) {
    state.streak = state.lastDay === todayKey(-1) ? state.streak + 1 : 1;
    state.lastDay = todayKey();
  }
  saveState();
}
let audioCtx = null;
function playTone(freq, ms) {
  if (!state.soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.frequency.value = freq; o.type = "sine";
    g.gain.setValueAtTime(0.12, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + ms / 1000);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + ms / 1000);
  } catch (e) { /* audio non disponibile: pazienza */ }
}
const PRAISE = ["Ottimo lavoro! 💪", "Esatto, continua così!", "Bravissimo, un passo alla volta!", "Perfetto! Il robot è fiero di te 🤖"];
const $ = id => document.getElementById(id);

function show(screen) {
  ["home", "lesson", "done"].forEach(s => $("screen-" + s).hidden = s !== screen);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  $("xpCount").textContent = state.xp;
  $("streakCount").textContent = state.streak;
  $("dailyCount").textContent = (state.dailyDay === todayKey() ? state.dailyXp : 0) + "/50";
  $("mascotBubble").textContent = state.completed
    ? "Lezione 1 fatta al 100%! Conta il livello di apprendimento, non il tempo 🔥"
    : "Ciao! Conta capire bene, non fare in fretta: prenditi tutto il tempo che ti serve.";
  $("progressPercent").textContent = state.completed ? "Lezione 1 · 100%" : "Inizio";
  $("progressBar").style.width = state.completed ? "100%" : "0%";
  $("progressText").textContent = state.completed
    ? "Lezione 1 completata al 100%, ripasso finale incluso. Il Livello 1 è appena iniziato: i livelli successivi restano chiusi finché non superi il test di livello al 100%."
    : "Nessuna lezione completata, per ora. Nessun limite di tempo: vai con calma.";
  $("startLesson").textContent = state.resume ? "Riprendi la lezione"
    : state.completed ? "Rifai la lezione 1" : "Inizia la lezione 1";
  $("restartLesson").hidden = !state.resume;
  const errors = Object.entries(state.errors);
  $("reviewBox").hidden = errors.length === 0;
  $("reviewList").innerHTML = errors.map(([id, label]) =>
    '<li><button type="button" class="review-item" data-review="' + id + '">' + label +
    ' <span>Rifai questo esercizio →</span></button></li>').join("");
  document.querySelectorAll("[data-review]").forEach(btn =>
    btn.addEventListener("click", () => startReview(btn.dataset.review)));
}

function feedback(kind, html) {
  if (kind === "ok" && html.includes("Giusto")) playTone(880, 160);
  const f = $("feedback");
  f.hidden = false;
  f.className = "feedback " + kind;
  f.innerHTML = html;
  // Su telefono la correzione deve vedersi subito, senza cercarla.
  requestAnimationFrame(() => f.scrollIntoView({ behavior: "smooth", block: "center" }));
}
function clearFeedback() { $("feedback").hidden = true; }

function recordAnswer(id, label, correctFirstTry) {
  // Conta solo il primo tentativo di questa sessione: se sbagli e poi
  // correggi, l'esercizio resta in «Da ripassare» finché non lo rifai
  // giusto al primo colpo in una nuova sessione.
  if (finalReview && answered[id] !== undefined) {
    // Ripasso finale: se sbagli anche qui, l'esercizio torna in coda.
    if (!correctFirstTry) { reviewWrongCurrent = true; state.errors[id] = label; }
    else if (!reviewWrongCurrent) delete state.errors[id];
    saveState(); saveResume();
    return;
  }
  if (answered[id] !== undefined) return;
  answered[id] = correctFirstTry;
  if (id.startsWith("test-")) {
    testAnswers[id] = correctFirstTry;
    if (correctFirstTry) addXp(20);
  } else if (correctFirstTry) addXp(10);
  if (correctFirstTry) delete state.errors[id];
  else state.errors[id] = label;
  saveState(); saveResume();
}

// ---------- Passi della lezione ----------
const STEPS = [
  {
    kind: "spiegazione", skipTo: 2,
    practice: ["Prova veloce: in eta = 30, qual è il nome della scatola?", ["eta", "30", "print"], 0, "Il nome è eta: è l'etichetta sulla scatola. 30 è il valore dentro."],
    render() {
      return `<h2>Una variabile è una scatola con un nome</h2>
      <p>Immagina una scatola. Sopra ci scrivi un nome, dentro ci metti un valore. In Python si scrive così:</p>
      <pre class="code">eta = 30</pre>
      <div class="box-visual"><div class="var-box">
        <div class="var-name">eta</div><div class="var-value">30</div>
        <div class="var-label">nome della scatola ↑ · valore dentro ↓</div>
      </div></div>
      <p>Il segno <code>=</code> non significa "uguale" come in matematica. Significa: <b>metti il valore nella scatola</b>.</p>
      <p>E per mostrare cosa c'è dentro si usa <code>print()</code>:</p>
      <pre class="code">print(eta)</pre>
      <div class="output"><small>IL COMPUTER MOSTRA</small>30</div>`;
    },
    ready: () => true
  },
  {
    kind: "simulazione", skipTo: 2,
    render() {
      return `<h2>Simulazione: cambia il valore</h2>
      <p>Tocca <b>+</b> e <b>−</b> e guarda cosa succede al codice e al risultato. La scatola resta la stessa, cambia solo il valore dentro.</p>
      <div class="box-visual"><div class="var-box" id="varBox">
        <div class="var-name">eta</div><div class="var-value" id="etaValue">${eta}</div>
        <div class="var-label">tocca i pulsanti per cambiare il valore</div>
      </div>
      <div class="stepper">
        <button type="button" id="etaMinus" aria-label="Diminuisci il valore">−</button>
        <span class="stepper-label">tocca per cambiare</span>
        <button type="button" id="etaPlus" aria-label="Aumenta il valore">+</button>
      </div>
      <input type="range" id="etaRange" min="0" max="100" value="${eta}" aria-label="Scegli il valore di eta">
      </div>
      <pre class="code" id="etaCode">eta = ${eta}\nprint(eta)</pre>
      <div class="output"><small>IL COMPUTER MOSTRA</small><span id="etaOut">${eta}</span></div>
      <p class="muted">Quando hai provato, premi Continua.</p>`;
    },
    mount() {
      const update = d => {
        eta = Math.max(0, Math.min(100, eta + d));
        touched = true;
        $("etaValue").textContent = eta;
        $("etaCode").textContent = "eta = " + eta + "\nprint(eta)";
        $("etaOut").textContent = eta;
        $("etaRange").value = eta;
        const box = $("varBox");
        box.classList.add("pop");
        setTimeout(() => box.classList.remove("pop"), 190);
        refreshNext();
      };
      $("etaPlus").addEventListener("click", () => update(1));
      $("etaMinus").addEventListener("click", () => update(-1));
      $("varBox").addEventListener("click", () => update(1));
      $("etaRange").addEventListener("input", e => {
        const target = Number(e.target.value);
        if (target !== eta) update(target - eta);
      });
    },
    ready: () => touched
  },
  {
    exercise: true,
    exerciseId: "completa-codice",
    hint: "Nella scatola vuoi mettere un numero. Quale opzione è un numero?",
    render() {
      return `<h2>Completa il codice</h2>
      <p>Vuoi creare la scatola <code>eta</code> e metterci dentro il numero 30. Cosa manca?</p>
      <pre class="code">eta = <span class="blank">?</span></pre>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1">eta</button>
        <button type="button" class="option" data-opt="right">30</button>
        <button type="button" class="option" data-opt="wrong2">print</button>
      </div>`;
    },
    mount() { mountOptions("completa-codice", "Completare il codice: eta = 30", {
      right: "<b>Giusto!</b> <code>eta = 30</code> mette il numero 30 nella scatola chiamata eta.",
      wrong1: "<b>Non ancora.</b> <code>eta = eta</code> dice di mettere nella scatola il suo stesso contenuto, ma la scatola è appena nata ed è vuota. Serve un valore vero: un numero.",
      wrong2: "<b>Non ancora.</b> <code>print</code> serve a mostrare, non è un valore da mettere nella scatola. Qui serve il numero."
    }); },
    ready: () => stepDone
  },
  {
    kind: "spiegazione", skipTo: 5,
    practice: ["Prova veloce: quale riga crea la scatola eta con dentro 30?", ["eta = 30", "30 = eta", "eta print 30"], 0, "La forma è: nome, segno =, valore. Il valore va a destra dell'uguale."],
    render() {
      return `<h2>Spiegazione: scrivere il codice tu</h2>
      <p>Finora hai toccato opzioni già pronte. Ora scrivi tu una riga di codice vera, con la tastiera.</p>
      <p>La riga è sempre la stessa forma: <b>nome della scatola, segno =, valore</b>.</p>
      <pre class="code">eta = 30</pre>
      <p>Gli spazi intorno al segno <code>=</code> non contano: <code>eta=30</code> e <code>eta = 30</code> vanno bene uguale. Conta invece scrivere il nome giusto e il valore giusto.</p>
      <p class="muted">Se è già chiaro, salta spiegazione e simulazione e vai all'esercizio.</p>`;
    },
    ready: () => true
  },
  {
    kind: "simulazione", skipTo: 5,
    render() {
      return `<h2>Simulazione: il codice si scrive da solo</h2>
      <p>Guarda la riga comporsi pezzo per pezzo: premi <b>Passo successivo</b>.</p>
      <div class="demo-stage">
        <pre class="code" id="demoWrite">_</pre>
        <p class="muted" id="demoWriteLabel">Premi Passo successivo per iniziare.</p>
        <p><button type="button" class="btn primary" id="demoWriteNext">Passo successivo →</button></p>
      </div>`;
    },
    mount() {
      const parts = [
        ["eta", "Prima il nome della scatola: eta"],
        ["eta =", "Poi il segno = : metti dentro"],
        ["eta = 30", "Infine il valore: 30. Riga completa!"]
      ];
      let i = 0;
      $("demoWriteNext").addEventListener("click", () => {
        if (i >= parts.length) return;
        $("demoWrite").textContent = parts[i][0];
        $("demoWriteLabel").textContent = parts[i][1];
        i++;
        if (i >= parts.length) {
          $("demoWriteNext").textContent = "✓ Fatto";
          $("demoWriteNext").disabled = true;
        }
      });
    },
    ready: () => true
  },
  {
    exercise: true,
    exerciseId: "scrivi-codice",
    hint: "Scrivi tre pezzi in fila: il nome eta, il segno =, il numero 30. Gli spazi non contano.",
    render() {
      return `<h2>Scrivi tu il codice</h2>
      <p>Crea la scatola <code>eta</code> e mettici dentro il numero <b>30</b>. Scrivi la riga qui sotto, poi premi <b>Verifica</b>.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">
      <p><button type="button" class="btn primary" id="codeCheck">Verifica</button></p>`;
    },
    mount() {
      const input = $("codeInput");
      const check = () => {
        if (stepDone) return;
        const raw = input.value.trim();
        const compact = raw.replace(/\s+/g, "").replace(/;$/, "");
        if (compact === "eta=30") {
          recordAnswer("scrivi-codice", "Scrivere il codice: eta = 30", true);
          stepDone = true;
          input.disabled = true;
          $("codeCheck").disabled = true;
          feedback("ok", "<b>Giusto!</b> Hai scritto tu la riga <code>eta = 30</code>: nome della scatola, segno =, valore. È codice vero, lo stesso che scriveresti in Python.");
        } else {
          recordAnswer("scrivi-codice", "Scrivere il codice: eta = 30", false);
          let why;
          if (!raw) why = "Non hai scritto niente: scrivi il nome della scatola, il segno = e il numero 30.";
          else if (!compact.includes("=")) why = "Manca il segno <code>=</code>: è lui che mette il valore nella scatola. Forma: nome, =, valore.";
          else if (!compact.startsWith("eta=")) why = "Il nome della scatola deve essere <code>eta</code>, scritto esattamente così, prima del segno =.";
          else if (compact.includes('"') || compact.includes("'")) why = "Il 30 qui è un numero, va senza virgolette: le virgolette servono per i testi, li vedrai presto.";
          else why = "Il valore deve essere il numero <b>30</b>, dopo il segno =. Ricontrolla cosa hai scritto dopo l'uguale.";
          feedback("ko", "<b>Non ancora.</b> " + why + "<br><b>Riprova:</b> correggi la riga e premi di nuovo Verifica.");
        }
        refreshNext();
      };
      $("codeCheck").addEventListener("click", check);
      input.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    },
    ready: () => stepDone
  },
  {
    kind: "spiegazione", skipTo: 8,
    practice: ["Prova veloce: eta contiene 30. Cosa mostra print(eta)?", ["30", "La parola eta", "Un errore"], 0, "Senza virgolette, print mostra il valore dentro la scatola: 30."],
    render() {
      return `<h2>Spiegazione: mostrare il contenuto</h2>
      <p>Creare la scatola non basta: per vedere cosa c'è dentro usi <code>print()</code> con il nome della scatola tra parentesi.</p>
      <pre class="code">eta = 30\nprint(eta)</pre>
      <div class="output"><small>IL COMPUTER MOSTRA</small>30</div>
      <p>Attenzione alla differenza: <code>print(eta)</code> mostra il valore dentro la scatola (30), mentre <code>print("eta")</code> con le virgolette mostrerebbe la parola eta. Le virgolette significano testo letterale.</p>
      <p class="muted">Se è già chiaro, salta spiegazione e simulazione e vai all'esercizio.</p>`;
    },
    ready: () => true
  },
  {
    kind: "simulazione", skipTo: 8,
    render() {
      return `<h2>Simulazione: con e senza virgolette</h2>
      <p>Premi i due pulsanti e guarda la differenza nel risultato.</p>
      <div class="demo-stage">
        <pre class="code">eta = 30</pre>
        <div class="output"><small>IL COMPUTER MOSTRA</small><span id="demoPrintOut">— scegli cosa eseguire —</span></div>
        <p><button type="button" class="btn ghost" id="demoPrintVar">▶ print(eta)</button>
        <button type="button" class="btn ghost" id="demoPrintText">▶ print("eta")</button></p>
      </div>`;
    },
    mount() {
      $("demoPrintVar").addEventListener("click", () => {
        $("demoPrintOut").textContent = "30  (il valore dentro la scatola)";
      });
      $("demoPrintText").addEventListener("click", () => {
        $("demoPrintOut").textContent = "eta  (la parola, perché ci sono le virgolette)";
      });
    },
    ready: () => true
  },
  {
    exercise: true,
    exerciseId: "scrivi-print",
    hint: "Scrivi print, poi tra parentesi il nome della scatola: eta, senza virgolette.",
    render() {
      return `<h2>Scrivi tu il codice</h2>
      <p>La scatola <code>eta</code> contiene già 30. Scrivi la riga per <b>mostrare il suo contenuto</b>, poi premi <b>Verifica</b>.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">
      <p><button type="button" class="btn primary" id="codeCheck">Verifica</button></p>`;
    },
    mount() {
      const input = $("codeInput");
      const check = () => {
        if (stepDone) return;
        const raw = input.value.trim();
        const compact = raw.replace(/\s+/g, "").replace(/;$/, "");
        if (compact === "print(eta)") {
          recordAnswer("scrivi-print", "Scrivere il codice: print(eta)", true);
          stepDone = true;
          input.disabled = true;
          $("codeCheck").disabled = true;
          feedback("ok", "<b>Giusto!</b> <code>print(eta)</code> mostra il valore dentro la scatola: il computer mostrerebbe 30.");
        } else {
          recordAnswer("scrivi-print", "Scrivere il codice: print(eta)", false);
          let why;
          if (!raw) why = "Non hai scritto niente: serve il comando per mostrare, con il nome della scatola tra parentesi.";
          else if (compact.includes('"') || compact.includes("'")) why = "Hai usato le virgolette: così il computer mostra la parola, non il valore. Il nome della scatola va senza virgolette.";
          else if (!compact.startsWith("print")) why = "Per mostrare qualcosa si usa <code>print</code>, con il nome della scatola tra parentesi.";
          else if (!compact.includes("(") || !compact.includes(")")) why = "Mancano le parentesi: il nome della scatola va tra parentesi, subito dopo print.";
          else why = "Tra parentesi deve esserci esattamente il nome della scatola: <code>eta</code>.";
          feedback("ko", "<b>Non ancora.</b> " + why + "<br><b>Riprova:</b> correggi la riga e premi di nuovo Verifica.");
        }
        refreshNext();
      };
      $("codeCheck").addEventListener("click", check);
      input.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    },
    ready: () => stepDone
  },
  {
    kind: "spiegazione", skipTo: 11,
    practice: ["Prova veloce: la scatola si chiama punti. Cosa succede con print(punto)?", ["Errore: la scatola punto non esiste", "Mostra i punti", "Mostra 0"], 0, "Il nome deve essere identico: punto e punti sono due scatole diverse per il computer."],
    render() {
      return `<h2>Spiegazione: il nome deve essere identico</h2>
      <p>Quando crei una scatola, il computer registra il suo nome esatto. Quando poi la cerchi, deve trovare <b>lo stesso nome, lettera per lettera</b>.</p>
      <pre class="code">eta = 30\nprint(eta)</pre>
      <div class="output"><small>IL COMPUTER MOSTRA</small>30</div>
      <p>Se scrivi il nome anche solo un po' diverso, per il computer è un'altra scatola, che non esiste: il programma si blocca con un errore. Non è cattiveria: il computer non indovina, esegue alla lettera.</p>
      <p class="muted">Se è già chiaro, salta spiegazione e simulazione e vai all'esercizio.</p>`;
    },
    ready: () => true
  },
  {
    kind: "simulazione", skipTo: 11,
    render() {
      return `<h2>Simulazione: cosa succede con un nome sbagliato</h2>
      <p>Guarda la simulazione: premi <b>Esegui</b> e osserva cosa fa il computer quando il nome è scritto male. Poi correggi e riesegui.</p>
      <div class="demo-stage">
        <pre class="code" id="demoCode">eta = 30\nprint(etaa)</pre>
        <div class="output"><small>IL COMPUTER MOSTRA</small><span id="demoOut">— premi Esegui —</span></div>
        <p><button type="button" class="btn primary" id="demoRun">▶ Esegui</button></p>
      </div>`;
    },
    mount() {
      let fixed = false;
      $("demoRun").addEventListener("click", () => {
        if (!fixed) {
          $("demoOut").textContent = "ERRORE: la scatola etaa non esiste";
          $("demoRun").textContent = "Correggi il nome in eta ed esegui";
          fixed = true;
        } else {
          $("demoCode").textContent = "eta = 30\nprint(eta)";
          $("demoOut").textContent = "30";
          $("demoRun").textContent = "✓ Funziona";
          $("demoRun").disabled = true;
        }
      });
    },
    ready: () => true
  },
  {
    exercise: true,
    exerciseId: "trova-errore",
    hint: "Confronta il nome della scatola con il nome usato in print: sono identici, lettera per lettera?",
    render() {
      return `<h2>Trova l'errore</h2>
      <p>Questo programma si blocca con un errore. Tocca la riga sbagliata.</p>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1"><code>eta = 30</code></button>
        <button type="button" class="option" data-opt="right"><code>print(etaa)</code></button>
      </div>`;
    },
    mount() { mountOptions("trova-errore", "Trovare l'errore: nome scritto male (etaa)", {
      right: "<b>Trovato!</b> La scatola si chiama <code>eta</code>, ma il programma cerca <code>etaa</code>, che non esiste. Il computer è preciso: una lettera in più e non capisce più. È l'errore più comune di chi inizia, succede a tutti.",
      wrong1: "<b>Questa riga va bene:</b> crea la scatola eta con dentro 30. L'errore è nell'altra riga: guarda bene il nome usato in print."
    }); },
    ready: () => stepDone
  },
  {
    kind: "spiegazione", skipTo: 14,
    practice: ["Prova veloce: punti vale 0, poi punti = punti + 10. Quanto vale punti?", ["10", "0", "20"], 0, "Prendi il valore attuale (0), aggiungi 10 e rimetti il risultato nella scatola: 10."],
    render() {
      return `<h2>Spiegazione: aggiornare un valore</h2>
      <p>Spesso vuoi partire dal valore che c'è già nella scatola e modificarlo. In Python si scrive così:</p>
      <pre class="code">punti = punti + 10</pre>
      <p>Leggila da destra a sinistra: <b>prendi il valore attuale di punti, aggiungi 10, rimetti il risultato nella stessa scatola</b>. Se punti valeva 0, dopo questa riga vale 10.</p>
      <p>E l'ordine delle righe conta: il computer le esegue una dopo l'altra, dall'alto in basso. Non puoi aggiungere punti a una scatola che non esiste ancora, e mostrare il risultato prima di averlo calcolato non ha senso.</p>
      <p class="muted">Se è già chiaro, salta spiegazione e simulazione e vai all'esercizio.</p>`;
    },
    ready: () => true
  },
  {
    kind: "simulazione", skipTo: 14,
    render() {
      return `<h2>Simulazione: i punti che crescono</h2>
      <p>Premi <b>Aggiungi 10 punti</b> qualche volta e guarda la scatola, il codice e il risultato muoversi insieme.</p>
      <div class="demo-stage">
        <div class="var-box"><div class="var-name">punti</div><div class="var-value" id="demoPoints">0</div><div class="var-label">valore attuale</div></div>
        <pre class="code">punti = punti + 10\nprint(punti)</pre>
        <div class="output"><small>IL COMPUTER MOSTRA</small><span id="demoPointsOut">0</span></div>
        <p><button type="button" class="btn primary" id="demoAdd">+ Aggiungi 10 punti</button></p>
      </div>`;
    },
    mount() {
      let points = 0;
      $("demoAdd").addEventListener("click", () => {
        points = points + 10;
        $("demoPoints").textContent = points;
        $("demoPointsOut").textContent = points;
      });
    },
    ready: () => true
  },
  {
    exercise: true,
    exerciseId: "riordina",
    hint: "Prima crei la scatola con 0 punti, poi aggiungi 10, solo alla fine mostri il risultato.",
    render() {
      return `<h2>Riordina i passaggi</h2>
      <p>Un gioco assegna punti. Metti le righe nell'ordine giusto con le frecce ↑, poi premi <b>Verifica</b>.</p>
      <div class="order-list" id="orderList"></div>`;
    },
    mount() { renderOrder(); },
    ready: () => stepDone,
    verifyLabel: "Verifica"
  },
  {
    kind: "spiegazione", skipTo: 17,
    practice: ["Prova veloce: x = 2, poi x = 9, poi print(x). Cosa mostra?", ["9", "2", "11"], 0, "Il nuovo valore sostituisce il vecchio: nella scatola resta solo 9."],
    render() {
      return `<h2>Spiegazione: un solo valore alla volta</h2>
      <p>Una scatola contiene <b>un solo valore alla volta</b>: l'ultimo che ci hai messo. Se ci metti un nuovo valore, il vecchio sparisce, non si somma.</p>
      <pre class="code">x = 5\nx = 8\nprint(x)</pre>
      <p>Alla fine nella scatola x c'è solo 8. Per sommare davvero dovresti scrivere <code>x = x + 8</code>, come hai visto con i punti.</p>
      <p class="muted">Se è già chiaro, salta spiegazione e simulazione e vai all'esercizio.</p>`;
    },
    ready: () => true
  },
  {
    kind: "simulazione", skipTo: 17,
    render() {
      return `<h2>Simulazione: il valore viene sostituito</h2>
      <p>Premi <b>Passo successivo</b> e guarda la scatola x mentre il programma esegue una riga alla volta.</p>
      <div class="demo-stage">
        <div class="var-box"><div class="var-name">x</div><div class="var-value" id="demoX">?</div><div class="var-label" id="demoXLabel">scatola non ancora creata</div></div>
        <pre class="code" id="demoXCode">x = 5\nx = 8\nprint(x)</pre>
        <div class="output"><small>IL COMPUTER MOSTRA</small><span id="demoXOut">— niente, per ora —</span></div>
        <p><button type="button" class="btn primary" id="demoNext">Passo successivo →</button></p>
      </div>`;
    },
    mount() {
      let phase = 0;
      $("demoNext").addEventListener("click", () => {
        phase++;
        if (phase === 1) {
          $("demoX").textContent = "5";
          $("demoXLabel").textContent = "dopo x = 5";
        } else if (phase === 2) {
          $("demoX").textContent = "8";
          $("demoXLabel").textContent = "dopo x = 8: il 5 è sparito, sostituito";
        } else {
          $("demoXOut").textContent = "8";
          $("demoXLabel").textContent = "print(x) mostra l'ultimo valore: 8";
          $("demoNext").textContent = "✓ Fine della simulazione";
          $("demoNext").disabled = true;
        }
      });
    },
    ready: () => true
  },
  {
    exercise: true,
    exerciseId: "prevedi-risultato",
    hint: "La scatola x prima contiene 5, poi ci metti 8: il vecchio valore viene sostituito.",
    render() {
      return `<h2>Ultima prova: cosa mostra il computer?</h2>
      <pre class="code">x = 5\nx = 8\nprint(x)</pre>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1">5</button>
        <button type="button" class="option" data-opt="right">8</button>
        <button type="button" class="option" data-opt="wrong2">13</button>
      </div>`;
    },
    mount() { mountOptions("prevedi-risultato", "Prevedere il risultato: il valore viene sostituito", {
      right: "<b>Esatto!</b> Nella scatola x prima c'è 5, poi metti 8 e il 5 sparisce: una scatola contiene un solo valore alla volta, l'ultimo che ci hai messo.",
      wrong1: "<b>Non ancora.</b> Il 5 c'era all'inizio, ma poi <code>x = 8</code> lo ha sostituito. La scatola contiene sempre l'ultimo valore.",
      wrong2: "<b>Non ancora.</b> <code>x = 8</code> non aggiunge 8 al vecchio valore: lo sostituisce. Per aggiungere si scrive <code>x = x + 8</code>, lo vedrai presto."
    }); },
    ready: () => stepDone
  }
  ,{
    kind: "test-intro",
    render() {
      return `<h2>Test finale della lezione</h2>
      <p>Ultimo passaggio: <b>5 domande</b> su tutto quello che hai visto. È la verifica vera, come un piccolo esame: Tutor e Aiuto restano disponibili, ma solo se li richiedi tu toccandoli.</p>
      <p>Se sbagli, la correzione ti spiega il perché e l'esercizio finisce in «Da ripassare». Il punteggio del test è separato da quello degli esercizi.</p>
      <p class="muted">Prenditi il tuo tempo. Premi Continua quando sei pronto.</p>`;
    },
    ready: () => true
  },
  {
    exercise: true, test: true, exerciseId: "test-1",
    hint: "La forma è: nome della scatola, segno =, valore. print serve a mostrare, non a creare.",
    render() {
      return `<h2>Test · Domanda 1 di 5</h2>
      <p>Quale riga crea la scatola <code>punti</code> con dentro il numero 15?</p>
      <div class="options">
        <button type="button" class="option" data-opt="right">punti = 15</button>
        <button type="button" class="option" data-opt="wrong1">15 = punti</button>
        <button type="button" class="option" data-opt="wrong2">print(punti)</button>
      </div>`;
    },
    mount() { mountOptions("test-1", "Test finale 1: creare una variabile", {
      right: "<b>Giusto!</b> Nome della scatola, segno =, valore: punti = 15.",
      wrong1: "<b>Non ancora.</b> Il nome della scatola va a sinistra dell'uguale, il valore a destra.",
      wrong2: "<b>Non ancora.</b> print mostra il contenuto, ma qui la scatola non esiste ancora: prima va creata con =."
    }); },
    ready: () => stepDone
  },
  {
    exercise: true, test: true, exerciseId: "test-2",
    hint: "Il comando per mostrare è print, con il nome della scatola tra parentesi e senza virgolette.",
    render() {
      return `<h2>Test · Domanda 2 di 5</h2>
      <p>La scatola <code>punti</code> contiene 15. Scrivi tu la riga per <b>mostrare il suo contenuto</b>.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">
      <p><button type="button" class="btn primary" id="codeCheck">Verifica</button></p>`;
    },
    mount() { mountWriteCode("test-2", "Test finale 2: scrivere print(punti)", "print(punti)",
      "<b>Giusto!</b> print(punti) mostra il valore dentro la scatola: 15.",
      raw => !raw ? "Non hai scritto niente: serve il comando per mostrare, con il nome della scatola tra parentesi."
        : (raw.includes('"') || raw.includes("'")) ? "Con le virgolette mostreresti la parola punti, non il valore. Il nome va senza virgolette."
        : "Serve print con il nome della scatola tra parentesi: print(punti)."); },
    ready: () => stepDone
  },
  {
    exercise: true, test: true, exerciseId: "test-3",
    hint: "Confronta il nome dentro print con il nome della scatola creata: devono essere identici, lettera per lettera.",
    render() {
      return `<h2>Test · Domanda 3 di 5</h2>
      <p>Questo programma si blocca. Tocca la riga con l'errore.</p>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1"><code>punti = 15</code></button>
        <button type="button" class="option" data-opt="right"><code>print(puntii)</code></button>
        <button type="button" class="option" data-opt="wrong2"><code>punti = punti + 5</code></button>
      </div>`;
    },
    mount() { mountOptions("test-3", "Test finale 3: trovare l'errore nel nome", {
      right: "<b>Trovato!</b> La scatola si chiama punti, ma il programma cerca puntii, che non esiste.",
      wrong1: "<b>Questa riga va bene:</b> crea la scatola punti con dentro 15. Guarda il nome usato in print.",
      wrong2: "<b>Questa riga va bene:</b> aggiorna punti aggiungendo 5. L'errore è nel nome dentro print."
    }); },
    ready: () => stepDone
  },
  {
    exercise: true, test: true, exerciseId: "test-4",
    hint: "Segui le righe in ordine: y parte da 4, poi y = y + 1 aggiorna la scatola prima della stampa.",
    render() {
      return `<h2>Test · Domanda 4 di 5</h2>
      <p>Cosa mostra il computer?</p>
      <pre class="code">y = 4\ny = y + 1\nprint(y)</pre>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1">4</button>
        <button type="button" class="option" data-opt="right">5</button>
        <button type="button" class="option" data-opt="wrong2">1</button>
      </div>`;
    },
    mount() { mountOptions("test-4", "Test finale 4: prevedere il risultato", {
      right: "<b>Esatto!</b> y parte da 4, y = y + 1 lo porta a 5, print mostra 5.",
      wrong1: "<b>Non ancora.</b> Il 4 è il valore iniziale, ma la seconda riga lo aggiorna prima della stampa.",
      wrong2: "<b>Non ancora.</b> y = y + 1 non mette 1 nella scatola: prende il valore attuale (4), aggiunge 1 e rimette il risultato (5)."
    }); },
    ready: () => stepDone
  },
  {
    exercise: true, test: true, exerciseId: "test-5",
    hint: "Nome della scatola a sinistra dell'uguale, numero a destra: eta, =, 41.",
    render() {
      return `<h2>Test · Domanda 5 di 5</h2>
      <p>Scrivi tu la riga per creare la scatola <code>eta</code> con dentro il numero <b>41</b>.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">
      <p><button type="button" class="btn primary" id="codeCheck">Verifica</button></p>`;
    },
    mount() { mountWriteCode("test-5", "Test finale 5: scrivere eta = 41", "eta=41",
      "<b>Giusto!</b> eta = 41: nome della scatola, segno =, valore.",
      raw => !raw ? "Non hai scritto niente: nome della scatola, segno =, numero 41."
        : !raw.includes("=") ? "Manca il segno =: è lui che mette il valore nella scatola."
        : "Forma giusta: eta a sinistra dell'uguale, 41 a destra."); },
    ready: () => stepDone
  }

];

let testAnswers = {};
let finalReview = null;        // {queue:[id...], pos:n} durante il ripasso finale
let reviewWrongCurrent = false;
function saveResume() {
  if (singleExercise) return;
  state.resume = { step, answered, testAnswers,
    finalReview: finalReview ? { queue: finalReview.queue, pos: finalReview.pos } : null };
  saveState();
}
function mountSymbolKeys() {
  const input = $("codeInput");
  if (!input) return;
  const bar = document.createElement("div");
  bar.className = "symbol-keys";
  bar.innerHTML = ["=", "(", ")", '"'].map(sym =>
    '<button type="button" class="symbol-key" data-sym="' + sym + '">' + sym + "</button>").join("");
  input.insertAdjacentElement("afterend", bar);
  bar.querySelectorAll("[data-sym]").forEach(btn =>
    btn.addEventListener("click", () => {
      if (input.disabled) return;
      const at = input.selectionStart ?? input.value.length;
      input.value = input.value.slice(0, at) + btn.dataset.sym + input.value.slice(input.selectionEnd ?? at);
      input.focus();
      input.setSelectionRange(at + 1, at + 1);
    }));
}
function mountPractice(practice) {
  const [question, options, correct, explain] = practice;
  const box = document.createElement("div");
  box.className = "practice";
  box.innerHTML = "<h3>✏️ Esercizio di prova</h3><p>" + question + "</p>" +
    '<div class="options">' + options.map((o, i) =>
      '<button type="button" class="option" data-practice="' + i + '">' + o + "</button>").join("") + "</div>" +
    '<p class="muted">È solo una prova: non conta nel punteggio. Puoi anche saltarla e premere Continua.</p>';
  $("stepContent").appendChild(box);
  shuffleChildren(box.querySelector(".options"));
  box.querySelectorAll("[data-practice]").forEach(btn =>
    btn.addEventListener("click", () => {
      const ok = Number(btn.dataset.practice) === correct;
      if (ok) { addXp(2); playTone(880, 160); } else playTone(220, 180);
      btn.classList.add(ok ? "correct" : "wrong");
      if (ok) box.querySelectorAll("[data-practice]").forEach(b => b.disabled = true);
      else btn.disabled = true;
      feedback(ok ? "ok" : "ko", (ok ? "<b>Giusto!</b> " : "<b>Non ancora.</b> ") + explain +
        (ok ? "" : "<br><b>Riprova:</b> tocca un'altra opzione."));
    }));
}
function mountWriteCode(id, label, expectedCompact, okHtml, whyFn) {
  const input = $("codeInput");
  const check = () => {
    if (stepDone) return;
    const raw = input.value.trim();
    const compact = raw.replace(/\s+/g, "").replace(/;$/, "");
    if (compact === expectedCompact) {
      recordAnswer(id, label, true);
      stepDone = true;
      input.disabled = true;
      $("codeCheck").disabled = true;
      feedback("ok", okHtml);
    } else {
      recordAnswer(id, label, false);
      feedback("ko", "<b>Non ancora.</b> " + whyFn(raw) + "<br><b>Riprova:</b> correggi la riga e premi di nuovo Verifica.");
    }
    refreshNext();
  };
  $("codeCheck").addEventListener("click", check);
  input.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
}
function mountOptions(id, label, messages) {
  const box = document.querySelector(".options");
  if (box) shuffleChildren(box);
  document.querySelectorAll(".option").forEach(btn => {
    btn.addEventListener("click", () => {
      if (stepDone) return;
      const correct = btn.dataset.opt === "right";
      recordAnswer(id, label, correct);
      playTone(correct ? 880 : 220, correct ? 160 : 180);
      if (correct) {
        btn.classList.add("correct");
        const blank = document.querySelector(".blank");
        if (blank) blank.textContent = btn.textContent.trim();
        document.querySelectorAll(".option").forEach(b => b.disabled = true);
        stepDone = true;
        feedback("ok", messages.right + "<br>" + PRAISE[Math.floor(Math.random() * PRAISE.length)]);
      } else {
        btn.classList.add("wrong");
        btn.disabled = true;
        feedback("ko", messages[btn.dataset.opt] + "<br><b>Riprova:</b> tocca un'altra opzione.");
      }
      refreshNext();
    });
  });
}

function renderOrder() {
  $("orderList").innerHTML = order.map((lineIdx, pos) =>
    `<div class="order-item"><span class="num">${pos + 1}</span><span>${ORDER_LINES[lineIdx]}</span>` +
    (pos > 0 ? `<button type="button" data-up="${pos}" aria-label="Sposta su">↑</button>` : "") +
    `</div>`).join("");
  document.querySelectorAll("[data-up]").forEach(btn =>
    btn.addEventListener("click", () => {
      const pos = Number(btn.dataset.up);
      [order[pos - 1], order[pos]] = [order[pos], order[pos - 1]];
      clearFeedback();
      renderOrder();
    }));
}

function refreshNext() {
  const s = STEPS[step];
  const next = $("nextBtn");
  if (s.verifyLabel && !stepDone) {
    next.textContent = s.verifyLabel;
    next.disabled = false;
  } else {
    next.textContent = singleExercise ? "Torna alla home"
      : finalReview ? (finalReview.pos === finalReview.queue.length - 1 && !reviewWrongCurrent
          ? "Finisci la lezione" : "Continua")
      : step === STEPS.length - 1 ? "Continua" : "Continua";
    next.disabled = !s.ready();
  }
  $("hintBtn").hidden = !(s.exercise && !stepDone && !finalReview);
}

function renderStep() {
  stepDone = false;
  clearFeedback();
  const inTest = STEPS[step].test || STEPS[step].kind === "test-intro";
  const kindLabel = finalReview ? "Ripasso finale"
    : STEPS[step].kind === "spiegazione" ? "Spiegazione"
    : STEPS[step].kind === "simulazione" ? "Simulazione"
    : inTest ? "Test finale" : "Esercizio";
  $("stepLabel").textContent = finalReview
    ? kindLabel + " · " + (finalReview.pos + 1) + " di " + finalReview.queue.length + " da rifare"
    : kindLabel + " · Passo " + (step + 1) + " di " + STEPS.length;
  // Nel test niente cuori; Tutor e Aiuto restano, solo se richiesti (toccati).
  $("tutorFab").hidden = false;
  const skip = $("skipBtn");
  skip.hidden = STEPS[step].skipTo === undefined || !!finalReview;
  skip.textContent = STEPS[step].kind === "spiegazione"
    ? "Ho già capito, salta spiegazione e simulazione →"
    : "Ho già capito, salta la simulazione →";
  $("stepBar").style.width = (finalReview
    ? (finalReview.pos / finalReview.queue.length * 100)
    : ((step + 1) / STEPS.length * 100)) + "%";
  $("stepContent").innerHTML = STEPS[step].render();
  if (STEPS[step].mount) STEPS[step].mount();
  if (STEPS[step].practice) mountPractice(STEPS[step].practice);
  mountSymbolKeys();
  refreshNext();
  saveResume();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startLesson() {
  touched = false; eta = 30; order = shuffledOrder(); singleExercise = null;
  if (state.resume) {
    step = state.resume.step;
    answered = state.resume.answered || {};
    testAnswers = state.resume.testAnswers || {};
    finalReview = state.resume.finalReview || null;
  } else {
    step = 0; answered = {}; testAnswers = {}; finalReview = null;
  }
  reviewWrongCurrent = false;
  show("lesson");
  renderStep();
}
function restartLesson() {
  state.resume = null;
  saveState();
  startLesson();
}

function finishLesson() {
  const total = 6;
  const lessonIds = ["completa-codice","scrivi-codice","scrivi-print","trova-errore","riordina","prevedi-risultato"];
  const firstTry = lessonIds.filter(id => answered[id]).length;
  const testScore = Object.values(testAnswers).filter(Boolean).length;
  state.completed = true;
  state.best = Math.max(state.best, firstTry);
  state.resume = null;
  finalReview = null;
  saveState();
  $("doneScore").textContent = "Esercizi giusti al primo colpo: " + firstTry + " su " + total +
    ". Test finale: " + testScore + " su 5." +
    (Object.values(answered).some(v => !v)
      ? " Ripasso finale completato: tutti gli esercizi e le domande sbagliati sono stati rifatti giusti."
      : " Nessun errore al primo colpo: nessun ripasso necessario.") +
    " Lezione completata al 100%.";
  show("done");
  launchConfetti();
}
function launchConfetti() {
  const box = $("confetti");
  box.innerHTML = "";
  const colors = ["#b9f36a", "#ffd93d", "#6bcbef", "#ff8fab", "#b197fc"];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("span");
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = (Math.random() * 0.6) + "s";
    piece.style.transform = "rotate(" + Math.random() * 360 + "deg)";
    box.appendChild(piece);
  }
}

$("nextBtn").addEventListener("click", () => {
  const s = STEPS[step];
  if (s.verifyLabel && !stepDone) {
    const correct = order.join(",") === "0,1,2";
    recordAnswer("riordina", "Riordinare i passaggi dei punti", correct);
    if (correct) {
      stepDone = true;
      feedback("ok", "<b>Ordine giusto!</b> Prima crei la scatola con 0, poi aggiungi 10 (<code>punti = punti + 10</code> significa: prendi il valore attuale, aggiungi 10 e rimetti il risultato nella scatola), infine mostri 10.");
    } else {
      feedback("ko", "<b>Ordine non ancora giusto.</b> Pensa alla storia: la scatola deve esistere prima di aggiungere punti, e il risultato si mostra alla fine. Sposta le righe e verifica di nuovo.");
    }
    refreshNext();
    return;
  }
  if (!s.ready()) return;
  if (singleExercise) {
    singleExercise = null;
    renderHome();
    show("home");
    return;
  }
  if (finalReview) {
    if (reviewWrongCurrent) finalReview.queue.push(finalReview.queue[finalReview.pos]);
    finalReview.pos++;
    reviewWrongCurrent = false;
    if (finalReview.pos < finalReview.queue.length) {
      step = STEPS.findIndex(st => st.exerciseId === finalReview.queue[finalReview.pos]);
      order = shuffledOrder();
      renderStep();
    } else finishLesson();
    return;
  }
  if (step < STEPS.length - 1) { step++; renderStep(); }
  else {
    // Fine test: tornano, mescolati, tutti gli esercizi e le domande
    // sbagliati al primo colpo, finché sono giusti.
    const wrong = Object.keys(answered).filter(id => !answered[id]);
    for (let i = wrong.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrong[i], wrong[j]] = [wrong[j], wrong[i]];
    }
    if (wrong.length === 0) { finishLesson(); return; }
    finalReview = { queue: wrong, pos: 0 };
    reviewWrongCurrent = false;
    step = STEPS.findIndex(st => st.exerciseId === wrong[0]);
    order = shuffledOrder();
    renderStep();
    feedback("hint", "🔁 <b>Ripasso finale:</b> tornano, mescolati, gli esercizi e le domande sbagliati al primo colpo (" + wrong.length + "). Se ne sbagli uno anche qui, torna in coda. La lezione è completata al 100% solo quando sono tutti giusti.");
  }
});
$("skipBtn").addEventListener("click", () => {
  const target = STEPS[step].skipTo;
  if (target !== undefined && target < STEPS.length) { step = target; renderStep(); }
});
$("hintBtn").addEventListener("click", () => {
  if (STEPS[step].hint) feedback("hint", "💡 <b>Aiuto:</b> " + STEPS[step].hint);
});
function startReview(id) {
  const idx = STEPS.findIndex(st => st.exerciseId === id);
  if (idx < 0) return;
  answered = {}; touched = false; eta = 30; order = shuffledOrder();
  singleExercise = id;
  step = idx;
  show("lesson");
  renderStep();
}
$("startLesson").addEventListener("click", startLesson);
$("restartLesson").addEventListener("click", restartLesson);
$("redoLesson").addEventListener("click", startLesson);
$("exitLesson").addEventListener("click", () => { saveResume(); $("tutorFab").hidden = false; renderHome(); show("home"); });
$("backHome").addEventListener("click", () => { $("tutorFab").hidden = false; renderHome(); show("home"); });

// ---------- Tutor guidato ----------
const TUTOR_QA = [
  ["Cos'è una variabile, in parole semplici?",
   "È una scatola con un nome scritto sopra. Dentro ci metti un valore (un numero, un testo...). Quando nel programma scrivi il nome, il computer guarda dentro la scatola e usa il valore che trova."],
  ["Perché = non significa «uguale»?",
   "In Python = è un'azione: «metti questo valore in quella scatola». Per chiedere «sono uguali?» si usa ==, con due segni. Lo vedrai nelle prossime lezioni."],
  ["A cosa serve print()?",
   "A mostrare qualcosa sullo schermo: il contenuto di una scatola, un messaggio, un risultato. Senza print, il programma lavora in silenzio e tu non vedi niente."],
  ["Se sbaglio un esercizio, cosa succede?",
   "Niente di grave: l'app ti spiega perché e ti fa riprovare subito. L'esercizio finisce in «Da ripassare» nella home, così lo rivedi finché non lo fai giusto al primo colpo. Sbagliare qui è parte del metodo."]
];
$("tutorQuestions").innerHTML = TUTOR_QA.map((qa, i) =>
  `<button type="button" class="tutor-q" data-tutor="${i}">${qa[0]}</button>`).join("");
document.querySelectorAll("[data-tutor]").forEach(btn =>
  btn.addEventListener("click", () => {
    const a = $("tutorAnswer");
    a.hidden = false;
    a.textContent = TUTOR_QA[Number(btn.dataset.tutor)][1];
  }));
$("tutorFab").addEventListener("click", () => { $("tutorPanel").hidden = false; });
$("tutorClose").addEventListener("click", () => { $("tutorPanel").hidden = true; });

function renderSoundToggle() {
  const b = $("soundToggle");
  b.textContent = state.soundOn ? "🔊" : "🔇";
  b.setAttribute("aria-label", state.soundOn
    ? "Audio attivo: tocca per togliere l'audio"
    : "Audio tolto: tocca per rimettere l'audio");
}
$("soundToggle").addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  saveState();
  renderSoundToggle();
  if (state.soundOn) playTone(880, 140);
});
renderSoundToggle();
renderHome();
