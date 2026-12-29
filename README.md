# Sviluppo AI

Piattaforma didattica interattiva, in italiano, per imparare a sviluppare intelligenze artificiali partendo da zero e arrivando a realizzare sistemi AI completi. Il percorso è generale: non è collegato a un settore lavorativo specifico e non dà per scontato che tu sappia già programmare.

**Provala online:** https://gianmarcochirivi-crypto.github.io/sviluppo-ai/

## Il percorso

Otto moduli progressivi, ognuno con obiettivo, 6 lezioni con spiegazioni ed esempi di codice, un esercizio pratico con soluzione spiegata, un quiz con correzione immediata e risorse gratuite:

1. **Python: le fondamenta** — variabili, condizioni, cicli, funzioni, file.
2. **API, JSON, database e Git** — far comunicare applicazioni e salvare dati.
3. **Machine learning: i concetti** — dati, addestramento, valutazione, limiti.
4. **AI generativa e LLM** — token, prompt, allucinazioni, costi, valutazione.
5. **RAG e database vettoriali** — rispondere usando documenti e fonti.
6. **Agenti AI e automazioni** — tool calling, workflow, controlli e sicurezza.
7. **AI locale e modelli open source** — hardware, quantizzazione, privacy.
8. **Sviluppo di applicazioni AI** — backend, interfacce, test, deploy.

In più: 4 progetti pratici in `projects/` (assistente documentale, generatore di documenti, agenti collaborativi, assistente AI locale) con fasi e test di accettazione.

## Funzioni della piattaforma

- Lezioni complete dentro la piattaforma, non una semplice raccolta di link.
- Quiz interattivi con correzione immediata e spiegazione (24 domande).
- Esercizi pratici con indizio e soluzione spiegata (uno per modulo).
- Avanzamento percentuale generale e per modulo; lezioni completate e da completare.
- Roadmap visiva degli otto moduli con stato e percentuale.
- Traguardi al 25%, 50%, 75% e 100% del percorso.
- Ripresa dal punto in cui ti sei fermato: la home propone la prossima lezione.
- Design responsive per smartphone e PC, tema chiaro/scuro.
- Progressi salvati nel browser (localStorage): nessun account, nessun costo.

## Avvio in locale

Non serve installare nulla:

```bash
python -m http.server 8000
```

Poi apri `http://localhost:8000`. (Aprire `index.html` direttamente funziona, ma un piccolo server locale evita limitazioni del browser con i file Markdown collegati.)

## Struttura

- `index.html`: home, roadmap, progetti e risorse.
- `curriculum.js`: contenuti didattici (moduli, lezioni, esercizi, quiz).
- `app.js`: avanzamento, quiz, ripresa e tema.
- `styles.css`: stile responsive.
- `modules/`: programma dettagliato di ogni modulo in Markdown.
- `projects/`: schede dei progetti pratici.
- `ROADMAP.md`: visione d'insieme e criteri di passaggio.
- `QUIZ.md`: domande di autovalutazione in formato testuale.
- `CONTRIBUTING.md`: regole per contribuire.

## Limiti noti

- I progressi sono salvati solo nel browser/dispositivo usato e non si sincronizzano tra dispositivi: cancellando i dati del browser si azzerano.
- Non ci sono account, backend né correzione automatica del codice degli esercizi: le soluzioni sono spiegate e da confrontare a mano.
- Le risorse esterne sono gratuite al momento della selezione: verifica sempre lingua, programma e condizioni aggiornate prima di usarle.

## Nota didattica

Il percorso è una traccia progressiva, non una certificazione professionale. La regola di avanzamento è in `ROADMAP.md`: non passare oltre solo perché hai finito di leggere; completa l'esercizio, supera il quiz e spiega il concetto con parole tue.
