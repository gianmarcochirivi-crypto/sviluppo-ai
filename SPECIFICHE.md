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

- Fatto: repository ripulita dal contenuto precedente; costruita **solo la prima lezione del Livello 1** («Le variabili — un nome collegato a un valore»): passi introduttivi esaustivi per chi parte da zero (cos'è un programma, cos'è Python, cos'è il codice, simulazione dell'esecuzione riga per riga), prima di ogni esercizio spiegazione e simulazione guidata saltabili, schema da toccare, completa-codice, trova-errore, riordina-passaggi, prevedi-risultato, esercizi a risposta aperta, esercizio di prova a ogni spiegazione, test finale, ripasso finale obbligatorio, ripresa salvata, progressi salvati, tutor guidato gratuito, lingua italiano/inglese.
- **In attesa dell'ok di Gianmarco sulla lezione di prova. Non costruire altre lezioni o livelli finché non lo dà.**
- Residuo dichiarato: il tutor AI vero (risposte libere) non è attivo: richiede un servizio a consumo o una chiave API. Da proporre con costi e alternative gratuite prima di attivarlo.

## Regole di lavoro

1. Il prodotto funzionante sta in questa repository e si prova da GitHub Pages: https://gianmarcochirivi-crypto.github.io/sviluppo-ai/ (dopo ogni aggiornamento, link anti-cache versionato, es. `?v=34`, in testo copiabile).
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

