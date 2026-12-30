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
let canVerify = false;      // pulsante Verifica in basso attivo
let currentVerify = null;   // verifica dell'esercizio corrente
let selectedOption = null;  // opzione scelta, prima di premere Verifica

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
    // Migrazione: aggiunti 4 passi introduttivi all'inizio della Lezione 1.
    // Una ripresa salvata prima (senza campo v) va spostata in avanti di 4
    // passi, così si riprende dallo stesso punto e non si perde niente.
    if (raw.resume && !raw.resume.v && typeof raw.resume.step === "number") {
      raw.resume.step += 4;
      raw.resume.v = 2;
    }
    // Migrazione v3: primo esercizio ora di scrittura (scrivi-codice),
    // completa-codice spostato dopo come rinforzo. Rimappa i passi 6-9
    // di una ripresa vecchia sullo stesso contenuto.
    if (raw.resume && raw.resume.v === 2 && typeof raw.resume.step === "number") {
      const remap = { 6: 9, 7: 7, 8: 8, 9: 6 };
      if (remap[raw.resume.step] !== undefined) raw.resume.step = remap[raw.resume.step];
      raw.resume.v = 3;
    }
    // Migrazione v4: lezione divisa in tappe, ordine per argomento
    // spiegazione -> simulazione -> scelta -> scrittura. Rimappa il passo
    // di una ripresa v3 sullo stesso contenuto nel nuovo ordine.
    if (raw.resume && raw.resume.v === 3 && typeof raw.resume.step === "number") {
      const remap4 = {0:0,1:1,2:2,3:3,4:3,5:4,6:6,7:5,8:5,9:5,10:7,11:8,12:10,13:11,14:12,15:13,16:15,17:16,18:17,19:19,20:20,21:21,22:23,23:24,24:25,25:26,26:27,27:28};
      if (remap4[raw.resume.step] !== undefined) raw.resume.step = remap4[raw.resume.step];
      raw.resume.v = 4;
    }
    // Migrazione v5: aggiunto «componi la riga» in ogni argomento e
    // mini-progetto prima del test. Rimappa la ripresa sullo stesso contenuto.
    if (raw.resume && raw.resume.v === 4 && typeof raw.resume.step === "number") {
      const remap5 = {0:0,1:1,2:2,3:3,4:4,5:5,6:7,7:8,8:9,9:10,10:12,11:13,12:14,13:15,14:17,15:18,16:19,17:20,18:22,19:23,20:24,21:25,22:27,23:29,24:30,25:31,26:32,27:33,28:34};
      if (remap5[raw.resume.step] !== undefined) raw.resume.step = remap5[raw.resume.step];
      raw.resume.v = 5;
    }
    const st = { completed: !!raw.completed, errors: raw.errors || {}, best: raw.best || 0,
             xp: raw.xp || 0, streak: raw.streak || 0, lastDay: raw.lastDay || null,
             dailyXp: raw.dailyXp || 0, dailyDay: raw.dailyDay || null,
             soundOn: raw.soundOn !== false, resume: raw.resume || null, stagesDone: Array.isArray(raw.stagesDone) ? raw.stagesDone : [],
             lang: (raw.lang === "it" || raw.lang === "en") ? raw.lang : null,
             freezeAvailable: typeof raw.freezeAvailable === "number" ? raw.freezeAvailable : 1,
             freezeUsedDay: raw.freezeUsedDay || null,
             topicSeen: raw.topicSeen && typeof raw.topicSeen === "object" ? raw.topicSeen : {},
             scheduledDone: raw.scheduledDone && typeof raw.scheduledDone === "object" ? raw.scheduledDone : {},
             scheduledReviewsDone: raw.scheduledReviewsDone || 0,
             testPerfect: !!raw.testPerfect, miniDone: !!raw.miniDone,
             lastTestFirstTryScore: typeof raw.lastTestFirstTryScore === "number" ? raw.lastTestFirstTryScore : null,
             lastLessonAfterReview: typeof raw.lastLessonAfterReview === "boolean" ? raw.lastLessonAfterReview : null };
    // Migrazione ripasso programmato: tappe già fatte senza data salvata
    // partono da oggi, così non diventano subito dovute e non si perde niente.
    if (!Object.keys(st.topicSeen).length && (st.stagesDone.length || st.completed)) {
      const seenDay = st.lastDay || todayKey();
      (st.completed ? [0,1,2,3,4,5,6] : st.stagesDone).forEach(i => { st.topicSeen[i] = seenDay; });
      if (st.completed) st.miniDone = true;
    }
    return st;
  } catch (e) { return { completed: false, errors: {}, best: 0, xp: 0, streak: 0, lastDay: null, dailyXp: 0, dailyDay: null, soundOn: true, resume: null, stagesDone: [], lang: null, freezeAvailable: 1, freezeUsedDay: null, topicSeen: {}, scheduledDone: {}, scheduledReviewsDone: 0, testPerfect: false, miniDone: false, lastTestFirstTryScore: null, lastLessonAfterReview: null }; }
}
function saveState() { localStorage.setItem(STATE_KEY, JSON.stringify(state)); }
// ---------- Lingua / Language (italiano / English) ----------
// Dizionario IT -> EN applicato a tutti i testi visibili (anche dinamici:
// feedback, etichette, punteggi, mascotte) quando la lingua scelta è English.
// Il codice Python (eta, punti, print...) non viene mai tradotto.
const I18N_EN = [
[": fa esattamente quello che c'è scritto. Per questo le istruzioni vanno scritte in modo preciso.", ": it does exactly what is written. That is why instructions must be written precisely."],
["Python è una lingua: noi scriviamo le istruzioni in Python e il computer le esegue. Non devi scaricare niente: lo provi qui dentro l'app.", "Python is a language: we write the instructions in Python and the computer runs them. You do not need to download anything: you try it here inside the app."],
["lo provi qui dentro l'app, quando arriviamo al codice.", "you try it here inside the app, when we get to the code."],
["è quando il computer trova un'istruzione che non può eseguire, per esempio un nome scritto male. Si ferma e lo segnala. Succede a tutti: l'importante è capire perché.", "is when the computer finds an instruction it cannot run, for example a name written wrong. It stops and reports it. It happens to everyone: what matters is understanding why."],
["Scrivi tre pezzi in fila: un nome scelto da te, il segno =, un valore. Gli spazi non contano e puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.", "Write three pieces in a row: a name chosen by you, the = sign, a value. Spacing does not matter and you can write things that are different from the example: what matters is that it is correct."],
["Scrivi print, poi tra parentesi la cosa da mostrare: un nome senza virgolette, una parola tra virgolette, oppure un numero. Puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.", "Write print, then in brackets the thing to show: a name without quotes, a word in quotes, or a number. You can write things that are different from the example: what matters is that it is correct."],
[". Poi premi", ". Then press"],
["tocca la riga sbagliata", "tap the wrong line"],
[". Questo programma si blocca con un errore.", ". This program stops with an error."],
["Forme equivalenti corrette sono sempre accettate: spazi diversi, virgolette diritte, curve o singole, e calcoli che danno lo stesso valore. Una forma corretta non viene mai segnata sbagliata solo perché è diversa da quella prevista.", "Correct equivalent forms are always accepted: different spacing, straight, curly or single quotes, and calculations that give the same value. A correct form is never marked wrong just because it is different from the expected one."],
["Le tappe della Lezione 1", "Lesson 1 stages"],
["Una tappa per argomento, senza limiti di tempo. Il punto si salva dopo ogni tappa: puoi fermarti e riprendere.", "One stage per topic, with no time limit. Your place is saved after each stage: you can stop and resume."],
["Le parole di partenza", "The starting words"],
["Nome e valore in memoria", "Name and value in memory"],
["Mostrare con print e le virgolette", "Showing with print and quotes"],
["Il nome deve essere identico", "The name must be identical"],
["Aggiornare un valore", "Updating a value"],
["Un solo valore alla volta", "One value at a time"],
["fatta ✓", "done ✓"],
["in corso", "in progress"],
["da fare", "to do"],
["Partiamo proprio dall'inizio, senza dare niente per scontato. Prima le parole, poi il codice.", "We start right from the beginning, taking nothing for granted. First the words, then the code."],
["Ora che le parole di partenza sono chiare, vediamo il primo argomento: nome e valore.", "Now that the starting words are clear, let us look at the first topic: name and value."],
["Tappa: nome e valore in memoria", "Stage: name and value in memory"],
["Prima le parole nuove. Un", "First the new words. A"],
["è un dato da ricordare, per esempio un numero. Un", "is a piece of data to remember, for example a number. A"],
["è la parola che scegli per ritrovare quel valore. Una", "is the word you choose to find that value again. A"],
["è proprio questo: un nome collegato a un valore.", "is exactly this: a name linked to a value."],
["Il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo.", "The value is put in memory, and that is how the computer saves it. The name is used to find it again."],
["significa: collega questo nome a questo valore e salvalo in memoria. Non significa «uguale» come in matematica.", "means: link this name to this value and save it in memory. It does not mean “equal” as in maths."],
["Ora che sai cosa sono nome, valore e segno =, ecco come si scrive in Python:", "Now that you know what name, value and the = sign are, here is how you write it in Python:"],
["nome ↑ · valore salvato in memoria ↓", "name ↑ · value saved in memory ↓"],
["A sinistra del segno = c'è il nome, a destra c'è il valore. Il computer salva 30 in memoria e lo ritrova quando usi il nome eta.", "On the left of the = sign is the name, on the right is the value. The computer saves 30 in memory and finds it again when you use the name eta."],
["Prova veloce: nella riga che hai appena visto, qual è il nome e qual è il valore?", "Quick try: in the line you have just seen, which is the name and which is the value?"],
["Nome: valore · Valore: eta", "Name: value · Value: eta"],
["A sinistra del segno = c'è il nome, eta. A destra c'è il valore, 30. Il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo.", "On the left of the = sign is the name, eta. On the right is the value, 30. The value is put in memory, and that is how the computer saves it. The name is used to find it again."],
["Guarda e tocca", "Watch and tap"],
[": il nome resta lo stesso, cambia il valore salvato in memoria.", ": the name stays the same, the value saved in memory changes."],
["Scegli il pezzo mancante", "Choose the missing piece"],
["Qui non scrivi:", "Here you do not write:"],
["Vuoi salvare in memoria il valore 30 con il nome eta. Cosa manca a destra del segno =?", "You want to save the value 30 in memory with the name eta. What is missing on the right of the = sign?"],
["Tocca l'opzione che è un numero: a destra del segno = va il valore da salvare in memoria.", "Tap the option that is a number: on the right of the = sign goes the value to save in memory."],
["Il valore 30 viene messo in memoria, e così il computer lo salva. Il nome eta serve per ritrovarlo.", "The value 30 is put in memory, and that is how the computer saves it. The name eta is used to find it again."],
["A destra serve il valore da salvare, il numero 30. A sinistra c'è già il nome eta.", "On the right you need the value to save, the number 30. On the left there is already the name eta."],
["La parola valore non è il dato da salvare: serve il numero 30.", "The word value is not the data to save: you need the number 30."],
["Ora scrivi tu il codice", "Now you write the code"],
["Scrivi tu una riga che collega un nome a un valore, così il valore viene messo in memoria e il computer lo salva.", "Write a line that links a name to a value, so the value is put in memory and the computer saves it."],
["Tappa: mostrare con print e le virgolette", "Stage: showing with print and quotes"],
["Prima le parole nuove.", "First the new words."],
["è una parola inglese che vuol dire «mostra sullo schermo». Le", "is an English word that means “show on the screen”. The"],
["contengono la cosa da mostrare. Le", "contain the thing to show. The"],
["dicono che una parola va presa così com'è, senza cercarla in memoria.", "say that a word should be taken as it is, without looking it up in memory."],
["Quindi: senza virgolette, un nome viene cercato in memoria e viene mostrato il suo valore. Con le virgolette, viene mostrata la parola stessa.", "So: without quotes, a name is looked up in memory and its value is shown. With quotes, the word itself is shown."],
["Ora che print, parentesi e virgolette sono stati spiegati, ecco il codice:", "Now that print, brackets and quotes have been explained, here is the code:"],
["La prima riga salva 30 in memoria con il nome eta. La seconda cerca eta in memoria e mostra 30. Se invece scrivi la parola eta tra virgolette dentro print, il computer mostra la parola eta.", "The first line saves 30 in memory with the name eta. The second looks up eta in memory and shows 30. If instead you write the word eta in quotes inside print, the computer shows the word eta."],
["Ora che print e virgolette sono stati spiegati, prova tu: premi Esegui, poi cambia il numero o la parola e premi di nuovo Esegui. Qui puoi sbagliare senza perdere niente.", "Now that print and quotes have been explained, try it yourself: press Run, then change the number or the word and press Run again. Here you can make mistakes without losing anything."],
["Prova veloce: eta è collegato a 30. Cosa mostra la riga per mostrare il valore di eta, senza virgolette?", "Quick try: eta is linked to 30. What does the line that shows the value of eta, without quotes, show?"],
["Senza virgolette il computer cerca eta in memoria e mostra il suo valore: 30. Con le virgolette mostrerebbe la parola eta.", "Without quotes the computer looks up eta in memory and shows its value: 30. With quotes it would show the word eta."],
["Guarda la differenza: premi i due pulsanti e osserva il risultato.", "Watch the difference: press the two buttons and look at the result."],
["30  (il valore salvato in memoria con il nome eta)", "30  (the value saved in memory with the name eta)"],
["Scegli la riga giusta", "Choose the right line"],
["In memoria eta è collegato a 30. Quale riga mostra", "In memory eta is linked to 30. Which line shows"],
["Senza virgolette il nome viene cercato in memoria; con le virgolette viene mostrata la parola.", "Without quotes the name is looked up in memory; with quotes the word is shown."],
["Senza virgolette, il computer cerca eta in memoria e mostra il valore salvato: 30.", "Without quotes, the computer looks up eta in memory and shows the saved value: 30."],
["Con le virgolette il computer mostra la parola eta, non il valore salvato in memoria.", "With quotes the computer shows the word eta, not the value saved in memory."],
["Questa riga salva 30 in memoria, ma non mostra niente sullo schermo.", "This line saves 30 in memory, but shows nothing on the screen."],
["Scegliere la riga che mostra il valore di eta", "Choose the line that shows the value of eta"],
["In memoria eta è già collegato a 30. Scrivi tu una riga che mostra qualcosa sullo schermo.", "In memory eta is already linked to 30. Write a line that shows something on the screen."],
["Tappa: il nome deve essere identico", "Stage: the name must be identical"],
["Il nome serve per ritrovare il valore salvato in memoria, ma deve essere", "The name is used to find the value saved in memory again, but it must be"],
["lo stesso nome, lettera per lettera", "the same name, letter by letter"],
["Se scrivi il nome anche solo un po' diverso, per il computer è un altro nome. Se quel nome non c'è in memoria, il programma si blocca con un", "If you write the name even slightly differently, for the computer it is another name. If that name is not in memory, the program stops with an"],
[": si ferma e segnala che qualcosa non va.", ": it stops and reports that something is wrong."],
["Ora guarda il codice già spiegato nelle tappe prima:", "Now look at the code already explained in the earlier stages:"],
["Qui il nome è identico nelle due righe, quindi il computer ritrova il valore in memoria e lo mostra.", "Here the name is identical in the two lines, so the computer finds the value in memory again and shows it."],
["Prova veloce: in memoria il nome è punti. Cosa succede se cerchi punto, senza la s finale?", "Quick try: in memory the name is punti. What happens if you look up punto, without the final s?"],
["Errore: quel nome non c'è in memoria", "Error: that name is not in memory"],
["Il nome deve essere identico, lettera per lettera. Punto e punti sono due nomi diversi: punto non c'è in memoria, quindi errore.", "The name must be identical, letter by letter. Punto and punti are two different names: punto is not in memory, so it is an error."],
["Simulazione: un nome sbagliato", "Simulation: a wrong name"],
["Guarda cosa succede: premi", "Watch what happens: press"],
[", poi correggi il nome e riesegui.", ", then fix the name and run it again."],
["ERRORE: il nome etaa non c'è in memoria", "ERROR: the name etaa is not in memory"],
["Scegli la riga con l'errore", "Choose the line with the error"],
["Confronta il nome salvato in memoria con il nome usato per mostrare: sono identici, lettera per lettera?", "Compare the name saved in memory with the name used to show it: are they identical, letter by letter?"],
["In memoria il nome è eta, ma il programma cerca etaa, che non c'è in memoria. Una lettera in più e il computer non ritrova il valore.", "In memory the name is eta, but the program looks up etaa, which is not in memory. One extra letter and the computer cannot find the value again."],
["Questa riga va bene:", "This line is fine:"],
["salva 30 in memoria con il nome eta. L'errore è nell'altra riga: guarda bene il nome.", "it saves 30 in memory with the name eta. The error is in the other line: look carefully at the name."],
["In memoria eta è collegato a 30. Scrivi tu la riga per mostrare quel valore, usando il nome", "In memory eta is linked to 30. Write the line to show that value, using the"],
["identico", "identical"],
[". Forme equivalenti corrette vanno bene: per esempio spazi diversi tra le parentesi. Poi premi", " name. Correct equivalent forms are fine: for example different spacing inside the brackets. Then press"],
["Scrivi print con il nome identico a quello salvato in memoria: eta, senza virgolette e senza lettere in più.", "Write print with the name identical to the one saved in memory: eta, without quotes and without extra letters."],
["Scrivere il codice: mostrare eta con il nome identico", "Write the code: show eta with the identical name"],
["Tappa: aggiornare un valore", "Stage: updating a value"],
["A volte vuoi partire dal valore già salvato in memoria e cambiarlo, per esempio i punti di un gioco che aumentano.", "Sometimes you want to start from the value already saved in memory and change it, for example the points in a game going up."],
["Il modo è: prendi il valore attuale, fai il calcolo, e salva il nuovo valore con lo stesso nome. Il nome resta, in memoria il nuovo valore sostituisce il vecchio.", "The way is: take the current value, do the calculation, and save the new value with the same name. The name stays, in memory the new value replaces the old one."],
["Ora il codice, con parole già spiegate:", "Now the code, with words already explained:"],
["Leggila così: a destra prendi il valore attuale di punti e aggiungi 10; poi il segno = salva il risultato in memoria con il nome punti. Se punti valeva 0, dopo questa riga vale 10.", "Read it like this: on the right you take the current value of punti and add 10; then the = sign saves the result in memory with the name punti. If punti was 0, after this line it is 10."],
["Prova veloce: punti vale 0 e poi aggiungi 10 partendo dal valore attuale. Quanto vale punti?", "Quick try: punti is 0 and then you add 10 starting from the current value. What is punti?"],
["Prendi il valore attuale salvato in memoria (0), aggiungi 10 e salva il nuovo valore con lo stesso nome: 10.", "Take the current value saved in memory (0), add 10 and save the new value with the same name: 10."],
["Guarda: premi", "Watch: press"],
["e osserva il valore salvato in memoria crescere.", "and watch the value saved in memory grow."],
["valore attuale in memoria", "current value in memory"],
["Scegli l'ordine giusto", "Choose the right order"],
["Qui non scrivi codice nuovo:", "Here you do not write new code:"],
["metti le righe nell'ordine giusto", "put the lines in the right order"],
["con le frecce ↑, poi premi", "with the ↑ arrows, then press"],
["Prima salvi punti a 0, poi aggiungi 10, solo alla fine mostri il risultato.", "First you save punti as 0, then you add 10, only at the end you show the result."],
["In memoria punti vale 0. Scrivi tu la riga per", "In memory punti is 0. Write the line to"],
["aumentare punti partendo dal suo valore attuale", "increase punti starting from its current value"],
[". Puoi aggiungere un numero diverso dall'esempio: l'importante è che sia corretto. Per esempio", ". You can add a different number from the example: what matters is that it is correct. For example"],
["Scrivi punti, il segno =, poi punti + un numero: per esempio punti = punti + 10. Anche un numero diverso da 10 va bene, se è corretto.", "Write punti, the = sign, then punti + a number: for example punti = punti + 10. A number other than 10 is fine too, if it is correct."],
["Scrivere il codice: aggiornare punti dal valore attuale", "Write the code: update punti from its current value"],
["Tappa: un solo valore alla volta", "Stage: one value at a time"],
["Per ogni nome, in memoria c'è", "For each name, in memory there is"],
["un solo valore alla volta", "only one value at a time"],
[": l'ultimo che hai salvato. Se ne salvi uno nuovo con lo stesso nome, il vecchio sparisce e resta il nuovo. Non si sommano da soli.", ": the last one you saved. If you save a new one with the same name, the old one disappears and the new one remains. They do not add up by themselves."],
["Alla fine in memoria x vale solo 8, quindi viene mostrato 8. Per sommare davvero devi partire dal valore attuale, come nella tappa dei punti.", "In the end, in memory x is only 8, so 8 is shown. To really add, you must start from the current value, as in the points stage."],
["Prova veloce: un nome prima vale 2, poi gli colleghi 9 senza sommare. Qual è il valore in memoria?", "Quick try: a name is first 2, then you link 9 to it without adding. What is the value in memory?"],
["Il nuovo valore sostituisce il vecchio: in memoria, per quel nome, resta un solo valore alla volta, l'ultimo salvato: 9.", "The new value replaces the old one: in memory, for that name, only one value remains at a time, the last one saved: 9."],
["Guarda: premi", "Watch: press"],
["e osserva il valore in memoria, una riga alla volta.", "and watch the value in memory, one line at a time."],
["nome non ancora salvato in memoria", "name not yet saved in memory"],
["dopo la prima riga: in memoria x vale 5", "after the first line: in memory x is 5"],
["dopo la seconda riga: il 5 è sparito, sostituito da 8", "after the second line: the 5 is gone, replaced by 8"],
["viene mostrato l'ultimo valore salvato: 8", "the last saved value is shown: 8"],
["Scegli cosa mostra il computer", "Choose what the computer shows"],
["Prima in memoria c'è 5, poi salvi 8 con lo stesso nome: il vecchio valore viene sostituito.", "First in memory there is 5, then you save 8 with the same name: the old value is replaced."],
["In memoria resta un solo valore alla volta per quel nome: l'ultimo salvato, 8.", "In memory only one value remains at a time for that name: the last one saved, 8."],
["Il 5 c'era all'inizio, ma poi è stato sostituito da 8 nella memoria.", "The 5 was there at the start, but then it was replaced by 8 in memory."],
["Salvare 8 con lo stesso nome non lo aggiunge al vecchio valore: lo sostituisce.", "Saving 8 with the same name does not add it to the old value: it replaces it."],
["In memoria x vale 5. Scrivi tu la riga per", "In memory x is 5. Write the line to"],
["sostituire quel valore con uno nuovo", "replace that value with a new one"],
[", usando lo stesso nome x. Puoi scegliere un numero diverso dall'esempio: l'importante è che sia corretto e diverso da 5. Per esempio", ", using the same name x. You can choose a different number from the example: what matters is that it is correct and different from 5. For example"],
["Scrivi x, il segno =, e un nuovo valore diverso da 5: per esempio x = 8. Anche un altro numero va bene, se è corretto.", "Write x, the = sign, and a new value different from 5: for example x = 8. Another number is fine too, if it is correct."],
["Scrivere il codice: sostituire il valore di x", "Write the code: replace the value of x"],
["Ultima tappa:", "Last stage:"],
["su tutto quello che hai visto. È la verifica vera, come un piccolo esame. Durante il test non ci sono aiuti: niente Tutor, niente Aiuto, niente cuori.", "on everything you have seen. It is the real check, like a small exam. During the test there is no help: no Tutor, no Help, no hearts."],
["La lezione è completata solo con tutto giusto: gli esercizi e le domande sbagliati al primo colpo tornano nel ripasso finale, finché sono giusti.", "The lesson is completed only with everything correct: the exercises and questions you got wrong on the first try come back in the final review, until they are correct."],
["Nessun limite di tempo. Premi Continua quando sei pronto.", "No time limit. Press Continue when you are ready."],
["Quale riga salva in memoria il valore 15 con il nome", "Which line saves the value 15 in memory with the name"],
["La forma è: nome a sinistra, segno =, valore a destra. La parola per mostrare serve a mostrare, non a salvare in memoria.", "The form is: name on the left, = sign, value on the right. The word for showing is for showing, not for saving in memory."],
["Nome a sinistra, segno =, valore a destra: il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo.", "Name on the left, = sign, value on the right: the value is put in memory, and that is how the computer saves it. The name is used to find it again."],
["Il nome va a sinistra del segno =, il valore a destra.", "The name goes on the left of the = sign, the value on the right."],
["Quella riga mostra un valore, ma qui il nome punti non c'è ancora in memoria: prima va salvato con il segno =.", "That line shows a value, but here the name punti is not in memory yet: first it must be saved with the = sign."],
["Test finale 1: salvare un valore in memoria", "Final test 1: save a value in memory"],
["In memoria punti è collegato al valore 15. Scrivi tu la riga per", "In memory punti is linked to the value 15. Write the line to"],
["mostrare quel valore", "show that value"],
["Confronta il nome da cercare in memoria con il nome salvato: devono essere identici, lettera per lettera.", "Compare the name to look up in memory with the saved name: they must be identical, letter by letter."],
["In memoria il nome è punti, ma il programma cerca puntii, che non c'è in memoria.", "In memory the name is punti, but the program looks up puntii, which is not in memory."],
["salva 10 in memoria con il nome punti. Guarda il nome da cercare.", "it saves 10 in memory with the name punti. Look at the name to look up."],
["aggiorna punti aggiungendo 5. L'errore è nel nome da cercare.", "it updates punti by adding 5. The error is in the name to look up."],
["Segui le righe in ordine: prima in memoria c'è 4, poi il valore viene aggiornato prima di essere mostrato.", "Follow the lines in order: first in memory there is 4, then the value is updated before being shown."],
["Prima in memoria y vale 4, poi viene aggiornato a 5 e mostrato: 5.", "First in memory y is 4, then it is updated to 5 and shown: 5."],
["Il 4 è il valore iniziale, ma la seconda riga lo aggiorna prima che venga mostrato.", "The 4 is the starting value, but the second line updates it before it is shown."],
["La seconda riga prende il valore attuale (4), aggiunge 1 e salva il risultato (5) con lo stesso nome.", "The second line takes the current value (4), adds 1 and saves the result (5) with the same name."],
["Scrivi tu la riga per salvare in memoria il valore", "Write the line to save in memory the value"],
["con il nome", "with the name"],
["Nome a sinistra del segno =, valore a destra: eta, =, 41.", "Name on the left of the = sign, value on the right: eta, =, 41."],
["così il computer lo ricorda nella sua memoria.", "so the computer remembers it in its memory."],
["Scegli tra le opzioni qui sotto.", "Choose from the options below."],
["Primo esercizio: scrivi tu il codice", "First exercise: write the code yourself"],
["Ora scrivi tu, con la tastiera: collega il nome", "Now you write it, with the keyboard: link the name"],
["al valore", "to the value"],
["Scrivi la riga qui sotto — nome a sinistra, segno =, valore a destra — poi premi", "Write the line below — name on the left, = sign, value on the right — then press"],
["Sotto il campo trovi i tasti simbolo", "Below the field you will find the symbol keys"],
["per aiutarti.", "to help you."],
["Rinforzo: riconoscere il pezzo giusto", "Reinforcement: recognising the right piece"],
["Hai già scritto tu la riga", "You have already written the line"],
["Ora un piccolo rinforzo, diverso:", "Now a small reinforcement, a different kind:"],
["non devi scrivere", "you do not have to write"],
["devi", "you have to"],
["scegliere", "choose"],
["il pezzo giusto tra le opzioni, toccandolo.", "the right piece from the options, by tapping it."],
["Serve a fissare la forma della riga:", "It helps fix the shape of the line in your mind:"],
["nome a sinistra, segno =, valore a destra", "name on the left, = sign, value on the right"],
["Nella memoria del computer: nome, poi il valore collegato.", "In the computer's memory: name first, then the linked value."],
["Se una riga è incompleta, per esempio", "If a line is incomplete, for example"],
["a destra dell'uguale manca il valore.", "the value is missing to the right of the equals sign."],
["Nell'esercizio dopo la simulazione toccherai tu l'opzione giusta per completarla.", "In the exercise after the simulation, you will tap the right option to complete it."],
["Se è già chiaro, salta spiegazione e simulazione e vai all'esercizio di scelta.", "If it is already clear, skip the explanation and simulation and go to the choosing exercise."],
["Prova veloce: in eta = 30, cosa c'è a destra del segno =?", "Quick check: in eta = 30, what is to the right of the = sign?"],
["Il valore: 30", "The value: 30"],
["Il nome: eta", "The name: eta"],
["Il comando print", "The print command"],
["A destra del segno = c'è il valore, 30. A sinistra c'è il nome, eta. Nella memoria del computer: nome a sinistra, valore a destra.", "To the right of the = sign is the value, 30. To the left is the name, eta. In the computer's memory: name on the left, value on the right."],
["Simulazione: i pezzi della riga, uno alla volta", "Simulation: the pieces of the line, one at a time"],
["Qui guardi soltanto: nell'esercizio dopo sceglierai tu il pezzo mancante, toccandolo.", "Here you only watch: in the next exercise you will choose the missing piece yourself, by tapping it."],
["Rinforzo: scegli il pezzo mancante", "Reinforcement: choose the missing piece"],
["Qui non scrivi:", "Here you do not write:"],
["tocca l'opzione giusta", "tap the right option"],
["Cosa manca a destra dell'uguale? Scegli tra le opzioni qui sotto.", "What is missing to the right of the equals sign? Choose from the options below."],
["Tocca l'opzione che è un numero: a destra dell'uguale va il valore collegato al nome eta.", "Tap the option that is a number: to the right of the equals sign goes the value linked to the name eta."],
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
["Lezione 1 completata al 100% dopo il ripasso finale. Conta il livello di apprendimento, non il tempo 🔥", "Lesson 1 completed at 100% after the final review. Your level of learning is what counts, not time 🔥"],
["Lezione 1 fatta al 100% al primo colpo! Conta il livello di apprendimento, non il tempo 🔥", "Lesson 1 done at 100% on the first try! Your level of learning is what counts, not time 🔥"],
["Il tuo progresso", "Your progress"],
["Lezione 1 completata al 100%, ripasso finale incluso. Il Livello 1 è appena iniziato: i livelli successivi restano chiusi finché non superi il test di livello al 100%.", "Lesson 1 completed at 100%, final review included. Level 1 has just begun: the following levels stay locked until you pass the level test at 100%."],
["Lezione 1 completata al 100% dopo il ripasso finale, non al primo colpo: gli errori del primo tentativo sono stati rifatti giusti. Il Livello 1 è appena iniziato: i livelli successivi restano chiusi finché non superi il test di livello al 100%.", "Lesson 1 completed at 100% after the final review, not on the first try: the mistakes from the first attempt have been redone correctly. Level 1 has just begun: the following levels stay locked until you pass the level test at 100%."],
["Lezione 1 completata al 100% al primo colpo, senza ripasso finale. Il Livello 1 è appena iniziato: i livelli successivi restano chiusi finché non superi il test di livello al 100%.", "Lesson 1 completed at 100% on the first try, with no final review. Level 1 has just begun: the following levels stay locked until you pass the level test at 100%."],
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
["mostri il valore collegato a quel nome.", "you show what is inside."],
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
["non significa \"uguale\" come in matematica. Significa:", "does not mean \"equal\" as in maths. It means:"],
["E per mostrare cosa c'è dentro si usa", "And to show what is inside, you use"],
["IL COMPUTER MOSTRA", "THE COMPUTER SHOWS"],
["Simulazione: cambia il valore", "Simulation: change the value"],
["Tocca", "Tap"],
[" e ", " and "],
["tocca i pulsanti per cambiare il valore", "tap the buttons to change the value"],
["Diminuisci il valore", "Decrease the value"],
["Aumenta il valore", "Increase the value"],
["tocca per cambiare", "tap to change"],
["Scegli il valore di eta", "Choose the value of eta"],
["Quando hai provato, premi Continua.", "When you have tried, press Continue."],
["Completa il codice", "Complete the code"],
["e metterci dentro il numero 30. Cosa manca?", "and put the number 30 inside it. What is missing?"],
["Completare il codice: eta = 30", "Complete the code: eta = 30"],
["La forma è: nome, segno =, valore. Il valore va a destra dell'uguale.", "The form is: name, = sign, value. The value goes to the right of the equals sign."],
["Spiegazione: scrivere il codice tu", "Explanation: writing the code yourself"],
["Finora hai toccato opzioni già pronte. Ora scrivi tu una riga di codice vera, con la tastiera.", "So far you have tapped ready-made options. Now you write a real line of code yourself, with the keyboard."],
["La riga è sempre la stessa forma:", "The line always has the same form:"],
["Gli spazi intorno al segno", "The spaces around the"],
["non contano:", "sign do not matter:"],
["vanno bene uguale. Conta invece scrivere il nome giusto e il valore giusto.", "are both fine. What matters is writing the right name and the right value."],
["Se è già chiaro, salta spiegazione e simulazione e vai all'esercizio.", "If it is already clear, skip the explanation and simulation and go to the exercise."],
["Simulazione: il codice si scrive da solo", "Simulation: the code writes itself"],
["Guarda la riga comporsi pezzo per pezzo: premi", "Watch the line being built piece by piece: press"],
["Passo successivo", "Next step"],
["Premi Passo successivo per iniziare.", "Press Next step to begin."],
["Poi il segno = : metti dentro", "Then the = sign: put it inside"],
["Infine il valore: 30. Riga completa!", "Finally the value: 30. Line complete!"],
["✓ Fatto", "✓ Done"],
["Scrivi tu il codice", "Write the code yourself"],
["e mettici dentro il numero", "and put the number"],
[". Scrivi la riga qui sotto, poi premi", "inside it. Write the line below, then press"],
["Scrivi qui il codice", "Write the code here"],
["Scrivi il codice", "Write the code"],
["Verifica", "Check"],
["Scrivi tre pezzi in fila: il nome eta, il segno =, il numero 30. Gli spazi non contano.", "Write three pieces in a row: the name eta, the = sign, the number 30. Spaces do not matter."],
["Hai scritto tu la riga", "You wrote the line"],
["Manca il segno", "The"],
[", scritto esattamente così, prima del segno =.", ", written exactly like that, before the = sign."],
["Il 30 qui è un numero, va senza virgolette: le virgolette servono per i testi, li vedrai presto.", "Here 30 is a number, so no quotes: quotes are for text, you will see them soon."],
["Il valore deve essere il numero", "The value must be the number"],
[", dopo il segno =. Ricontrolla cosa hai scritto dopo l'uguale.", ", after the = sign. Check what you wrote after the equals sign."],
["Scrivere il codice: eta = 30", "Write the code: eta = 30"],
["Prova veloce: eta contiene 30. Cosa mostra print(eta)?", "Quick check: eta contains 30. What does print(eta) show?"],
["La parola eta", "The word eta"],
["Un errore", "An error"],
["Spiegazione: mostrare il contenuto", "Explanation: showing the contents"],
["Attenzione alla differenza:", "Mind the difference:"],
["con le virgolette mostrerebbe la parola eta. Le virgolette significano testo letterale.", "with quotes would show the word eta. Quotes mean literal text."],
["Simulazione: con e senza virgolette", "Simulation: with and without quotes"],
["Premi i due pulsanti e guarda la differenza nel risultato.", "Press the two buttons and look at the difference in the result."],
["— scegli cosa eseguire —", "— choose what to run —"],
["eta  (la parola, perché ci sono le virgolette)", "eta  (the word, because of the quotes)"],
["contiene già 30. Scrivi la riga per", "already contains 30. Write the line to"],
["mostrare il suo contenuto", "show its contents"],
[", poi premi", ", then press"],
["Per mostrare qualcosa si usa", "To show something you use"],
["Scrivere il codice: print(eta)", "Write the code: print(eta)"],
["Mostra i punti", "It shows the points"],
["Mostra 0", "It shows 0"],
["Spiegazione: il nome deve essere identico", "Explanation: the name must be identical"],
["lo stesso nome, lettera per lettera", "the same name, letter by letter"],
["Simulazione: cosa succede con un nome sbagliato", "Simulation: what happens with a wrong name"],
["Guarda la simulazione: premi", "Watch the simulation: press"],
["Esegui", "Run"],
["e osserva cosa fa il computer quando il nome è scritto male. Poi correggi e riesegui.", "and see what the computer does when the name is written wrong. Then fix it and run again."],
["— premi Esegui —", "— press Run —"],
["Correggi il nome in eta ed esegui", "Fix the name to eta and run"],
["✓ Funziona", "✓ It works"],
["Trova l'errore", "Find the error"],
["Questo programma si blocca con un errore. Tocca la riga sbagliata.", "This program stops with an error. Tap the wrong line."],
["Trovato!", "Found it!"],
[", ma il programma cerca", ", but the program looks for"],
[", che non esiste. Il computer è preciso: una lettera in più e non capisce più. È l'errore più comune di chi inizia, succede a tutti.", ", which does not exist. The computer is precise: one extra letter and it no longer understands. It is the most common beginner's error, it happens to everyone."],
["Questa riga va bene:", "This line is fine:"],
["Trovare l'errore: nome scritto male (etaa)", "Find the error: name written wrong (etaa)"],
["Prova veloce: punti vale 0, poi punti = punti + 10. Quanto vale punti?", "Quick check: punti is 0, then punti = punti + 10. What is punti now?"],
["Spiegazione: aggiornare un valore", "Explanation: updating a value"],
["Leggila da destra a sinistra:", "Read it from right to left:"],
[". Se punti valeva 0, dopo questa riga vale 10.", ". If punti was 0, after this line it is 10."],
["Simulazione: i punti che crescono", "Simulation: points growing"],
["Premi", "Press"],
["Aggiungi 10 punti", "Add 10 points"],
["valore attuale", "current value"],
["Riordina i passaggi", "Put the steps in order"],
["Un gioco assegna punti. Metti le righe nell'ordine giusto con le frecce ↑, poi premi", "A game awards points. Put the lines in the right order with the ↑ arrows, then press"],
["Sposta su", "Move up"],
["Riordinare i passaggi dei punti", "Put the points steps in order"],
["Ordine giusto!", "Right order!"],
["Ordine non ancora giusto.", "Order not right yet."],
["Prova veloce: x = 2, poi x = 9, poi print(x). Cosa mostra?", "Quick check: x = 2, then x = 9, then print(x). What does it show?"],
["Spiegazione: un solo valore alla volta", "Explanation: only one value at a time"],
["un solo valore alla volta", "only one value at a time"],
[": l'ultimo che ci hai messo. Se ci metti un nuovo valore, il vecchio sparisce, non si somma.", ": the last one you put in. If you put in a new value, the old one disappears, it is not added."],
[", come hai visto con i punti.", ", as you saw with the points."],
["Simulazione: il valore viene sostituito", "Simulation: the value is replaced"],
["— niente, per ora —", "— nothing, for now —"],
["dopo x = 5", "after x = 5"],
["dopo x = 8: il 5 è sparito, sostituito", "after x = 8: the 5 has disappeared, replaced"],
["print(x) mostra l'ultimo valore: 8", "print(x) shows the last value: 8"],
["✓ Fine della simulazione", "✓ End of the simulation"],
["Ultima prova: cosa mostra il computer?", "Last check: what does the computer show?"],
["Il 5 c'era all'inizio, ma poi", "The 5 was there at the start, but then"],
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
["con dentro il numero 15?", "with the number 15 inside?"],
["Test finale 1: creare una variabile", "Final test 1: create a variable"],
["contiene 15. Scrivi tu la riga per", "contains 15. Write the line to"],
["Con le virgolette mostreresti la parola punti, non il valore. Il nome va senza virgolette.", "With quotes you would show the word punti, not the value. The name goes without quotes."],
["Test finale 2: scrivere print(punti)", "Final test 2: write print(punti)"],
["Questo programma si blocca. Tocca la riga con l'errore.", "This program stops. Tap the line with the error."],
["aggiorna punti aggiungendo 5. L'errore è nel nome dentro print.", "it updates punti by adding 5. The error is in the name inside print."],
["Test finale 3: trovare l'errore nel nome", "Final test 3: find the error in the name"],
["Cosa mostra il computer?", "What does the computer show?"],
["y parte da 4, y = y + 1 lo porta a 5, print mostra 5.", "y starts at 4, y = y + 1 takes it to 5, print shows 5."],
["Il 4 è il valore iniziale, ma la seconda riga lo aggiorna prima della stampa.", "4 is the starting value, but the second line updates it before printing."],
["Test finale 4: prevedere il risultato", "Final test 4: predict the result"],
["con dentro il numero", "with the number"],
["Forma giusta: eta a sinistra dell'uguale, 41 a destra.", "Right form: eta to the left of the equals sign, 41 to the right."],
["Test finale 5: scrivere eta = 41", "Final test 5: write eta = 41"],
["Ora tocca a te: qui sotto puoi scrivere codice vero. Premi Esegui e guarda cosa mostra il computer. Poi cambia la parola tra virgolette, per esempio scrivi il tuo nome, e premi di nuovo Esegui.", "Now it is your turn: below you can write real code. Press Run and see what the computer shows. Then change the word in quotes, for example write your name, and press Run again."],
["Prova tu: premi Esegui. Poi cambia il numero 30 con la tua età vera e premi di nuovo Esegui: il computer esegue le righe dall'alto in basso, una alla volta.", "Try it: press Run. Then change the number 30 to your real age and press Run again: the computer runs the lines top to bottom, one at a time."],
["Prova tu: cambia il valore 30, premi Esegui e guarda il risultato. Se vuoi, aggiungi una riga nuova, per esempio punti = 0 e poi print(punti). Qui puoi sbagliare senza perdere niente: non conta nel punteggio.", "Try it: change the value 30, press Run and look at the result. If you like, add a new line, for example punti = 0 and then print(punti). Here you can make mistakes and lose nothing: it does not count towards the score."],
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
[". Test di fine livello al primo colpo:", ". End-of-level test on the first try:"],
["Lezione completata al 100% dopo il ripasso finale, non al primo colpo.", "Lesson completed at 100% after the final review, not on the first try."],
["Lezione completata al 100% al primo colpo.", "Lesson completed at 100% on the first try."],
["Finisci la lezione", "Finish the lesson"],
["Torna alla home", "Back to home"],
["Ripasso finale", "Final review"],
["Test finale", "Final test"],
["Spiegazione", "Explanation"],
["Simulazione", "Simulation"],
["Esercizio", "Exercise"],
["da rifare", "to redo"],
["Cos'è una variabile, in parole semplici?", "What is a variable, in simple words?"],
["Perché = non significa «uguale»?", "Why does = not mean \"equal\"?"],
["A cosa serve print()?", "What is print() for?"],
["Se sbaglio un esercizio, cosa succede?", "What happens if I get an exercise wrong?"],
["Niente di grave: l'app ti spiega perché e ti fa riprovare subito. L'esercizio finisce in «Da ripassare» nella home, così lo rivedi finché non lo fai giusto al primo colpo. Sbagliare qui è parte del metodo.", "Nothing serious: the app explains why and lets you try again right away. The exercise ends up in \"To review\" on the home screen, so you see it again until you get it right on the first try. Making mistakes here is part of the method."],
["Una ", "A "],
["variabile", "variable"],
["Con ", "With "],
["Lezione 1 · 100%", "Lesson 1 · 100%"],
["Lezione in corso: riprendi da dove eri, con calma. Conta capire bene, non fare in fretta.", "Lesson in progress: pick up where you left off, calmly. What matters is understanding well, not rushing."],
["Lezione 1 · in corso", "Lesson 1 · in progress"],
["Lezione in corso: il punto è salvato, riprendi da dove eri. È completata solo con tutto giusto, ripasso finale incluso.", "Lesson in progress: your place is saved, pick up where you left off. It is complete only when everything is right, final review included."],
["eta (la parola, perché ci sono le virgolette)", "eta (the word, because of the quotes)"],
["Il segno ", "The "],
["Ho già capito, salta l'introduzione →", "I already get it, skip the introduction →"],
["Le variabili — un nome collegato a un valore", "Variables — a name linked to a value"],
["è un nome collegato a un valore, che il computer ricorda nella sua memoria.", "is a name linked to a value, that the computer remembers in its memory."],
["colleghi un nome a un valore: a sinistra il nome, a destra il valore.", "you link a name to a value: the name on the left, the value on the right."],
["cerchi quel nome nella memoria e mostri il suo valore: print non salva niente, guarda soltanto.", "you look for that name in memory and show its value: print does not save anything, it only looks."],
["Se cambi il valore collegato al nome, il programma usa il nuovo valore: nella memoria il nuovo valore sostituisce il vecchio e il nome resta lo stesso.", "If you change the value linked to the name, the program uses the new value: in memory the new value replaces the old one and the name stays the same."],
["Cos'è un programma?", "What is a program?"],
["Partiamo proprio dall'inizio, senza dare niente per scontato.", "Let's start right from the beginning, taking nothing for granted."],
["Un", "A"],
["programma", "program"],
["è una", "is a"],
["lista di istruzioni", "list of instructions"],
["che il computer esegue", "that the computer runs"],
["in ordine, una riga alla volta", ", in order, one line at a time"],
[", dall'alto in basso.", ", from top to bottom."],
["Un'", "An "],
["istruzione", "instruction"],
["è un singolo ordine per il computer, per esempio: «ricorda questo numero» oppure «mostra questo risultato sullo schermo».", "is a single order for the computer, for example: \"remember this number\" or \"show this result on the screen\"."],
["Pensa a una ricetta di cucina: prima fai il passo 1, poi il passo 2, poi il passo 3. Se salti un passo o li fai in ordine sbagliato, il risultato cambia. Con il computer è uguale, con una differenza importante: il computer", "Think of a cooking recipe: first you do step 1, then step 2, then step 3. If you skip a step or do them in the wrong order, the result changes. It is the same with a computer, with one important difference: the computer"],
["non capisce e non indovina", "does not understand and does not guess"],
[". Fa esattamente quello che c'è scritto, anche se è sbagliato. Per questo le istruzioni vanno scritte in modo preciso.", ". It does exactly what is written, even if it is wrong. That is why instructions must be written precisely."],
["Se è già chiaro, salta l'introduzione e vai dritto alle variabili.", "If it is already clear, skip the introduction and go straight to variables."],
["Prova veloce: in un programma, in che ordine il computer esegue le istruzioni?", "Quick check: in a program, in what order does the computer run the instructions?"],
["Una riga alla volta, dall'alto in basso", "One line at a time, from top to bottom"],
["Tutte insieme nello stesso momento", "All together at the same moment"],
["Dall'ultima alla prima", "From the last one to the first"],
["Il computer esegue una riga alla volta, dall'alto in basso, come leggi una ricetta: prima il passo 1, poi il passo 2.", "The computer runs one line at a time, from top to bottom, like reading a recipe: first step 1, then step 2."],
["Cos'è Python?", "What is Python?"],
["Il computer non capisce l'italiano. Per dargli le istruzioni serve una", "The computer does not understand English. To give it instructions you need a"],
["lingua speciale", "special language"],
[", con parole e regole precise.", ", with precise words and rules."],
["è una di queste lingue. Si chiama «linguaggio di programmazione», ma in parole semplici è questo:", "is one of these languages. It is called a \"programming language\", but in simple words it is this:"],
["noi scriviamo le istruzioni in Python, e Python le fa eseguire al computer", "we write the instructions in Python, and Python makes the computer run them"],
["Esempio di una riga in Python:", "Example of a line in Python:"],
["Vuol dire: «computer, mostra sullo schermo la parola Ciao». Tra poco vedrai che cosa significa ogni pezzo.", "It means: \"computer, show the word Ciao on the screen\". Soon you will see what each piece means."],
["Non devi scaricare o installare niente per questa lezione:", "You do not need to download or install anything for this lesson:"],
["Python lo provi qui dentro l'app", ", you try Python right here inside the app"],
[", scrivendo le righe e vedendo subito cosa fa il computer.", ", writing the lines and seeing right away what the computer does."],
["Prova veloce: cos'è Python?", "Quick check: what is Python?"],
["Una lingua per scrivere istruzioni per il computer", "A language for writing instructions for the computer"],
["Un animale che programma da solo", "An animal that programs by itself"],
["Un'app di messaggi", "A messaging app"],
["Python è una lingua: noi scriviamo le istruzioni in Python e il computer le esegue. In questa lezione lo provi qui dentro l'app, non devi scaricare niente.", "Python is a language: we write the instructions in Python and the computer runs them. In this lesson you try it right here inside the app, you do not need to download anything."],
["Cos'è il codice?", "What is code?"],
["Il", "The"],
["codice", "code"],
["sono le istruzioni scritte,", "is the written instructions,"],
["riga per riga", "line by line"],
[". Ogni riga è un'istruzione, cioè un singolo ordine.", ". Each line is an instruction, that is, a single order."],
["Il codice si legge", "Code is read"],
["dall'alto in basso", "from top to bottom"],
[", una riga alla volta, perché è in quell'ordine che il computer lo esegue.", ", one line at a time, because that is the order in which the computer runs it."],
["Qui ci sono due righe: prima il computer ricorda che", "Here there are two lines: first the computer remembers that"],
["vale 30, poi mostra quel valore sullo schermo. Non preoccuparti se ora non è tutto chiaro: nelle prossime schermate lo vediamo pezzo per pezzo, con calma.", "is 30, then it shows that value on the screen. Do not worry if it is not all clear yet: in the next screens we will look at it piece by piece, calmly."],
["Un'ultima parola: un", "One last word: an"],
["errore", "error"],
["è quando il computer trova un'istruzione che non può eseguire, per esempio un nome scritto male. Si ferma e lo segnala. Succede a tutti, anche a chi programma da anni: l'importante è capire perché.", "is when the computer finds an instruction it cannot run, for example a name written wrong. It stops and reports it. It happens to everyone, even to people who have programmed for years: what matters is understanding why."],
["Prova veloce: come si legge il codice?", "Quick check: how do you read code?"],
["Dall'alto in basso, una riga alla volta", "From top to bottom, one line at a time"],
["Dal basso in alto", "From bottom to top"],
["Si legge solo l'ultima riga", "You only read the last line"],
["Il codice si legge dall'alto in basso, una riga alla volta: è l'ordine in cui il computer esegue le istruzioni.", "Code is read from top to bottom, one line at a time: that is the order in which the computer runs the instructions."],
["Simulazione: il computer esegue una riga alla volta", "Simulation: the computer runs one line at a time"],
["Premi", "Press"],
["e guarda: il computer fa una riga alla volta, dall'alto in basso.", "and watch: the computer does one line at a time, from top to bottom."],
["Premi Passo successivo per iniziare.", "Press Next step to begin."],
["Prima riga eseguita: il computer ricorda che eta vale 30. Sullo schermo non si vede ancora niente.", "First line run: the computer remembers that eta is 30. Nothing is visible on the screen yet."],
["Seconda riga eseguita: il computer mostra il valore di eta, cioè 30.", "Second line run: the computer shows the value of eta, that is, 30."],
["Prova veloce: in eta = 30, qual è il nome e qual è il valore?", "Quick check: in eta = 30, what is the name and what is the value?"],
["Nome: eta · Valore: 30", "Name: eta · Value: 30"],
["Nome: 30 · Valore: eta", "Name: 30 · Value: eta"],
["Nome: print · Valore: 30", "Name: print · Value: 30"],
["A sinistra dell'uguale c'è il nome, eta. A destra c'è il valore collegato a quel nome, 30. Nella memoria del computer: nome a sinistra, valore a destra.", "To the left of the equals sign is the name, eta. To the right is the value linked to that name, 30. In the computer's memory: name on the left, value on the right."],
["Una variabile è un nome collegato a un valore", "A variable is a name linked to a value"],
["Prima le parole nuove, una alla volta. Una", "First the new words, one at a time. A"],
["variabile", "variable"],
["è un", "is a"],
["nome che dai a un valore", "name you give to a value"],
["per farlo ricordare al computer. Un", "so the computer remembers it. A"],
["valore", "value"],
["è il dato da ricordare: per esempio un numero, come 30, oppure una parola, come il nome di una persona.", "is the data to remember: for example a number, like 30, or a word, like a person's name."],
["Il computer ha una", "The computer has a"],
["memoria", "memory"],
[": è il posto dove ricorda nomi e valori mentre il programma viene eseguito. Quando colleghi un nome a un valore, il computer lo ricorda nella sua memoria. Quando poi usi quel nome, il computer cerca nella memoria e ritrova il valore. Se cambi il valore, nella memoria il nuovo valore sostituisce il vecchio e il nome resta lo stesso.", ": it is the place where it remembers names and values while the program runs. When you link a name to a value, the computer remembers it in its memory. When you later use that name, the computer looks in its memory and finds the value. If you change the value, in memory the new value replaces the old one and the name stays the same."],
["In Python si scrive così:", "In Python you write it like this:"],
["nome ↑ · valore ricordato nella memoria ↓", "name ↑ · value remembered in memory ↓"],
["Leggila così:", "Read it like this:"],
["a sinistra dell'uguale c'è il nome", "to the left of the equals sign is the name"],
["a destra c'è il valore", "to the right is the value"],
["collega questo nome a questo valore", "link this name to this value"],
[", cioè «computer, nella tua memoria ricorda che eta vale 30».", ", that is, \"computer, in your memory remember that eta is 30\"."],
["Il valore può anche essere una parola, per esempio il nome di una persona. Le parole vanno tra virgolette:", "The value can also be a word, for example a person's name. Words go in quotes:"],
["Qui il computer ricorda nella sua memoria che il nome", "Here the computer remembers in its memory that the name"],
["è collegato alla parola Marco. Le virgolette dicono che Marco è una parola da prendere così com'è, non un nome da cercare nella memoria.", "is linked to the word Marco. The quotes say that Marco is a word to take as it is, not a name to look for in memory."],
["Quando vuoi", "When you want to"],
["vedere", "see"],
["il valore collegato a un nome, usi", "the value linked to a name, you use"],
[". La parola print è inglese e vuol dire «mostra sullo schermo».", ". The word print is English and means \"show on the screen\"."],
["significa: «cerca eta nella memoria e mostra il suo valore». print non salva niente nella memoria: guarda soltanto. Senza virgolette, eta è un nome da cercare nella memoria; con le virgolette,", "means: \"look for eta in memory and show its value\". print does not save anything in memory: it only looks. Without quotes, eta is a name to look for in memory; with quotes,"],
["mostrerebbe la parola eta così com'è:", "would show the word eta as it is:"],
["Il nome resta lo stesso, cambia solo il valore collegato: nella memoria il nuovo valore sostituisce il vecchio e il nome resta lo stesso.", "The name stays the same, only the linked value changes: in memory the new value replaces the old one and the name stays the same."],
["A destra dell'uguale va il valore collegato al nome eta: un numero. Quale opzione è un numero?", "To the right of the equals sign goes the value linked to the name eta: a number. Which option is a number?"],
["Vuoi collegare il nome", "You want to link the name"],
["al valore 30, così il computer lo ricorda nella sua memoria. Cosa manca a destra dell'uguale?", "to the value 30, so the computer remembers it in its memory. What is missing to the right of the equals sign?"],
["collega il nome eta al valore 30: da ora il computer ricorda che eta vale 30.", "links the name eta to the value 30: from now on the computer remembers that eta is 30."],
["collegherebbe eta a se stesso, ma eta non ha ancora nessun valore: nella memoria non c'è ancora nessun valore collegato a eta. A destra serve un valore vero: il numero 30.", "would link eta to itself, but eta has no value yet: there is no value linked to eta in memory yet. To the right you need a real value: the number 30."],
["è il comando per mostrare sullo schermo, non è un valore. A destra dell'uguale serve il valore: il numero 30.", "is the command for showing on the screen, it is not a value. To the right of the equals sign you need the value: the number 30."],
["Prova veloce: quale riga collega il nome eta al valore 30?", "Quick check: which line links the name eta to the value 30?"],
["La forma è: nome a sinistra, segno =, valore a destra. Nella memoria del computer: prima il nome, poi il suo valore.", "The form is: name on the left, = sign, value on the right. In the computer's memory: first the name, then its value."],
["La riga è sempre la stessa forma:", "The line always has the same form:"],
["nome a sinistra, segno =, valore a destra", "name on the left, = sign, value on the right"],
[". Nella memoria del computer: nome, poi il valore collegato.", ". In the computer's memory: name, then the linked value."],
["Prima il nome: eta, da ricordare nella memoria del computer", "First the name: eta, to remember in the computer's memory"],
["Poi il segno = : collega questo nome a un valore", "Then the = sign: link this name to a value"],
["Infine il valore: 30. Riga completa: eta è collegato a 30!", "Finally the value: 30. Line complete: eta is linked to 30!"],
["Collega il nome", "Link the name"],
["al valore", "to the value"],
[", così il computer lo ricorda nella sua memoria. Scrivi la riga qui sotto, poi premi", ", so the computer remembers it in its memory. Write the line below, then press"],
[": nome a sinistra, segno =, valore a destra. È codice vero, lo stesso che scriveresti in Python.", ": name on the left, = sign, value on the right. It is real code, the same you would write in Python."],
["Non hai scritto niente: scrivi il nome eta, il segno = e il valore 30.", "You have not written anything: write the name eta, the = sign and the value 30."],
[": è lui che collega il nome al valore. Forma: nome, =, valore.", "sign is missing: it is what links the name to the value. Form: name, =, value."],
["Il nome deve essere", "The name must be"],
[", scritto esattamente così, a sinistra del segno =.", ", written exactly like that, to the left of the = sign."],
["Prova veloce: eta è collegato a 30. Cosa mostra print(eta)?", "Quick check: eta is linked to 30. What does print(eta) show?"],
["Senza virgolette, print(eta) vuol dire «cerca eta nella memoria e mostrami il suo valore»: mostra 30. print non salva niente nella memoria: guarda soltanto.", "Without quotes, print(eta) means \"look for eta in memory and show me its value\": it shows 30. print does not save anything in memory: it only looks."],
["Spiegazione: mostrare un valore con print", "Explanation: showing a value with print"],
["Collegare un nome a un valore non basta a vederlo: il computer lo ricorda in silenzio. Per", "Linking a name to a value is not enough to see it: the computer remembers it silently. To"],
["il valore sullo schermo usi", "the value on the screen you use"],
[", con il nome tra parentesi. Ricorda: print è inglese e vuol dire «mostra sullo schermo».", ", with the name in brackets. Remember: print is English and means \"show on the screen\"."],
["vuol dire «cerca eta nella memoria e mostrami il suo valore» e mostra 30. Invece", "means \"look for eta in memory and show me its value\" and shows 30. Instead"],
[", con le virgolette, mostra la parola eta, perché le virgolette significano: «questo è testo da mostrare così com'è, non è un nome da cercare nella memoria».", ", with quotes, shows the word eta, because quotes mean: \"this is text to show as it is, it is not a name to look for in memory\"."],
["30  (il valore collegato al nome eta)", "30  (the value linked to the name eta)"],
["30 (il valore collegato al nome eta)", "30 (the value linked to the name eta)"],
["Scrivi print, poi tra parentesi il nome eta, senza virgolette: così chiedi il valore collegato a quel nome.", "Write print, then the name eta in brackets, without quotes: that way you ask for the value linked to that name."],
["Il nome", "The name"],
["è già collegato al valore 30. Scrivi la riga per", "is already linked to the value 30. Write the line to"],
["mostrare quel valore", "show that value"],
["sullo schermo, poi premi", "on the screen, then press"],
["vuol dire «mostrami il valore collegato al nome eta»: il computer mostrerebbe 30.", "means \"show me the value linked to the name eta\": the computer would show 30."],
["Non hai scritto niente: serve print, con il nome eta tra parentesi.", "You have not written anything: you need print, with the name eta in brackets."],
["Hai usato le virgolette: così il computer mostra la parola eta, non il valore collegato. Il nome va senza virgolette.", "You used quotes: that way the computer shows the word eta, not the linked value. The name goes without quotes."],
["Per mostrare un valore si usa", "To show a value you use"],
[", con il nome tra parentesi.", ", with the name in brackets."],
["Mancano le parentesi: il nome va tra parentesi, subito dopo print.", "The brackets are missing: the name goes in brackets, right after print."],
["Tra parentesi deve esserci esattamente il nome:", "Inside the brackets there must be exactly the name:"],
["Prova veloce: nella memoria il nome è punti. Cosa succede con print(punto)?", "Quick check: the name in memory is punti. What happens with print(punto)?"],
["Errore: il nome punto non esiste", "Error: the name punto does not exist"],
["Il nome deve essere identico, lettera per lettera: per la memoria del computer punto e punti sono due nomi diversi. Il nome punto non c'è nella memoria: errore.", "The name must be identical, letter by letter: for the computer's memory punto and punti are two different names. The name punto is not in memory: error."],
["Quando colleghi un nome a un valore, il computer ricorda quel nome esatto nella sua memoria. Quando poi usi quel nome, deve essere", "When you link a name to a value, the computer remembers that exact name in its memory. When you later use that name, it must be"],
["Se scrivi il nome anche solo un po' diverso, per il computer è un altro nome, che non c'è nella memoria del computer. Il programma si blocca con un", "If you write the name even slightly differently, for the computer it is another name, which is not in the computer's memory. The program stops with an"],
[", cioè si ferma e segnala che qualcosa non va. Non è cattiveria: il computer non indovina, esegue alla lettera.", ", that is, it stops and reports that something is wrong. It is not being mean: the computer does not guess, it follows instructions to the letter."],
["ERRORE: il nome etaa non esiste", "ERROR: the name etaa does not exist"],
["Confronta il nome collegato al valore con il nome usato in print: sono identici, lettera per lettera?", "Compare the name linked to the value with the name used in print: are they identical, letter by letter?"],
["Nella memoria il nome è", "The name in memory is"],
[", che non c'è nella memoria del computer. Il computer è preciso: una lettera in più e non trova più niente. È l'errore più comune di chi inizia, succede a tutti.", ", which is not in the computer's memory. The computer is precise: one extra letter and it finds nothing. It is the most common beginner's error, it happens to everyone."],
["collega il nome eta al valore 30. L'errore è nell'altra riga: guarda bene il nome usato in print.", "it links the name eta to the value 30. The error is in the other line: look closely at the name used in print."],
["Prendi il valore attuale collegato a punti (0), aggiungi 10 e collega punti al nuovo valore: 10.", "Take the current value linked to punti (0), add 10 and link punti to the new value: 10."],
["Spesso vuoi partire dal valore già collegato a un nome e cambiarlo. Esempio: i punti di un gioco che aumentano. In Python si scrive così:", "Often you want to start from the value already linked to a name and change it. Example: the points in a game going up. In Python you write it like this:"],
["prendi il valore attuale di punti, aggiungi 10, e collega punti a questo nuovo valore", "take the current value of punti, add 10, and link punti to this new value"],
[". Se punti valeva 0, dopo questa riga vale 10. Il nome resta punti, nella memoria il nuovo valore sostituisce il vecchio.", ". If punti was 0, after this line it is 10. The name stays punti, in memory the new value replaces the old one."],
["Non puoi aggiungere punti a un nome che non esiste ancora, e mostrare il risultato prima di averlo calcolato non ha senso.", "You cannot add points to a name that does not exist yet, and showing the result before calculating it makes no sense."],
["qualche volta e guarda il valore collegato al nome punti, il codice e il risultato muoversi insieme.", "a few times and watch the value linked to the name punti, the code and the result move together."],
["Prima colleghi punti a 0, poi aggiungi 10, solo alla fine mostri il risultato.", "First you link punti to 0, then you add 10, and only at the end you show the result."],
["Prima colleghi punti a 0, poi aggiungi 10 (", "First you link punti to 0, then you add 10 ("],
["significa: prendi il valore attuale, aggiungi 10 e collega punti al nuovo valore), infine mostri 10.", "means: take the current value, add 10 and link punti to the new value), finally you show 10."],
["Pensa alla storia: il nome punti deve esistere prima di aggiungere punti, e il risultato si mostra alla fine. Sposta le righe e verifica di nuovo.", "Think of the story: the name punti must exist before you add points, and the result is shown at the end. Move the lines and check again."],
["Il nuovo valore sostituisce il vecchio: x è collegato solo a 9, nella memoria, per quel nome, resta un solo valore alla volta.", "The new value replaces the old one: x is linked only to 9, in memory, for that name, only one value remains at a time."],
["Un nome è collegato a", "A name is linked to"],
[": l'ultimo che gli hai collegato. Nella memoria, per quel nome, c'è un solo valore alla volta: se lo cambi, il vecchio valore sparisce e resta il nuovo. Non si sommano.", ": the last one you linked to it. In memory, for that name, there is only one value at a time: if you change it, the old value disappears and the new one remains. They are not added together."],
["Alla fine x è collegato solo a 8. Per sommare davvero dovresti scrivere", "In the end x is linked only to 8. To really add, you would write"],
["e guarda il valore collegato al nome x mentre il programma esegue una riga alla volta.", "and watch the value linked to the name x while the program runs one line at a time."],
["nome non ancora creato", "name not created yet"],
["x prima è collegato a 5, poi lo colleghi a 8: il vecchio valore viene sostituito, nella memoria il nuovo valore sostituisce il vecchio e il nome resta lo stesso.", "x is first linked to 5, then you link it to 8: the old value is replaced, in memory the new value replaces the old one and the name stays the same."],
["x prima è collegato a 5, poi lo colleghi a 8 e il 5 sparisce: un nome ha un solo valore alla volta, l'ultimo collegato.", "x is first linked to 5, then you link it to 8 and the 5 disappears: a name has only one value at a time, the last one linked."],
["lo ha sostituito. Il nome x è collegato sempre all'ultimo valore.", "replaced it. The name x is always linked to the last value."],
["La forma è: nome a sinistra, segno =, valore a destra. print serve a mostrare, non a collegare.", "The form is: name on the left, = sign, value on the right. print is for showing, not for linking."],
["Quale riga collega il nome", "Which line links the name"],
["al valore 15?", "to the value 15?"],
["Nome a sinistra, segno =, valore a destra: punti = 15.", "Name on the left, = sign, value on the right: punti = 15."],
["Il nome va a sinistra dell'uguale, il valore a destra, nome a sinistra e valore a destra nella memoria del computer.", "The name goes to the left of the equals sign, the value to the right, name on the left and value on the right in the computer's memory."],
["print mostra un valore, ma qui il nome punti non esiste ancora: prima va collegato a un valore con =.", "print shows a value, but here the name punti does not exist yet: first it must be linked to a value with =."],
["Per mostrare un valore si usa print, con il nome tra parentesi e senza virgolette.", "To show a value you use print, with the name in brackets and without quotes."],
["è collegato al valore 15. Scrivi tu la riga per", "is linked to the value 15. Write the line to"],
["mostrare quel valore", "show that value"],
["vuol dire «mostrami il valore collegato al nome punti»: 15.", "means \"show me the value linked to the name punti\": 15."],
["Non hai scritto niente: serve print, con il nome punti tra parentesi.", "You have not written anything: you need print, with the name punti in brackets."],
["Serve print con il nome tra parentesi: print(punti).", "You need print with the name in brackets: print(punti)."],
["Confronta il nome dentro print con il nome nella memoria: devono essere identici, lettera per lettera.", "Compare the name inside print with the name in memory: they must be identical, letter by letter."],
["Nella memoria il nome è punti, ma il programma cerca puntii, che non c'è nella memoria del computer.", "The name in memory is punti, but the program looks for puntii, which is not in the computer's memory."],
["collega il nome punti al valore 15. Guarda il nome usato in print.", "it links the name punti to the value 15. Look at the name used in print."],
["Segui le righe in ordine: y parte da 4, poi y = y + 1 collega y al nuovo valore prima della stampa.", "Follow the lines in order: y starts at 4, then y = y + 1 links y to the new value before printing."],
["y = y + 1 non collega y a 1: prende il valore attuale (4), aggiunge 1 e collega y al risultato (5).", "y = y + 1 does not link y to 1: it takes the current value (4), adds 1 and links y to the result (5)."],
["Nome a sinistra dell'uguale, valore a destra: eta, =, 41.", "Name to the left of the equals sign, value to the right: eta, =, 41."],
["Scrivi tu la riga per collegare il nome", "Write the line to link the name"],
["al valore", "to the value"],
["eta = 41: nome a sinistra, segno =, valore a destra.", "eta = 41: name on the left, = sign, value on the right."],
["Non hai scritto niente: nome eta, segno =, valore 41.", "You have not written anything: name eta, = sign, value 41."],
["Manca il segno =: è lui che collega il nome al valore.", "The = sign is missing: it is what links the name to the value."],
["Cos'è un programma?", "What is a program?"],
["È una lista di istruzioni che il computer esegue in ordine, una riga alla volta, dall'alto in basso. Un'istruzione è un singolo ordine, per esempio «ricorda questo numero» o «mostra questo risultato».", "It is a list of instructions that the computer runs in order, one line at a time, from top to bottom. An instruction is a single order, for example \"remember this number\" or \"show this result\"."],
["È una lingua per scrivere le istruzioni per il computer. Noi scriviamo le istruzioni in Python e Python le fa eseguire al computer. In questa lezione lo provi qui dentro l'app: non devi scaricare niente.", "It is a language for writing instructions for the computer. We write the instructions in Python and Python makes the computer run them. In this lesson you try it right here inside the app: you do not need to download anything."],
["Sono le istruzioni scritte, riga per riga. Si legge dall'alto in basso, perché è in quell'ordine che il computer le esegue.", "It is the written instructions, line by line. You read it from top to bottom, because that is the order in which the computer runs them."],
["È un nome che dai a un valore perché il computer lo ricordi nella sua memoria. eta = 34 significa: «computer, nella tua memoria ricorda che eta vale 34». Quando usi il nome, il computer cerca nella memoria e ritrova il valore. Se cambi il valore, nella memoria il nuovo sostituisce il vecchio e il nome resta lo stesso.", "It is a name you give to a value so the computer remembers it in its memory. eta = 34 means: \"computer, in your memory remember that eta is 34\". When you use the name, the computer looks in its memory and finds the value. If you change the value, in memory the new one replaces the old one and the name stays the same."],
["In Python = è un'azione: «collega questo nome a questo valore», cioè «nella tua memoria ricorda che eta vale 30». A sinistra c'è il nome, a destra il valore. Per chiedere «sono uguali?» si usa ==, con due segni: lo vedrai nelle prossime lezioni.", "In Python, = is an action: \"link this name to this value\", that is, \"in your memory remember that eta is 30\". The name is on the left, the value on the right. To ask \"are they equal?\" you use ==, with two signs: you will see it in the next lessons."],
["Print è inglese e vuol dire «mostra sullo schermo». print(eta) vuol dire «cerca eta nella memoria e mostrami il suo valore». print non salva niente nella memoria: guarda soltanto. Senza virgolette un nome va cercato nella memoria; con le virgolette, print(\"eta\") mostra la parola eta così com'è. Senza print, il programma lavora in silenzio e tu non vedi niente.", "Print is English and means \"show on the screen\". print(eta) means \"look for eta in memory and show me its value\". print does not save anything in memory: it only looks. Without quotes, a name must be looked for in memory; with quotes, print(\"eta\") shows the word eta as it is. Without print, the program works in silence and you see nothing."],
["e guarda cosa succede al codice e al risultato.", "and watch what happens to the code and the result."],
["E l'ordine delle righe conta: il computer le esegue una dopo l'altra,", "And the order of the lines matters: the computer runs them one after another,"],
[", che non c'è nella memoria del computer. Il computer è preciso: una lettera in più e non trova più niente. È l'errore più comune di chi inizia, succede a tutti.", ", which is not in the computer's memory. The computer is precise: one extra letter and it finds nothing. It is the most common beginner's error, it happens to everyone."],
["Ora scrivi tu una riga che collega un nome a un valore, così il computer lo ricorda nella sua memoria.", "Now write a line yourself that links a name to a value, so the computer remembers it in its memory."],
["Puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.", "You can write things that are different from the example: what matters is that it is correct."],
["Per esempio", "For example"],
[", oppure", ", or"],
[". Nome a sinistra, segno =, valore a destra. Poi premi", ". Name on the left, = sign, value on the right. Then press"],
["Scrivi tre pezzi in fila: un nome scelto da te, il segno =, un valore (numero, oppure parola tra virgolette). Gli spazi non contano e puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.", "Write three pieces in a row: a name you choose, the = sign, a value (a number, or a word in quotes). Spaces do not matter and you can write things that are different from the example: what matters is that it is correct."],
["Scrivere il codice: collegare un nome a un valore", "Write the code: link a name to a value"],
["Hai già scritto tu una riga che collega un nome a un valore.", "You have already written a line yourself that links a name to a value."],
["Scrivi tu una riga", "Write a line yourself"],
["che mostra qualcosa sullo schermo. Puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto. Per esempio", "that shows something on the screen. You can write things that are different from the example: what matters is that it is correct. For example"],
["mostra il valore collegato a eta, mentre", "shows the value linked to eta, while"],
["mostra la parola Ciao. Poi premi", "shows the word Ciao. Then press"],
["Scrivi print, poi tra parentesi la cosa da mostrare: un nome già collegato senza virgolette, una parola tra virgolette, oppure un numero. Puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.", "Write print, then in brackets the thing to show: an already linked name without quotes, a word in quotes, or a number. You can write things that are different from the example: what matters is that it is correct."],
["Scrivere il codice: mostrare qualcosa con print", "Write the code: show something with print"],
["Forme equivalenti corrette sono sempre accettate: spazi diversi, virgolette diritte, curve o singole, e calcoli che danno lo stesso valore, per esempio eta = 40 + 1 invece di eta = 41. Una forma corretta non viene mai segnata sbagliata solo perché è diversa da quella prevista.", "Correct equivalent forms are always accepted: different spacing, straight, curly or single quotes, and calculations that give the same value, for example eta = 40 + 1 instead of eta = 41. A correct form is never marked wrong just because it is different from the expected one."],

["salvataggio serie", "streak saver"],
["Salvataggio della serie", "Streak saver"],
["LIVELLO 1 · UNITÀ 1", "LEVEL 1 · UNIT 1"],
["Obiettivo dell'unità", "Unit goal"],
["Salvare nome ed età in memoria e mostrarli con un piccolo programma.", "Save a name and an age in memory and show them with a small program."],
["📖 Guida da rileggere", "📖 Guide to re-read"],
["Guida breve", "Short guide"],
["Un programma è una lista di istruzioni eseguite in ordine, una riga alla volta.", "A program is a list of instructions run in order, one line at a time."],
["Python è la lingua con cui scrivi le istruzioni. Il codice sono le istruzioni scritte, riga per riga.", "Python is the language you write instructions in. Code is the written instructions, line by line."],
["Un valore è un dato da ricordare. Il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo.", "A value is a piece of data to remember. The value is put in memory, and that is how the computer saves it. The name is used to find it again."],
["Il segno = collega un nome a un valore: nome a sinistra, valore a destra. Solo dopo questa spiegazione, ecco un esempio:", "The = sign links a name to a value: name on the left, value on the right. Only after this explanation, here is an example:"],
["Print vuol dire mostra sullo schermo. Senza virgolette cerca il nome in memoria; con le virgolette mostra la parola così com'è. Esempio già spiegato:", "Print means show on the screen. Without quotes it looks for the name in memory; with quotes it shows the word as it is. Example already explained:"],
["Il nome deve essere identico, lettera per lettera. Per ogni nome c'è un solo valore alla volta: il nuovo sostituisce il vecchio.", "The name must be identical, letter by letter. For each name there is only one value at a time: the new one replaces the old one."],
["La strada della Lezione 1", "The Lesson 1 road"],
["Una tappa per argomento, senza limiti di tempo. Le tappe successive sono chiuse finché non finisci quella prima. Il punto si salva dopo ogni passo: puoi fermarti e riprendere.", "One stage per topic, with no time limit. The next stages stay locked until you finish the one before. Your place is saved after every step: you can stop and resume."],
["chiusa 🔒", "locked 🔒"],
["🔁 Ripasso di oggi", "🔁 Today's review"],
["Argomenti già visti da ripassare dopo 1, 3 e 7 giorni, mescolati. Tocca un argomento e rifai un esercizio.", "Topics you have already seen, to review after 1, 3 and 7 days, mixed together. Tap a topic and redo an exercise."],
["Ripassa →", "Review →"],
["🏆 Traguardi", "🏆 Achievements"],
["Serie di giorni: se salti un giorno, il salvataggio 🛡️ protegge la serie una volta. Poi si ricarica dopo 7 giorni.", "Day streak: if you skip a day, the saver 🛡️ protects your streak once. Then it recharges after 7 days."],
["Prima lezione completata", "First lesson completed"],
["Mini-progetto completato", "Mini-project completed"],
["Test di livello al 100% al primo colpo", "Level test at 100% on the first try"],
["Serie di 3 giorni", "3-day streak"],
["Primo ripasso programmato fatto", "First scheduled review done"],
["raggiunto", "reached"],
["da raggiungere", "to reach"],
["Mini-progetto", "Mini-project"],
["Test di fine livello", "End-of-level test"],
["Componi la riga", "Build the line"],
["Componi la riga con i pezzi pronti", "Build the line with the ready-made pieces"],
["Tocca i pezzi in ordine. Tocca un pezzo già messo per toglierlo.", "Tap the pieces in order. Tap a placed piece to remove it."],
["Ora componi tu la riga che salva in memoria il valore 30 con il nome eta. Tocca i pezzi pronti nell’ordine giusto, poi premi", "Now build the line that saves the value 30 in memory with the name eta. Tap the ready-made pieces in the right order, then press"],
["Componi la riga che mostra il valore salvato in memoria con il nome eta. Tocca i pezzi pronti nell’ordine giusto, poi premi", "Build the line that shows the value saved in memory with the name eta. Tap the ready-made pieces in the right order, then press"],
["In memoria il nome è eta. Componi la riga che mostra il suo valore usando il nome identico. Tocca i pezzi pronti nell’ordine giusto, poi premi", "In memory the name is eta. Build the line that shows its value using the identical name. Tap the ready-made pieces in the right order, then press"],
["Componi la riga che aumenta punti di 10 partendo dal valore attuale. Tocca i pezzi pronti nell’ordine giusto: un pezzo si usa due volte. Poi premi", "Build the line that increases punti by 10 starting from the current value. Tap the ready-made pieces in the right order: one piece is used twice. Then press"],
["In memoria x vale 5. Componi la riga che sostituisce quel valore con 8, usando lo stesso nome. Tocca i pezzi pronti nell’ordine giusto, poi premi", "In memory x is 5. Build the line that replaces that value with 8, using the same name. Tap the ready-made pieces in the right order, then press"],
["in basso.", "at the bottom."],
["Ordine: prima il nome, poi il segno =, poi il valore.", "Order: first the name, then the = sign, then the value."],
["Prima la parola per mostrare, poi parentesi aperta, nome senza virgolette, parentesi chiusa.", "First the word for showing, then open bracket, name without quotes, close bracket."],
["Il nome deve essere identico a quello salvato in memoria: eta, senza lettere in più.", "The name must be identical to the one saved in memory: eta, with no extra letters."],
["Nome, segno =, nome di nuovo, più, numero da aggiungere.", "Name, = sign, name again, plus, number to add."],
["Stesso nome x, segno =, nuovo valore 8. Il vecchio valore 5 non va rimesso.", "Same name x, = sign, new value 8. Do not put the old value 5 back."],
["Mini-progetto: presentati", "Mini-project: introduce yourself"],
["Obiettivo pratico: scrivi un piccolo programma che", "Practical goal: write a small program that"],
["salva in memoria il tuo nome e la tua età, poi li mostra", "saves your name and your age in memory, then shows them"],
["Puoi scrivere nomi e valori diversi dall'esempio: l'importante è che funzioni. Servono una parola tra virgolette, un numero, e print per mostrarli entrambi. Poi premi", "You can write different names and values from the example: what matters is that it works. You need a word in quotes, a number, and print to show both. Then press"],
["Esempio già scritto: nome ed età", "Ready-made example: name and age"],
["Esempio già scritto: punti", "Ready-made example: points"],
["Scrivi qui il tuo mini-progetto", "Write your mini-project here"],
["Tre righe: salva il nome tra virgolette, salva l'età come numero, poi mostra nome ed età con print. Puoi usare nomi e valori diversi dall'esempio.", "Three lines: save the name in quotes, save the age as a number, then show name and age with print. You can use different names and values from the example."],
["Test di fine livello:", "End-of-level test:"],
["Durante il test non ci sono aiuti: niente Tutor, niente Aiuto, niente cuori.", "During the test there is no help: no Tutor, no Help, no hearts."],
["Test finale:", "End-of-level test:"],
["Verifica", "Check"],
["Risposta registrata.", "Answer recorded."],
["La correzione la vedrai alla fine del test, nel ripasso finale. Premi", "You will see the correction at the end of the test, in the final review. Press"],
["Dopo ogni risposta vedrai solo «Risposta registrata»: la correzione, con soluzione e perché, arriva alla fine del test, nel ripasso finale delle domande sbagliate.", "After each answer you will only see \u201cAnswer recorded\u201d: the correction, with the solution and why, comes at the end of the test, in the final review of the questions you got wrong."],
 ];
