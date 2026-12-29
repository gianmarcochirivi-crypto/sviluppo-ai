# Specifiche — Sviluppo AI (app di studio)

Questo file è l'unico comando per chi lavora al progetto (Muse, altre AI, persone). Leggilo tutto prima di modificare qualsiasi cosa.

## Richiesta originale di Gianmarco (29 dicembre 2026)

> Crea un'app di studio sullo sviluppo AI, dalle basi al livello avanzato. Agisci come sviluppatore esperto e insegnante. Parlami in italiano e in modo semplice.
>
> PRIMA DI INIZIARE: fammi domande, una alla volta, su chi userà l'app, budget e mia esperienza.
>
> PERCORSO: 1. Basi di Python e matematica · 2. Machine learning · 3. Deep learning · 4. LLM e prompt · 5. RAG e agenti · 6. Pubblicazione di un progetto.
>
> COME SI IMPARA (facendo, non solo leggendo): lezioni senza limite di tempo, un concetto alla volta, con schemi o animazioni da toccare; esercizi interattivi (completare codice, riordinare passaggi, trovare errori, provare prompt); correzione immediata che spiega il perché, con un aiuto prima della soluzione; tutor AI sempre disponibile; ripasso automatico degli errori; un mini progetto vero alla fine di ogni livello; progressi salvati.
>
> DESIGN: semplice, chiaro, adatto al telefono. Ispirazione Duolingo (richiesta di Gianmarco del 29 dicembre 2026): punti XP, serie di giorni (streak), obiettivo giornaliero, mascotte che incoraggia, correzione a fascia colorata ben visibile, suoni brevi di conferma, coriandoli a fine lezione, percorso a nodi. Ispirarsi al metodo, senza copiare marchio, nome o grafiche di Duolingo.
>
> METODO: costruisci prima solo una lezione funzionante del livello 1. Falla provare a me e aspetta il mio ok prima di continuare.

## Risposte alle domande iniziali

- **Chi usa l'app:** solo Gianmarco. Niente account, niente funzioni per altri utenti.
- **Budget:** si parte gratis; se serve spendere si valuta insieme prima, con i costi in chiaro. Nessuna spesa o attivazione senza il suo ok.
- **Esperienza:** parte da zero, mai programmato. Linguaggio semplice, niente termini dati per scontati.

## Stato e prossimo passo

- Fatto: repository ripulita dal contenuto precedente; costruita **solo la prima lezione del Livello 1** («Le variabili — scatole con un nome»): prima di ogni esercizio spiegazione e simulazione guidata saltabili, schema da toccare, completa-codice, trova-errore, riordina-passaggi, prevedi-risultato, aiuto prima della soluzione, correzione con spiegazione, ripasso automatico degli errori, progressi salvati, tutor guidato gratuito.
- **In attesa dell'ok di Gianmarco sulla lezione di prova. Non costruire altre lezioni o livelli finché non lo dà.**
- Residuo dichiarato: il tutor AI vero (risposte libere) non è attivo: richiede un servizio a consumo o una chiave API. Da proporre con costi e alternative gratuite prima di attivarlo.

## Regole di lavoro

1. Il prodotto funzionante sta in questa repository e si prova da GitHub Pages: https://gianmarcochirivi-crypto.github.io/sviluppo-ai/ (dopo ogni aggiornamento, link anti-cache versionato, es. `?v=4`, in testo copiabile).
2. Progetto generale sullo sviluppo AI: nessun riferimento ad altre attività o settori lavorativi specifici.
3. Una lezione alla volta, nessun limite di tempo (mai scrivere durate tipo «5 minuti», in nessuna lezione, anche futura), un concetto solo. Prima di ogni esercizio: una spiegazione semplice e una simulazione guidata da guardare/toccare, entrambe saltabili con «Ho già capito, salta» se è già tutto chiaro (richiesta di Gianmarco del 29 dicembre 2026). Mai teoria lunga.
4. Ogni esercizio: aiuto disponibile prima della soluzione, correzione immediata che spiega il perché, possibilità di riprovare. Una parte degli esercizi deve essere a risposta aperta (scrivere codice o risposte libere, accettando spazi diversi), non solo a scelta tra opzioni. Ogni spiegazione ha un suo esercizio di prova veloce (non conta nel punteggio) e ogni lezione finisce con un test finale senza aiuti, con punteggio separato (richieste di Gianmarco del 29 dicembre 2026).
5. Gli errori finiscono nel ripasso automatico finché non sono fatti giusti al primo colpo.
6. Progressi salvati sul dispositivo (localStorage). Nessun dato personale raccolto, nessuna chiave API nel codice o nella repository.
7. Prove reali prima di consegnare: aprire la pagina pubblicata e percorrere la lezione dall'inizio alla fine, inclusi i percorsi sbagliati. Dichiarare ciò che non è stato provato.
8. Le modifiche delle altre AI arrivano come proposte da approvare (pull request); Gianmarco decide. Non approvare modifiche altrui al posto suo.
9. Italiano semplice ovunque: interfaccia, lezioni, spiegazioni, messaggi.

## Regole aggiunte il 29 dicembre 2026 (seconda tornata)

- PRINCIPIO: ha la priorità il livello di apprendimento, non il tempo per apprendere (Gianmarco, 29 dicembre 2026). Nessun limite di tempo e nessuna fretta: si va avanti solo quando il concetto è capito davvero. Mai scrivere durate delle lezioni (niente «5 minuti») in app, README o specifiche, anche per le lezioni future; niente messaggi che spingono a fare in fretta o a finire entro un tempo.
- A fine lezione tornano, mescolati, tutti gli esercizi e le domande del test sbagliati al primo colpo, finché sono giusti (se sbagliati anche nel ripasso finale, tornano in coda). Solo allora la lezione è completata al 100%.
- Nel test finale: niente cuori. Tutor e Aiuto restano disponibili, ma solo se richiesti (toccati da Gianmarco): non compaiono da soli.
- Il punto in cui si è arrivati si salva sempre, anche durante il ripasso finale. In home: «Riprendi la lezione» e «Ricomincia da capo».
- Sotto i campi in cui si scrive codice: tasti rapidi = ( ) " che inseriscono il simbolo.
- In alto un tasto per togliere/rimettere l'audio; la scelta si ricorda.
- Il pulsante «salta» compare solo dove porta davvero a un altro passo.
- Si passa al livello successivo solo con il 100% del test di livello; i livelli successivi restano chiusi finché il test non è superato tutto. Questa regola sta anche in home.

- Selezione della lingua come prima schermata (richiesta di Gianmarco del 29 dicembre 2026): all'apertura, se la lingua non è ancora stata scelta, si sceglie tra Italiano e English. La scelta si salva nello stato esistente (campo `lang`) senza cancellare i progressi, e si può cambiare dopo dal tasto IT/EN in alto. Ovviamente il tutto è tradotto in base alla scelta fatta: home, percorso, lezione intera (spiegazioni, simulazioni, esercizi di prova, esercizi a risposta aperta, test finale, ripasso finale, correzioni, aiuti, tutor guidato, schermata finale, pulsanti, etichette, testi dinamici e mascotte), nessun testo lasciato nell'altra lingua. Il codice Python resta uguale in entrambe le lingue (eta, punti, print...). Ogni nuovo contenuto va aggiunto in entrambe le lingue.