- Spiegazioni esaustive per chi parte da zero (feedback di Gianmarco del 29 dicembre 2026: «La spiegazione non è esaustiva per chi come me è ignorante in materia. Cos'è Python? Il discorso della scatola non è chiaro» e poi «Ok spiegalo così anche nell'app, togli il discorso della rubrica»): ogni termine nuovo va definito in parole semplicissime la prima volta che compare (programma, istruzione, codice, Python, variabile, valore, print, errore), senza termini dati per scontati. **Niente metafore scatola/rubrica/contatto per le variabili: si spiega direttamente con la memoria del computer.** Una variabile è un nome che dai a un valore perché il computer lo ricordi nella sua memoria; `eta = 34` significa «computer, nella tua memoria ricorda che eta vale 34» (a sinistra dell'uguale il nome, a destra il valore; = significa «collega questo nome a questo valore», non «uguale» di matematica). `print(eta)` significa «cerca eta nella memoria e mostra il suo valore»: print non salva niente nella memoria, guarda soltanto. Un nome mai collegato (etaa, Gianmarco senza virgolette) non c'è nella memoria del computer: errore; prima lo colleghi a un valore, poi puoi mostrarlo. Se cambi il valore, nella memoria il nuovo valore sostituisce il vecchio e il nome resta. Senza virgolette è un nome da cercare nella memoria; con le virgolette è una parola da prendere così com'è. Le metafore della scatola e della rubrica sono state rimosse ovunque (lezione, esercizi, correzioni, aiuti, tutor, schermata finale, italiano e inglese) e non vanno reintrodotte.

- Scrivere codice subito (feedback di Gianmarco del 29 dicembre 2026: «Bella spiegazione, non mi dà la possibilità di scrivere nessuna riga. Che devo fare?»): nelle spiegazioni (almeno quelle introduttive e quella delle variabili) deve esserci un'area «Prova a scrivere tu» dove può scrivere più righe di codice, con tasti simbolo = ( ) ", pulsante Esegui e riquadro «Il computer mostra:». L'esecutore è un interprete semplice e sicuro (niente eval) che supporta assegnazioni nome = numero/testo, aggiornamenti tipo punti = punti + 10 e print di nome/testo/numero, con errori spiegati in parole semplici e riga indicata. Esempio precompilato modificabile e pulsanti-esempio toccabili con codici già scritti (richiesta di Gianmarco del 29 dicembre 2026: «Scrivi tu i codici»): «Mostra una parola», «Nome e numero», «Nome e parola», «Cambia valore», «Punti che aumentano»; toccandone uno il codice viene inserito nel campo, pronto da eseguire e poi modificare, con invito a premere Esegui e cambiare un numero o una parola. Etichette tradotte in inglese, codice inserito non tradotto. Prova libera: non conta nel punteggio, non blocca il Continua, si può ignorare. Tutto tradotto in inglese quando la lingua è English; il codice scritto da lui non si traduce.

- Primo esercizio di scrittura e testi coerenti con l'azione (chiarimento di Gianmarco del 29 dicembre 2026: «Mi ha fatto fare i primi esercizi solo selezionando, ma nella spiegazione mi dici di scrivere ma non posso scrivere nulla»): il primo esercizio della lezione, subito dopo spiegazione e simulazione delle variabili, è a scrittura libera (scrive lui `eta = 30`, id scrivi-codice); l'esercizio a selezione «scegli il pezzo mancante» (id completa-codice) viene dopo, come rinforzo. In ogni passo i testi devono essere coerenti con l'azione richiesta: se il testo dice «scrivi», deve esserci un campo in cui scrivere (area «Prova a scrivere tu» nelle spiegazioni o esercizio di scrittura); se dice «scegli/tocca», l'esercizio è di selezione e va detto esplicitamente che non si scrive. Nessuna spiegazione deve invitare a scrivere se nel passo o nell'esercizio seguente non si può scrivere.

- Scrivere cose diverse, purché corrette (richieste di Gianmarco del 29 dicembre 2026: «Lascia la possibilità di scrivere ma devi dare la possibilità di scrivere cose diverse, l'importante è che sia corretto» e «Come se in inglese ti scrivessi la forma contratta invece che estesa: non puoi darla sbagliata»): **principio generale per tutti gli esercizi a risposta aperta, presenti e futuri: ogni forma equivalente e corretta va accettata, mai segnata sbagliata solo perché diversa da quella prevista.** Negli esercizi di scrittura la consegna è libera (es. «scrivi una riga che collega un nome a un valore», «scrivi una riga print che mostra qualcosa») e la verifica controlla che il codice sia corretto e faccia la cosa richiesta in forma libera: `nome = "Gianmarco"`, `eta=30`, `punti = 0`, `print("Ciao")` sono tutti giusti. Il feedback positivo dice cosa ha scritto lui (nome e valore collegati, cosa mostra il print). Solo nel test finale la richiesta è specifica (es. collegare eta a 41, mostrare il valore di punti), ma anche lì si accettano tutte le forme equivalenti corrette: spazi diversi, virgolette diritte/curve/singole, `eta=41`, `eta = 40 + 1`, `print( punti )`. Se nel test il codice è corretto ma non fa la cosa specifica chiesta, il feedback riconosce che il codice è corretto e spiega la differenza con la richiesta, senza dire semplicemente «sbagliato». Stessa logica nel ripasso finale, che riusa gli stessi esercizi.

## Regole prevalenti aggiunte il 29 dicembre 2026 (terza tornata)

Queste regole prevalgono sulle scelte precedenti in conflitto (in particolare: primo esercizio di scrittura, Tutor disponibile nel test, area di scrittura nelle spiegazioni introduttive).

1. **Niente esempi prima della spiegazione**: print, il segno = e i nomi come eta compaiono nel codice solo dopo aver spiegato a parole cosa sono. Ordine dei concetti: programma/istruzione, Python, codice, poi nome, valore, segno = (collega/salva in memoria), poi print (mostra sullo schermo), parentesi e virgolette. Solo dopo compaiono esempi di codice. Anche esercizi di prova, area «Prova a scrivere tu» ed esempi già scritti non devono mostrare codice non ancora spiegato.
2. **Ordine per ogni argomento**: spiegazione, simulazione da guardare, scelta (esercizio a selezione), e alla fine scrivo io (esercizio di scrittura). Vale per ogni argomento della Lezione 1: nome e valore, print e virgolette, nome identico/errore, aggiornare un valore, un solo valore alla volta. Testi coerenti con l'azione richiesta.
3. **Variabili senza metafore**: nessuna metafora della scatola in tutta l'app (anche Tutor e inglese); già rimossa anche la rubrica, non reintrodurla. Spiegazione semplice con le parole di Gianmarco: «Il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo».
4. **Lezione divisa in tappe**, una per argomento, mostrate in home con nome e stato (da fare/in corso/fatta), salvataggio a ogni passo e dopo ogni tappa, senza limiti di tempo. Niente ripetizioni: ogni concetto spiegato una volta bene. La lezione è completata solo con tutto giusto (ripasso finale obbligatorio).
5. **Tutor nascosto durante il test finale** (anche il pannello se aperto). L'Aiuto nel test resta disponibile solo se richiesto.

## Regole prevalenti aggiunte il 29 dicembre 2026 (quarta tornata)

Queste istruzioni complete di Gianmarco prevalgono in caso di conflitto con le tornate precedenti.

- **Obiettivo**: app per chi parte da zero, metodo Duolingo senza copiarne nome, mascotte o grafica.
- **Percorso**: livelli, unità e tappe su una strada a cerchi; tappe successive chiuse con lucchetto finché la precedente non è fatta. Ogni unità ha un obiettivo pratico in una frase e una piccola guida da rileggere. Nessun limite di tempo. Salvataggio dopo ogni passo, si può riprendere.
- **Ordine di ogni argomento**: 1 spiegazione semplicissima, una sola idea per schermata; 2 simulazione da guardare; 3 scegli la risposta; 4 componi la riga con pezzi pronti; 5 scrivi da solo; 6 mini-progetto a fine unità.
- **Spiegazioni**: niente codice o parole tecniche prima di averli spiegati; niente metafora scatola (né rubrica); variabili: «Il valore viene messo in memoria, e così il computer lo salva. Il nome serve per ritrovarlo»; frasi brevi, niente ripetizioni; spiegazioni e simulazioni saltabili.
- **Schermata esercizio**: in alto uscita e barra di avanzamento; al centro un solo esercizio; in basso pulsante grande «Verifica», spento finché non si risponde (scelta: finché non si seleziona; scrittura: finché il campo è vuoto; composizione: finché i pezzi sono incompleti); poi pannello verde/rosso con soluzione, perché e «Continua». Gli esercizi sbagliati tornano alla fine.
- **Verifica e livello**: lezione completata solo con tutti gli esercizi giusti; test di fine livello senza aiuti, senza Tutor, senza cuori; si passa solo con il 100%; si rifanno solo le domande sbagliate, mescolate.
- **Ripasso**: sezione «Da ripassare» con errori rifacibili uno alla volta; argomenti già visti riproposti dopo 1, 3 e 7 giorni, mescolati ai nuovi, in home come ripasso di oggi.
- **Motivazione**: serie di giorni con un salvataggio per un giorno saltato (streak freeze: un giorno saltato non azzera la serie, il salvataggio si ricarica dopo 7 giorni dall'uso), XP, obiettivo giornaliero, traguardi; suoni brevi con tasto di spegnimento; niente energia, limiti, gemme o classifiche.
- **Lavoro**: applicato alla Lezione 1, nessuna nuova lezione, progressi salvati non cancellati (migrazioni di stato e ripresa).

## Correzioni da prova su telefono (29 dicembre 2026, quinta tornata)

Dalla prova dal vivo su schermo da telefono, da rispettare sempre:

1. **Tutor mai galleggiante**: il pulsante Tutor sta nell'intestazione in alto, integrato nella barra superiore. Non deve mai coprire barra Continua/Verifica, pannelli di correzione, home o guida. Resta nascosto durante il test di fine livello (anche il pannello se aperto).
2. **Pannello sopra Continua, niente sovrapposizioni**: nella schermata esercizio l'ordine è esercizio, link «Salta…», pannello verde/rosso con soluzione e perché, poi pulsante Continua/Verifica. Barra in basso e pannello non sono elementi galleggianti/sticky sopra i contenuti: stanno nel flusso della pagina, con spazio in fondo, così su schermo piccolo non coprono testi né link.
3. **«← Esci» su una riga sola**, senza andare a capo.
4. **Obiettivo giornaliero senza trabocco**: superato il traguardo si mostra «50/50 ✓», mai numeri oltre l'obiettivo (es. 1024/50). Gli XP totali restano quelli veri.
5. **Scelta sbagliata marcata in rosso**: dopo Verifica l'opzione scelta dall'utente, se sbagliata, diventa rossa; quella giusta diventa verde.
6. **Test di fine livello senza correzione immediata**: durante le domande del test, dopo Verifica si vede solo «Risposta registrata» e Continua, senza soluzione, senza perché e senza segnare giusta/sbagliata l'opzione scelta (è un esame senza aiuti). Soluzione e perché compaiono alla fine: nel ripasso finale delle domande sbagliate e nella schermata finale. Punteggio e passaggio solo con il 100% invariati; nel ripasso finale la correzione completa torna visibile.

## Correzioni residui prova su telefono (29 dicembre 2026, sesta tornata, ?v=31)

1. **Scelta neutra nel test cieco**: durante il test di fine livello l'opzione selezionata ha bordo e sfondo grigio/blu neutri, anche dopo Verifica. Mai verde o rosso prima della correzione finale, così il colore non sembra dire se la risposta è giusta o sbagliata.
2. **Traguardo test solo al primo colpo**: «Test di livello al 100% al primo colpo» si assegna solo se nella stessa run tutte e 5 le domande del test sono giuste al primo tentativo. Rifare giusta una domanda nel ripasso finale completa la lezione al 100%, ma non fa guadagnare il traguardo. I testi di completamento e home distinguono «100% dopo il ripasso finale, non al primo colpo» da «100% al primo colpo». Un traguardo già guadagnato in una run precedente resta nei progressi salvati.
3. **Domanda 3 del test senza doppio errore**: il programma mostrato definisce prima `punti = 10`, poi lo aggiorna con `punti = punti + 5`; l'unico errore da trovare è il nome sbagliato in `print(puntii)`.

## Grafica scelta (30 dicembre 2026, ?v=31)

Gianmarco ha scelto la grafica **«quaderno di laboratorio» fatta da ChatGPT**, vista tra le grafiche fatte direttamente da chi le aveva proposte (Freebuff «blueprint blu notte», ChatGPT «quaderno di laboratorio»; Claude non ancora interpellato per messaggi gratuiti esauriti). È il riferimento visivo di tutta l'app, layout compreso, non solo colori:

- Carta crema con righe e margine rosso verticale; serif Georgia per i testi, Courier per etichette maiuscole spaziate e codice.
- Inchiostro blu petrolio `#315c66`, accento rosso mattone `#9a4f3c`/`#b85c48`.
- Strada a cerchi irregolari e ruotati: tappa fatta piena petrolio, in corso con anello rosso mattone, chiusa tratteggiata.
- Schede tipo foglio di quaderno con nastro in alto, timbri e bordi tratteggiati; codice su fondo crema con bordo sinistro petrolio.
- Pulsante VERIFICA petrolio con ombra dura; pannelli di correzione coerenti col quaderno (verde tenue se giusto, rosso mattone tenue se sbagliato).
- Restano tutte le regole precedenti: Verifica in basso visibile, Tutor nell'intestazione mai sopra i contenuti, niente sovrapposizioni su telefono, leggibilità e contrasto.

## Residui prova telefono grafica quaderno (30 dicembre 2026, ?v=32)

1. **Linea della strada dietro il testo**: la linea verticale tratteggiata sta dietro cerchi ed etichette e viene interrotta dal fondo carta dell'etichetta; non passa mai sopra le lettere barrandole.
2. **Cerchi irregolari**: raggio e rotazione dei cerchi delle tappe variano da tappa a tappa, come nel riferimento «quaderno di laboratorio» di ChatGPT.
3. **Etichette simmetriche**: a sinistra e a destra stesso formato «Tappa N: nome» con stato sotto, stessa struttura e leggibilità (niente trasparenza sull'intera riga).
4. **Header su una riga**: brand, lingua, audio e Tutor restano sulla stessa riga su telefono; il Tutor non va a capo sulla seconda riga.
5. **Opzioni disabilitate leggibili**: dopo Verifica le opzioni disabilitate mantengono testo pieno e contrasto forte, senza grigio del browser né trasparenza.

## Livello 1 completo (30 dicembre 2026, ?v=33)

Autorizzazione di Gianmarco: «Se la lezione 1 è perfetta andate avanti con le altre lezioni» e «Quando le lezioni sono finite avvisatemi». Costruite le lezioni 2-10, in ordine: 2 Numeri e calcoli, 3 Testo e f-string, 4 Input e conversioni, 5 if/else, 6 Cicli for/while, 7 Liste, 8 Funzioni, 9 Dizionari, 10 Mini-progetto finale del livello.

- **Motore multi-lezione**: home con strada a cerchi delle 10 lezioni; la successiva è chiusa finché la precedente non è completata al 100% (test e ripasso finale inclusi). Obiettivo pratico e guida da rileggere per lezione. Salvataggio dopo ogni passo con lezione e passo (ripresa v6); progressi Lezione 1 migrati senza cancellazione (`lessonsDone`, `stagesDoneByLesson`, chiavi ripasso `lezione-tappa`).
- **Ogni lezione 2-10**: 3 argomenti, ognuno spiegazione (una idea, termini definiti prima del codice) -> simulazione da guardare (saltabile, con area di prova ed esempi già scritti) -> scelta -> componi con pezzi pronti -> scrivi da solo; poi mini-progetto e test cieco di 5 domande senza aiuti/Tutor/cuori e senza correzione immediata. Sbagliati tornano mescolati nel ripasso finale finché giusti; lezione completata solo tutto giusto. Totale 22 passi per lezione.
- **Test di livello**: coincide col test della lezione 10 (test finale di livello). Livello 1 completato solo con tutte le 10 lezioni e quel test al 100% dopo il ripasso finale delle sbagliate; traguardo «al primo colpo» solo con 5/5 al primo tentativo.
- **Verifica semantica**: esercizi di scrittura controllati eseguendo il codice con l'interprete (env/output/contains), forme equivalenti corrette sempre accettate; input simulato con valori dichiarati nella consegna.
- **Interprete mini-Python esteso** (niente eval): operazioni e decimali, stringhe/f-string/concatenazione, input simulato, int/float/str, confronti e if/elif/else con indentazione, for/while con limite anti-blocco (1000 iterazioni while), liste/indici/append/len, def/return, dizionari. Errori con riga e spiegazione semplice IT/EN. Sorgente in `interpreter-new.js`, prove in `interpreter-test.js` (112 controlli), copia integrata in `app.js` tra i marcatori BEGIN/END runMiniPython: se si modifica l'interprete, aggiornarli entrambi.
- **Contenuti bilingui**: lezioni 2-10 in `lessons-2-5.js` e `lessons-6-10.js` come coppie IT/EN; codice Python mai tradotto. Grafica quaderno di laboratorio mantenuta.
- **Ripasso**: errori rifacibili uno alla volta da qualsiasi lezione; ripasso programmato 1/3/7 giorni per argomento di ogni lezione, conta fatto solo con risposta giusta.

## Residui prova telefono Livello 1 completo (?v=34)

1. **Stato tappe e ripresa allineati**: ripresa vecchia senza campo lezione = Lezione 1; numeri salvati come testo normalizzati; tappe fatte vecchie unite a `stagesDoneByLesson`; il passo salvato vale solo per la sua lezione; le tappe prima del punto salvato vengono registrate come fatte e restano fatte dopo ricarica; entrando in una lezione si riprende lezione+passo salvati, o la prima tappa non fatta dichiarata in home.
2. **Tasti simbolo tutti visibili**: 14 tasti su due righe da 7 su telefono, nessuno tagliato o fuori schermo, altezza minima 44px.
3. **Righe lezione in home pulite**: cerchio, titolo e pulsante Apri/Rifai allineati senza sovrapposizioni; linea della strada dietro cerchi, etichette e pulsanti.
4. **Barra ripasso finale**: riflette l'esercizio corrente sul totale (es. «2 di 2» = barra piena).

## Tutti i livelli sviluppati (31 dicembre 2026, ?v=35)

Autorizzazione di Gianmarco: «Sviluppa tutte le lezioni». Percorso completo: **6 livelli, 45 lezioni**.

- Livello 1 Basi di Python e matematica: lezioni 1-10 (esistenti).
- Livello 2 Machine learning: lezioni 11-18 (dati, etichette/previsione, media e percentuali da zero, addestramento con soglia, errore/valutazione, classificazione/regressione, overfitting intuitivo, mini-progetto ML).
- Livello 3 Deep learning: lezioni 19-25 (neurone, pesi, rete a strati, vettori come liste di numeri, addestramento/gradiente intuitivo, immagini e testo come numeri, mini-progetto rete in Python).
- Livello 4 LLM e prompt: lezioni 26-32 (LLM e probabilità intuitiva, token/contesto, prompt chiaro, few-shot, temperatura intuitiva, limiti/allucinazioni, mini-progetto con finto modello simulato).
- Livello 5 RAG e agenti: lezioni 33-39 (documenti/ricerca, embedding intuitivo, RAG passo passo, citazioni/verifica, strumenti, agente con regole e approvazioni umane, mini-progetto ricerca nei documenti).
- Livello 6 Pubblicazione di un progetto: lezioni 40-45 (scegliere/descrivere il progetto, README, GitHub da zero, test e prove reali, costi/privacy/sicurezza con chiavi mai nel codice, pubblicare e mantenere + mini-progetto finale del percorso).

Regole per tutti i livelli: stessa struttura del Livello 1 (3 argomenti per lezione: spiegazione una idea per schermata senza codice/parole tecniche prima di averli spiegati, simulazione saltabile, scelta, componi con pezzi pronti, scrivi da solo; mini-progetto; test cieco 5 domande senza aiuti/Tutor/cuori e senza correzione immediata; sbagliati tornano mescolati nel ripasso finale; lezione completata solo tutto giusto). L'ultima lezione di ogni livello ha il test finale di livello: il livello successivo si apre solo con quel 100% (sblocco sequenziale lezione per lezione sulla strada a cerchi, con intestazioni di livello). Obiettivo pratico e guida per lezione, salvataggio/ripresa dopo ogni passo, ripasso errori e programmato 1/3/7 giorni, serie con salvataggio/XP/obiettivo giornaliero/traguardi per livello, suoni spegnibili, niente energia/gemme/classifiche/limiti di tempo. Forme equivalenti corrette accettate con verifica semantica; esempi già scritti dopo i concetti spiegati; IT/EN completo, codice mai tradotto; grafica quaderno.
Simulazioni oneste: dove i numeri sono preparati o il modello è finto, la lezione dichiara «simulazione didattica»; nessun addestramento reale, nessuna API vera, nessuna chiave nel codice, nessun costo/attivazione/account richiesto.
Contenuti in `lessons-level2.js` ... `lessons-level6.js` (campo `level` per lezione, numerazione continua 11-45). Progressi Livello 1 migrati senza cancellazione: `levelsDone` (da `levelDone`), ripresa e tappe per lezione fino alla 45.

## Bloccanti Claude/Freebuff corretti (?v=36)

1. **Ripasso programmato 1/3/7**: chiave `lezione-tappa` già corretta; chiusura controllata sull'id vero dell'esercizio (`exerciseId`/`singleExercise`, non `s.exercise` che vale true). Si chiude e sparisce da «Ripasso di oggi» solo con risposta giusta; se sbagliata resta dovuto, resta in «Da ripassare» e non conta per il traguardo (conteggio una sola volta per intervallo).
2. **Forme equivalenti accettate**: mini-progetto Lezione 1 accetta nome/età mostrati anche dentro una frase (`print("Ciao " + nome)`, `print(nome, eta)`, f-string); Lezione 5 accetta confronti equivalenti (`17 < eta`, `eta >= 18`, `18 <= eta`, idem per punti) con print indentato con spazi o tab; `punti += 10` supportato dall'interprete e spiegato in Lezione 6 prima degli esempi che lo usano.
3. **Ripresa per lezione** (`resumeByLesson`): «Rifai» di una lezione già fatta non cancella né sostituisce la ripresa della lezione in corso; la ripresa principale in home resta quella in corso, ogni lezione conserva il suo punto.
4. **Simboli spiegati prima dell'uso**: `<=`/`>=` e `+=` definiti nella spiegazione while di Lezione 6 (prima di codice, esempi e soluzione test che usa `>=`); `in` del for definito in Lezione 6; «numero intero» definito in Lezione 2 e nella guida Lezione 4 prima di `int()`; la f di f-string spiegata (inglese formatted) in guida e argomento Lezione 3.
5. **Layout 360px**: «Rifai questo esercizio →» va a capo dentro la scheda senza uscire; tasti simbolo tutti della stessa larghezza (7 per riga), nessuno a tutta riga.
6. **Tutor nel ripasso finale**: visibile per tutto il ripasso finale (non è più il test), nascosto solo durante intro e domande del test; niente sparizioni/riapparizioni tra una domanda rifatta e l'altra.
7. **Controlli non permissivi**: Lezione 9 argomento 1 richiede davvero le chiavi `nome` ed `eta` nel dizionario e il valore di `nome` mostrato; mini-progetto Lezione 8 richiede una vera divisione per 2 nel return (7 e 7.0 entrambi accettati, costante 7 rifiutata).

## Ampliamenti ?v=37 (progetto ChatGPT, verifica/domande Claude, creazione Muse)
- **60 lezioni, 6 livelli da 10.** ID stabili: esistenti 1-45 invariati (progressi migrati senza perdita), nuove 201-202, 301-303, 401-403, 501-503, 601-604 con `seq` frazionario per l'ordine; numero mostrato = posizione nel percorso.
- Nuove: L2 pulizia dati/statistica minima, algoritmi/modelli; L3 bias/attivazione, loss, epoche/batch/learning rate; L4 Transformer intuitivo, ruoli/vincoli/formato, addestramento/conoscenza; L5 chunk, database vettoriali, memoria/pianificazione/cicli agente; L6 mini-pubblicazione anticipata, architettura frontend/backend, API, hosting/deployment/monitoraggio.
- **Domande:** 10 principali/lezione = 2 ripasso lezione precedente (pratiche, situazione diversa; lezioni 1-2 del percorso: comprensione) + 1 ripasso a distanza + 2 comprensione + 2 applicazione + 1 componi + 1 scrivi + 1 mini-progetto; in più esercizi guidati per argomento (scelta/componi/scrivi), allenamento «domande in più» e test di fine lezione distinto (5, cieco). Sbagliate tornano nel ripasso finale.
- **Test di livello:** tappa speciale a fine livello, 30 domande (3/lezione: comprensione/applicazione/scrivi) + prova pratica obbligatoria (mini ultima lezione), senza aiuti/Tutor/cuori, correzione dopo, 100% con recupero solo delle sbagliate mescolate; gate per livello successivo.
- Correzione per risultato eseguendo il codice, forme equivalenti accettate, risposte cablate rifiutate dai contains dove previsto. Simulazioni oneste dichiarate, IT/EN, ripresa per lezione, ripasso 1/3/7, serie/XP/suoni invariati. Nessun costo/chiave/API vera.

## Residui prova telefono (?v=38)
1. **Stato tappe coerente home/lezione**: inizio di ogni tappa derivato dal primo passo reale con quel numero di tappa (il ripasso iniziale occupa 3-4 passi, non 5); tappa in corso in home = tappa della ripresa di quella lezione (anche se non è la ripresa principale), in ripasso finale l'ultima tappa è in corso mai «chiusa»; lezione completata = tutte le tappe fatte. Esempio corretto: Lezione 3 ripresa Passo 14 = Tappa 4 in corso, Tappa 3 fatta.
2. **Conteggio primo colpo unico**: stessa base esercizi+test per ripasso finale e riepilogo; mai risposto/saltato = non giusto al primo colpo e il ripasso finale non lo riscrive; riepilogo dichiara anche gli sbagliati al primo colpo tornati nel ripasso.
3. **Output tollerante**: confronto output ignora spazi extra, spazio prima della punteggiatura e punteggiatura finale equivalente (`. ! ? … ; : ,`): «Luca ha 9 punti.» è giusto come «Luca ha 9 punti»; valori sbagliati restano rifiutati.
4. **Telefono**: aree codice/output a capo visibile (`pre-wrap`, niente scroll orizzontale con inizio fuori vista); intestazione lezione con Esci su una riga ed etichetta livello/lezione/tappa/passo a tutta larghezza sotto.


## Correzioni bloccanti Freebuff (?v=39)

- Gate livello: la prima lezione del livello successivo resta chiusa (strada, home, pulsante principale e ingresso diretto) finché il test del livello precedente non è superato al 100% (`levelsDone`); la home propone il test di livello in attesa, non la lezione successiva.
- Ripasso iniziale: lezione 2 = 2 domande sulla precedente; dalla lezione 3 = 2 sulla precedente + 1 a distanza. Domande prese da esercizi diversi da quelli originali (terzo argomento/test), dati diversi dove possibile.
- Tappe: nomi, numero e passo iniziale derivati dai passi reali di ogni lezione (verificate tutte le 60); home, strada e ripresa coerenti.
- Forme equivalenti: il controllo `contains` genera varianti equivalenti (confronto girato, soglia ±1 per interi, `**2`/`* se stesso`, indice negativo/positivo/`len-k`, commutativa) e, a env/output giusti, accetta se le costruzioni richieste ci sono; risposte cablate (risultato a mano senza calcolo/costruzione) restano rifiutate.
- Migrazione ripresa: v36 rimappata per id di passo/esercizio (es. lezione 4 passo 12 = scelta argomento 3 -> nuovo passo 16); v38->v39 sposta ripresa/tappe lezione 2 (+3 passi, +1 tappa) e ripresa lezione 3 dal passo 3 (+1, ripasso a distanza). Progressi mai cancellati. Limite: una ripresa già migrata male in v38 non è distinguibile da una corretta v38.
- Traguardo «Test di livello al 100% al primo colpo»: solo dal test di livello (30 domande + prova pratica, 31/31 al primo tentativo), mai dal test di fine lezione; se sbloccato senza nessun livello completato viene azzerato in migrazione. Dicitura sempre «30 domande + prova pratica», ultimo passo etichettato prova pratica.
- Inglese: traguardi/etichette tradotti direttamente, opzioni residue lezioni 26-32 e nuove tradotte (restano in italiano solo gli output di codice dichiarati tali), refuso «testoin» corretto. Tutor guidato esteso oltre le basi: ML, overfitting, neurone, LLM/token, prompt, RAG/embedding, agenti/approvazione, chiavi/pubblicazione.
