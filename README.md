# Sviluppo AI — app di studio

App di studio sullo sviluppo AI, dalle basi al livello avanzato. Impari **facendo**, non solo leggendo: lezioni senza limite di tempo: ha la priorità il livello di apprendimento, non il tempo per apprendere, un concetto alla volta, esercizi interattivi con correzione immediata che spiega il perché.

**Provala online:** https://gianmarcochirivi-crypto.github.io/sviluppo-ai/?v=33

## Per chi è

- Un solo utente (Gianmarco), dal telefono. Nessun account.
- Parte da zero: nessuna esperienza di programmazione richiesta.
- Budget: si parte gratis. Se un domani servisse spendere (per esempio per un tutor AI vero), si valuta insieme prima, con i costi in chiaro. Nessuna spesa senza ok.

## Il percorso

1. Basi di Python e matematica
2. Machine learning
3. Deep learning
4. LLM e prompt
5. RAG e agenti
6. Pubblicazione di un progetto

## Come si impara

- Lezioni senza limite di tempo, un concetto alla volta, con schemi da toccare.
- Esercizi interattivi: completare codice, riordinare passaggi, trovare errori, provare prompt.
- Correzione immediata che spiega il perché, con un aiuto prima della soluzione.
- Tutor sempre disponibile (in questa prima versione è guidato e gratuito; il tutor AI vero si valuta insieme).
- Ripasso automatico degli errori.
- Un mini progetto vero alla fine di ogni livello.
- Progressi salvati sul telefono (localStorage).

## Stato attuale

**Livello 1 completo: 10 lezioni** (1 Variabili, 2 Numeri e calcoli, 3 Testo e f-string, 4 Input e conversioni, 5 if/else, 6 Cicli for/while, 7 Liste, 8 Funzioni, 9 Dizionari, 10 Mini-progetto finale del livello). Ogni lezione: 3 argomenti con spiegazione, simulazione, scelta, componi con pezzi pronti, scrittura libera, mini-progetto e test cieco di 5 domande senza aiuti/Tutor/cuori. Le lezioni successive sono chiuse finché la precedente non è completata al 100%; il test della lezione 10 è il test finale di livello e il Livello 1 è completato solo con il suo 100% (ripasso finale delle sbagliate incluso). Grafica «quaderno di laboratorio».

## Struttura

- `index.html` — schermate: home con percorso e progressi, lezione, fine lezione, tutor.
- `styles.css` — design semplice e chiaro, pensato per il telefono.
- `app.js` — motore multi-lezione, Lezione 1, interprete mini-Python sicuro (niente eval), esercizi, correzione, ripasso errori e programmato 1/3/7 giorni, progressi.
- `lessons-2-5.js`, `lessons-6-10.js` — contenuti bilingui IT/EN delle lezioni 2-10 (dati: argomenti, esercizi, mini-progetti, test).
- `interpreter-new.js`, `interpreter-test.js` — sorgente e prove dell'interprete (112 controlli con `node interpreter-test.js`).
- `SPECIFICHE.md` — specifica completa e regole di lavoro per chi sviluppa (persone o AI).

- Prima schermata di selezione lingua (Italiano / English): scelta ricordata, cambiabile dal tasto IT/EN in alto, app interamente tradotta nella lingua scelta (il codice Python resta uguale).
