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
             soundOn: raw.soundOn !== false, resume: raw.resume || null,
             lang: (raw.lang === "it" || raw.lang === "en") ? raw.lang : null };
  } catch (e) { return { completed: false, errors: {}, best: 0, xp: 0, streak: 0, lastDay: null, dailyXp: 0, dailyDay: null, soundOn: true, resume: null, lang: null }; }
}
function saveState() { localStorage.setItem(STATE_KEY, JSON.stringify(state)); }
// ---------- Lingua / Language (italiano / English) ----------
// Dizionario IT -> EN applicato a tutti i testi visibili (anche dinamici:
// feedback, etichette, punteggi, mascotte) quando la lingua scelta è English.
// Il codice Python (eta, punti, print...) non viene mai tradotto.
const I18N_EN = [
["App di studio sullo sviluppo AI, dalle basi al livello avanzato. Impari facendo: lezioni senza limite di tempo, esercizi interattivi, correzione immediata.", "App for learning AI development, from the basics to the advanced level. You learn by doing: lessons with no time limit, interactive exercises, instant feedback."],
["Sviluppo AI — Impara facendo", "AI Development — Learn by doing"],
["Ha la priorità il livello di apprendimento, non il tempo per apprendere: un concetto alla volta, con calma, finché è capito davvero. Tocchi, provi, sbagli, capisci il perché. Si parte da zero: nessuna esperienza richiesta.", "What matters is your level of learning, not how fast you learn: one concept at a time, calmly, until you truly understand it. You tap, try, make mistakes, and understand why. We start from zero: no experience needed."],
["si passa al livello successivo solo con il", "you move to the next level only with"],
["100% del test di livello", "100% on the level test"],
[". Finché non lo superi tutto, i livelli successivi restano chiusi.", ". Until you pass it completely, the following levels stay locked."],
["Regola dei livelli:", "Level rule:"],
["APP DI STUDIO · SOLO PER TE", "STUDY APP · JUST FOR YOU"],
["Impara a sviluppare AI,", "Learn to develop AI,"],
["facendo", "by doing"],
["Punti esperienza", "Experience points"],
["Giorni di studio di fila", "Study days in a row"],
["Obiettivo di oggi", "Today's goal"],
["XP oggi", "XP today"],
["giorni", "days"],
["giorno", "day"],
["Ciao! Una lezione breve al giorno e diventi bravo senza accorgertene.", "Hi! Understanding well is what counts, not rushing: take all the time you need."],
["Ciao! Conta capire bene, non fare in fretta: prenditi tutto il tempo che ti serve.", "Hi! Understanding well is what counts, not rushing: take all the time you need."],
["Lezione 1 fatta al 100%! Conta il livello di apprendimento, non il tempo 🔥", "Lesson 1 done at 100%! Your level of learning is what counts, not time 🔥"],
["Il tuo progresso", "Your progress"],
["Lezione 1 completata al 100%, ripasso finale incluso. Il Livello 1 è appena iniziato: i livelli successivi restano chiusi finché non superi il test di livello al 100%.", "Lesson 1 completed at 100%, final review included. Level 1 has just begun: the following levels stay locked until you pass the level test at 100%."],
["Nessuna lezione completata, per ora. Nessun limite di tempo: vai con calma.", "No lesson completed yet. No time limit: take it easy."],
["Nessuna lezione completata, per ora.", "No lesson completed yet."],
["Inizio", "Start"],
["Il percorso", "The path"],
["Basi di Python e matematica", "Python and maths basics"],
["Prima lezione pronta da provare", "First lesson ready to try"],
["Chiuso: si apre solo con il 100% del test del Livello 1", "Locked: it opens only with 100% on the Level 1 test"],
["Chiuso: prima il 100% del test del livello precedente", "Locked: first get 100% on the previous level test"],
["Pubblicazione di un progetto", "Publishing a project"],
["LLM e prompt", "LLMs and prompts"],
["RAG e agenti", "RAG and agents"],
["Riprendi la lezione", "Resume the lesson"],
["Rifai la lezione 1", "Redo lesson 1"],
["Inizia la lezione 1", "Start lesson 1"],
["Ricomincia da capo", "Start over"],
["Lezione 1:", "Lesson 1:"],
["Le variabili — scatole con un nome", "Variables — boxes with a name"],
["Da ripassare", "To review"],
["Qui finiscono in automatico gli esercizi che sbagli, così li rivedi finché non li fai giusti.", "Exercises you get wrong end up here automatically, so you can review them until you get them right."],
["Rifai questo esercizio →", "Redo this exercise →"],
["← Esci", "← Exit"],
["Ho già capito, salta spiegazione e simulazione →", "I already get it, skip explanation and simulation →"],
["Ho già capito, salta la simulazione →", "I already get it, skip the simulation →"],
["Ho già capito, salta →", "I already get it, skip →"],
["💡 Aiuto", "💡 Help"],
["Continua", "Continue"],
["LEZIONE 1 COMPLETATA", "LESSON 1 COMPLETED"],
["Hai usato la tua prima variabile. 🎉", "You used your first variable. 🎉"],
["Cosa hai imparato", "What you learned"],
["è una scatola con un nome: dentro ci metti un valore.", "is a box with a name: you put a value inside it."],
["metti un valore nella scatola:", "you put a value in the box:"],
["mostri cosa c'è dentro.", "you show what is inside."],
["Se cambi il valore nella scatola, il programma usa il nuovo valore.", "If you change the value in the box, the program uses the new value."],
["Questa è solo la prima lezione di prova. Provala con calma: se ti piace il metodo, dimmi", "This is only the first trial lesson. Try it calmly: if you like the method, tell me"],
["in chat e costruisco il resto del Livello 1. Se qualcosa non è chiaro o non ti convince, dimmi cosa cambiare.", "in the chat and I will build the rest of Level 1. If something is not clear or does not convince you, tell me what to change."],
["Torna alla home", "Back to home"],
["Rifai la lezione", "Redo the lesson"],
["Apri il tutor", "Open the tutor"],
["🎓 Tutor", "🎓 Tutor"],
["Il tuo tutor", "Your tutor"],
["In questa prima lezione il tutor è guidato: tocchi una domanda e ti rispondo subito, gratis. Un tutor AI vero che risponde a qualsiasi domanda si può aggiungere dopo: prima valutiamo insieme costi e vantaggi, come hai scelto tu.", "In this first lesson the tutor is guided: tap a question and I answer right away, for free. A real AI tutor that answers any question can be added later: first we will weigh costs and benefits together, as you chose."],
["Progressi salvati su questo telefono · Nessun costo", "Progress saved on this phone · No cost"],
["Livello 1 · Basi", "Level 1 · Basics"],
["Sviluppo AI", "AI Development"],
["Audio attivo: tocca per togliere l'audio", "Sound on: tap to turn sound off"],
["Audio tolto: tocca per rimettere l'audio", "Sound off: tap to turn sound on"],
["Ottimo lavoro! 💪", "Great work! 💪"],
["Esatto, continua così!", "Exactly, keep it up!"],
["Bravissimo, un passo alla volta!", "Well done, one step at a time!"],
["Perfetto! Il robot è fiero di te 🤖", "Perfect! The robot is proud of you 🤖"],
["Prova veloce: in eta = 30, qual è il nome della scatola?", "Quick check: in eta = 30, what is the name of the box?"],
["Il nome è eta: è l'etichetta sulla scatola. 30 è il valore dentro.", "The name is eta: it is the label on the box. 30 is the value inside."],
["Una variabile è una scatola con un nome", "A variable is a box with a name"],
["Immagina una scatola. Sopra ci scrivi un nome, dentro ci metti un valore. In Python si scrive così:", "Imagine a box. You write a name on it, and put a value inside. In Python you write it like this:"],
["nome della scatola ↑ · valore dentro ↓", "box name ↑ · value inside ↓"],
["non significa \"uguale\" come in matematica. Significa:", "does not mean \"equal\" as in maths. It means:"],
["metti il valore nella scatola", "put the value in the box"],
["E per mostrare cosa c'è dentro si usa", "And to show what is inside, you use"],
["IL COMPUTER MOSTRA", "THE COMPUTER SHOWS"],
["Simulazione: cambia il valore", "Simulation: change the value"],
["Tocca", "Tap"],
["e guarda cosa succede al codice e al risultato. La scatola resta la stessa, cambia solo il valore dentro.", "and watch what happens to the code and the result. The box stays the same, only the value inside changes."],
["tocca i pulsanti per cambiare il valore", "tap the buttons to change the value"],
["Diminuisci il valore", "Decrease the value"],
["Aumenta il valore", "Increase the value"],
["tocca per cambiare", "tap to change"],
["Scegli il valore di eta", "Choose the value of eta"],
["Quando hai provato, premi Continua.", "When you have tried, press Continue."],
["Completa il codice", "Complete the code"],
["Vuoi creare la scatola", "You want to create the box"],
["e metterci dentro il numero 30. Cosa manca?", "and put the number 30 inside it. What is missing?"],
["Nella scatola vuoi mettere un numero. Quale opzione è un numero?", "You want to put a number in the box. Which option is a number?"],
["mette il numero 30 nella scatola chiamata eta.", "puts the number 30 in the box called eta."],
["dice di mettere nella scatola il suo stesso contenuto, ma la scatola è appena nata ed è vuota. Serve un valore vero: un numero.", "says to put its own contents in the box, but the box has just been created and is empty. You need a real value: a number."],
["serve a mostrare, non è un valore da mettere nella scatola. Qui serve il numero.", "is for showing things, it is not a value to put in the box. Here you need the number."],
["Completare il codice: eta = 30", "Complete the code: eta = 30"],
["Prova veloce: quale riga crea la scatola eta con dentro 30?", "Quick check: which line creates the box eta with 30 inside?"],
["La forma è: nome, segno =, valore. Il valore va a destra dell'uguale.", "The form is: name, = sign, value. The value goes to the right of the equals sign."],
["Spiegazione: scrivere il codice tu", "Explanation: writing the code yourself"],
["Finora hai toccato opzioni già pronte. Ora scrivi tu una riga di codice vera, con la tastiera.", "So far you have tapped ready-made options. Now you write a real line of code yourself, with the keyboard."],
["La riga è sempre la stessa forma:", "The line always has the same form:"],
["nome della scatola, segno =, valore", "box name, = sign, value"],
["Gli spazi intorno al segno", "The spaces around the"],
["non contano:", "sign do not matter:"],
["vanno bene uguale. Conta invece scrivere il nome giusto e il valore giusto.", "are both fine. What matters is writing the right name and the right value."],
["Se è già chiaro, salta spiegazione e simulazione e vai all'esercizio.", "If it is already clear, skip the explanation and simulation and go to the exercise."],
["Simulazione: il codice si scrive da solo", "Simulation: the code writes itself"],
["Guarda la riga comporsi pezzo per pezzo: premi", "Watch the line being built piece by piece: press"],
["Passo successivo", "Next step"],
["Premi Passo successivo per iniziare.", "Press Next step to begin."],
["Prima il nome della scatola: eta", "First the name of the box: eta"],
["Poi il segno = : metti dentro", "Then the = sign: put it inside"],
["Infine il valore: 30. Riga completa!", "Finally the value: 30. Line complete!"],
["✓ Fatto", "✓ Done"],
["Scrivi tu il codice", "Write the code yourself"],
["Crea la scatola", "Create the box"],
["e mettici dentro il numero", "and put the number"],
[". Scrivi la riga qui sotto, poi premi", "inside it. Write the line below, then press"],
["Scrivi qui il codice", "Write the code here"],
["Scrivi il codice", "Write the code"],
["Verifica", "Check"],
["Scrivi tre pezzi in fila: il nome eta, il segno =, il numero 30. Gli spazi non contano.", "Write three pieces in a row: the name eta, the = sign, the number 30. Spaces do not matter."],
["Hai scritto tu la riga", "You wrote the line"],
[": nome della scatola, segno =, valore. È codice vero, lo stesso che scriveresti in Python.", ": box name, = sign, value. It is real code, the same you would write in Python."],
["Non hai scritto niente: scrivi il nome della scatola, il segno = e il numero 30.", "You have not written anything: write the box name, the = sign and the number 30."],
["Manca il segno", "The"],
[": è lui che mette il valore nella scatola. Forma: nome, =, valore.", "sign is missing: it is what puts the value in the box. Form: name, =, value."],
["Il nome della scatola deve essere", "The name of the box must be"],
[", scritto esattamente così, prima del segno =.", ", written exactly like that, before the = sign."],
["Il 30 qui è un numero, va senza virgolette: le virgolette servono per i testi, li vedrai presto.", "Here 30 is a number, so no quotes: quotes are for text, you will see them soon."],
["Il valore deve essere il numero", "The value must be the number"],
[", dopo il segno =. Ricontrolla cosa hai scritto dopo l'uguale.", ", after the = sign. Check what you wrote after the equals sign."],
["Scrivere il codice: eta = 30", "Write the code: eta = 30"],
["Prova veloce: eta contiene 30. Cosa mostra print(eta)?", "Quick check: eta contains 30. What does print(eta) show?"],
["La parola eta", "The word eta"],
["Un errore", "An error"],
["Senza virgolette, print mostra il valore dentro la scatola: 30.", "Without quotes, print shows the value inside the box: 30."],
["Spiegazione: mostrare il contenuto", "Explanation: showing the contents"],
["Creare la scatola non basta: per vedere cosa c'è dentro usi", "Creating the box is not enough: to see what is inside you use"],
["con il nome della scatola tra parentesi.", "with the name of the box in brackets."],
["Attenzione alla differenza:", "Mind the difference:"],
["mostra il valore dentro la scatola (30), mentre", "shows the value inside the box (30), while"],
["con le virgolette mostrerebbe la parola eta. Le virgolette significano testo letterale.", "with quotes would show the word eta. Quotes mean literal text."],
["Simulazione: con e senza virgolette", "Simulation: with and without quotes"],
["Premi i due pulsanti e guarda la differenza nel risultato.", "Press the two buttons and look at the difference in the result."],
["— scegli cosa eseguire —", "— choose what to run —"],
["30  (il valore dentro la scatola)", "30  (the value inside the box)"],
["eta  (la parola, perché ci sono le virgolette)", "eta  (the word, because of the quotes)"],
["contiene già 30. Scrivi la riga per", "already contains 30. Write the line to"],
["mostrare il suo contenuto", "show its contents"],
[", poi premi", ", then press"],
["Scrivi print, poi tra parentesi il nome della scatola: eta, senza virgolette.", "Write print, then the name of the box in brackets: eta, without quotes."],
["mostra il valore dentro la scatola: il computer mostrerebbe 30.", "shows the value inside the box: the computer would show 30."],
["Non hai scritto niente: serve il comando per mostrare, con il nome della scatola tra parentesi.", "You have not written anything: you need the command for showing, with the name of the box in brackets."],
["Hai usato le virgolette: così il computer mostra la parola, non il valore. Il nome della scatola va senza virgolette.", "You used quotes: that way the computer shows the word, not the value. The box name goes without quotes."],
["Per mostrare qualcosa si usa", "To show something you use"],
[", con il nome della scatola tra parentesi.", ", with the name of the box in brackets."],
["Mancano le parentesi: il nome della scatola va tra parentesi, subito dopo print.", "The brackets are missing: the name of the box goes in brackets, right after print."],
["Tra parentesi deve esserci esattamente il nome della scatola:", "Inside the brackets there must be exactly the name of the box:"],
["Scrivere il codice: print(eta)", "Write the code: print(eta)"],
["Prova veloce: la scatola si chiama punti. Cosa succede con print(punto)?", "Quick check: the box is called punti. What happens with print(punto)?"],
["Errore: la scatola punto non esiste", "Error: the box punto does not exist"],
["Mostra i punti", "It shows the points"],
["Mostra 0", "It shows 0"],
["Il nome deve essere identico: punto e punti sono due scatole diverse per il computer.", "The name must be identical: punto and punti are two different boxes for the computer."],
["Spiegazione: il nome deve essere identico", "Explanation: the name must be identical"],
["Quando crei una scatola, il computer registra il suo nome esatto. Quando poi la cerchi, deve trovare", "When you create a box, the computer records its exact name. When you later look for it, it must find"],
["lo stesso nome, lettera per lettera", "the same name, letter by letter"],
["Se scrivi il nome anche solo un po' diverso, per il computer è un'altra scatola, che non esiste: il programma si blocca con un errore. Non è cattiveria: il computer non indovina, esegue alla lettera.", "If you write the name even slightly differently, for the computer it is another box, which does not exist: the program stops with an error. It is not being mean: the computer does not guess, it follows instructions to the letter."],
["Simulazione: cosa succede con un nome sbagliato", "Simulation: what happens with a wrong name"],
["Guarda la simulazione: premi", "Watch the simulation: press"],
["Esegui", "Run"],
["e osserva cosa fa il computer quando il nome è scritto male. Poi correggi e riesegui.", "and see what the computer does when the name is written wrong. Then fix it and run again."],
["— premi Esegui —", "— press Run —"],
["ERRORE: la scatola etaa non esiste", "ERROR: the box etaa does not exist"],
["Correggi il nome in eta ed esegui", "Fix the name to eta and run"],
["✓ Funziona", "✓ It works"],
["Trova l'errore", "Find the error"],
["Questo programma si blocca con un errore. Tocca la riga sbagliata.", "This program stops with an error. Tap the wrong line."],
["Confronta il nome della scatola con il nome usato in print: sono identici, lettera per lettera?", "Compare the name of the box with the name used in print: are they identical, letter by letter?"],
["Trovato!", "Found it!"],
["La scatola si chiama", "The box is called"],
[", ma il programma cerca", ", but the program looks for"],
[", che non esiste. Il computer è preciso: una lettera in più e non capisce più. È l'errore più comune di chi inizia, succede a tutti.", ", which does not exist. The computer is precise: one extra letter and it no longer understands. It is the most common beginner's error, it happens to everyone."],
["Questa riga va bene:", "This line is fine:"],
["crea la scatola eta con dentro 30. L'errore è nell'altra riga: guarda bene il nome usato in print.", "it creates the box eta with 30 inside. The error is in the other line: look closely at the name used in print."],
["Trovare l'errore: nome scritto male (etaa)", "Find the error: name written wrong (etaa)"],
["Prova veloce: punti vale 0, poi punti = punti + 10. Quanto vale punti?", "Quick check: punti is 0, then punti = punti + 10. What is punti now?"],
["Prendi il valore attuale (0), aggiungi 10 e rimetti il risultato nella scatola: 10.", "Take the current value (0), add 10 and put the result back in the box: 10."],
["Spiegazione: aggiornare un valore", "Explanation: updating a value"],
["Spesso vuoi partire dal valore che c'è già nella scatola e modificarlo. In Python si scrive così:", "Often you want to start from the value already in the box and change it. In Python you write it like this:"],
["Leggila da destra a sinistra:", "Read it from right to left:"],
["prendi il valore attuale di punti, aggiungi 10, rimetti il risultato nella stessa scatola", "take the current value of punti, add 10, put the result back in the same box"],
[". Se punti valeva 0, dopo questa riga vale 10.", ". If punti was 0, after this line it is 10."],
["E l'ordine delle righe conta: il computer le esegue una dopo l'altra, dall'alto in basso. Non puoi aggiungere punti a una scatola che non esiste ancora, e mostrare il risultato prima di averlo calcolato non ha senso.", "And the order of the lines matters: the computer runs them one after another, top to bottom. You cannot add points to a box that does not exist yet, and showing the result before calculating it makes no sense."],
["Simulazione: i punti che crescono", "Simulation: points growing"],
["Premi", "Press"],
["Aggiungi 10 punti", "Add 10 points"],
["qualche volta e guarda la scatola, il codice e il risultato muoversi insieme.", "a few times and watch the box, the code and the result move together."],
["valore attuale", "current value"],
["Riordina i passaggi", "Put the steps in order"],
["Un gioco assegna punti. Metti le righe nell'ordine giusto con le frecce ↑, poi premi", "A game awards points. Put the lines in the right order with the ↑ arrows, then press"],
["Prima crei la scatola con 0 punti, poi aggiungi 10, solo alla fine mostri il risultato.", "First you create the box with 0 points, then you add 10, and only at the end you show the result."],
["Sposta su", "Move up"],
["Riordinare i passaggi dei punti", "Put the points steps in order"],
["Ordine giusto!", "Right order!"],
["Prima crei la scatola con 0, poi aggiungi 10 (", "First you create the box with 0, then you add 10 ("],
["significa: prendi il valore attuale, aggiungi 10 e rimetti il risultato nella scatola), infine mostri 10.", "means: take the current value, add 10 and put the result back in the box), finally you show 10."],
["Ordine non ancora giusto.", "Order not right yet."],
["Pensa alla storia: la scatola deve esistere prima di aggiungere punti, e il risultato si mostra alla fine. Sposta le righe e verifica di nuovo.", "Think of the story: the box must exist before you add points, and the result is shown at the end. Move the lines and check again."],
["Prova veloce: x = 2, poi x = 9, poi print(x). Cosa mostra?", "Quick check: x = 2, then x = 9, then print(x). What does it show?"],
["Il nuovo valore sostituisce il vecchio: nella scatola resta solo 9.", "The new value replaces the old one: only 9 remains in the box."],
["Spiegazione: un solo valore alla volta", "Explanation: only one value at a time"],
["Una scatola contiene", "A box contains"],
["un solo valore alla volta", "only one value at a time"],
[": l'ultimo che ci hai messo. Se ci metti un nuovo valore, il vecchio sparisce, non si somma.", ": the last one you put in. If you put in a new value, the old one disappears, it is not added."],
["Alla fine nella scatola x c'è solo 8. Per sommare davvero dovresti scrivere", "In the end, box x contains only 8. To really add, you would write"],
[", come hai visto con i punti.", ", as you saw with the points."],
["Simulazione: il valore viene sostituito", "Simulation: the value is replaced"],
["e guarda la scatola x mentre il programma esegue una riga alla volta.", "and watch box x while the program runs one line at a time."],
["scatola non ancora creata", "box not created yet"],
["— niente, per ora —", "— nothing, for now —"],
["dopo x = 5", "after x = 5"],
["dopo x = 8: il 5 è sparito, sostituito", "after x = 8: the 5 has disappeared, replaced"],
["print(x) mostra l'ultimo valore: 8", "print(x) shows the last value: 8"],
["✓ Fine della simulazione", "✓ End of the simulation"],
["Ultima prova: cosa mostra il computer?", "Last check: what does the computer show?"],
["La scatola x prima contiene 5, poi ci metti 8: il vecchio valore viene sostituito.", "Box x first contains 5, then you put 8 in: the old value is replaced."],
["Nella scatola x prima c'è 5, poi metti 8 e il 5 sparisce: una scatola contiene un solo valore alla volta, l'ultimo che ci hai messo.", "In box x there is first 5, then you put 8 and the 5 disappears: a box contains only one value at a time, the last one you put in."],
["Il 5 c'era all'inizio, ma poi", "The 5 was there at the start, but then"],
["lo ha sostituito. La scatola contiene sempre l'ultimo valore.", "replaced it. The box always contains the last value."],
["non aggiunge 8 al vecchio valore: lo sostituisce. Per aggiungere si scrive", "does not add 8 to the old value: it replaces it. To add, you write"],
[", lo vedrai presto.", ", you will see it soon."],
["Prevedere il risultato: il valore viene sostituito", "Predict the result: the value is replaced"],
["Test finale della lezione", "Final lesson test"],
["Ultimo passaggio:", "Last step:"],
["5 domande", "5 questions"],
["su tutto quello che hai visto. È la verifica vera, come un piccolo esame: Tutor e Aiuto restano disponibili, ma solo se li richiedi tu toccandoli.", "on everything you have seen. This is the real check, like a small exam: Tutor and Help stay available, but only if you ask for them by tapping."],
["Se sbagli, la correzione ti spiega il perché e l'esercizio finisce in «Da ripassare». Il punteggio del test è separato da quello degli esercizi.", "If you get one wrong, the feedback explains why and the exercise ends up in \"To review\". The test score is separate from the exercises score."],
["Prenditi il tuo tempo. Premi Continua quando sei pronto.", "Take your time. Press Continue when you are ready."],
["Test · Domanda 1 di 5", "Test · Question 1 of 5"],
["Test · Domanda 2 di 5", "Test · Question 2 of 5"],
["Test · Domanda 3 di 5", "Test · Question 3 of 5"],
["Test · Domanda 4 di 5", "Test · Question 4 of 5"],
["Test · Domanda 5 di 5", "Test · Question 5 of 5"],
["Quale riga crea la scatola", "Which line creates the box"],
["con dentro il numero 15?", "with the number 15 inside?"],
["La forma è: nome della scatola, segno =, valore. print serve a mostrare, non a creare.", "The form is: box name, = sign, value. print is for showing, not for creating."],
["Nome della scatola, segno =, valore: punti = 15.", "Box name, = sign, value: punti = 15."],
["Il nome della scatola va a sinistra dell'uguale, il valore a destra.", "The name of the box goes to the left of the equals sign, the value to the right."],
["print mostra il contenuto, ma qui la scatola non esiste ancora: prima va creata con =.", "print shows the contents, but here the box does not exist yet: first it must be created with =."],
["Test finale 1: creare una variabile", "Final test 1: create a variable"],
["contiene 15. Scrivi tu la riga per", "contains 15. Write the line to"],
["Il comando per mostrare è print, con il nome della scatola tra parentesi e senza virgolette.", "The command for showing is print, with the name of the box in brackets and without quotes."],
["print(punti) mostra il valore dentro la scatola: 15.", "print(punti) shows the value inside the box: 15."],
["Con le virgolette mostreresti la parola punti, non il valore. Il nome va senza virgolette.", "With quotes you would show the word punti, not the value. The name goes without quotes."],
["Serve print con il nome della scatola tra parentesi: print(punti).", "You need print with the name of the box in brackets: print(punti)."],
["Test finale 2: scrivere print(punti)", "Final test 2: write print(punti)"],
["Questo programma si blocca. Tocca la riga con l'errore.", "This program stops. Tap the line with the error."],
["Confronta il nome dentro print con il nome della scatola creata: devono essere identici, lettera per lettera.", "Compare the name inside print with the name of the box you created: they must be identical, letter by letter."],
["La scatola si chiama punti, ma il programma cerca puntii, che non esiste.", "The box is called punti, but the program looks for puntii, which does not exist."],
["crea la scatola punti con dentro 15. Guarda il nome usato in print.", "it creates the box punti with 15 inside. Look at the name used in print."],
["aggiorna punti aggiungendo 5. L'errore è nel nome dentro print.", "it updates punti by adding 5. The error is in the name inside print."],
["Test finale 3: trovare l'errore nel nome", "Final test 3: find the error in the name"],
["Cosa mostra il computer?", "What does the computer show?"],
["Segui le righe in ordine: y parte da 4, poi y = y + 1 aggiorna la scatola prima della stampa.", "Follow the lines in order: y starts at 4, then y = y + 1 updates the box before printing."],
["y parte da 4, y = y + 1 lo porta a 5, print mostra 5.", "y starts at 4, y = y + 1 takes it to 5, print shows 5."],
["Il 4 è il valore iniziale, ma la seconda riga lo aggiorna prima della stampa.", "4 is the starting value, but the second line updates it before printing."],
["y = y + 1 non mette 1 nella scatola: prende il valore attuale (4), aggiunge 1 e rimette il risultato (5).", "y = y + 1 does not put 1 in the box: it takes the current value (4), adds 1 and puts the result back (5)."],
["Test finale 4: prevedere il risultato", "Final test 4: predict the result"],
["Scrivi tu la riga per creare la scatola", "Write the line to create the box"],
["con dentro il numero", "with the number"],
["Nome della scatola a sinistra dell'uguale, numero a destra: eta, =, 41.", "Box name to the left of the equals sign, number to the right: eta, =, 41."],
["eta = 41: nome della scatola, segno =, valore.", "eta = 41: box name, = sign, value."],
["Non hai scritto niente: nome della scatola, segno =, numero 41.", "You have not written anything: box name, = sign, number 41."],
["Manca il segno =: è lui che mette il valore nella scatola.", "The = sign is missing: it is what puts the value in the box."],
["Forma giusta: eta a sinistra dell'uguale, 41 a destra.", "Right form: eta to the left of the equals sign, 41 to the right."],
["Test finale 5: scrivere eta = 41", "Final test 5: write eta = 41"],
["✏️ Esercizio di prova", "✏️ Practice exercise"],
["È solo una prova: non conta nel punteggio. Puoi anche saltarla e premere Continua.", "It is only practice: it does not count towards the score. You can also skip it and press Continue."],
["Giusto!", "Correct!"],
["Non ancora.", "Not yet."],
["Riprova:", "Try again:"],
["correggi la riga e premi di nuovo Verifica.", "fix the line and press Check again."],
["tocca un'altra opzione.", "tap another option."],
["Esatto!", "Exactly!"],
["Aiuto:", "Help:"],
["Ripasso finale:", "Final review:"],
["tornano, mescolati, gli esercizi e le domande sbagliati al primo colpo (", "the exercises and questions you got wrong on the first try come back, shuffled ("],
["). Se ne sbagli uno anche qui, torna in coda. La lezione è completata al 100% solo quando sono tutti giusti.", "). If you get one wrong here too, it goes back in the queue. The lesson is 100% complete only when they are all correct."],
["Esercizi giusti al primo colpo:", "Exercises correct on the first try:"],
[". Test finale:", ". Final test:"],
["Ripasso finale completato: tutti gli esercizi e le domande sbagliati sono stati rifatti giusti.", "Final review completed: all the exercises and questions you got wrong have been redone correctly."],
["Nessun errore al primo colpo: nessun ripasso necessario.", "No mistakes on the first try: no review needed."],
["Lezione completata al 100%.", "Lesson 100% complete."],
["Finisci la lezione", "Finish the lesson"],
["Torna alla home", "Back to home"],
["Ripasso finale", "Final review"],
["Test finale", "Final test"],
["Spiegazione", "Explanation"],
["Simulazione", "Simulation"],
["Esercizio", "Exercise"],
["da rifare", "to redo"],
["Cos'è una variabile, in parole semplici?", "What is a variable, in simple words?"],
["È una scatola con un nome scritto sopra. Dentro ci metti un valore (un numero, un testo...). Quando nel programma scrivi il nome, il computer guarda dentro la scatola e usa il valore che trova.", "It is a box with a name written on it. You put a value inside (a number, a text...). When you write the name in the program, the computer looks inside the box and uses the value it finds."],
["Perché = non significa «uguale»?", "Why does = not mean \"equal\"?"],
["In Python = è un'azione: «metti questo valore in quella scatola». Per chiedere «sono uguali?» si usa ==, con due segni. Lo vedrai nelle prossime lezioni.", "In Python, = is an action: \"put this value in that box\". To ask \"are they equal?\" you use ==, with two signs. You will see it in the next lessons."],
["A cosa serve print()?", "What is print() for?"],
["A mostrare qualcosa sullo schermo: il contenuto di una scatola, un messaggio, un risultato. Senza print, il programma lavora in silenzio e tu non vedi niente.", "To show something on the screen: the contents of a box, a message, a result. Without print, the program works in silence and you see nothing."],
["Se sbaglio un esercizio, cosa succede?", "What happens if I get an exercise wrong?"],
["Niente di grave: l'app ti spiega perché e ti fa riprovare subito. L'esercizio finisce in «Da ripassare» nella home, così lo rivedi finché non lo fai giusto al primo colpo. Sbagliare qui è parte del metodo.", "Nothing serious: the app explains why and lets you try again right away. The exercise ends up in \"To review\" on the home screen, so you see it again until you get it right on the first try. Making mistakes here is part of the method."],
["Una ", "A "],
["variabile", "variable"],
["Con ", "With "],
["Lezione 1 · 100%", "Lesson 1 · 100%"],
["30 (il valore dentro la scatola)", "30 (the value inside the box)"],
["eta (la parola, perché ci sono le virgolette)", "eta (the word, because of the quotes)"],
["Il segno ", "The "],
["La scatola ", "The box "]
];
const I18N_PATTERNS = [
  [/· Passo (\d+) di (\d+)/g, "· Step $1 of $2"],
  [/· (\d+) di (\d+) da rifare/g, "· $1 of $2 to redo"],
  [/(\d+) su (\d+)/g, "$1 of $2"],
  [/Passo (\d+)$/g, "Step $1"]
];
function translateText(text) {
  let out = text;
  for (const [it, en] of I18N_EN_SORTED) {
    if (out.includes(it)) out = out.split(it).join(en);
  }
  for (const [re, rep] of I18N_PATTERNS) out = out.replace(re, rep);
  return out;
}
const I18N_EN_SORTED = [...I18N_EN].sort((a, b) => b[0].length - a[0].length);
let i18nApplying = false;
function applyTranslations(root) {
  if (state.lang !== "en" || i18nApplying) return;
  i18nApplying = true;
  const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentElement;
      if (!p || p.closest("script, style, code, pre, #screen-lang")) return NodeFilter.FILTER_REJECT;
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const t = translateText(n.nodeValue);
    if (t !== n.nodeValue) n.nodeValue = t;
  });
  document.querySelectorAll("[placeholder], [aria-label], [title]").forEach(el => {
    if (el.closest("#screen-lang")) return;
    ["placeholder", "aria-label", "title"].forEach(attr => {
      const v = el.getAttribute(attr);
      if (v) { const t = translateText(v); if (t !== v) el.setAttribute(attr, t); }
    });
  });
  document.title = translateText(document.title);
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", translateText(meta.getAttribute("content")));
  i18nApplying = false;
}
let i18nObserver = null;
function startI18n() {
  if (state.lang !== "en") return;
  document.documentElement.lang = "en";
  applyTranslations();
  if (!i18nObserver) {
    i18nObserver = new MutationObserver(() => applyTranslations());
    i18nObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
}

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
  ["lang", "home", "lesson", "done"].forEach(s => $("screen-" + s).hidden = s !== screen);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  $("xpCount").textContent = state.xp;
  $("streakCount").textContent = state.streak;
  $("streakLabel").textContent = state.streak === 1 ? "giorno" : "giorni";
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
function renderLangToggle() {
  $("langToggle").textContent = state.lang === "en" ? "IT" : "EN";
}
function chooseLang(lang) {
  state.lang = lang;
  saveState();
  renderLangToggle();
  $("tutorFab").hidden = false;
  renderHome();
  show("home");
  startI18n();
}
$("chooseIt").addEventListener("click", () => chooseLang("it"));
$("chooseEn").addEventListener("click", () => chooseLang("en"));
$("langToggle").addEventListener("click", () => {
  // Cambiare lingua dopo: scelta salvata e ricarica, così TUTTO viene
  // ritradotto (il punto della lezione resta salvato: «Riprendi la lezione»).
  state.lang = state.lang === "en" ? "it" : "en";
  saveState();
  location.reload();
});
renderLangToggle();
renderHome();
if (state.lang) {
  $("tutorFab").hidden = false;
  show("home");
  startI18n();
} else {
  show("lang");
}
