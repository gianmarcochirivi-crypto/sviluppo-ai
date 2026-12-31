# Sviluppo AI — app di studio

App di studio sullo sviluppo AI, dalle basi al livello avanzato. Impari **facendo**, non solo leggendo: lezioni senza limite di tempo: ha la priorità il livello di apprendimento, non il tempo per apprendere, un concetto alla volta, esercizi interattivi con correzione immediata che spiega il perché.

**Provala online:** https://gianmarcochirivi-crypto.github.io/sviluppo-ai/?v=39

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

**Percorso completo: 6 livelli, 60 lezioni (10 per livello, ?v=39).** Python, Machine learning, Deep learning, LLM e prompt, RAG e agenti, Pubblicazione. Ogni lezione dalla seconda inizia con 2 domande di ripasso della lezione precedente, dalla terza anche 1 ripasso a distanza; 10 domande principali per lezione (ripasso, comprensione, applicazione, componi, scrivi, mini-progetto) più esercizi guidati e allenamento. A fine livello: test di livello separato, 30 domande (3 per lezione) + prova pratica, senza aiuti, passaggio 100% con recupero solo delle sbagliate; livello successivo chiuso finché non superato. Ogni lezione: 3 argomenti con spiegazione, simulazione, scelta, componi con pezzi pronti, scrittura libera, mini-progetto e test cieco di 5 domande senza aiuti/Tutor/cuori. Le lezioni successive sono chiuse finché la precedente non è completata al 100%; l'ultima lezione di ogni livello ha il test finale di livello e il livello successivo si apre solo con quel 100% (ripasso finale delle sbagliate incluso). Simulazioni didattiche dichiarate dove i numeri sono preparati o il modello è finto: nessuna API vera, nessuna chiave, nessun costo. Grafica «quaderno di laboratorio». ?v=39: stato tappe home/lezione coerente, conteggio primo colpo unico tra ripasso finale e riepilogo, output con punto finale accettato, codice a capo su telefono e intestazione lezione leggibile.

## Struttura

- `index.html` — schermate: home con percorso e progressi, lezione, fine lezione, tutor.
- `styles.css` — design semplice e chiaro, pensato per il telefono.
- `app.js` — motore multi-lezione, Lezione 1, interprete mini-Python sicuro (niente eval), esercizi, correzione, ripasso errori e programmato 1/3/7 giorni, progressi.
- `lessons-2-5.js`, `lessons-6-10.js` — contenuti bilingui IT/EN delle lezioni 2-10.
- `lessons-level2.js` ... `lessons-level6.js` — contenuti bilingui IT/EN dei livelli 2-6 (lezioni 11-45).
- `interpreter-new.js`, `interpreter-test.js` — sorgente e prove dell'interprete (112 controlli con `node interpreter-test.js`).
- `SPECIFICHE.md` — specifica completa e regole di lavoro per chi sviluppa (persone o AI).

- Prima schermata di selezione lingua (Italiano / English): scelta ricordata, cambiabile dal tasto IT/EN in alto, app interamente tradotta nella lingua scelta (il codice Python resta uguale).