const I18N_PATTERNS = [
  [/Tappa (\d+):/g, "Stage $1:"],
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
      if (!p || p.closest("script, style, code, pre, textarea, .playground-result, #screen-lang")) return NodeFilter.FILTER_REJECT;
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
function daysBetweenKeys(a, b) {
  if (!a || !b) return null;
  const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
function rechargeFreeze() {
  // Regola semplice: il salvataggio della serie si ricarica dopo 7 giorni dall'uso.
  if (state.freezeAvailable < 1 && state.freezeUsedDay &&
      daysBetweenKeys(state.freezeUsedDay, todayKey()) >= 7) {
    state.freezeAvailable = 1;
    saveState();
  }
}
function addXp(points) {
  rechargeFreeze();
  state.xp += points;
  if (state.dailyDay !== todayKey()) { state.dailyDay = todayKey(); state.dailyXp = 0; }
  state.dailyXp += points;
  if (state.lastDay !== todayKey()) {
    const gap = daysBetweenKeys(state.lastDay, todayKey());
    if (gap === 1) state.streak += 1;
    else if (gap === 2 && state.freezeAvailable > 0) {
      // Un giorno saltato: il salvataggio protegge la serie una volta.
      state.freezeAvailable -= 1;
      state.freezeUsedDay = todayKey();
      state.streak += 1;
    } else state.streak = 1;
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

function currentStageIndex() {
  if (state.completed && !state.resume) return LESSON_STAGES.length;
  if (state.resume && typeof state.resume.step === "number") return stageIndexForStep(state.resume.step);
  return 0;
}
function renderStages() {
  const list = $("stageList");
  if (!list) return;
  const current = currentStageIndex();
  list.innerHTML = LESSON_STAGES.map((stage, i) => {
    const done = state.stagesDone.includes(i) || i < current || current >= LESSON_STAGES.length;
    const locked = !done && i > current;
    const status = done ? "fatta ✓" : i === current ? "in corso" : "chiusa 🔒";
    return '<li class="stage-item road-item' + (done ? " done" : i === current ? " current" : " locked") + '">' +
      '<span class="stage-dot road-circle" aria-hidden="true">' + (done ? "✓" : locked ? "🔒" : i + 1) + '</span><div><b>Tappa ' + (i + 1) + ": " +
      stage.name + '</b><small>' + status + '</small></div></li>';
  }).join("");
}
function markStagesBefore(stepIndex) {
  const current = stageIndexForStep(stepIndex);
  let changed = false;
  for (let i = 0; i < current; i++) {
    if (!state.stagesDone.includes(i)) { state.stagesDone.push(i); changed = true; }
    if (!state.topicSeen[i]) { state.topicSeen[i] = todayKey(); changed = true; }
  }
  if (changed) saveState();
}
// Ripasso programmato: argomenti visti riproposti dopo 1, 3 e 7 giorni.
const REVIEW_INTERVALS = [1, 3, 7];
const STAGE_REVIEW_EXERCISE = ["completa-codice","scrivi-codice","scrivi-print","trova-errore","riordina","prevedi-risultato","mini-progetto"];
function scheduledDue(today) {
  const due = [];
  Object.entries(state.topicSeen || {}).forEach(([stage, seenDay]) => {
    const diff = daysBetweenKeys(seenDay, today || todayKey());
    if (diff === null) return;
    const doneList = (state.scheduledDone || {})[stage] || [];
    const interval = REVIEW_INTERVALS.find(d => diff >= d && !doneList.includes(d));
    if (interval && STAGE_REVIEW_EXERCISE[Number(stage)])
      due.push({ stage: Number(stage), interval, seenDay });
  });
  // Mescolati, in modo stabile dentro la stessa giornata.
  const seed = (today || todayKey()).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return due.sort((a, b) => ((a.stage * 31 + seed) % 7) - ((b.stage * 31 + seed) % 7));
}
let scheduledReview = null;
function renderScheduled() {
  const panel = $("scheduledPanel");
  if (!panel) return;
  const due = scheduledDue();
  panel.hidden = due.length === 0;
  $("scheduledList").innerHTML = due.map(d =>
    '<li><button type="button" class="review-item" data-scheduled="' + d.stage + '" data-interval="' + d.interval + '">' +
    LESSON_STAGES[d.stage].name + ' <span>Ripassa →</span></button></li>').join("");
  document.querySelectorAll("[data-scheduled]").forEach(btn =>
    btn.addEventListener("click", () => {
      scheduledReview = { stage: Number(btn.dataset.scheduled), interval: Number(btn.dataset.interval) };
      startReview(STAGE_REVIEW_EXERCISE[scheduledReview.stage]);
    }));
}
function renderAchievements() {
  const list = $("achievementList");
  if (!list) return;
  const items = [
    ["Prima lezione completata", state.completed],
    ["Mini-progetto completato", state.miniDone],
    ["Test di livello al 100% al primo colpo", state.testPerfect],
    ["Serie di 3 giorni", state.streak >= 3],
    ["100 XP", state.xp >= 100],
    ["500 XP", state.xp >= 500],
    ["Primo ripasso programmato fatto", state.scheduledReviewsDone >= 1]
  ];
  list.innerHTML = items.map(([label, done]) =>
    '<li class="' + (done ? "done" : "todo") + '">' + (done ? "🏆" : "○") + " " + label +
    ' <small>' + (done ? "raggiunto" : "da raggiungere") + "</small></li>").join("");
}
function renderHome() {
  $("xpCount").textContent = state.xp;
  $("streakCount").textContent = state.streak;
  $("streakLabel").textContent = state.streak === 1 ? "giorno" : "giorni";
  const dailyXpToday = state.dailyDay === todayKey() ? state.dailyXp : 0;
  $("dailyCount").textContent = dailyXpToday >= 50 ? "50/50 ✓" : dailyXpToday + "/50";
  rechargeFreeze();
  $("freezeCount").textContent = state.freezeAvailable;
  const inProgress = !!state.resume;
  $("mascotBubble").textContent = inProgress
    ? "Lezione in corso: riprendi da dove eri, con calma. Conta capire bene, non fare in fretta."
    : state.completed && state.lastLessonAfterReview === true
    ? "Lezione 1 completata al 100% dopo il ripasso finale. Conta il livello di apprendimento, non il tempo 🔥"
    : state.completed && state.lastLessonAfterReview === false
    ? "Lezione 1 fatta al 100% al primo colpo! Conta il livello di apprendimento, non il tempo 🔥"
    : state.completed
    ? "Lezione 1 fatta al 100%! Conta il livello di apprendimento, non il tempo 🔥"
    : "Ciao! Conta capire bene, non fare in fretta: prenditi tutto il tempo che ti serve.";
  $("progressPercent").textContent = inProgress ? "Lezione 1 · in corso"
    : state.completed ? "Lezione 1 · 100%" : "Inizio";
  $("progressBar").style.width = inProgress
    ? Math.round((state.stagesDone || []).length / LESSON_STAGES.length * 100) + "%"
    : state.completed ? "100%" : "0%";
  $("progressText").textContent = inProgress
    ? "Lezione in corso: il punto è salvato, riprendi da dove eri. È completata solo con tutto giusto, ripasso finale incluso."
    : state.completed && state.lastLessonAfterReview === true
    ? "Lezione 1 completata al 100% dopo il ripasso finale, non al primo colpo: gli errori del primo tentativo sono stati rifatti giusti. Il Livello 1 è appena iniziato: i livelli successivi restano chiusi finché non superi il test di livello al 100%."
    : state.completed && state.lastLessonAfterReview === false
    ? "Lezione 1 completata al 100% al primo colpo, senza ripasso finale. Il Livello 1 è appena iniziato: i livelli successivi restano chiusi finché non superi il test di livello al 100%."
    : state.completed
    ? "Lezione 1 completata al 100%, ripasso finale incluso. Il Livello 1 è appena iniziato: i livelli successivi restano chiusi finché non superi il test di livello al 100%."
    : "Nessuna lezione completata, per ora. Nessun limite di tempo: vai con calma.";
  $("startLesson").textContent = state.resume ? "Riprendi la lezione"
    : state.completed ? "Rifai la lezione 1" : "Inizia la lezione 1";
  $("restartLesson").hidden = !state.resume;
  renderStages();
  renderScheduled();
  renderAchievements();
  const errors = Object.entries(state.errors);
  $("reviewPanel").hidden = errors.length === 0;
  $("reviewList").innerHTML = errors.map(([id, label]) =>
    '<li><button type="button" class="review-item" data-review="' + id + '">' + label +
    ' <span>Rifai questo esercizio →</span></button></li>').join("");
  document.querySelectorAll("[data-review]").forEach(btn =>
    btn.addEventListener("click", () => { scheduledReview = null; startReview(btn.dataset.review); }));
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
const LESSON_STAGES = [
  { name: "Le parole di partenza", start: 0 },
  { name: "Nome e valore in memoria", start: 3 },
  { name: "Mostrare con print e le virgolette", start: 8 },
  { name: "Il nome deve essere identico", start: 13 },
  { name: "Aggiornare un valore", start: 18 },
  { name: "Un solo valore alla volta", start: 23 },
  { name: "Mini-progetto", start: 28 },
  { name: "Test di fine livello", start: 29 }
];
function stageIndexForStep(i) {
  let idx = 0;
  LESSON_STAGES.forEach((s, j) => { if (i >= s.start) idx = j; });
  return idx;
}
const STEPS = [
  {
    stage: 0, kind: "spiegazione", skipTo: 3, skipLabel: "Ho già capito, salta l'introduzione →",
    practice: ["Prova veloce: in un programma, in che ordine il computer esegue le istruzioni?", ["Una riga alla volta, dall'alto in basso", "Tutte insieme nello stesso momento", "Dall'ultima alla prima"], 0, "Il computer esegue una riga alla volta, dall'alto in basso: prima il passo 1, poi il passo 2."],
    render() {
      return `<h2>Cos'è un programma?</h2>
      <p>Partiamo proprio dall'inizio, senza dare niente per scontato. Prima le parole, poi il codice.</p>
      <p>Un <b>programma</b> è una <b>lista di istruzioni</b> che il computer esegue <b>in ordine, una riga alla volta</b>, dall'alto in basso.</p>
      <p>Un'<b>istruzione</b> è un singolo ordine per il computer, per esempio: «ricorda questo numero» oppure «mostra questo risultato sullo schermo».</p>
      <p>Il computer <b>non capisce e non indovina</b>: fa esattamente quello che c'è scritto. Per questo le istruzioni vanno scritte in modo preciso.</p>`;
    },
    ready: () => true
  },
  {
    stage: 0, kind: "spiegazione", skipTo: 3, skipLabel: "Ho già capito, salta l'introduzione →",
    practice: ["Prova veloce: cos'è Python?", ["Una lingua per scrivere istruzioni per il computer", "Un animale che programma da solo", "Un'app di messaggi"], 0, "Python è una lingua: noi scriviamo le istruzioni in Python e il computer le esegue. Non devi scaricare niente: lo provi qui dentro l'app."],
    render() {
      return `<h2>Cos'è Python?</h2>
      <p>Il computer non capisce l'italiano. Per dargli le istruzioni serve una <b>lingua speciale</b>, con parole e regole precise.</p>
      <p><b>Python</b> è una di queste lingue: <b>noi scriviamo le istruzioni in Python, e Python le fa eseguire al computer</b>.</p>
      <p>Non devi scaricare o installare niente per questa lezione: lo provi qui dentro l'app, quando arriviamo al codice.</p>`;
    },
    ready: () => true
  },
  {
    stage: 0, kind: "spiegazione", skipTo: 3, skipLabel: "Ho già capito, salta l'introduzione →",
    practice: ["Prova veloce: come si legge il codice?", ["Dall'alto in basso, una riga alla volta", "Dal basso in alto", "Si legge solo l'ultima riga"], 0, "Il codice si legge dall'alto in basso, una riga alla volta: è l'ordine in cui il computer esegue le istruzioni."],
    render() {
      return `<h2>Cos'è il codice?</h2>
      <p>Il <b>codice</b> sono le istruzioni scritte, <b>riga per riga</b>. Ogni riga è un'istruzione, cioè un singolo ordine.</p>
      <p>Il codice si legge <b>dall'alto in basso</b>, una riga alla volta, perché è in quell'ordine che il computer lo esegue.</p>
      <p>Un <b>errore</b> è quando il computer trova un'istruzione che non può eseguire, per esempio un nome scritto male. Si ferma e lo segnala. Succede a tutti: l'importante è capire perché.</p>
      <p>Ora che le parole di partenza sono chiare, vediamo il primo argomento: nome e valore.</p>`;
    },
    ready: () => true
  },
  {
    stage: 1, kind: "spiegazione", skipTo: 5,
    practice: ["Prova veloce: nella riga che hai appena visto, qual è il nome e qual è il valore?", ["Nome: eta · Valore: 30", "Nome: 30 · Valore: eta", "Nome: valore · Valore: eta"], 0, "A sinistra del segno = c'è il nome, eta. A destra c'è il valore, 30. Il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo."],
    render() {
      return `<h2>Tappa: nome e valore in memoria</h2>
      <p>Prima le parole nuove. Un <b>valore</b> è un dato da ricordare, per esempio un numero. Un <b>nome</b> è la parola che scegli per ritrovare quel valore. Una <b>variabile</b> è proprio questo: un nome collegato a un valore.</p>
      <p><b>Il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo.</b></p>
      <p>Il segno <b>=</b> significa: collega questo nome a questo valore e salvalo in memoria. Non significa «uguale» come in matematica.</p>
      <p>Ora che sai cosa sono nome, valore e segno =, ecco come si scrive in Python:</p>
      <pre class="code">eta = 30</pre>
      <div class="memory-visual"><div class="memory-card">
        <div class="var-name">eta</div><div class="var-value">30</div>
        <div class="var-label">nome ↑ · valore salvato in memoria ↓</div>
      </div></div>
      <p>A sinistra del segno = c'è il nome, a destra c'è il valore. Il computer salva 30 in memoria e lo ritrova quando usi il nome eta.</p>`;
    },
    ready: () => true
  },
  {
    stage: 1, kind: "simulazione", skipTo: 5,
    render() {
      return `<h2>Simulazione: cambia il valore</h2>
      <p>Guarda e tocca <b>+</b> e <b>−</b>: il nome resta lo stesso, cambia il valore salvato in memoria.</p>
      <div class="memory-visual"><div class="memory-card" id="memoryCard">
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
      <pre class="code" id="etaCode">eta = ${eta}</pre>
      <p class="muted">Quando hai provato, premi Continua.</p>`;
    },
    mount() {
      const update = d => {
        eta = Math.max(0, Math.min(100, eta + d));
        touched = true;
        $("etaValue").textContent = eta;
        $("etaCode").textContent = "eta = " + eta;
        $("etaRange").value = eta;
        const card = $("memoryCard");
        card.classList.add("pop");
        setTimeout(() => card.classList.remove("pop"), 190);
        refreshNext();
      };
      $("etaPlus").addEventListener("click", () => update(1));
      $("etaMinus").addEventListener("click", () => update(-1));
      $("memoryCard").addEventListener("click", () => update(1));
      $("etaRange").addEventListener("input", e => {
        const target = Number(e.target.value);
        if (target !== eta) update(target - eta);
      });
    },
    ready: () => touched
  },
  {
    stage: 1, exercise: true, exerciseId: "completa-codice",
    hint: "Tocca l'opzione che è un numero: a destra del segno = va il valore da salvare in memoria.",
    render() {
      return `<h2>Scegli il pezzo mancante</h2>
      <p>Qui non scrivi: <b>tocca l'opzione giusta</b>. Vuoi salvare in memoria il valore 30 con il nome eta. Cosa manca a destra del segno =?</p>
      <pre class="code">eta = <span class="blank">?</span></pre>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1">eta</button>
        <button type="button" class="option" data-opt="right">30</button>
        <button type="button" class="option" data-opt="wrong2">valore</button>
      </div>`;
    },
    mount() { mountOptions("completa-codice", "Completare il codice: eta = 30", {
      right: "<b>Giusto!</b> Il valore 30 viene messo in memoria, e così il computer lo salva. Il nome eta serve per ritrovarlo.",
      wrong1: "<b>Non ancora.</b> A destra serve il valore da salvare, il numero 30. A sinistra c'è già il nome eta.",
      wrong2: "<b>Non ancora.</b> La parola valore non è il dato da salvare: serve il numero 30."
    }); },
    ready: () => stepDone
  },
  {
    stage: 1, exercise: true, compose: true, exerciseId: "componi-codice",
    hint: "Ordine: prima il nome, poi il segno =, poi il valore.",
    solution: "eta = 30",
    render() {
      return `<h2>Componi la riga con i pezzi pronti</h2>
      <p>Ora componi tu la riga che salva in memoria il valore 30 con il nome eta. Tocca i pezzi pronti nell’ordine giusto, poi premi <b>Verifica</b> in basso.</p>
      <div class="compose-answer" id="composeAnswer" aria-live="polite"><span class="muted">Tocca i pezzi in ordine. Tocca un pezzo già messo per toglierlo.</span></div>
      <div class="compose-pieces" id="composePieces"></div>`;
    },
    mount() { mountCompose("componi-codice", "Componi la riga con i pezzi pronti", ["eta","=","30","print"], ["eta","=","30"], "<b>Giusto!</b> Nome, segno =, valore: il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo."); },
    ready: () => stepDone
  },
  {
    stage: 1, exercise: true, exerciseId: "scrivi-codice",
    hint: "Scrivi tre pezzi in fila: un nome scelto da te, il segno =, un valore. Gli spazi non contano e puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.",
    render() {
      return `<h2>Ora scrivi tu il codice</h2>
      <p>Scrivi tu una riga che collega un nome a un valore, così il valore viene messo in memoria e il computer lo salva. <b>Puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.</b> Per esempio <code>eta = 30</code> oppure <code>punti = 0</code>. Nome a sinistra, segno =, valore a destra. Poi premi <b>Verifica</b> in basso.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">`;
    },
    mount() { mountWriteCode("scrivi-codice", "Scrivere il codice: collegare un nome a un valore", validateFreeAssignment); },
    ready: () => stepDone
  },
  {
    stage: 2, kind: "spiegazione", skipTo: 10,
    playground: { code: "eta = 30\nprint(eta)", invite: "Ora che print e virgolette sono stati spiegati, prova tu: premi Esegui, poi cambia il numero o la parola e premi di nuovo Esegui. Qui puoi sbagliare senza perdere niente." },
    practice: ["Prova veloce: eta è collegato a 30. Cosa mostra la riga per mostrare il valore di eta, senza virgolette?", ["30", "La parola eta", "Un errore"], 0, "Senza virgolette il computer cerca eta in memoria e mostra il suo valore: 30. Con le virgolette mostrerebbe la parola eta."],
    render() {
      return `<h2>Tappa: mostrare con print e le virgolette</h2>
      <p>Prima le parole nuove. <b>Print</b> è una parola inglese che vuol dire «mostra sullo schermo». Le <b>parentesi</b> contengono la cosa da mostrare. Le <b>virgolette</b> dicono che una parola va presa così com'è, senza cercarla in memoria.</p>
      <p>Quindi: senza virgolette, un nome viene cercato in memoria e viene mostrato il suo valore. Con le virgolette, viene mostrata la parola stessa.</p>
      <p>Ora che print, parentesi e virgolette sono stati spiegati, ecco il codice:</p>
      <pre class="code">eta = 30
print(eta)</pre>
      <div class="output"><small>IL COMPUTER MOSTRA</small>30</div>
      <p>La prima riga salva 30 in memoria con il nome eta. La seconda cerca eta in memoria e mostra 30. Se invece scrivi la parola eta tra virgolette dentro print, il computer mostra la parola eta.</p>`;
    },
    ready: () => true
  },
  {
    stage: 2, kind: "simulazione", skipTo: 10,
    render() {
      return `<h2>Simulazione: con e senza virgolette</h2>
      <p>Guarda la differenza: premi i due pulsanti e osserva il risultato.</p>
      <div class="demo-stage">
        <pre class="code">eta = 30</pre>
        <div class="output"><small>IL COMPUTER MOSTRA</small><span id="demoPrintOut">— scegli cosa eseguire —</span></div>
        <p><button type="button" class="btn ghost" id="demoPrintVar">▶ print(eta)</button>
        <button type="button" class="btn ghost" id="demoPrintText">▶ print("eta")</button></p>
      </div>`;
    },
    mount() {
      $("demoPrintVar").addEventListener("click", () => {
        $("demoPrintOut").textContent = "30  (il valore salvato in memoria con il nome eta)";
      });
      $("demoPrintText").addEventListener("click", () => {
        $("demoPrintOut").textContent = "eta  (la parola, perché ci sono le virgolette)";
      });
    },
    ready: () => true
  },
  {
    stage: 2, exercise: true, exerciseId: "scegli-print",
    hint: "Senza virgolette il nome viene cercato in memoria; con le virgolette viene mostrata la parola.",
    render() {
      return `<h2>Scegli la riga giusta</h2>
      <p>Qui non scrivi: <b>tocca l'opzione giusta</b>. In memoria eta è collegato a 30. Quale riga mostra <b>30</b>?</p>
      <div class="options">
        <button type="button" class="option" data-opt="right"><code>print(eta)</code></button>
        <button type="button" class="option" data-opt="wrong1"><code>print("eta")</code></button>
        <button type="button" class="option" data-opt="wrong2"><code>eta = 30</code></button>
      </div>`;
    },
    mount() { mountOptions("scegli-print", "Scegliere la riga che mostra il valore di eta", {
      right: "<b>Giusto!</b> Senza virgolette, il computer cerca eta in memoria e mostra il valore salvato: 30.",
      wrong1: "<b>Non ancora.</b> Con le virgolette il computer mostra la parola eta, non il valore salvato in memoria.",
      wrong2: "<b>Non ancora.</b> Questa riga salva 30 in memoria, ma non mostra niente sullo schermo."
    }); },
    ready: () => stepDone
  },
  {
    stage: 2, exercise: true, compose: true, exerciseId: "componi-print",
    hint: "Prima la parola per mostrare, poi parentesi aperta, nome senza virgolette, parentesi chiusa.",
    solution: "print(eta)",
    render() {
      return `<h2>Componi la riga con i pezzi pronti</h2>
      <p>Componi la riga che mostra il valore salvato in memoria con il nome eta. Tocca i pezzi pronti nell’ordine giusto, poi premi <b>Verifica</b> in basso.</p>
      <div class="compose-answer" id="composeAnswer" aria-live="polite"><span class="muted">Tocca i pezzi in ordine. Tocca un pezzo già messo per toglierlo.</span></div>
      <div class="compose-pieces" id="composePieces"></div>`;
    },
    mount() { mountCompose("componi-print", "Componi la riga con i pezzi pronti", ["print","(","eta",")",'"eta"'], ["print","(","eta",")"], "<b>Giusto!</b> Senza virgolette il computer cerca eta in memoria e mostra il suo valore: 30."); },
    ready: () => stepDone
  },
  {
    stage: 2, exercise: true, exerciseId: "scrivi-print",
    hint: "Scrivi print, poi tra parentesi la cosa da mostrare: un nome senza virgolette, una parola tra virgolette, oppure un numero. Puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.",
    render() {
      return `<h2>Ora scrivi tu il codice</h2>
      <p>In memoria eta è già collegato a 30. Scrivi tu una riga che mostra qualcosa sullo schermo. <b>Puoi scrivere cose diverse dall'esempio: l'importante è che sia corretto.</b> Per esempio <code>print(eta)</code> oppure <code>print("Ciao")</code>. Poi premi <b>Verifica</b> in basso.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">`;
    },
    mount() { mountWriteCode("scrivi-print", "Scrivere il codice: mostrare qualcosa con print", validateFreePrint); },
    ready: () => stepDone
  },
  {
    stage: 3, kind: "spiegazione", skipTo: 15,
    practice: ["Prova veloce: in memoria il nome è punti. Cosa succede se cerchi punto, senza la s finale?", ["Errore: quel nome non c'è in memoria", "Mostra i punti", "Mostra 0"], 0, "Il nome deve essere identico, lettera per lettera. Punto e punti sono due nomi diversi: punto non c'è in memoria, quindi errore."],
    render() {
      return `<h2>Tappa: il nome deve essere identico</h2>
      <p>Il nome serve per ritrovare il valore salvato in memoria, ma deve essere <b>lo stesso nome, lettera per lettera</b>.</p>
      <p>Se scrivi il nome anche solo un po' diverso, per il computer è un altro nome. Se quel nome non c'è in memoria, il programma si blocca con un <b>errore</b>: si ferma e segnala che qualcosa non va.</p>
      <p>Ora guarda il codice già spiegato nelle tappe prima:</p>
      <pre class="code">eta = 30
print(eta)</pre>
      <div class="output"><small>IL COMPUTER MOSTRA</small>30</div>
      <p>Qui il nome è identico nelle due righe, quindi il computer ritrova il valore in memoria e lo mostra.</p>`;
    },
    ready: () => true
  },
  {
    stage: 3, kind: "simulazione", skipTo: 15,
    render() {
      return `<h2>Simulazione: un nome sbagliato</h2>
      <p>Guarda cosa succede: premi <b>Esegui</b>, poi correggi il nome e riesegui.</p>
      <div class="demo-stage">
        <pre class="code" id="demoCode">eta = 30
print(etaa)</pre>
        <div class="output"><small>IL COMPUTER MOSTRA</small><span id="demoOut">— premi Esegui —</span></div>
        <p><button type="button" class="btn primary" id="demoRun">▶ Esegui</button></p>
      </div>`;
    },
    mount() {
      let fixed = false;
      $("demoRun").addEventListener("click", () => {
        if (!fixed) {
          $("demoOut").textContent = "ERRORE: il nome etaa non c'è in memoria";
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
    stage: 3, exercise: true, exerciseId: "trova-errore",
    hint: "Confronta il nome salvato in memoria con il nome usato per mostrare: sono identici, lettera per lettera?",
    render() {
      return `<h2>Scegli la riga con l'errore</h2>
      <p>Qui non scrivi: <b>tocca la riga sbagliata</b>. Questo programma si blocca con un errore.</p>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1"><code>eta = 30</code></button>
        <button type="button" class="option" data-opt="right"><code>print(etaa)</code></button>
      </div>`;
    },
    mount() { mountOptions("trova-errore", "Trovare l'errore: nome scritto male (etaa)", {
      right: "<b>Trovato!</b> In memoria il nome è eta, ma il programma cerca etaa, che non c'è in memoria. Una lettera in più e il computer non ritrova il valore.",
      wrong1: "<b>Questa riga va bene:</b> salva 30 in memoria con il nome eta. L'errore è nell'altra riga: guarda bene il nome."
    }); },
    ready: () => stepDone
  },
  {
    stage: 3, exercise: true, compose: true, exerciseId: "componi-nome-identico",
    hint: "Il nome deve essere identico a quello salvato in memoria: eta, senza lettere in più.",
    solution: "print(eta)",
    render() {
      return `<h2>Componi la riga con i pezzi pronti</h2>
      <p>In memoria il nome è eta. Componi la riga che mostra il suo valore usando il nome identico. Tocca i pezzi pronti nell’ordine giusto, poi premi <b>Verifica</b> in basso.</p>
      <div class="compose-answer" id="composeAnswer" aria-live="polite"><span class="muted">Tocca i pezzi in ordine. Tocca un pezzo già messo per toglierlo.</span></div>
      <div class="compose-pieces" id="composePieces"></div>`;
    },
    mount() { mountCompose("componi-nome-identico", "Componi la riga con i pezzi pronti", ["print","(","eta",")","etaa"], ["print","(","eta",")"], "<b>Giusto!</b> Nome identico, lettera per lettera: il computer ritrova il valore in memoria e lo mostra."); },
    ready: () => stepDone
  },
  {
    stage: 3, exercise: true, exerciseId: "scrivi-nome-identico",
    hint: "Scrivi print con il nome identico a quello salvato in memoria: eta, senza virgolette e senza lettere in più.",
    render() {
      return `<h2>Ora scrivi tu il codice</h2>
      <p>In memoria eta è collegato a 30. Scrivi tu la riga per mostrare quel valore, usando il nome <b>identico</b>. Forme equivalenti corrette vanno bene: per esempio spazi diversi tra le parentesi. Poi premi <b>Verifica</b> in basso.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">`;
    },
    mount() { mountWriteCode("scrivi-nome-identico", "Scrivere il codice: mostrare eta con il nome identico", validateWriteSameName); },
    ready: () => stepDone
  },
  {
    stage: 4, kind: "spiegazione", skipTo: 20,
    practice: ["Prova veloce: punti vale 0 e poi aggiungi 10 partendo dal valore attuale. Quanto vale punti?", ["10", "0", "20"], 0, "Prendi il valore attuale salvato in memoria (0), aggiungi 10 e salva il nuovo valore con lo stesso nome: 10."],
    render() {
      return `<h2>Tappa: aggiornare un valore</h2>
      <p>A volte vuoi partire dal valore già salvato in memoria e cambiarlo, per esempio i punti di un gioco che aumentano.</p>
      <p>Il modo è: prendi il valore attuale, fai il calcolo, e salva il nuovo valore con lo stesso nome. Il nome resta, in memoria il nuovo valore sostituisce il vecchio.</p>
      <p>Ora il codice, con parole già spiegate:</p>
      <pre class="code">punti = punti + 10</pre>
      <p>Leggila così: a destra prendi il valore attuale di punti e aggiungi 10; poi il segno = salva il risultato in memoria con il nome punti. Se punti valeva 0, dopo questa riga vale 10.</p>`;
    },
    ready: () => true
  },
  {
    stage: 4, kind: "simulazione", skipTo: 20,
    render() {
      return `<h2>Simulazione: i punti che crescono</h2>
      <p>Guarda: premi <b>Aggiungi 10 punti</b> e osserva il valore salvato in memoria crescere.</p>
      <div class="demo-stage">
        <div class="memory-card"><div class="var-name">punti</div><div class="var-value" id="demoPoints">0</div><div class="var-label">valore attuale in memoria</div></div>
        <pre class="code">punti = punti + 10
print(punti)</pre>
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
    stage: 4, exercise: true, exerciseId: "riordina",
    hint: "Prima salvi punti a 0, poi aggiungi 10, solo alla fine mostri il risultato.",
    render() {
      return `<h2>Scegli l'ordine giusto</h2>
      <p>Qui non scrivi codice nuovo: <b>metti le righe nell'ordine giusto</b> con le frecce ↑, poi premi <b>Verifica</b> in basso.</p>
      <div class="order-list" id="orderList"></div>`;
    },
    mount() { renderOrder(); },
    ready: () => stepDone
  },
  {
    stage: 4, exercise: true, compose: true, exerciseId: "componi-aggiorna",
    hint: "Nome, segno =, nome di nuovo, più, numero da aggiungere.",
    solution: "punti = punti + 10",
    render() {
      return `<h2>Componi la riga con i pezzi pronti</h2>
      <p>Componi la riga che aumenta punti di 10 partendo dal valore attuale. Tocca i pezzi pronti nell’ordine giusto: un pezzo si usa due volte. Poi premi <b>Verifica</b> in basso.</p>
      <div class="compose-answer" id="composeAnswer" aria-live="polite"><span class="muted">Tocca i pezzi in ordine. Tocca un pezzo già messo per toglierlo.</span></div>
      <div class="compose-pieces" id="composePieces"></div>`;
    },
    mount() { mountCompose("componi-aggiorna", "Componi la riga con i pezzi pronti", ["punti","=","punti","+","10","print"], ["punti","=","punti","+","10"], "<b>Giusto!</b> A destra prendi il valore attuale e aggiungi 10; il segno = salva il nuovo valore in memoria con lo stesso nome."); },
    ready: () => stepDone
  },
  {
    stage: 4, exercise: true, exerciseId: "scrivi-aggiorna",
    hint: "Scrivi punti, il segno =, poi punti + un numero: per esempio punti = punti + 10. Anche un numero diverso da 10 va bene, se è corretto.",
    render() {
      return `<h2>Ora scrivi tu il codice</h2>
      <p>In memoria punti vale 0. Scrivi tu la riga per <b>aumentare punti partendo dal suo valore attuale</b>. Puoi aggiungere un numero diverso dall'esempio: l'importante è che sia corretto. Per esempio <code>punti = punti + 10</code>. Poi premi <b>Verifica</b> in basso.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">`;
    },
    mount() { mountWriteCode("scrivi-aggiorna", "Scrivere il codice: aggiornare punti dal valore attuale", validateWriteUpdate); },
    ready: () => stepDone
  },
  {
    stage: 5, kind: "spiegazione", skipTo: 25,
    practice: ["Prova veloce: un nome prima vale 2, poi gli colleghi 9 senza sommare. Qual è il valore in memoria?", ["9", "2", "11"], 0, "Il nuovo valore sostituisce il vecchio: in memoria, per quel nome, resta un solo valore alla volta, l'ultimo salvato: 9."],
    render() {
      return `<h2>Tappa: un solo valore alla volta</h2>
      <p>Per ogni nome, in memoria c'è <b>un solo valore alla volta</b>: l'ultimo che hai salvato. Se ne salvi uno nuovo con lo stesso nome, il vecchio sparisce e resta il nuovo. Non si sommano da soli.</p>
      <p>Ora il codice, con parole già spiegate:</p>
      <pre class="code">x = 5
x = 8
print(x)</pre>
      <p>Alla fine in memoria x vale solo 8, quindi viene mostrato 8. Per sommare davvero devi partire dal valore attuale, come nella tappa dei punti.</p>`;
    },
    ready: () => true
  },
  {
    stage: 5, kind: "simulazione", skipTo: 25,
    render() {
      return `<h2>Simulazione: il valore viene sostituito</h2>
      <p>Guarda: premi <b>Passo successivo</b> e osserva il valore in memoria, una riga alla volta.</p>
      <div class="demo-stage">
        <div class="memory-card"><div class="var-name">x</div><div class="var-value" id="demoX">?</div><div class="var-label" id="demoXLabel">nome non ancora salvato in memoria</div></div>
        <pre class="code">x = 5
x = 8
print(x)</pre>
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
          $("demoXLabel").textContent = "dopo la prima riga: in memoria x vale 5";
        } else if (phase === 2) {
          $("demoX").textContent = "8";
          $("demoXLabel").textContent = "dopo la seconda riga: il 5 è sparito, sostituito da 8";
        } else {
          $("demoXOut").textContent = "8";
          $("demoXLabel").textContent = "viene mostrato l'ultimo valore salvato: 8";
          $("demoNext").textContent = "✓ Fine della simulazione";
          $("demoNext").disabled = true;
        }
      });
    },
    ready: () => true
  },
  {
    stage: 5, exercise: true, exerciseId: "prevedi-risultato",
    hint: "Prima in memoria c'è 5, poi salvi 8 con lo stesso nome: il vecchio valore viene sostituito.",
    render() {
      return `<h2>Scegli cosa mostra il computer</h2>
      <p>Qui non scrivi: <b>tocca l'opzione giusta</b>.</p>
      <pre class="code">x = 5
x = 8
print(x)</pre>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1">5</button>
        <button type="button" class="option" data-opt="right">8</button>
        <button type="button" class="option" data-opt="wrong2">13</button>
      </div>`;
    },
    mount() { mountOptions("prevedi-risultato", "Prevedere il risultato: il valore viene sostituito", {
      right: "<b>Esatto!</b> In memoria resta un solo valore alla volta per quel nome: l'ultimo salvato, 8.",
      wrong1: "<b>Non ancora.</b> Il 5 c'era all'inizio, ma poi è stato sostituito da 8 nella memoria.",
      wrong2: "<b>Non ancora.</b> Salvare 8 con lo stesso nome non lo aggiunge al vecchio valore: lo sostituisce."
    }); },
    ready: () => stepDone
  },
  {
    stage: 5, exercise: true, compose: true, exerciseId: "componi-sostituisci",
    hint: "Stesso nome x, segno =, nuovo valore 8. Il vecchio valore 5 non va rimesso.",
    solution: "x = 8",
    render() {
      return `<h2>Componi la riga con i pezzi pronti</h2>
      <p>In memoria x vale 5. Componi la riga che sostituisce quel valore con 8, usando lo stesso nome. Tocca i pezzi pronti nell’ordine giusto, poi premi <b>Verifica</b> in basso.</p>
      <div class="compose-answer" id="composeAnswer" aria-live="polite"><span class="muted">Tocca i pezzi in ordine. Tocca un pezzo già messo per toglierlo.</span></div>
      <div class="compose-pieces" id="composePieces"></div>`;
    },
    mount() { mountCompose("componi-sostituisci", "Componi la riga con i pezzi pronti", ["x","=","8","5"], ["x","=","8"], "<b>Giusto!</b> Stesso nome, nuovo valore: in memoria il nuovo valore sostituisce il vecchio. Un solo valore alla volta."); },
    ready: () => stepDone
  },
  {
    stage: 5, exercise: true, exerciseId: "scrivi-sostituisci",
    hint: "Scrivi x, il segno =, e un nuovo valore diverso da 5: per esempio x = 8. Anche un altro numero va bene, se è corretto.",
    render() {
      return `<h2>Ora scrivi tu il codice</h2>
      <p>In memoria x vale 5. Scrivi tu la riga per <b>sostituire quel valore con uno nuovo</b>, usando lo stesso nome x. Puoi scegliere un numero diverso dall'esempio: l'importante è che sia corretto e diverso da 5. Per esempio <code>x = 8</code>. Poi premi <b>Verifica</b> in basso.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">`;
    },
    mount() { mountWriteCode("scrivi-sostituisci", "Scrivere il codice: sostituire il valore di x", validateWriteReplace); },
    ready: () => stepDone
  },
  {
    stage: 6, exercise: true, miniProject: true, exerciseId: "mini-progetto",
    hint: "Tre righe: salva il nome tra virgolette, salva l'età come numero, poi mostra nome ed età con print. Puoi usare nomi e valori diversi dall'esempio.",
    solution: 'nome = "Gianmarco" · eta = 30 · print(nome) · print(eta)',
    render() {
      return `<h2>Mini-progetto: presentati</h2>
      <p>Obiettivo pratico: scrivi un piccolo programma che <b>salva in memoria il tuo nome e la tua età, poi li mostra</b>.</p>
      <p>Puoi scrivere nomi e valori diversi dall'esempio: l'importante è che funzioni. Servono una parola tra virgolette, un numero, e print per mostrarli entrambi. Poi premi <b>Verifica</b> in basso.</p>
      <div class="example-buttons">
        <button type="button" class="example-btn" data-project-example="0">Esempio già scritto: nome ed età</button>
        <button type="button" class="example-btn" data-project-example="1">Esempio già scritto: punti</button>
      </div>
      <textarea id="projectInput" class="playground-code" rows="5" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Scrivi qui il tuo mini-progetto"></textarea>`;
    },
    mount() { mountMiniProject(); },
    ready: () => stepDone
  },
  {
    stage: 7, kind: "test-intro",
    render() {
      return `<h2>Test di fine livello</h2>
      <p>Test di fine livello: <b>5 domande</b> su tutto quello che hai visto. È la verifica vera, come un piccolo esame. Durante il test non ci sono aiuti: niente Tutor, niente Aiuto, niente cuori.</p>
      <p>Dopo ogni risposta vedrai solo «Risposta registrata»: la correzione, con soluzione e perché, arriva alla fine del test, nel ripasso finale delle domande sbagliate.</p>
      <p>La lezione è completata solo con tutto giusto: gli esercizi e le domande sbagliati al primo colpo tornano nel ripasso finale, finché sono giusti.</p>
      <p>Forme equivalenti corrette sono sempre accettate: spazi diversi, virgolette diritte, curve o singole, e calcoli che danno lo stesso valore. Una forma corretta non viene mai segnata sbagliata solo perché è diversa da quella prevista.</p>
      <p class="muted">Nessun limite di tempo. Premi Continua quando sei pronto.</p>`;
    },
    ready: () => true
  },
  {
    stage: 7, exercise: true, test: true, exerciseId: "test-1",
    render() {
      return `<h2>Test · Domanda 1 di 5</h2>
      <p>Quale riga salva in memoria il valore 15 con il nome <code>punti</code>?</p>
      <div class="options">
        <button type="button" class="option" data-opt="right">punti = 15</button>
        <button type="button" class="option" data-opt="wrong1">15 = punti</button>
        <button type="button" class="option" data-opt="wrong2">print(punti)</button>
      </div>`;
    },
    mount() { mountOptions("test-1", "Test finale 1: salvare un valore in memoria", {
      right: "<b>Giusto!</b> Nome a sinistra, segno =, valore a destra: il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo.",
      wrong1: "<b>Non ancora.</b> Il nome va a sinistra del segno =, il valore a destra.",
      wrong2: "<b>Non ancora.</b> Quella riga mostra un valore, ma qui il nome punti non c'è ancora in memoria: prima va salvato con il segno =."
    }); },
    ready: () => stepDone
  },
  {
    stage: 7, exercise: true, test: true, exerciseId: "test-2",
    render() {
      return `<h2>Test · Domanda 2 di 5</h2>
      <p>In memoria punti è collegato al valore 15. Scrivi tu la riga per <b>mostrare quel valore</b>.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">`;
    },
    mount() { mountWriteCode("test-2", "Test finale 2: scrivere print(punti)", validateTestPrint); },
    ready: () => stepDone
  },
  {
    stage: 7, exercise: true, test: true, exerciseId: "test-3",
    render() {
      return `<h2>Test · Domanda 3 di 5</h2>
      <p>Questo programma si blocca. Tocca la riga con l'errore.</p>
      <pre class="code">punti = 10
punti = punti + 5
print(puntii)</pre>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1"><code>punti = 10</code></button>
        <button type="button" class="option" data-opt="right"><code>print(puntii)</code></button>
        <button type="button" class="option" data-opt="wrong2"><code>punti = punti + 5</code></button>
      </div>`;
    },
    mount() { mountOptions("test-3", "Test finale 3: trovare l'errore nel nome", {
      right: "<b>Trovato!</b> In memoria il nome è punti, ma il programma cerca puntii, che non c'è in memoria.",
      wrong1: "<b>Questa riga va bene:</b> salva 10 in memoria con il nome punti. Guarda il nome da cercare.",
      wrong2: "<b>Questa riga va bene:</b> aggiorna punti aggiungendo 5. L'errore è nel nome da cercare."
    }); },
    ready: () => stepDone
  },
  {
    stage: 7, exercise: true, test: true, exerciseId: "test-4",
    render() {
      return `<h2>Test · Domanda 4 di 5</h2>
      <p>Cosa mostra il computer?</p>
      <pre class="code">y = 4
y = y + 1
print(y)</pre>
      <div class="options">
        <button type="button" class="option" data-opt="wrong1">4</button>
        <button type="button" class="option" data-opt="right">5</button>
        <button type="button" class="option" data-opt="wrong2">1</button>
      </div>`;
    },
    mount() { mountOptions("test-4", "Test finale 4: prevedere il risultato", {
      right: "<b>Esatto!</b> Prima in memoria y vale 4, poi viene aggiornato a 5 e mostrato: 5.",
      wrong1: "<b>Non ancora.</b> Il 4 è il valore iniziale, ma la seconda riga lo aggiorna prima che venga mostrato.",
      wrong2: "<b>Non ancora.</b> La seconda riga prende il valore attuale (4), aggiunge 1 e salva il risultato (5) con lo stesso nome."
    }); },
    ready: () => stepDone
  },
  {
    stage: 7, exercise: true, test: true, exerciseId: "test-5",
    render() {
      return `<h2>Test · Domanda 5 di 5</h2>
      <p>Scrivi tu la riga per salvare in memoria il valore <b>41</b> con il nome <code>eta</code>.</p>
      <input id="codeInput" class="code-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrivi qui il codice" aria-label="Scrivi il codice">`;
    },
    mount() { mountWriteCode("test-5", "Test finale 5: scrivere eta = 41", validateTestAssignment); },
    ready: () => stepDone
  }
];
let testAnswers = {};
let finalReview = null;        // {queue:[id...], pos:n} durante il ripasso finale
let reviewWrongCurrent = false;
function saveResume() {
  if (singleExercise) return;
  state.resume = { v: 5, step, answered, testAnswers,
    finalReview: finalReview ? { queue: finalReview.queue, pos: finalReview.pos } : null };
  saveState();
}
function mountSymbolKeys() {
  const input = $("codeInput") || $("projectInput");
  if (!input) return;
  const bar = document.createElement("div");
  bar.className = "symbol-keys";
  bar.innerHTML = ["=", "(", ")", '"'].map(sym =>
    '<button type="button" class="symbol-key" data-sym="' + (sym === '"' ? "&quot;" : sym) + '">' + sym + "</button>").join("");
  input.insertAdjacentElement("afterend", bar);
  bar.querySelectorAll("[data-sym]").forEach(btn =>
    btn.addEventListener("click", () => {
      if (input.disabled) return;
      const at = input.selectionStart ?? input.value.length;
      input.value = input.value.slice(0, at) + btn.dataset.sym + input.value.slice(input.selectionEnd ?? at);
      input.focus();
      input.setSelectionRange(at + 1, at + 1);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }));
}

// ---------- Mini interprete Python sicuro (niente eval) ----------
// Supporta solo: nome = numero, nome = "testo", nome = nome + 10,
// print(nome), print("testo"), print(numero). Riga per riga, in ordine.
// BEGIN runMiniPython
function runMiniPython(source, initialEnv) {
  const env = Object.assign({}, initialEnv || {});
  const output = [];
  const lines = String(source).replace(/[\u201C\u201D\u00AB\u00BB]/g, '"').replace(/[\u2018\u2019]/g, "'").split("\n");
  const NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
  const NUM = /^-?\d+(\.\d+)?$/;
  function fmt(v) { return typeof v === "number" ? String(Math.round(v * 1e10) / 1e10) : String(v); }
  function term(tok) {
    tok = tok.trim();
    if (/^\(.*\)$/.test(tok)) return expr(tok.slice(1, -1));
    if (/^\+\d/.test(tok)) tok = tok.slice(1);
    if (NUM.test(tok)) return { value: Number(tok) };
    const q = tok.match(/^"([^"]*)"$/) || tok.match(/^'([^']*)'$/);
    if (q) return { value: q[1] };
    if (tok.startsWith('"') || tok.startsWith("'")) return { error: "missingQuotes" };
    if (NAME.test(tok)) {
      if (tok in env) return { value: env[tok] };
      return { error: "unknownName", name: tok };
    }
    if (/^[A-Za-z_][A-Za-z0-9_ ]*$/.test(tok)) return { error: "missingQuotes", name: tok };
    return { error: "badLine" };
  }
  function expr(src) {
    // Somme e differenze di termini semplici: punti + 10, eta + 1, "Ciao " + nome
    const parts = [];
    let cur = "", quote = null;
    for (const ch of src) {
      if (quote) { cur += ch; if (ch === quote) quote = null; }
      else if (ch === '"' || ch === "'") { quote = ch; cur += ch; }
      else if (ch === "+" || ch === "-") { parts.push(cur); parts.push(ch); cur = ""; }
      else cur += ch;
    }
    if (quote) return { error: "missingQuotes" };
    parts.push(cur);
    let acc = term(parts[0]);
    if (acc.error) return acc;
    acc = acc.value;
    for (let i = 1; i < parts.length; i += 2) {
      const op = parts[i], rhs = term(parts[i + 1] || "");
      if (rhs.error) return rhs;
      if (typeof acc === "string" || typeof rhs.value === "string") {
        if (op === "+" && typeof acc === "string" && typeof rhs.value === "string") acc = acc + rhs.value;
        else return { error: "typeError" };
      } else acc = op === "+" ? acc + rhs.value : acc - rhs.value;
    }
    return { value: acc };
  }
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim().replace(/;\s*$/, "").trim();
    if (!line || line.startsWith("#")) continue;
    const fail = (code2, name) => ({ output, env, error: { line: i + 1, code: code2, name } });
    if (/^print\b/.test(line)) {
      const m = line.match(/^print\s*\((.*)\)\s*$/);
      if (!m) return fail("missingParens");
      if (!m[1].trim()) return fail("missingValue");
      const r = expr(m[1]);
      if (r.error) return fail(r.error, r.name);
      output.push(fmt(r.value));
      continue;
    }
    const assign = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=(?!=)\s*(.*)$/);
    if (assign) {
      if (assign[1] === "print") return fail("badLine");
      if (!assign[2].trim()) return fail("missingValue");
      const r = expr(assign[2]);
      if (r.error) return fail(r.error, r.name);
      env[assign[1]] = r.value;
      continue;
    }
    if (/^[A-Za-z_][A-Za-z0-9_]*(\s+\S+)?$/.test(line) && !line.includes("=")) return fail("missingEquals");
    if (line.includes("=")) return fail("badLine");
    return fail("badLine");
  }
  return { output, env, error: null };
}
// END runMiniPython
function playgroundErrorText(err) {
  const en = state.lang === "en";
  const line = en ? "Line " + err.line + ": " : "Riga " + err.line + ": ";
  const msgs = en ? {
    unknownName: "the name «" + err.name + "» is not in the computer's memory. First link it to a value so the computer remembers it, for example " + err.name + " = 30. If instead you meant the word itself, put it in quotes: \"" + err.name + "\".",
    missingEquals: "the = sign is missing. To link a name to a value you write: name, =, value. For example: eta = 30.",
    missingQuotes: "words (text) go in quotes. For example: nome = \"Marco\" or print(\"Ciao\"). Without quotes the computer looks for a name in its memory; with quotes it takes the word as it is.",
    missingParens: "print needs brackets: print(eta) or print(\"Ciao\"). The thing to show goes inside the brackets.",
    missingValue: "a value is missing. After = goes the value to link, for example eta = 30; inside print(...) goes what to show.",
    typeError: "you cannot add a number and a word together. Numbers add to numbers, words join to words (both in quotes).",
    badLine: "I cannot run this line yet. For now I understand lines like: eta = 30, nome = \"Marco\", punti = punti + 10, print(eta), print(\"Ciao\")."
  } : {
    unknownName: "il nome «" + err.name + "» non c'è nella memoria del computer. Prima collegalo a un valore, così il computer lo ricorda, per esempio " + err.name + " = 30. Se invece volevi proprio la parola, mettila tra virgolette: \"" + err.name + "\".",
    missingEquals: "manca il segno =. Per collegare un nome a un valore si scrive: nome, =, valore. Per esempio: eta = 30.",
    missingQuotes: "le parole (il testo) vanno tra virgolette. Per esempio: nome = \"Marco\" oppure print(\"Ciao\"). Senza virgolette il computer cerca un nome nella sua memoria; con le virgolette prende la parola così com'è.",
    missingParens: "print vuole le parentesi: print(eta) oppure print(\"Ciao\"). Dentro le parentesi va la cosa da mostrare.",
    missingValue: "manca un valore. Dopo l'= va il valore da collegare, per esempio eta = 30; dentro print(...) va la cosa da mostrare.",
    typeError: "non puoi sommare un numero e una parola. I numeri si sommano ai numeri, le parole si uniscono alle parole (entrambe tra virgolette).",
    badLine: "questa riga non riesco ancora a eseguirla. Per ora capisco righe come: eta = 30, nome = \"Marco\", punti = punti + 10, print(eta), print(\"Ciao\")."
  };
  return line + (msgs[err.code] || msgs.badLine);
}
const PLAYGROUND_EXAMPLES = [
  { it: "Mostra una parola", en: "Show a word", code: 'print("Ciao Gianmarco")' },
  { it: "Nome e numero", en: "Name and number", code: "eta = 30\nprint(eta)" },
  { it: "Nome e parola", en: "Name and word", code: 'nome = "Gianmarco"\nprint(nome)' },
  { it: "Cambia valore", en: "Change the value", code: "eta = 30\neta = 41\nprint(eta)" },
  { it: "Punti che aumentano", en: "Points going up", code: "punti = 0\npunti = punti + 10\nprint(punti)" }
];
function mountPlayground(cfg) {
  const en = state.lang === "en";
  const wrap = document.createElement("div");
  wrap.className = "playground";
  wrap.innerHTML =
    "<h3>⌨️ " + (en ? "Try writing it yourself" : "Prova a scrivere tu") + "</h3>" +
    "<p>" + cfg.invite + "</p>" +
    "<p><b>" + (en ? "Ready-made code: tap an example and I write it for you."
                   : "Codici già scritti: tocca un esempio e te lo scrivo io.") + "</b></p>" +
    '<div class="example-buttons">' + PLAYGROUND_EXAMPLES.map((ex, i) =>
      '<button type="button" class="example-btn" data-example="' + i + '">' +
      (en ? ex.en : ex.it) + "</button>").join("") + "</div>" +
    '<p class="muted example-hint"></p>' +
    '<textarea class="playground-code" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' +
      (en ? "Write your code here" : "Scrivi qui il tuo codice") + '"></textarea>' +
    '<div class="symbol-keys">' + ["=", "(", ")", '"'].map(sym =>
      '<button type="button" class="symbol-key" data-sym="' + (sym === '"' ? "&quot;" : sym) + '">' + sym + "</button>").join("") + "</div>" +
    '<p><button type="button" class="btn primary playground-run">▶ ' + (en ? "Run" : "Esegui") + "</button></p>" +
    '<div class="output playground-out" aria-live="polite"><small>' +
      (en ? "THE COMPUTER SHOWS:" : "IL COMPUTER MOSTRA:") + '</small><span class="playground-result">' +
      (en ? "— press Run —" : "— premi Esegui —") + "</span></div>" +
    '<p class="muted">' + (en
      ? "Free practice: it does not count towards the score and does not block Continue. You can also ignore it."
      : "Prova libera: non conta nel punteggio e non blocca il Continua. Puoi anche ignorarla.") + "</p>";
  $("stepContent").appendChild(wrap);
  const area = wrap.querySelector(".playground-code");
  area.value = cfg.code;
  wrap.querySelectorAll("[data-example]").forEach(btn =>
    btn.addEventListener("click", () => {
      area.value = PLAYGROUND_EXAMPLES[Number(btn.dataset.example)].code;
      const out = wrap.querySelector(".playground-result");
      out.textContent = en ? "— press Run —" : "— premi Esegui —";
      wrap.querySelector(".playground-out").classList.remove("has-error");
      wrap.querySelector(".example-hint").textContent = en
        ? "Done, I wrote it for you. Now press ▶ Run. Then change a number or a word and press Run again."
        : "Fatto, te l'ho scritto io. Ora premi ▶ Esegui. Poi cambia un numero o una parola e premi di nuovo Esegui.";
      area.focus();
    }));
  wrap.querySelectorAll("[data-sym]").forEach(btn =>
    btn.addEventListener("click", () => {
      const at = area.selectionStart ?? area.value.length;
      area.value = area.value.slice(0, at) + btn.dataset.sym + area.value.slice(area.selectionEnd ?? at);
      area.focus();
      area.setSelectionRange(at + 1, at + 1);
    }));
  wrap.querySelector(".playground-run").addEventListener("click", () => {
    const res = runMiniPython(area.value);
    const out = wrap.querySelector(".playground-result");
    const lines = res.output.slice();
    if (res.error) lines.push("⚠️ " + playgroundErrorText(res.error));
    if (!lines.length) lines.push(en
      ? "— nothing to show: add a print(...) line —"
      : "— niente da mostrare: aggiungi una riga print(...) —");
    out.textContent = lines.join("\n");
    wrap.querySelector(".playground-out").classList.toggle("has-error", !!res.error);
    playTone(res.error ? 220 : 880, res.error ? 180 : 140);
  });
}

function mountPractice(practice) {
  const [question, options, correct, explain] = practice;
  const wrap = document.createElement("div");
  wrap.className = "practice";
  wrap.innerHTML = "<h3>✏️ Esercizio di prova</h3><p>" + question + "</p>" +
    '<div class="options">' + options.map((o, i) =>
      '<button type="button" class="option" data-practice="' + i + '">' + o + "</button>").join("") + "</div>" +
    '<p class="muted">È solo una prova: non conta nel punteggio. Puoi anche saltarla e premere Continua.</p>';
  $("stepContent").appendChild(wrap);
  shuffleChildren(wrap.querySelector(".options"));
  wrap.querySelectorAll("[data-practice]").forEach(btn =>
    btn.addEventListener("click", () => {
      const ok = Number(btn.dataset.practice) === correct;
      if (ok) { addXp(2); playTone(880, 160); } else playTone(220, 180);
      btn.classList.add(ok ? "correct" : "wrong");
      if (ok) wrap.querySelectorAll("[data-practice]").forEach(b => b.disabled = true);
      else btn.disabled = true;
      feedback(ok ? "ok" : "ko", (ok ? "<b>Giusto!</b> " : "<b>Non ancora.</b> ") + explain +
        (ok ? "" : "<br><b>Riprova:</b> tocca un'altra opzione."));
    }));
}
function escapeHtml(t) {
  return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function normalizeQuotes(t) {
  return String(t).replace(/[\u201C\u201D\u00AB\u00BB]/g, '"').replace(/[\u2018\u2019]/g, "'");
}
function displayValue(v) {
  return typeof v === "string" ? '"' + escapeHtml(v) + '"' : escapeHtml(v);
}
function codeErrorFeedback(res) {
  const en = state.lang === "en";
  return { ok: false, html: (en ? "<b>Not yet.</b> " : "<b>Non ancora.</b> ") +
    escapeHtml(playgroundErrorText(res.error)) +
    (en ? "<br><b>Try again:</b> fix the line and press Check again."
        : "<br><b>Riprova:</b> correggi la riga e premi di nuovo Verifica.") };
}
function emptyFeedback(whatIt, whatEn) {
  const en = state.lang === "en";
  return { ok: false, html: en
    ? "<b>Not yet.</b> You have not written anything: " + whatEn + "<br><b>Try again:</b> write the line and press Check."
    : "<b>Non ancora.</b> Non hai scritto niente: " + whatIt + "<br><b>Riprova:</b> scrivi la riga e premi Verifica." };
}
function assignedNames(raw) {
  return normalizeQuotes(raw).split("\n")
    .map(l => { const m = l.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=(?!=)/); return m && m[1] !== "print" ? m[1] : null; })
    .filter(Boolean);
}
function hasPrint(raw) { return /^\s*print\b/m.test(normalizeQuotes(raw)); }
// Esercizio libero: qualsiasi assegnazione corretta va bene, anche diversa
// dall'esempio. Conta che sia corretta, non che sia identica alla prevista.
function validateFreeAssignment(raw) {
  const en = state.lang === "en";
  if (!raw.trim()) return emptyFeedback("scrivi una riga che collega un nome a un valore, per esempio eta = 30 oppure nome = \"Gianmarco\".",
    "write a line that links a name to a value, for example eta = 30 or nome = \"Gianmarco\".");
  const res = runMiniPython(raw);
  if (res.error) return codeErrorFeedback(res);
  const names = assignedNames(raw);
  if (!names.length) return { ok: false, html: en
    ? "<b>Your code is correct</b>, but here the exercise asks you to link a name to a value, so the computer remembers it in its memory: name on the left, = sign, value on the right. For example eta = 30 or nome = \"Gianmarco\".<br><b>Try again:</b> write a line like that and press Check again."
    : "<b>Il codice è corretto</b>, ma qui l'esercizio chiede di collegare un nome a un valore, così il computer lo ricorda nella sua memoria: nome a sinistra, segno =, valore a destra. Per esempio eta = 30 oppure nome = \"Gianmarco\".<br><b>Riprova:</b> scrivi una riga così e premi di nuovo Verifica." };
  const name = names[names.length - 1];
  return { ok: true, html: en
    ? "<b>Correct!</b> You linked the name <code>" + escapeHtml(name) + "</code> to the value <b>" + displayValue(res.env[name]) + "</b>, so the computer remembers it in its memory. Different from the example is fine: what matters is that it is correct, and it is."
    : "<b>Giusto!</b> Hai collegato il nome <code>" + escapeHtml(name) + "</code> al valore <b>" + displayValue(res.env[name]) + "</b>, così il computer lo ricorda nella sua memoria. Diverso dall'esempio va benissimo: l'importante è che sia corretto, e lo è." };
}
// Esercizio libero: qualsiasi print(...) corretto che mostra qualcosa.
function validateFreePrint(raw) {
  const en = state.lang === "en";
  if (!raw.trim()) return emptyFeedback("scrivi una riga print(...) che mostra qualcosa, per esempio print(eta) oppure print(\"Ciao\").",
    "write a print(...) line that shows something, for example print(eta) or print(\"Ciao\").");
  const res = runMiniPython(raw, { eta: 30 });
  if (res.error) return codeErrorFeedback(res);
  if (!hasPrint(raw) || !res.output.length) return { ok: false, html: en
    ? "<b>Your code is correct</b>, but here the exercise asks you to show something on the screen with print(...). For example print(eta) shows the value linked to eta, print(\"Ciao\") shows the word Ciao.<br><b>Try again:</b> write a print line and press Check again."
    : "<b>Il codice è corretto</b>, ma qui l'esercizio chiede di mostrare qualcosa sullo schermo con print(...). Per esempio print(eta) mostra il valore collegato a eta, print(\"Ciao\") mostra la parola Ciao.<br><b>Riprova:</b> scrivi una riga print e premi di nuovo Verifica." };
  const shown = res.output[res.output.length - 1];
  const isWordEta = normalizeQuotes(raw).replace(/\s+/g, "").includes('print("eta")') ||
                    normalizeQuotes(raw).replace(/\s+/g, "").includes("print('eta')");
  return { ok: true, html: en
    ? "<b>Correct!</b> The computer would show: <b>" + escapeHtml(shown) + "</b>." +
      (isWordEta ? " Notice: with quotes you show the word eta, not the value linked to the name eta (that would be 30, with print(eta) and no quotes). Both are correct code: they just show different things." : " Different from the example is fine: what matters is that it is correct, and it is.")
    : "<b>Giusto!</b> Il computer mostrerebbe: <b>" + escapeHtml(shown) + "</b>." +
      (isWordEta ? " Nota: con le virgolette mostri la parola eta, non il valore collegato al nome eta (quello sarebbe 30, con print(eta) senza virgolette). Sono entrambi codice corretto: mostrano solo cose diverse." : " Diverso dall'esempio va benissimo: l'importante è che sia corretto, e lo è.") };
}

function validateWriteSameName(raw) {
  const en = state.lang === "en";
  if (!raw.trim()) return emptyFeedback("scrivi la riga per mostrare il valore di eta, con il nome identico e senza virgolette.",
    "write the line that shows the value of eta, with the identical name and no quotes.");
  const res = runMiniPython(raw, { eta: 30 });
  if (res.error) return codeErrorFeedback(res);
  const usesEta = /\beta\b/.test(normalizeQuotes(raw).replace(/"[^"]*"|'[^']*'/g, ""));
  if (hasPrint(raw) && usesEta && res.output[res.output.length - 1] === "30")
    return { ok: true, html: en
      ? "<b>Correct!</b> You used the identical name, so the computer found the value in memory and showed 30. Equivalent correct forms are always accepted."
      : "<b>Giusto!</b> Hai usato il nome identico, così il computer ha ritrovato il valore in memoria e ha mostrato 30. Le forme equivalenti corrette sono sempre accettate." };
  return { ok: false, html: en
    ? "<b>Your code is correct</b>, but here the exercise asks you to show the value saved with the name eta (30), using the identical name and no quotes around it.<br><b>Try again:</b> write that line and press Check again."
    : "<b>Il codice è corretto</b>, ma qui l'esercizio chiede di mostrare il valore salvato con il nome eta (30), usando il nome identico e senza virgolette intorno al nome.<br><b>Riprova:</b> scrivi quella riga e premi di nuovo Verifica." };
}
function validateWriteUpdate(raw) {
  const en = state.lang === "en";
  if (!raw.trim()) return emptyFeedback("scrivi la riga per aumentare punti partendo dal suo valore attuale, per esempio punti = punti + 10.",
    "write the line that increases punti starting from its current value, for example punti = punti + 10.");
  const res = runMiniPython(raw, { punti: 0 });
  if (res.error) return codeErrorFeedback(res);
  const usesPunti = /\bpunti\b/.test(normalizeQuotes(raw).split("=").slice(1).join("="));
  if (assignedNames(raw).includes("punti") && usesPunti && typeof res.env.punti === "number" && res.env.punti > 0)
    return { ok: true, html: en
      ? "<b>Correct!</b> You started from the current value in memory and saved the new value with the same name: punti is now <b>" + displayValue(res.env.punti) + "</b>. A different number is fine: what matters is that it is correct."
      : "<b>Giusto!</b> Sei partito dal valore attuale in memoria e hai salvato il nuovo valore con lo stesso nome: ora punti vale <b>" + displayValue(res.env.punti) + "</b>. Un numero diverso va benissimo: l'importante è che sia corretto." };
  return { ok: false, html: en
    ? "<b>Your code is correct</b>, but here the exercise asks you to increase punti starting from its current value in memory, for example punti = punti + 10.<br><b>Try again:</b> write a line like that and press Check again."
    : "<b>Il codice è corretto</b>, ma qui l'esercizio chiede di aumentare punti partendo dal suo valore attuale in memoria, per esempio punti = punti + 10.<br><b>Riprova:</b> scrivi una riga così e premi di nuovo Verifica." };
}
function validateWriteReplace(raw) {
  const en = state.lang === "en";
  if (!raw.trim()) return emptyFeedback("scrivi la riga per sostituire il valore di x con uno nuovo, per esempio x = 8.",
    "write the line that replaces the value of x with a new one, for example x = 8.");
  const res = runMiniPython(raw, { x: 5 });
  if (res.error) return codeErrorFeedback(res);
  if (assignedNames(raw).includes("x") && res.env.x !== 5)
    return { ok: true, html: en
      ? "<b>Correct!</b> In memory, for the name x, the old value is gone and the new value is <b>" + displayValue(res.env.x) + "</b>: one value at a time, the last one saved. A different number is fine."
      : "<b>Giusto!</b> In memoria, per il nome x, il vecchio valore è sparito e il nuovo valore è <b>" + displayValue(res.env.x) + "</b>: un solo valore alla volta, l'ultimo salvato. Un numero diverso va benissimo." };
  return { ok: false, html: en
    ? "<b>Your code is correct</b>, but here the exercise asks you to replace the value of x (now 5) with a new, different value, using the same name x, for example x = 8.<br><b>Try again:</b> write a line like that and press Check again."
    : "<b>Il codice è corretto</b>, ma qui l'esercizio chiede di sostituire il valore di x (ora 5) con un valore nuovo e diverso, usando lo stesso nome x, per esempio x = 8.<br><b>Riprova:</b> scrivi una riga così e premi di nuovo Verifica." };
}
// Test: richiesta specifica, ma ogni forma equivalente corretta è accettata
// (spazi, virgolette diritte/curve/singole, calcoli con lo stesso valore).
// Codice corretto ma diverso dalla richiesta: si riconosce che è corretto.
function validateTestPrint(raw) {
  const en = state.lang === "en";
  if (!raw.trim()) return emptyFeedback("il test chiede la riga per mostrare il valore collegato al nome punti: print(punti).",
    "the test asks for the line that shows the value linked to the name punti: print(punti).");
  const res = runMiniPython(raw, { punti: 15 });
  if (res.error) return codeErrorFeedback(res);
  const usesPunti = /\bpunti\b/.test(normalizeQuotes(raw).replace(/"[^"]*"|'[^']*'/g, ""));
  if (hasPrint(raw) && usesPunti && res.output[res.output.length - 1] === "15")
    return { ok: true, html: en
      ? "<b>Correct!</b> print(punti) means «show me the value linked to the name punti»: 15. Equivalent correct forms are always accepted."
      : "<b>Giusto!</b> print(punti) vuol dire «mostrami il valore collegato al nome punti»: 15. Le forme equivalenti corrette sono sempre accettate." };
  return { ok: false, html: en
    ? "<b>Your code is correct</b>, but here the test asked for something specific: show the value linked to the name punti (15), that is print(punti), without quotes around the name. With quotes you would show the word punti, not its value.<br><b>Try again:</b> write print(punti) and press Check again."
    : "<b>Il codice è corretto</b>, ma qui il test chiedeva una cosa specifica: mostrare il valore collegato al nome punti (15), cioè print(punti), senza virgolette intorno al nome. Con le virgolette mostreresti la parola punti, non il suo valore.<br><b>Riprova:</b> scrivi print(punti) e premi di nuovo Verifica." };
}
function validateTestAssignment(raw) {
  const en = state.lang === "en";
  if (!raw.trim()) return emptyFeedback("il test chiede la riga che collega il nome eta al valore 41: eta = 41.",
    "the test asks for the line that links the name eta to the value 41: eta = 41.");
  const res = runMiniPython(raw);
  if (res.error) return codeErrorFeedback(res);
  if (res.env.eta === 41)
    return { ok: true, html: en
      ? "<b>Correct!</b> The name eta is now linked to the value 41. Equivalent correct forms (eta=41, eta = 40 + 1, different spacing) are always accepted: a correct form is never marked wrong just because it is different from the expected one."
      : "<b>Giusto!</b> Il nome eta ora è collegato al valore 41. Le forme equivalenti corrette (eta=41, eta = 40 + 1, spazi diversi) sono sempre accettate: una forma corretta non viene mai segnata sbagliata solo perché è diversa da quella prevista." };
  const names = assignedNames(raw);
  const what = names.length
    ? (en ? "you linked the name " + escapeHtml(names[names.length - 1]) + " to the value " + displayValue(res.env[names[names.length - 1]]) + "."
          : "hai collegato il nome " + escapeHtml(names[names.length - 1]) + " al valore " + displayValue(res.env[names[names.length - 1]]) + ".")
    : (en ? "it does not link eta to 41." : "non collega eta a 41.");
  return { ok: false, html: en
    ? "<b>Your code is correct</b>, but here the test asked for something specific: link the name eta to the value 41, for example eta = 41 (eta = 40 + 1 is fine too). In your line " + what + "<br><b>Try again:</b> write eta = 41 and press Check again."
    : "<b>Il codice è corretto</b>, ma qui il test chiedeva una cosa specifica: collegare il nome eta al valore 41, per esempio eta = 41 (va bene anche eta = 40 + 1). Nella tua riga " + what + "<br><b>Riprova:</b> scrivi eta = 41 e premi di nuovo Verifica." };
}
const SOLUTION_BY_ID = {
  "scrivi-codice": "eta = 30", "scrivi-print": "print(eta)",
  "scrivi-nome-identico": "print(eta)", "scrivi-aggiorna": "punti = punti + 10",
  "scrivi-sostituisci": "x = 8", "test-2": "print(punti)", "test-5": "eta = 41",
  "riordina": "punti = 0 · punti = punti + 10 · print(punti)"
};
function isBlindTest() {
  // Durante il test di fine livello nessuna correzione immediata:
  // soluzione e perché arrivano nel ripasso finale (o a fine lezione).
  return !!(STEPS[step] && STEPS[step].test && !finalReview && !singleExercise);
}
function solutionPanel(ok, whyHtml, solution) {
  const en = state.lang === "en";
  if (isBlindTest()) {
    feedback("neutral", en
      ? "📝 <b>Answer recorded.</b> You will see the correction at the end of the test, in the final review. Press <b>Continue</b>."
      : "📝 <b>Risposta registrata.</b> La correzione la vedrai alla fine del test, nel ripasso finale. Premi <b>Continua</b>.");
    playTone(520, 120);
    return;
  }
  feedback(ok ? "ok" : "ko",
    (ok ? (en ? "✅ <b>Correct!</b> " : "✅ <b>Giusto!</b> ") : (en ? "❌ <b>Not yet.</b> " : "❌ <b>Non ancora.</b> ")) +
    whyHtml.replace(/^<b>[^<]*<\/b>\s*/, "") +
    (solution ? "<br><b>" + (en ? "Solution:" : "Soluzione:") + "</b> <code>" + escapeHtml(solution) + "</code>" : "") +
    (!ok ? "<br>" + (en ? "This exercise will come back at the end, until it is right. Press <b>Continue</b>."
                        : "Questo esercizio tornerà alla fine, finché è giusto. Premi <b>Continua</b>.") : ""));
  playTone(ok ? 880 : 220, ok ? 160 : 180);
}
function validateMiniProject(raw) {
  const en = state.lang === "en";
  if (!raw.trim()) return emptyFeedback("scrivi il piccolo programma: salva nome ed età e mostrali.",
    "write the small program: save a name and an age and show them.");
  const res = runMiniPython(raw);
  if (res.error) return codeErrorFeedback(res);
  const values = Object.values(res.env);
  const hasText = values.some(v => typeof v === "string" && v.trim());
  const hasNumber = values.some(v => typeof v === "number");
  const shownText = hasText && values.some(v => typeof v === "string" && res.output.includes(v));
  const shownNumber = hasNumber && values.some(v => typeof v === "number" && res.output.includes(String(v)));
  if (hasText && hasNumber && shownText && shownNumber)
    return { ok: true, html: en
      ? "It works! You saved a name and an age in memory and showed them: <b>" + escapeHtml(res.output.join(" · ")) + "</b>. Different names and values are fine: what matters is that it is correct."
      : "Funziona! Hai salvato in memoria nome ed età e li hai mostrati: <b>" + escapeHtml(res.output.join(" · ")) + "</b>. Nomi e valori diversi vanno benissimo: l'importante è che sia corretto." };
  return { ok: false, html: en
    ? "<b>Your code runs</b>, but the mini-project asks for all of this: save a word in quotes (the name), save a number (the age), and show both with print. Check what is missing and press Check again."
    : "<b>Il codice gira</b>, ma il mini-progetto chiede tutto questo: salva una parola tra virgolette (il nome), salva un numero (l'età) e mostrali entrambi con print. Controlla cosa manca e premi di nuovo Verifica." };
}
function mountMiniProject() {
  const input = $("projectInput");
  const examples = [
    'nome = "Gianmarco"\neta = 30\nprint(nome)\nprint(eta)',
    'nome = "Gianmarco"\npunti = 0\npunti = punti + 10\nprint(nome)\nprint(punti)'
  ];
  document.querySelectorAll("[data-project-example]").forEach(btn =>
    btn.addEventListener("click", () => {
      input.value = examples[Number(btn.dataset.projectExample)];
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
    }));
  input.addEventListener("input", () => { canVerify = !!input.value.trim() && !stepDone; refreshNext(); });
  currentVerify = () => {
    const result = validateMiniProject(input.value.trim());
    recordAnswer("mini-progetto", "Mini-progetto: salvare e mostrare nome ed età", result.ok);
    if (result.ok) state.miniDone = true;
    stepDone = true;
    input.disabled = true;
    solutionPanel(result.ok, result.html, STEPS[step].solution);
    saveState(); refreshNext();
  };
}
function mountCompose(id, label, pieces, correct, whyHtml) {
  const answer = $("composeAnswer"), box = $("composePieces");
  const chosen = [];
  const shuffled = [...pieces];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  function draw() {
    answer.innerHTML = chosen.length
      ? chosen.map((piece, i) => '<button type="button" class="compose-chip chosen" data-remove="' + i + '">' + escapeHtml(piece) + "</button>").join("")
      : '<span class="muted">Tocca i pezzi in ordine. Tocca un pezzo già messo per toglierlo.</span>';
    box.innerHTML = shuffled.map((piece, i) =>
      '<button type="button" class="compose-chip" data-piece="' + i + '"' +
      (chosen.filter(c => c === piece).length >= pieces.filter(c => c === piece).length ? " disabled" : "") +
      ">" + escapeHtml(piece) + "</button>").join("");
    box.querySelectorAll("[data-piece]").forEach(btn =>
      btn.addEventListener("click", () => {
        if (stepDone || chosen.length >= correct.length) return;
        chosen.push(shuffled[Number(btn.dataset.piece)]);
        draw();
      }));
    answer.querySelectorAll("[data-remove]").forEach(btn =>
      btn.addEventListener("click", () => {
        if (stepDone) return;
        chosen.splice(Number(btn.dataset.remove), 1);
        draw();
      }));
    canVerify = chosen.length === correct.length && !stepDone;
    refreshNext();
  }
  currentVerify = () => {
    const ok = chosen.join("\u0001") === correct.join("\u0001");
    recordAnswer(id, label, ok);
    stepDone = true;
    solutionPanel(ok, ok ? whyHtml :
      (state.lang === "en"
        ? "The pieces in the right order make the line below. Read it slowly: each piece has its place."
        : "I pezzi nell'ordine giusto formano la riga qui sotto. Leggila con calma: ogni pezzo ha il suo posto."),
      STEPS[step].solution);
    draw(); refreshNext();
  };
  draw();
}
function mountWriteCode(id, label, validator) {
  const input = $("codeInput");
  input.addEventListener("input", () => { canVerify = !!input.value.trim() && !stepDone; refreshNext(); });
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && canVerify && currentVerify) currentVerify();
  });
  currentVerify = () => {
    if (stepDone) return;
    const result = validator(input.value.trim());
    recordAnswer(id, label, result.ok);
    stepDone = true;
    input.disabled = true;
    solutionPanel(result.ok, result.html, SOLUTION_BY_ID[id]);
    refreshNext();
  };
}
function mountOptions(id, label, messages) {
  const opts = document.querySelector(".options");
  if (opts) {
    shuffleChildren(opts);
    if (isBlindTest()) opts.classList.add("blind-test");
  }
  document.querySelectorAll(".option").forEach(btn => {
    btn.addEventListener("click", () => {
      if (stepDone) return;
      selectedOption = btn;
      document.querySelectorAll(".option").forEach(b => b.classList.toggle("selected", b === btn));
      canVerify = true;
      refreshNext();
    });
  });
  currentVerify = () => {
    if (stepDone || !selectedOption) return;
    const btn = selectedOption;
    const correct = btn.dataset.opt === "right";
    recordAnswer(id, label, correct);
    stepDone = true;
    const rightBtn = document.querySelector('.option[data-opt="right"]');
    if (!isBlindTest()) {
      document.querySelectorAll(".option").forEach(b => b.classList.remove("selected"));
      btn.classList.add(correct ? "correct" : "wrong");
      if (rightBtn) rightBtn.classList.add("correct");
      const blank = document.querySelector(".blank");
      if (blank && rightBtn) blank.textContent = rightBtn.textContent.trim();
    } else {
      // Test cieco: la scelta resta neutra, senza verde/rosso che
      // possa sembrare una correzione prima della fine del test.
      btn.classList.remove("selected");
      btn.classList.add("blind-selected");
    }
    document.querySelectorAll(".option").forEach(b => b.disabled = true);
    solutionPanel(correct,
      (correct ? messages.right : messages[btn.dataset.opt]) +
      (correct ? "<br>" + PRAISE[Math.floor(Math.random() * PRAISE.length)] : ""),
      rightBtn ? rightBtn.textContent.trim() : "");
    refreshNext();
  };
}

function renderOrder() {
  canVerify = !stepDone;
  currentVerify = () => {
    if (stepDone) return;
    const correct = order.join(",") === "0,1,2";
    recordAnswer("riordina", "Riordinare i passaggi dei punti", correct);
    stepDone = true;
    solutionPanel(correct, correct
      ? "Prima colleghi punti a 0, poi aggiungi 10: prendi il valore attuale, aggiungi 10 e salvi il nuovo valore in memoria con lo stesso nome. Alla fine mostri 10."
      : "L'ordine giusto è: prima salvi punti a 0 in memoria, poi aggiungi 10 partendo dal valore attuale, solo alla fine mostri il risultato.",
      SOLUTION_BY_ID["riordina"]);
    refreshNext();
  };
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
  if (s.exercise && !stepDone) {
    next.textContent = "Verifica";
    next.disabled = !canVerify;
  } else {
    next.textContent = singleExercise ? "Torna alla home"
      : finalReview ? (finalReview.pos === finalReview.queue.length - 1 && !reviewWrongCurrent
          ? "Finisci la lezione" : "Continua")
      : "Continua";
    next.disabled = !s.ready();
  }
  // Test di fine livello: niente Aiuto, niente Tutor, niente cuori.
  $("hintBtn").hidden = !(s.exercise && !stepDone && !finalReview && !s.test);
}

function renderStep() {
  stepDone = false;
  canVerify = false;
  currentVerify = null;
  selectedOption = null;
  clearFeedback();
  const inTest = STEPS[step].test || STEPS[step].kind === "test-intro";
  const kindLabel = finalReview ? "Ripasso finale"
    : STEPS[step].kind === "spiegazione" ? "Spiegazione"
    : STEPS[step].kind === "simulazione" ? "Simulazione"
    : STEPS[step].compose ? "Componi la riga"
    : STEPS[step].miniProject ? "Mini-progetto"
    : inTest ? "Test di fine livello" : "Esercizio";
  const stageIdx = STEPS[step].stage !== undefined ? STEPS[step].stage : stageIndexForStep(step);
  $("stepLabel").textContent = finalReview
    ? kindLabel + " · " + (finalReview.pos + 1) + " di " + finalReview.queue.length + " da rifare"
    : "Tappa " + (stageIdx + 1) + ": " + LESSON_STAGES[stageIdx].name + " · " + kindLabel + " · Passo " + (step + 1) + " di " + STEPS.length;
  // Test di fine livello: Tutor nascosto (anche il pannello se aperto),
  // niente Aiuto e niente cuori.
  $("tutorFab").hidden = !!inTest;
  if (inTest) $("tutorPanel").hidden = true;
  if (!finalReview && !singleExercise) markStagesBefore(step);
  const skip = $("skipBtn");
  skip.hidden = STEPS[step].skipTo === undefined || !!finalReview;
  skip.textContent = STEPS[step].skipLabel || (STEPS[step].kind === "spiegazione"
    ? "Ho già capito, salta spiegazione e simulazione →"
    : "Ho già capito, salta la simulazione →");
  $("stepBar").style.width = (finalReview
    ? (finalReview.pos / finalReview.queue.length * 100)
    : ((step + 1) / STEPS.length * 100)) + "%";
  $("stepContent").innerHTML = STEPS[step].render();
  if (STEPS[step].mount) STEPS[step].mount();
  if (STEPS[step].playground) mountPlayground(STEPS[step].playground);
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
  state.stagesDone = [];
  saveState();
  startLesson();
}

const TEST_IDS = ["test-1", "test-2", "test-3", "test-4", "test-5"];
function testPerfectFirstTryFrom(answers) {
  return TEST_IDS.every(id => !!answers && answers[id] === true);
}
function finishLesson() {
  const lessonIds = ["completa-codice","componi-codice","scrivi-codice","scegli-print","componi-print","scrivi-print","trova-errore","componi-nome-identico","scrivi-nome-identico","riordina","componi-aggiorna","scrivi-aggiorna","prevedi-risultato","componi-sostituisci","scrivi-sostituisci","mini-progetto"];
  const total = lessonIds.length;
  const firstTry = lessonIds.filter(id => answered[id]).length;
  const testScore = TEST_IDS.filter(id => testAnswers[id] === true).length;
  const testPerfectFirstTry = testPerfectFirstTryFrom(testAnswers);
  const completedAfterReview = !(firstTry === total && testPerfectFirstTry);
  state.completed = true;
  state.miniDone = true;
  // Il traguardo si assegna solo con 5/5 al primo colpo in questa run:
  // rifare giusta una domanda nel ripasso non lo fa guadagnare. Un
  // traguardo già guadagnato in una run precedente resta nei progressi.
  if (testPerfectFirstTry) state.testPerfect = true;
  state.lastTestFirstTryScore = testScore;
  state.lastLessonAfterReview = completedAfterReview;
  LESSON_STAGES.forEach((_, i) => { if (!state.topicSeen[i]) state.topicSeen[i] = todayKey(); });
  state.best = Math.max(state.best, firstTry);
  state.resume = null;
  state.stagesDone = LESSON_STAGES.map((_, i) => i);
  finalReview = null;
  saveState();
  $("doneScore").textContent = "Esercizi giusti al primo colpo: " + firstTry + " su " + total +
    ". Test di fine livello al primo colpo: " + testScore + " su 5." +
    (completedAfterReview
      ? " Ripasso finale completato: tutti gli esercizi e le domande sbagliati sono stati rifatti giusti." +
        " Lezione completata al 100% dopo il ripasso finale, non al primo colpo."
      : " Nessun errore al primo colpo: nessun ripasso necessario." +
        " Lezione completata al 100% al primo colpo.");
  show("done");
  launchConfetti();
}
function launchConfetti() {
  const layer = $("confetti");
  layer.innerHTML = "";
  const colors = ["#b9f36a", "#ffd93d", "#6bcbef", "#ff8fab", "#b197fc"];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("span");
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = (Math.random() * 0.6) + "s";
    piece.style.transform = "rotate(" + Math.random() * 360 + "deg)";
    layer.appendChild(piece);
  }
}

$("nextBtn").addEventListener("click", () => {
  const s = STEPS[step];
  if (s.exercise && !stepDone) {
    if (canVerify && currentVerify) currentVerify();
    return;
  }
  if (!s.ready()) return;
  if (singleExercise) {
    singleExercise = null;
    if (scheduledReview && !state.errors[s.exercise]) {
      // Il ripasso programmato conta come fatto solo se la risposta è giusta:
      // se è sbagliata resta dovuto e l'esercizio resta in «Da ripassare».
      const key = String(scheduledReview.stage);
      state.scheduledDone[key] = state.scheduledDone[key] || [];
      if (!state.scheduledDone[key].includes(scheduledReview.interval))
        state.scheduledDone[key].push(scheduledReview.interval);
      state.scheduledReviewsDone += 1;
      saveState();
    }
    scheduledReview = null;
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
    const allIds = STEPS.filter(st => st.exerciseId).map(st => st.exerciseId);
    const wrong = allIds.filter(id => !answered[id]);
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
$("guideToggle").addEventListener("click", () => {
  const panel = $("guidePanel");
  panel.hidden = !panel.hidden;
});
$("startLesson").addEventListener("click", startLesson);
$("restartLesson").addEventListener("click", restartLesson);
$("redoLesson").addEventListener("click", startLesson);
$("exitLesson").addEventListener("click", () => { saveResume(); $("tutorFab").hidden = false; renderHome(); show("home"); });
$("backHome").addEventListener("click", () => { $("tutorFab").hidden = false; renderHome(); show("home"); });

// ---------- Tutor guidato ----------
const TUTOR_QA = [
  ["Cos'è un programma?",
   "È una lista di istruzioni che il computer esegue in ordine, una riga alla volta, dall'alto in basso. Un'istruzione è un singolo ordine, per esempio «ricorda questo numero» o «mostra questo risultato»."],
  ["Cos'è Python?",
   "È una lingua per scrivere le istruzioni per il computer. Noi scriviamo le istruzioni in Python e Python le fa eseguire al computer. In questa lezione lo provi qui dentro l'app: non devi scaricare niente."],
  ["Cos'è il codice?",
   "Sono le istruzioni scritte, riga per riga. Si legge dall'alto in basso, perché è in quell'ordine che il computer le esegue."],
  ["Cos'è una variabile, in parole semplici?",
   "È un nome che dai a un valore perché il computer lo ricordi nella sua memoria. eta = 34 significa: «computer, nella tua memoria ricorda che eta vale 34». Quando usi il nome, il computer cerca nella memoria e ritrova il valore. Se cambi il valore, nella memoria il nuovo sostituisce il vecchio e il nome resta lo stesso."],
  ["Perché = non significa «uguale»?",
   "In Python = è un'azione: «collega questo nome a questo valore», cioè «nella tua memoria ricorda che eta vale 30». A sinistra c'è il nome, a destra il valore. Per chiedere «sono uguali?» si usa ==, con due segni: lo vedrai nelle prossime lezioni."],
  ["A cosa serve print()?",
   "Print è inglese e vuol dire «mostra sullo schermo». print(eta) vuol dire «cerca eta nella memoria e mostrami il suo valore». print non salva niente nella memoria: guarda soltanto. Senza virgolette un nome va cercato nella memoria; con le virgolette, print(\"eta\") mostra la parola eta così com'è. Senza print, il programma lavora in silenzio e tu non vedi niente."],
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
