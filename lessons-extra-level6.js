// Livello 6 extra: mini-pubblicazione anticipata, architettura, API,
// hosting, deployment e monitoraggio.
// Ogni testo visibile e' una coppia [italiano, inglese].
// Il codice Python resta uguale nelle due lingue.
// Nessun account vero, nessuna chiave vera, nessuna attivazione e nessuna
// spesa: pubblicazione, servizi e server sono solo simulati dentro l'app.
var LESSON_DEFS_XL6 = [
{
  n: 601,
  seq: 40.5,
  level: 6,
  title: ["Mini-pubblicazione anticipata: mettere online una pagina piccola", "Early mini-publishing: putting a small page online"],
  objective: ["Imparare a pubblicare presto una pagina molto piccola, gratis, ottenere un link e controllarla sul telefono prima di aggiungere altro.", "Learn to publish a very small page early, for free, get a link and check it on your phone before adding anything else."],
  guide: [
    ["Pubblicare significa mettere i file del progetto su un servizio online, così altre persone possono aprirli con un link.", "Publishing means putting the project files on an online service, so other people can open them with a link."],
    ["Una mini-pubblicazione è la versione più piccola possibile: un titolo, una frase e magari un pulsante. Serve a provare il percorso completo subito.", "A mini-publication is the smallest possible version: a title, one sentence and maybe one button. It lets you test the whole path right away."],
    ["In questa lezione non pubblichi niente davvero: simuli i passi in Python. Se un servizio vero chiede soldi o una carta, fermati e ricontrolla prima di confermare.", "In this lesson you do not publish anything for real: you simulate the steps in Python. If a real service asks for money or a card, stop and check again before confirming."],
    ["Dopo la pubblicazione apri il link sul telefono: è lì che vedrai se testi e pulsanti si leggono e si toccano bene.", "After publishing, open the link on your phone: that is where you will see whether texts and buttons are easy to read and tap."]
  ],
  topics: [
    {
      name: ["Perché pubblicare presto una pagina piccola", "Why publish a small page early"],
      explain: [
        ["Molti aspettano che il progetto sia finito prima di pubblicarlo. Il rischio è scoprire solo alla fine che la pubblicazione non funziona, che il link non si apre o che sul telefono non si legge niente.", "Many people wait until the project is finished before publishing it. The risk is discovering only at the end that publishing does not work, that the link does not open, or that nothing is readable on the phone."],
        ["Pubblicando subito una pagina piccola provi tutto il percorso quando è facile correggere: file pronti, pubblicazione, link, controllo sul telefono. Poi aggiungi una cosa alla volta e ripubblichi.", "By publishing a small page right away you test the whole path while it is easy to fix: files ready, publishing, link, phone check. Then you add one thing at a time and publish again."],
        ["La pagina piccola si può descrivere con un dizionario: titolo, frase e costo. Il costo deve essere 0: per una prova come questa non serve pagare niente.", "The small page can be described with a dictionary: title, sentence and cost. The cost must be 0: for a test like this there is no need to pay anything."]
      ],
      code: "pagina = {\"titolo\": \"Lista spesa\", \"frase\": \"Ricorda la spesa\", \"costo\": 0}\nprint(pagina[\"titolo\"])\nprint(pagina[\"costo\"])",
      sim: ["Guarda: pagina[\"titolo\"] prende il valore collegato alla chiave \"titolo\". Qui è solo una simulazione dentro l'app: nessuna pagina vera viene messa online.", "Watch: pagina[\"titolo\"] takes the value connected to the key \"titolo\". Here it is only a simulation inside the app: no real page goes online."],
      simCode: "pagina = {\"titolo\": \"Segna punti\", \"frase\": \"Conta i punti\", \"costo\": 0}\nprint(pagina[\"frase\"])",
      practice: {
        q: ["Perché conviene pubblicare subito una pagina piccola?", "Why is it worth publishing a small page right away?"],
        options: [["Per provare subito pubblicazione, link e telefono, quando correggere è facile", "To test publishing, link and phone right away, while fixing is easy"], ["Perché così il progetto è già finito", "Because then the project is already finished"], ["Perché pubblicare presto costa meno", "Because publishing early costs less"]],
        correct: 0,
        why: ["La pagina piccola prova tutto il percorso: se qualcosa non funziona lo scopri subito, non alla fine.", "The small page tests the whole path: if something does not work you find out right away, not at the end."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "pagina = {\"titolo\": \"Lista spesa\", \"costo\": 0}\nprint(pagina[\"costo\"])",
        options: [
          { t: ["0", "0"], right: true, why: ["La chiave \"costo\" è collegata al valore 0, e print mostra quel valore.", "The key \"costo\" is connected to the value 0, and print shows that value."] },
          { t: ["Lista spesa", "Lista spesa"], right: false, why: ["Lista spesa è il valore della chiave \"titolo\". Qui viene chiesta la chiave \"costo\".", "Lista spesa is the value of the key \"titolo\". Here the key \"costo\" is asked for."] },
          { t: ["costo", "costo"], right: false, why: ["\"costo\" è la chiave: print mostra il valore collegato alla chiave, cioè 0.", "\"costo\" is the key: print shows the value connected to the key, that is 0."] }
        ],
        hint: ["Guarda quale chiave viene chiesta tra le parentesi quadre.", "Look at which key is asked for inside the square brackets."]
      },
      compose: {
        q: ["Componi la riga che mostra il titolo della pagina.", "Build the line that shows the page title."],
        pieces: ["print", "(", "pagina", "[\"titolo\"]", ")", "\"costo\""],
        correct: ["print", "(", "pagina", "[\"titolo\"]", ")"],
        why: ["print(pagina[\"titolo\"]) prende il valore della chiave \"titolo\" e lo mostra.", "print(pagina[\"titolo\"]) takes the value of the key \"titolo\" and shows it."],
        solution: "print(pagina[\"titolo\"])"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario pagina con \"titolo\" = \"Lista spesa\", \"frase\" = \"Ricorda la spesa\" e \"costo\" = 0, poi mostra il titolo e il costo.", "Write the code that creates the dictionary pagina with \"titolo\" = \"Lista spesa\", \"frase\" = \"Ricorda la spesa\" and \"costo\" = 0, then shows the title and the cost."],
        hint: ["Prima il dizionario con le tre chiavi. Poi print(pagina[\"titolo\"]) e print(pagina[\"costo\"]).", "First the dictionary with the three keys. Then print(pagina[\"titolo\"]) and print(pagina[\"costo\"])."],
        solution: "pagina = {\"titolo\": \"Lista spesa\", \"frase\": \"Ricorda la spesa\", \"costo\": 0}\nprint(pagina[\"titolo\"])\nprint(pagina[\"costo\"])",
        examples: ["pagina = {}\npagina[\"titolo\"] = \"Lista spesa\"\npagina[\"frase\"] = \"Ricorda la spesa\"\npagina[\"costo\"] = 0\nprint(pagina[\"titolo\"])\nprint(pagina[\"costo\"])", "pagina = {\"costo\": 0, \"frase\": \"Ricorda la spesa\", \"titolo\": \"Lista spesa\"}\nfor chiave in [\"titolo\", \"costo\"]:\n    print(pagina[chiave])"],
        check: { output: ["Lista spesa", "0"], contains: "(?=[\\s\\S]*pagina\\s*=\\s*\\{)(?=[\\s\\S]*\"titolo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Lista spesa\")(?=[\\s\\S]*\"frase\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Ricorda la spesa\")(?=[\\s\\S]*\"costo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)0)" }
      }
    },
    {
      name: ["I passi: file pronti, pubblicazione gratis, link", "The steps: files ready, free publishing, link"],
      explain: [
        ["Per pubblicare una pagina servono i suoi file, per esempio index.html: è il file che il browser apre per primo. Il browser è il programma con cui apri le pagine, come Chrome o Safari.", "To publish a page you need its files, for example index.html: it is the file the browser opens first. The browser is the program you open pages with, like Chrome or Safari."],
        ["Esistono servizi che pubblicano pagine piccole gratis. Le condizioni possono cambiare, quindi prima di confermare controlla sempre che il costo sia 0 e che non ti venga chiesta una carta di pagamento per una semplice prova.", "There are services that publish small pages for free. Conditions can change, so before confirming always check that the cost is 0 and that you are not asked for a payment card for a simple test."],
        ["Quando la pubblicazione riesce, il servizio ti dà un link: un indirizzo che puoi aprire e mandare ad altre persone. Qui simuliamo i passi con una lista e controlliamo il costo con if.", "When publishing succeeds, the service gives you a link: an address you can open and send to other people. Here we simulate the steps with a list and check the cost with if."]
      ],
      code: "passi = [\"file pronti\", \"pubblica gratis\", \"apri il link\"]\ncosto = 0\nif costo == 0:\n    for passo in passi:\n        print(passo)\nelse:\n    print(\"Fermati e ricontrolla\")",
      sim: ["Guarda: costo vale 0, quindi la condizione costo == 0 è vera e il ciclo mostra i tre passi. Se il costo non fosse 0, vedresti solo il messaggio di fermarsi.", "Watch: costo is 0, so the condition costo == 0 is true and the loop shows the three steps. If the cost were not 0, you would only see the stop message."],
      simCode: "costo = 5\nif costo == 0:\n    print(\"Pubblica\")\nelse:\n    print(\"Fermati e ricontrolla\")",
      practice: {
        q: ["Un servizio per la tua pagina piccola chiede una carta di pagamento. Cosa fai?", "A service for your small page asks for a payment card. What do you do?"],
        options: [["La inserisco, tanto è una prova", "I enter it, it is only a test"], ["Mi fermo e ricontrollo: per una prova il costo deve restare 0", "I stop and check again: for a test the cost must stay 0"], ["Pubblico due volte", "I publish twice"]],
        correct: 1,
        why: ["Per una mini-pubblicazione di prova non serve pagare: se viene chiesta una carta, fermati e ricontrolla le condizioni prima di confermare.", "For a test mini-publication there is no need to pay: if a card is asked for, stop and check the conditions again before confirming."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "costo = 0\nif costo == 0:\n    print(\"Gratis\")\nelse:\n    print(\"A pagamento\")",
        options: [
          { t: ["Gratis", "Gratis"], right: true, why: ["costo vale 0, quindi la condizione è vera e viene mostrato Gratis.", "costo is 0, so the condition is true and Gratis is shown."] },
          { t: ["A pagamento", "A pagamento"], right: false, why: ["Il ramo else parte solo se la condizione è falsa. Qui costo è 0, quindi la condizione è vera.", "The else branch runs only if the condition is false. Here costo is 0, so the condition is true."] },
          { t: ["Gratis e A pagamento", "Gratis and A pagamento"], right: false, why: ["Con if ed else parte un ramo solo: quello della condizione vera.", "With if and else only one branch runs: the one whose condition is true."] }
        ],
        hint: ["costo vale 0: la condizione costo == 0 è vera o falsa?", "costo is 0: is the condition costo == 0 true or false?"]
      },
      compose: {
        q: ["Componi la riga che controlla se il costo è 0.", "Build the line that checks whether the cost is 0."],
        pieces: ["if", "costo", "==", "0", ":", "="],
        correct: ["if", "costo", "==", "0", ":"],
        why: ["Per confrontare si usa ==, con due segni di uguale. Un solo = serve per salvare un valore.", "To compare you use ==, with two equals signs. A single = is for saving a value."],
        solution: "if costo == 0:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista passi con \"file pronti\", \"pubblica gratis\" e \"apri il link\", salva costo = 0 e, solo se il costo è 0, mostra i passi uno alla volta con un ciclo. Altrimenti mostra \"Fermati e ricontrolla\".", "Write the code that creates the list passi with \"file pronti\", \"pubblica gratis\" and \"apri il link\", saves costo = 0 and, only if the cost is 0, shows the steps one at a time with a loop. Otherwise it shows \"Fermati e ricontrolla\"."],
        hint: ["Lista e costo prima. Poi if costo == 0: con sotto il ciclo for, e else: con il messaggio.", "List and cost first. Then if costo == 0: with the for loop underneath, and else: with the message."],
        solution: "passi = [\"file pronti\", \"pubblica gratis\", \"apri il link\"]\ncosto = 0\nif costo == 0:\n    for passo in passi:\n        print(passo)\nelse:\n    print(\"Fermati e ricontrolla\")",
        examples: ["passi = [\"file pronti\", \"pubblica gratis\", \"apri il link\"]\ncosto = 0\nif costo != 0:\n    print(\"Fermati e ricontrolla\")\nelse:\n    for passo in passi:\n        print(passo)", "costo = 0\npassi = []\npassi.append(\"file pronti\")\npassi.append(\"pubblica gratis\")\npassi.append(\"apri il link\")\nif costo == 0:\n    i = 0\n    while i < len(passi):\n        print(passi[i])\n        i = i + 1\nelse:\n    print(\"Fermati e ricontrolla\")"],
        check: { env: { passi: ["file pronti", "pubblica gratis", "apri il link"], costo: 0 }, output: ["file pronti", "pubblica gratis", "apri il link"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*(?:for\\s+\\w+\\s+in\\s+passi\\s*:|while\\b))" }
      }
    },
    {
      name: ["Controllare il link sul telefono", "Checking the link on your phone"],
      explain: [
        ["Avere il link non basta: aprilo sul telefono, come farebbe chi lo riceve. Controlla che il titolo si legga, che i testi non escano dallo schermo e che i pulsanti si tocchino senza sbagliare.", "Having the link is not enough: open it on your phone, as someone receiving it would. Check that the title is readable, that texts do not run off the screen and that buttons can be tapped without mistakes."],
        ["Se trovi un problema, correggi una cosa alla volta e ripubblica: così sai quale correzione ha funzionato. Non aggiungere nuove funzioni finché la pagina piccola non si apre bene.", "If you find a problem, fix one thing at a time and publish again: that way you know which fix worked. Do not add new features until the small page opens properly."],
        ["I problemi trovati si possono salvare in una lista. Se la lista è vuota, cioè len(problemi) vale 0, la pagina è pronta da mostrare.", "The problems you find can be saved in a list. If the list is empty, that is len(problemi) is 0, the page is ready to show."]
      ],
      code: "problemi = []\nif len(problemi) == 0:\n    print(\"Pronta da mostrare\")\nelse:\n    print(\"Correggi prima i problemi\")",
      sim: ["Guarda: la lista problemi è vuota, quindi len(problemi) vale 0 e la condizione è vera. È una simulazione: il controllo vero lo fai aprendo il link sul telefono.", "Watch: the problemi list is empty, so len(problemi) is 0 and the condition is true. It is a simulation: the real check is opening the link on your phone."],
      simCode: "problemi = [\"testo fuori schermo\"]\nif len(problemi) == 0:\n    print(\"Pronta da mostrare\")\nelse:\n    print(\"Correggi prima i problemi\")",
      practice: {
        q: ["Hai pubblicato la pagina piccola e hai il link. Qual è il passo giusto?", "You published the small page and you have the link. What is the right step?"],
        options: [["Aggiungere subito dieci funzioni nuove", "Add ten new features right away"], ["Aprire il link sul telefono e controllare che si legga e si tocchi bene", "Open the link on your phone and check it reads and taps well"], ["Mandare il link a tutti senza aprirlo", "Send the link to everyone without opening it"]],
        correct: 1,
        why: ["Prima controlli tu il link sul telefono: se qualcosa non si legge lo correggi prima che lo vedano gli altri.", "First you check the link on your phone: if something is unreadable you fix it before others see it."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "problemi = [\"pulsante piccolo\"]\nprint(len(problemi))",
        options: [
          { t: ["1", "1"], right: true, why: ["len conta gli elementi della lista: c'è 1 problema.", "len counts the items in the list: there is 1 problem."] },
          { t: ["pulsante piccolo", "pulsante piccolo"], right: false, why: ["len conta gli elementi, non li mostra: il risultato è 1.", "len counts the items, it does not show them: the result is 1."] },
          { t: ["0", "0"], right: false, why: ["La lista contiene un problema, quindi len(problemi) vale 1.", "The list contains one problem, so len(problemi) is 1."] }
        ],
        hint: ["len conta quanti elementi ci sono nella lista.", "len counts how many items are in the list."]
      },
      compose: {
        q: ["Componi la riga che controlla se la lista problemi è vuota.", "Build the line that checks whether the problemi list is empty."],
        pieces: ["if", "len(problemi)", "==", "0", ":", "problemi"],
        correct: ["if", "len(problemi)", "==", "0", ":"],
        why: ["len(problemi) conta i problemi: se vale 0, la lista è vuota.", "len(problemi) counts the problems: if it is 0, the list is empty."],
        solution: "if len(problemi) == 0:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista controlli con \"titolo leggibile\", \"testi dentro lo schermo\" e \"pulsanti facili da toccare\", poi mostra i controlli uno alla volta e alla fine mostra quanti sono.", "Write the code that creates the list controlli with \"titolo leggibile\", \"testi dentro lo schermo\" and \"pulsanti facili da toccare\", then shows the checks one at a time and finally shows how many there are."],
        hint: ["Lista, poi ciclo for per mostrarli, poi print(len(controlli)).", "List, then a for loop to show them, then print(len(controlli))."],
        solution: "controlli = [\"titolo leggibile\", \"testi dentro lo schermo\", \"pulsanti facili da toccare\"]\nfor controllo in controlli:\n    print(controllo)\nprint(len(controlli))",
        examples: ["controlli = [\"titolo leggibile\", \"testi dentro lo schermo\", \"pulsanti facili da toccare\"]\ni = 0\nwhile i < len(controlli):\n    print(controlli[i])\n    i = i + 1\nprint(len(controlli))", "controlli = []\ncontrolli.append(\"titolo leggibile\")\ncontrolli.append(\"testi dentro lo schermo\")\ncontrolli.append(\"pulsanti facili da toccare\")\nfor c in controlli:\n    print(c)\nprint(len(controlli))"],
        check: { env: { controlli: ["titolo leggibile", "testi dentro lo schermo", "pulsanti facili da toccare"] }, output: ["titolo leggibile", "testi dentro lo schermo", "pulsanti facili da toccare", "3"] }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: simula una mini-pubblicazione. Crea il dizionario pagina con \"titolo\" = \"Lista spesa\" e \"costo\" = 0, la lista passi con \"file pronti\", \"pubblica gratis\" e \"controlla sul telefono\". Solo se il costo è 0 mostra il titolo e poi i passi uno alla volta; altrimenti mostra \"Fermati e ricontrolla\".", "Mini-project: simulate a mini-publication. Create the dictionary pagina with \"titolo\" = \"Lista spesa\" and \"costo\" = 0, the list passi with \"file pronti\", \"pubblica gratis\" and \"controlla sul telefono\". Only if the cost is 0 show the title and then the steps one at a time; otherwise show \"Fermati e ricontrolla\"."],
    hint: ["Dizionario e lista prima. Poi if pagina[\"costo\"] == 0: con print del titolo e ciclo for sui passi, else: con il messaggio.", "Dictionary and list first. Then if pagina[\"costo\"] == 0: with a print of the title and a for loop over the steps, else: with the message."],
    solution: "pagina = {\"titolo\": \"Lista spesa\", \"costo\": 0}\npassi = [\"file pronti\", \"pubblica gratis\", \"controlla sul telefono\"]\nif pagina[\"costo\"] == 0:\n    print(pagina[\"titolo\"])\n    for passo in passi:\n        print(passo)\nelse:\n    print(\"Fermati e ricontrolla\")",
    examples: ["passi = [\"file pronti\", \"pubblica gratis\", \"controlla sul telefono\"]\npagina = {}\npagina[\"titolo\"] = \"Lista spesa\"\npagina[\"costo\"] = 0\nif pagina[\"costo\"] != 0:\n    print(\"Fermati e ricontrolla\")\nelse:\n    print(pagina[\"titolo\"])\n    i = 0\n    while i < len(passi):\n        print(passi[i])\n        i = i + 1"],
    check: { output: ["Lista spesa", "file pronti", "pubblica gratis", "controlla sul telefono"], contains: "(?=[\\s\\S]*pagina\\s*=\\s*\\{)(?=[\\s\\S]*\"titolo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Lista spesa\")(?=[\\s\\S]*\"costo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)0)(?=[\\s\\S]*passi\\s*=)(?=[\\s\\S]*\\bif\\b)" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cos'è una mini-pubblicazione anticipata?", "What is an early mini-publication?"],
      code: "# Pagina piccola: titolo e una frase",
      options: [
        { t: ["Mettere online presto una pagina molto piccola per provare link e telefono", "Putting a very small page online early to test the link and the phone"], right: true, why: ["Serve a provare subito tutto il percorso: pubblicazione, link e controllo sul telefono.", "It tests the whole path right away: publishing, link and phone check."] },
        { t: ["Pubblicare il progetto finito con tutte le funzioni", "Publishing the finished project with all its features"], right: false, why: ["È il contrario: si pubblica la versione più piccola, prima di aggiungere le funzioni.", "It is the opposite: you publish the smallest version, before adding features."] },
        { t: ["Comprare un servizio costoso", "Buying an expensive service"], right: false, why: ["Per una pagina piccola di prova il costo deve restare 0.", "For a small test page the cost must stay 0."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista passi con \"file pronti\" e \"apri il link\", poi mostra i passi uno alla volta con un ciclo for.", "Write the code that creates the list passi with \"file pronti\" and \"apri il link\", then shows the steps one at a time with a for loop."],
      solution: "passi = [\"file pronti\", \"apri il link\"]\nfor passo in passi:\n    print(passo)",
      check: { env: { passi: ["file pronti", "apri il link"] }, output: ["file pronti", "apri il link"], contains: "for\\s+\\w+\\s+in\\s+passi\\s*:" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "costo = 3\nif costo == 0:\n    print(\"Pubblica\")\nelse:\n    print(\"Fermati e ricontrolla\")",
      options: [
        { t: ["Fermati e ricontrolla", "Fermati e ricontrolla"], right: true, why: ["costo vale 3, quindi la condizione costo == 0 è falsa e parte il ramo else.", "costo is 3, so the condition costo == 0 is false and the else branch runs."] },
        { t: ["Pubblica", "Pubblica"], right: false, why: ["Il ramo if parte solo se il costo è 0. Qui il costo è 3.", "The if branch runs only if the cost is 0. Here the cost is 3."] },
        { t: ["Niente", "Nothing"], right: false, why: ["Uno dei due rami parte sempre: qui parte else e mostra il messaggio.", "One of the two branches always runs: here else runs and shows the message."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista problemi vuota e, se non ci sono problemi, mostra \"Pronta da mostrare\", altrimenti mostra \"Correggi prima i problemi\".", "Write the code that creates the empty list problemi and, if there are no problems, shows \"Pronta da mostrare\", otherwise shows \"Correggi prima i problemi\"."],
      solution: "problemi = []\nif len(problemi) == 0:\n    print(\"Pronta da mostrare\")\nelse:\n    print(\"Correggi prima i problemi\")",
      check: { env: { problemi: [] }, output: ["Pronta da mostrare"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*len\\s*\\(\\s*problemi\\s*\\))" }
    },
    {
      type: "choice",
      q: ["Sul telefono il testo esce dallo schermo. Cosa fai?", "On the phone the text runs off the screen. What do you do?"],
      code: "# Controllo sul telefono",
      options: [
        { t: ["Correggo quel problema, ripubblico e ricontrollo il link", "I fix that problem, publish again and check the link again"], right: true, why: ["Una correzione alla volta: così sai cosa ha funzionato e la pagina resta piccola e controllata.", "One fix at a time: that way you know what worked and the page stays small and checked."] },
        { t: ["Aggiungo altre funzioni, tanto si sistema da solo", "I add more features, it will fix itself"], right: false, why: ["Non si sistema da solo: aggiungere funzioni sopra un problema lo rende più difficile da trovare.", "It does not fix itself: adding features on top of a problem makes it harder to find."] },
        { t: ["Mando il link a tutti così com'è", "I send the link to everyone as it is"], right: false, why: ["Prima correggi tu: chi riceve il link deve trovare una pagina leggibile.", "You fix it first: whoever receives the link must find a readable page."] }
      ]
    }
  ]
},
{
  n: 602,
  seq: 41.5,
  level: 6,
  title: ["Architettura: frontend, backend e come si parlano", "Architecture: frontend, backend and how they talk to each other"],
  objective: ["Capire come è fatto dentro un progetto online: la parte che l'utente vede, la parte che decide e salva, e i messaggi che si scambiano.", "Understand how an online project is built inside: the part the user sees, the part that decides and saves, and the messages they exchange."],
  guide: [
    ["L'architettura è il modo in cui un progetto è diviso in parti e in cui le parti si parlano.", "Architecture is the way a project is divided into parts and the way the parts talk to each other."],
    ["Il frontend è la parte che gira nel browser o nel telefono dell'utente: mostra testi e pulsanti e raccoglie quello che l'utente scrive o tocca.", "The frontend is the part that runs in the user's browser or phone: it shows texts and buttons and collects what the user writes or taps."],
    ["Il backend è la parte che gira su un computer lontano, chiamato server: decide, controlla e salva i dati per tutti gli utenti.", "The backend is the part that runs on a distant computer, called a server: it decides, checks and saves data for all users."],
    ["Frontend e backend si parlano con messaggi: il frontend manda una richiesta, il backend risponde. In questa lezione simuli i messaggi in Python, senza nessun server vero.", "Frontend and backend talk through messages: the frontend sends a request, the backend replies. In this lesson you simulate the messages in Python, with no real server."]
  ],
  topics: [
    {
      name: ["Il frontend: quello che l'utente vede e tocca", "The frontend: what the user sees and taps"],
      explain: [
        ["Quando apri una pagina, quello che vedi è il frontend: titolo, testi, pulsanti e campi dove scrivere. Gira sul tuo telefono o sul tuo computer, dentro il browser.", "When you open a page, what you see is the frontend: title, texts, buttons and fields to write in. It runs on your phone or your computer, inside the browser."],
        ["Il frontend ha due compiti: mostrare le cose in modo chiaro e raccogliere le azioni dell'utente, per esempio il testo scritto in un campo o il tocco su un pulsante.", "The frontend has two jobs: showing things clearly and collecting the user's actions, for example the text written in a field or a tap on a button."],
        ["Tutto quello che sta nel frontend si può vedere e modificare dal telefono dell'utente. Per questo nel frontend non devono mai stare segreti, come password o chiavi: chiunque potrebbe leggerli.", "Everything in the frontend can be seen and changed from the user's phone. That is why secrets, like passwords or keys, must never be in the frontend: anyone could read them."]
      ],
      code: "schermata = {\"titolo\": \"Lista spesa\", \"pulsante\": \"Aggiungi\"}\nprint(schermata[\"titolo\"])\nprint(schermata[\"pulsante\"])",
      sim: ["Guarda: il dizionario schermata simula quello che il frontend mostra: un titolo e un pulsante. Non è una pagina vera, è solo il contenuto descritto in Python.", "Watch: the schermata dictionary simulates what the frontend shows: a title and a button. It is not a real page, it is only the content described in Python."],
      simCode: "schermata = {\"titolo\": \"Segna punti\", \"pulsante\": \"Punto\"}\nprint(schermata[\"pulsante\"])",
      practice: {
        q: ["Che cos'è il frontend?", "What is the frontend?"],
        options: [["La parte che l'utente vede e tocca, nel browser o nel telefono", "The part the user sees and taps, in the browser or on the phone"], ["Il computer lontano che salva i dati", "The distant computer that saves the data"], ["La password del progetto", "The project password"]],
        correct: 0,
        why: ["Il frontend mostra testi e pulsanti e raccoglie le azioni dell'utente, sul suo telefono o computer.", "The frontend shows texts and buttons and collects the user's actions, on their phone or computer."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "schermata = {\"titolo\": \"Lista spesa\", \"pulsante\": \"Aggiungi\"}\nprint(schermata[\"pulsante\"])",
        options: [
          { t: ["Aggiungi", "Aggiungi"], right: true, why: ["La chiave \"pulsante\" è collegata al valore \"Aggiungi\".", "The key \"pulsante\" is connected to the value \"Aggiungi\"."] },
          { t: ["Lista spesa", "Lista spesa"], right: false, why: ["Lista spesa è il valore della chiave \"titolo\". Qui viene chiesta la chiave \"pulsante\".", "Lista spesa is the value of the key \"titolo\". Here the key \"pulsante\" is asked for."] },
          { t: ["pulsante", "pulsante"], right: false, why: ["\"pulsante\" è la chiave: print mostra il valore collegato alla chiave.", "\"pulsante\" is the key: print shows the value connected to the key."] }
        ],
        hint: ["Guarda quale chiave viene chiesta tra le parentesi quadre.", "Look at which key is asked for inside the square brackets."]
      },
      compose: {
        q: ["Componi la riga che mostra il pulsante della schermata.", "Build the line that shows the screen button."],
        pieces: ["print", "(", "schermata", "[\"pulsante\"]", ")", "[\"titolo\"]"],
        correct: ["print", "(", "schermata", "[\"pulsante\"]", ")"],
        why: ["print(schermata[\"pulsante\"]) prende il valore della chiave \"pulsante\" e lo mostra.", "print(schermata[\"pulsante\"]) takes the value of the key \"pulsante\" and shows it."],
        solution: "print(schermata[\"pulsante\"])"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario schermata con \"titolo\" = \"Lista spesa\" e \"pulsante\" = \"Aggiungi\", poi mostra il titolo e il pulsante.", "Write the code that creates the dictionary schermata with \"titolo\" = \"Lista spesa\" and \"pulsante\" = \"Aggiungi\", then shows the title and the button."],
        hint: ["Prima il dizionario con le due chiavi. Poi due print, uno per chiave.", "First the dictionary with the two keys. Then two prints, one per key."],
        solution: "schermata = {\"titolo\": \"Lista spesa\", \"pulsante\": \"Aggiungi\"}\nprint(schermata[\"titolo\"])\nprint(schermata[\"pulsante\"])",
        examples: ["schermata = {}\nschermata[\"titolo\"] = \"Lista spesa\"\nschermata[\"pulsante\"] = \"Aggiungi\"\nprint(schermata[\"titolo\"])\nprint(schermata[\"pulsante\"])", "schermata = {\"pulsante\": \"Aggiungi\", \"titolo\": \"Lista spesa\"}\nfor chiave in [\"titolo\", \"pulsante\"]:\n    print(schermata[chiave])"],
        check: { output: ["Lista spesa", "Aggiungi"], contains: "(?=[\\s\\S]*schermata\\s*=\\s*\\{)(?=[\\s\\S]*\"titolo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Lista spesa\")(?=[\\s\\S]*\"pulsante\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Aggiungi\")" }
      }
    },
    {
      name: ["Il backend: decide, controlla e salva", "The backend: decides, checks and saves"],
      explain: [
        ["Il backend gira su un server, un computer lontano acceso giorno e notte. L'utente non lo vede: vede solo le risposte che il backend manda al frontend.", "The backend runs on a server, a distant computer that stays on day and night. The user does not see it: they only see the replies the backend sends to the frontend."],
        ["Il backend fa le cose che devono valere per tutti: salvare i dati in modo che restino anche cambiando telefono, controllare che un dato sia giusto, tenere i segreti lontano dagli occhi degli utenti.", "The backend does the things that must hold for everyone: saving data so it remains even when changing phone, checking that data is correct, keeping secrets away from users' eyes."],
        ["Non tutti i progetti hanno un backend. Una pagina che mostra solo testi può vivere senza: serve un backend quando i dati devono essere salvati per più persone o protetti.", "Not every project has a backend. A page that only shows texts can live without one: you need a backend when data must be saved for several people or protected."]
      ],
      code: "def aggiungi(lista, cosa):\n    lista.append(cosa)\n    return lista\nspesa = []\nspesa = aggiungi(spesa, \"pane\")\nprint(spesa)",
      sim: ["Guarda: la funzione aggiungi simula il backend che riceve una cosa, la salva nella lista e restituisce la lista aggiornata. Qui tutto avviene dentro l'app, senza server veri.", "Watch: the aggiungi function simulates the backend receiving an item, saving it in the list and returning the updated list. Here everything happens inside the app, with no real servers."],
      simCode: "def aggiungi(lista, cosa):\n    lista.append(cosa)\n    return lista\npunti = [3]\npunti = aggiungi(punti, 5)\nprint(punti)",
      practice: {
        q: ["Quando serve un backend?", "When do you need a backend?"],
        options: [["Sempre, anche per una pagina di soli testi", "Always, even for a page of texts only"], ["Quando i dati devono essere salvati per più persone o protetti", "When data must be saved for several people or protected"], ["Mai, il frontend fa tutto", "Never, the frontend does everything"]],
        correct: 1,
        why: ["Una pagina di soli testi può stare senza backend. Serve quando i dati devono restare salvati per tutti o contenere segreti da proteggere.", "A page of texts only can do without a backend. You need one when data must stay saved for everyone or contain secrets to protect."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def aggiungi(lista, cosa):\n    lista.append(cosa)\n    return lista\nspesa = [\"latte\"]\nspesa = aggiungi(spesa, \"pane\")\nprint(len(spesa))",
        options: [
          { t: ["2", "2"], right: true, why: ["La lista aveva \"latte\" e la funzione aggiunge \"pane\": gli elementi diventano 2.", "The list had \"latte\" and the function adds \"pane\": the items become 2."] },
          { t: ["1", "1"], right: false, why: ["append aggiunge un elemento: da 1 si passa a 2.", "append adds one item: from 1 it becomes 2."] },
          { t: ["pane", "pane"], right: false, why: ["len conta gli elementi, non li mostra: il risultato è 2.", "len counts the items, it does not show them: the result is 2."] }
        ],
        hint: ["Conta gli elementi dopo l'aggiunta di \"pane\".", "Count the items after \"pane\" is added."]
      },
      compose: {
        q: ["Componi la riga che chiama la funzione aggiungi per aggiungere \"pane\" alla lista spesa e salva il risultato.", "Build the line that calls the aggiungi function to add \"pane\" to the spesa list and saves the result."],
        pieces: ["spesa", "=", "aggiungi", "(", "spesa", ",", "\"pane\"", ")", "print"],
        correct: ["spesa", "=", "aggiungi", "(", "spesa", ",", "\"pane\"", ")"],
        why: ["A sinistra il nome spesa, poi = e la chiamata aggiungi(spesa, \"pane\"): la lista aggiornata viene salvata di nuovo in spesa.", "On the left the name spesa, then = and the call aggiungi(spesa, \"pane\"): the updated list is saved back into spesa."],
        solution: "spesa = aggiungi(spesa, \"pane\")"
      },
      write: {
        q: ["Scrivi la funzione aggiungi che riceve una lista e una cosa, aggiunge la cosa alla lista e restituisce la lista. Poi crea la lista spesa vuota, aggiungi \"pane\" e \"latte\" chiamando la funzione e mostra la lista.", "Write the aggiungi function that receives a list and an item, adds the item to the list and returns the list. Then create the empty spesa list, add \"pane\" and \"latte\" by calling the function and show the list."],
        hint: ["def aggiungi(lista, cosa): con sotto, indentate, lista.append(cosa) e return lista. Poi le due chiamate.", "def aggiungi(lista, cosa): with lista.append(cosa) and return lista indented underneath. Then the two calls."],
        solution: "def aggiungi(lista, cosa):\n    lista.append(cosa)\n    return lista\nspesa = []\nspesa = aggiungi(spesa, \"pane\")\nspesa = aggiungi(spesa, \"latte\")\nprint(spesa)",
        examples: ["def aggiungi(elementi, nuovo):\n    elementi.append(nuovo)\n    return elementi\nspesa = []\naggiungi(spesa, \"pane\")\naggiungi(spesa, \"latte\")\nprint(spesa)"],
        check: { env: { spesa: ["pane", "latte"] }, output: ["['pane', 'latte']"], contains: "(?=[\\s\\S]*def\\s+aggiungi\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\))(?=[\\s\\S]*return)(?=[\\s\\S]*aggiungi\\s*\\()" }
      }
    },
    {
      name: ["Come si parlano: richiesta e risposta", "How they talk: request and response"],
      explain: [
        ["Quando tocchi «Aggiungi», il frontend manda al backend una richiesta: un messaggio che dice cosa vuoi fare e con quali dati, per esempio «aggiungi: pane».", "When you tap \"Add\", the frontend sends the backend a request: a message saying what you want to do and with which data, for example \"add: pane\"."],
        ["Il backend controlla la richiesta, fa il suo lavoro e manda indietro una risposta: per esempio la lista aggiornata, oppure un messaggio di errore se qualcosa non va, come una cosa vuota.", "The backend checks the request, does its work and sends back a response: for example the updated list, or an error message if something is wrong, like an empty item."],
        ["Richiesta e risposta si possono simulare con dizionari: la richiesta ha le chiavi \"azione\" e \"cosa\", la risposta ha le chiavi \"ok\" e \"lista\". Nel codice vero i messaggi viaggiano in rete, qui restano dentro l'app.", "Request and response can be simulated with dictionaries: the request has the keys \"azione\" and \"cosa\", the response has the keys \"ok\" and \"lista\". In real code the messages travel over the network, here they stay inside the app."]
      ],
      code: "richiesta = {\"azione\": \"aggiungi\", \"cosa\": \"pane\"}\nif richiesta[\"cosa\"] == \"\":\n    risposta = {\"ok\": False, \"lista\": []}\nelse:\n    risposta = {\"ok\": True, \"lista\": [richiesta[\"cosa\"]]}\nprint(risposta[\"ok\"])\nprint(risposta[\"lista\"])",
      sim: ["Guarda: la richiesta chiede di aggiungere \"pane\". Il controllo vede che la cosa non è vuota, quindi la risposta dice ok True e contiene la lista con \"pane\".", "Watch: the request asks to add \"pane\". The check sees the item is not empty, so the response says ok True and contains the list with \"pane\"."],
      simCode: "richiesta = {\"azione\": \"aggiungi\", \"cosa\": \"\"}\nif richiesta[\"cosa\"] == \"\":\n    print(\"Errore: cosa vuota\")\nelse:\n    print(\"Aggiunta\")",
      practice: {
        q: ["L'utente tocca «Aggiungi» con il campo vuoto. Cosa deve fare il backend?", "The user taps \"Add\" with the field empty. What should the backend do?"],
        options: [["Salvare una cosa vuota nella lista", "Save an empty item in the list"], ["Rispondere con un errore chiaro e non salvare niente", "Reply with a clear error and save nothing"], ["Spegnersi", "Turn itself off"]],
        correct: 1,
        why: ["Il backend controlla la richiesta: se la cosa è vuota risponde con un errore e non salva niente. Il frontend mostra l'errore all'utente.", "The backend checks the request: if the item is empty it replies with an error and saves nothing. The frontend shows the error to the user."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "richiesta = {\"azione\": \"aggiungi\", \"cosa\": \"latte\"}\nprint(richiesta[\"azione\"])",
        options: [
          { t: ["aggiungi", "aggiungi"], right: true, why: ["La chiave \"azione\" è collegata al valore \"aggiungi\".", "The key \"azione\" is connected to the value \"aggiungi\"."] },
          { t: ["latte", "latte"], right: false, why: ["latte è il valore della chiave \"cosa\". Qui viene chiesta la chiave \"azione\".", "latte is the value of the key \"cosa\". Here the key \"azione\" is asked for."] },
          { t: ["azione", "azione"], right: false, why: ["\"azione\" è la chiave: print mostra il valore collegato alla chiave.", "\"azione\" is the key: print shows the value connected to the key."] }
        ],
        hint: ["Guarda quale chiave viene chiesta tra le parentesi quadre.", "Look at which key is asked for inside the square brackets."]
      },
      compose: {
        q: ["Componi la riga che controlla se la cosa nella richiesta è vuota.", "Build the line that checks whether the item in the request is empty."],
        pieces: ["if", "richiesta[\"cosa\"]", "==", "\"\"", ":", "\"pane\""],
        correct: ["if", "richiesta[\"cosa\"]", "==", "\"\"", ":"],
        why: ["richiesta[\"cosa\"] è il testo da controllare: confrontarlo con \"\" dice se è vuoto.", "richiesta[\"cosa\"] is the text to check: comparing it with \"\" tells whether it is empty."],
        solution: "if richiesta[\"cosa\"] == \"\":"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario richiesta con \"azione\" = \"aggiungi\" e \"cosa\" = \"pane\". Se la cosa è vuota mostra \"Errore: cosa vuota\", altrimenti mostra \"Aggiunta: pane\" usando il valore della richiesta.", "Write the code that creates the dictionary richiesta with \"azione\" = \"aggiungi\" and \"cosa\" = \"pane\". If the item is empty show \"Errore: cosa vuota\", otherwise show \"Aggiunta: pane\" using the value from the request."],
        hint: ["Dizionario prima. Poi if richiesta[\"cosa\"] == \"\": con l'errore, else: con print(\"Aggiunta: \" + richiesta[\"cosa\"]).", "Dictionary first. Then if richiesta[\"cosa\"] == \"\": with the error, else: with print(\"Aggiunta: \" + richiesta[\"cosa\"])."],
        solution: "richiesta = {\"azione\": \"aggiungi\", \"cosa\": \"pane\"}\nif richiesta[\"cosa\"] == \"\":\n    print(\"Errore: cosa vuota\")\nelse:\n    print(\"Aggiunta: \" + richiesta[\"cosa\"])",
        examples: ["richiesta = {}\nrichiesta[\"azione\"] = \"aggiungi\"\nrichiesta[\"cosa\"] = \"pane\"\nif richiesta[\"cosa\"] != \"\":\n    print(\"Aggiunta:\", richiesta[\"cosa\"])\nelse:\n    print(\"Errore: cosa vuota\")"],
        check: { output: ["Aggiunta: pane"], contains: "(?=[\\s\\S]*richiesta\\s*=\\s*\\{)(?=[\\s\\S]*\"azione\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"aggiungi\")(?=[\\s\\S]*\"cosa\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"pane\")(?=[\\s\\S]*\\bif\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: simula frontend e backend. Crea la lista spesa con \"latte\" (i dati salvati nel backend) e il dizionario richiesta con \"azione\" = \"aggiungi\" e \"cosa\" = \"pane\". Se la cosa non è vuota, aggiungila alla lista e mostra la lista; altrimenti mostra \"Errore: cosa vuota\".", "Mini-project: simulate frontend and backend. Create the spesa list with \"latte\" (the data saved in the backend) and the dictionary richiesta with \"azione\" = \"aggiungi\" and \"cosa\" = \"pane\". If the item is not empty, add it to the list and show the list; otherwise show \"Errore: cosa vuota\"."],
    hint: ["Lista e richiesta prima. Poi if richiesta[\"cosa\"] == \"\": con l'errore, else: con spesa.append(richiesta[\"cosa\"]) e print(spesa).", "List and request first. Then if richiesta[\"cosa\"] == \"\": with the error, else: with spesa.append(richiesta[\"cosa\"]) and print(spesa)."],
    solution: "spesa = [\"latte\"]\nrichiesta = {\"azione\": \"aggiungi\", \"cosa\": \"pane\"}\nif richiesta[\"cosa\"] == \"\":\n    print(\"Errore: cosa vuota\")\nelse:\n    spesa.append(richiesta[\"cosa\"])\n    print(spesa)",
    examples: ["richiesta = {\"cosa\": \"pane\", \"azione\": \"aggiungi\"}\nspesa = [\"latte\"]\nif richiesta[\"cosa\"] != \"\":\n    spesa = spesa + [richiesta[\"cosa\"]]\n    print(spesa)\nelse:\n    print(\"Errore: cosa vuota\")"],
    check: { env: { spesa: ["latte", "pane"] }, output: ["['latte', 'pane']"], contains: "(?=[\\s\\S]*richiesta\\s*=\\s*\\{)(?=[\\s\\S]*\"azione\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"aggiungi\")(?=[\\s\\S]*\"cosa\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"pane\")(?=[\\s\\S]*\\bif\\b)" }
  },
  test: [
    {
      type: "choice",
      q: ["Dove gira il frontend?", "Where does the frontend run?"],
      code: "# Titolo, testi e pulsanti",
      options: [
        { t: ["Nel browser o nel telefono dell'utente", "In the user's browser or phone"], right: true, why: ["Il frontend mostra e raccoglie le azioni sul dispositivo dell'utente.", "The frontend shows and collects actions on the user's device."] },
        { t: ["Sul server lontano", "On the distant server"], right: false, why: ["Sul server gira il backend. Il frontend gira dal lato dell'utente.", "The backend runs on the server. The frontend runs on the user's side."] },
        { t: ["Dentro la password", "Inside the password"], right: false, why: ["La password è un segreto: non è un posto dove gira il codice, e non va mai nel frontend.", "A password is a secret: it is not a place where code runs, and it must never be in the frontend."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea il dizionario schermata con \"titolo\" = \"Segna punti\" e \"pulsante\" = \"Punto\", poi mostra il pulsante.", "Write the code that creates the dictionary schermata with \"titolo\" = \"Segna punti\" and \"pulsante\" = \"Punto\", then shows the button."],
      solution: "schermata = {\"titolo\": \"Segna punti\", \"pulsante\": \"Punto\"}\nprint(schermata[\"pulsante\"])",
      check: { output: ["Punto"], contains: "(?=[\\s\\S]*schermata\\s*=\\s*\\{)(?=[\\s\\S]*\"titolo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Segna punti\")(?=[\\s\\S]*\"pulsante\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Punto\")" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "richiesta = {\"azione\": \"aggiungi\", \"cosa\": \"\"}\nif richiesta[\"cosa\"] == \"\":\n    print(\"Errore: cosa vuota\")\nelse:\n    print(\"Aggiunta\")",
      options: [
        { t: ["Errore: cosa vuota", "Errore: cosa vuota"], right: true, why: ["La cosa è il testo vuoto \"\", quindi la condizione è vera e parte il ramo dell'errore.", "The item is the empty text \"\", so the condition is true and the error branch runs."] },
        { t: ["Aggiunta", "Aggiunta"], right: false, why: ["Il ramo else parte solo se la cosa non è vuota. Qui è vuota.", "The else branch runs only if the item is not empty. Here it is empty."] },
        { t: ["Niente", "Nothing"], right: false, why: ["Uno dei due rami parte sempre: qui parte quello dell'errore.", "One of the two branches always runs: here the error one runs."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi la funzione salva che riceve una lista e un nome, aggiunge il nome alla lista e restituisce la lista. Poi crea la lista nomi vuota, salva \"Anna\" chiamando la funzione e mostra la lista.", "Write the salva function that receives a list and a name, adds the name to the list and returns the list. Then create the empty nomi list, save \"Anna\" by calling the function and show the list."],
      solution: "def salva(lista, nome):\n    lista.append(nome)\n    return lista\nnomi = []\nnomi = salva(nomi, \"Anna\")\nprint(nomi)",
      check: { env: { nomi: ["Anna"] }, output: ["['Anna']"], contains: "(?=[\\s\\S]*def\\s+salva\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\))(?=[\\s\\S]*return)(?=[\\s\\S]*salva\\s*\\()" }
    },
    {
      type: "choice",
      q: ["Perché una chiave segreta non deve stare nel frontend?", "Why must a secret key not be in the frontend?"],
      code: "# Codice che gira nel telefono dell'utente",
      options: [
        { t: ["Perché chiunque può vedere e copiare il codice del frontend", "Because anyone can see and copy the frontend code"], right: true, why: ["Il frontend gira sul dispositivo dell'utente: il suo contenuto si può leggere, quindi i segreti stanno nel backend.", "The frontend runs on the user's device: its content can be read, so secrets belong in the backend."] },
        { t: ["Perché il frontend è troppo lento", "Because the frontend is too slow"], right: false, why: ["La velocità non c'entra: il problema è che il codice del frontend è visibile a tutti.", "Speed is not the issue: the problem is that frontend code is visible to everyone."] },
        { t: ["Perché le chiavi funzionano solo di notte", "Because keys only work at night"], right: false, why: ["Le chiavi funzionano sempre: proprio per questo non vanno mostrate a tutti nel frontend.", "Keys work all the time: that is exactly why they must not be shown to everyone in the frontend."] }
      ]
    }
  ]
},
{
  n: 603,
  seq: 42.5,
  level: 6,
  title: ["API: collegare servizi", "APIs: connecting services"],
  objective: ["Capire che cos'è un'API: il tuo programma chiede dati o un lavoro a un altro servizio, con una richiesta e una risposta. Qui tutto è simulato, senza chiavi vere e senza costi.", "Understand what an API is: your program asks another service for data or work, with a request and a response. Here everything is simulated, with no real keys and no costs."],
  guide: [
    ["Un servizio è un programma di qualcun altro che fa una cosa precisa, per esempio dare le previsioni del tempo o tradurre un testo.", "A service is someone else's program that does one precise thing, for example giving weather forecasts or translating a text."],
    ["Un'API è il modo stabilito per parlare con quel servizio: quali richieste puoi mandare, con quali dati, e che risposte ricevi.", "An API is the agreed way to talk to that service: which requests you can send, with which data, and which responses you get."],
    ["Molte API chiedono una chiave: un codice segreto che dice chi sta facendo la richiesta. La chiave non va mai scritta nel codice che altri possono leggere.", "Many APIs ask for a key: a secret code that says who is making the request. The key must never be written in code that others can read."],
    ["In questa lezione non attivi nessun servizio e non spendi niente: simuli richiesta e risposta con una funzione Python e dati inventati.", "In this lesson you do not activate any service and you spend nothing: you simulate request and response with a Python function and made-up data."]
  ],
  topics: [
    {
      name: ["Richiesta e risposta con un servizio", "Request and response with a service"],
      explain: [
        ["Collegare un servizio significa che il tuo programma non fa tutto da solo: per una cosa precisa chiede aiuto fuori. Per esempio, per sapere il tempo a Bari chiede al servizio del meteo invece di calcolarlo.", "Connecting a service means your program does not do everything alone: for one precise thing it asks for help outside. For example, to know the weather in Bari it asks the weather service instead of calculating it."],
        ["La richiesta dice cosa vuoi e con quali dati: per esempio «tempo» e «Bari». La risposta contiene il risultato, spesso come dizionario con chiavi e valori, oppure un errore se la richiesta è sbagliata.", "The request says what you want and with which data: for example \"weather\" and \"Bari\". The response contains the result, often as a dictionary with keys and values, or an error if the request is wrong."],
        ["Qui la funzione meteo_finto simula il servizio: riceve la città e restituisce un dizionario con dati inventati. È una simulazione onesta: nessun servizio vero viene contattato e i dati non sono il tempo vero.", "Here the meteo_finto function simulates the service: it receives the city and returns a dictionary with made-up data. It is an honest simulation: no real service is contacted and the data is not the real weather."]
      ],
      code: "def meteo_finto(citta):\n    return {\"citta\": citta, \"gradi\": 21, \"cielo\": \"sereno\"}\nrisposta = meteo_finto(\"Bari\")\nprint(risposta[\"citta\"])\nprint(risposta[\"gradi\"])",
      sim: ["Guarda: meteo_finto(\"Bari\") è la richiesta simulata. La funzione restituisce la risposta, un dizionario, e print mostra la città e i gradi inventati.", "Watch: meteo_finto(\"Bari\") is the simulated request. The function returns the response, a dictionary, and print shows the city and the made-up degrees."],
      simCode: "def meteo_finto(citta):\n    return {\"citta\": citta, \"gradi\": 18, \"cielo\": \"nuvoloso\"}\nrisposta = meteo_finto(\"Triggiano\")\nprint(risposta[\"cielo\"])",
      practice: {
        q: ["Che cos'è un'API?", "What is an API?"],
        options: [["Il modo stabilito per mandare richieste a un servizio e ricevere risposte", "The agreed way to send requests to a service and receive responses"], ["Un tipo di pulsante", "A kind of button"], ["Il nome del computer", "The name of the computer"]],
        correct: 0,
        why: ["L'API stabilisce quali richieste puoi mandare a un servizio, con quali dati, e che risposte ricevi.", "The API defines which requests you can send to a service, with which data, and which responses you get."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def meteo_finto(citta):\n    return {\"citta\": citta, \"gradi\": 21}\nrisposta = meteo_finto(\"Bari\")\nprint(risposta[\"gradi\"])",
        options: [
          { t: ["21", "21"], right: true, why: ["La risposta simulata contiene \"gradi\": 21, e print mostra quel valore.", "The simulated response contains \"gradi\": 21, and print shows that value."] },
          { t: ["Bari", "Bari"], right: false, why: ["Bari è il valore della chiave \"citta\". Qui viene chiesta la chiave \"gradi\".", "Bari is the value of the key \"citta\". Here the key \"gradi\" is asked for."] },
          { t: ["gradi", "gradi"], right: false, why: ["\"gradi\" è la chiave: print mostra il valore collegato alla chiave, cioè 21.", "\"gradi\" is the key: print shows the value connected to the key, that is 21."] }
        ],
        hint: ["Guarda quale chiave della risposta viene chiesta.", "Look at which key of the response is asked for."]
      },
      compose: {
        q: ["Componi la riga che manda la richiesta simulata per Bari e salva la risposta.", "Build the line that sends the simulated request for Bari and saves the response."],
        pieces: ["risposta", "=", "meteo_finto", "(", "\"Bari\"", ")", "print"],
        correct: ["risposta", "=", "meteo_finto", "(", "\"Bari\"", ")"],
        why: ["meteo_finto(\"Bari\") è la richiesta simulata: il dizionario restituito viene salvato con il nome risposta.", "meteo_finto(\"Bari\") is the simulated request: the returned dictionary is saved with the name risposta."],
        solution: "risposta = meteo_finto(\"Bari\")"
      },
      write: {
        q: ["Scrivi la funzione meteo_finto che riceve una città e restituisce un dizionario con \"citta\" uguale alla città ricevuta, \"gradi\" = 21 e \"cielo\" = \"sereno\". Poi chiedi il meteo simulato di \"Bari\", salva la risposta e mostra i gradi e il cielo.", "Write the meteo_finto function that receives a city and returns a dictionary with \"citta\" equal to the received city, \"gradi\" = 21 and \"cielo\" = \"sereno\". Then ask for the simulated weather of \"Bari\", save the response and show the degrees and the sky."],
        hint: ["def meteo_finto(citta): con sotto return {\"citta\": citta, \"gradi\": 21, \"cielo\": \"sereno\"}. Poi la chiamata e due print.", "def meteo_finto(citta): with return {\"citta\": citta, \"gradi\": 21, \"cielo\": \"sereno\"} underneath. Then the call and two prints."],
        solution: "def meteo_finto(citta):\n    return {\"citta\": citta, \"gradi\": 21, \"cielo\": \"sereno\"}\nrisposta = meteo_finto(\"Bari\")\nprint(risposta[\"gradi\"])\nprint(risposta[\"cielo\"])",
        examples: ["def meteo_finto(citta):\n    dati = {}\n    dati[\"citta\"] = citta\n    dati[\"gradi\"] = 21\n    dati[\"cielo\"] = \"sereno\"\n    return dati\nrisposta = meteo_finto(\"Bari\")\nfor chiave in [\"gradi\", \"cielo\"]:\n    print(risposta[chiave])"],
        check: { output: ["21", "sereno"], contains: "(?=[\\s\\S]*def\\s+meteo_finto\\s*\\(\\s*\\w+\\s*\\))(?=[\\s\\S]*return)(?=[\\s\\S]*meteo_finto\\s*\\(\\s*\"Bari\"\\s*\\))" }
      }
    },
    {
      name: ["La chiave segreta: mai nel codice", "The secret key: never in the code"],
      explain: [
        ["Molti servizi danno a ogni utente una chiave: un codice segreto che accompagna le richieste e dice «questa richiesta è di questa persona». Chi ha la chiave può fare richieste a nome tuo, anche a pagamento.", "Many services give each user a key: a secret code that goes with the requests and says \"this request belongs to this person\". Whoever has the key can make requests in your name, even paid ones."],
        ["Per questo la chiave non va mai scritta nel codice, soprattutto se il codice viene pubblicato, per esempio su GitHub: chiunque potrebbe leggerla e usarla. Se una chiave vera finisce in pubblico, va cambiata subito dal servizio.", "That is why the key must never be written in the code, especially if the code is published, for example on GitHub: anyone could read it and use it. If a real key ends up in public, it must be changed right away on the service."],
        ["Il posto giusto per una chiave vera è fuori dal codice: nelle impostazioni segrete del backend, che solo tu puoi vedere. In questa lezione non c'è nessuna chiave vera: usiamo solo la parola segreto come esempio di testo da non pubblicare.", "The right place for a real key is outside the code: in the secret settings of the backend, which only you can see. In this lesson there is no real key: we only use the word segreto as an example of text not to publish."]
      ],
      code: "regole = [\"chiave mai nel codice\", \"chiave mai su GitHub\", \"chiave solo nelle impostazioni segrete\"]\nfor regola in regole:\n    print(regola)",
      sim: ["Guarda: la lista regole contiene solo frasi sulle regole, nessuna chiave vera. Il ciclo le mostra una alla volta.", "Watch: the regole list contains only sentences about the rules, no real key. The loop shows them one at a time."],
      simCode: "regole = [\"chiave mai nel frontend\", \"chiave mai nel README\"]\nprint(len(regole))",
      practice: {
        q: ["Dove va tenuta una chiave vera di un servizio?", "Where should a real service key be kept?"],
        options: [["Nel codice pubblicato su GitHub", "In the code published on GitHub"], ["Nelle impostazioni segrete del backend, fuori dal codice", "In the secret settings of the backend, outside the code"], ["Nel frontend, così la vedono tutti", "In the frontend, so everyone sees it"]],
        correct: 1,
        why: ["La chiave sta fuori dal codice, nelle impostazioni segrete del backend: nel codice o nel frontend chiunque potrebbe leggerla e usarla a nome tuo.", "The key stays outside the code, in the secret settings of the backend: in the code or the frontend anyone could read it and use it in your name."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "regole = [\"mai nel codice\", \"mai su GitHub\"]\nprint(len(regole))",
        options: [
          { t: ["2", "2"], right: true, why: ["len conta gli elementi della lista: le regole sono 2.", "len counts the items in the list: there are 2 rules."] },
          { t: ["mai su GitHub", "mai su GitHub"], right: false, why: ["len conta gli elementi, non li mostra: il risultato è 2.", "len counts the items, it does not show them: the result is 2."] },
          { t: ["0", "0"], right: false, why: ["La lista contiene 2 regole, quindi len(regole) vale 2.", "The list contains 2 rules, so len(regole) is 2."] }
        ],
        hint: ["len conta quanti elementi ci sono nella lista.", "len counts how many items are in the list."]
      },
      compose: {
        q: ["Componi la prima riga del ciclo che mostra le regole una alla volta.", "Build the first line of the loop that shows the rules one at a time."],
        pieces: ["for", "regola", "in", "regole", ":", "chiave"],
        correct: ["for", "regola", "in", "regole", ":"],
        why: ["for regola in regole: significa: per ogni regola nella lista regole, ripeti le righe indentate.", "for regola in regole: means: for each regola in the regole list, repeat the indented lines."],
        solution: "for regola in regole:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista regole con \"chiave mai nel codice\", \"chiave mai su GitHub\" e \"chiave solo nelle impostazioni segrete\", poi mostra le regole una alla volta con un ciclo for.", "Write the code that creates the list regole with \"chiave mai nel codice\", \"chiave mai su GitHub\" and \"chiave solo nelle impostazioni segrete\", then shows the rules one at a time with a for loop."],
        hint: ["Lista prima, poi for regola in regole: e sotto, indentata, print(regola).", "List first, then for regola in regole: and print(regola) indented underneath."],
        solution: "regole = [\"chiave mai nel codice\", \"chiave mai su GitHub\", \"chiave solo nelle impostazioni segrete\"]\nfor regola in regole:\n    print(regola)",
        examples: ["regole = []\nregole.append(\"chiave mai nel codice\")\nregole.append(\"chiave mai su GitHub\")\nregole.append(\"chiave solo nelle impostazioni segrete\")\nfor r in regole:\n    print(r)"],
        check: { env: { regole: ["chiave mai nel codice", "chiave mai su GitHub", "chiave solo nelle impostazioni segrete"] }, output: ["chiave mai nel codice", "chiave mai su GitHub", "chiave solo nelle impostazioni segrete"], contains: "for\\s+\\w+\\s+in\\s+regole\\s*:" }
      }
    },
    {
      name: ["Limiti, errori e costi: controllare prima", "Limits, errors and costs: check first"],
      explain: [
        ["Un servizio può avere un limite: un numero massimo di richieste gratis, per esempio 100 al giorno. Oltre il limite le richieste possono essere rifiutate oppure diventare a pagamento: dipende dalle condizioni del servizio.", "A service can have a limit: a maximum number of free requests, for example 100 per day. Beyond the limit requests may be refused or become paid: it depends on the service conditions."],
        ["Prima di collegare un servizio vero si controllano tre cose: quanto costa, qual è il limite gratis e cosa succede quando lo superi. Se non è chiaro, non si attiva niente: prima si capisce, poi si decide.", "Before connecting a real service you check three things: how much it costs, what the free limit is and what happens when you exceed it. If it is not clear, you activate nothing: first you understand, then you decide."],
        ["Nel codice si può contare quante richieste sono state fatte e fermarsi prima del limite. Qui simuliamo il conteggio: nessuna richiesta vera parte e nessun costo viene creato.", "In code you can count how many requests have been made and stop before the limit. Here we simulate the counting: no real request is sent and no cost is created."]
      ],
      code: "limite = 3\nrichieste = 0\nfor numero in [1, 2, 3, 4]:\n    if richieste < limite:\n        richieste = richieste + 1\n        print(\"Richiesta simulata\", richieste)\n    else:\n        print(\"Limite raggiunto: fermati\")",
      sim: ["Guarda: il limite è 3. Le prime tre richieste simulate passano e il contatore sale. Alla quarta il contatore è già 3, quindi parte il messaggio di fermarsi.", "Watch: the limit is 3. The first three simulated requests go through and the counter rises. At the fourth the counter is already 3, so the stop message runs."],
      simCode: "limite = 2\nrichieste = 2\nif richieste < limite:\n    print(\"Richiesta simulata\")\nelse:\n    print(\"Limite raggiunto: fermati\")",
      practice: {
        q: ["Prima di collegare un servizio vero, cosa controlli?", "Before connecting a real service, what do you check?"],
        options: [["Solo il nome del servizio", "Only the name of the service"], ["Costo, limite gratis e cosa succede se lo superi", "Cost, free limit and what happens if you exceed it"], ["Niente: si attiva e poi si vede", "Nothing: you activate it and then see"]],
        correct: 1,
        why: ["Costo, limite gratis e conseguenze del superamento vanno capiti prima: se non sono chiari, non si attiva niente.", "Cost, free limit and the consequences of exceeding it must be understood first: if they are not clear, you activate nothing."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "limite = 100\nrichieste = 100\nif richieste < limite:\n    print(\"Puoi chiedere\")\nelse:\n    print(\"Limite raggiunto\")",
        options: [
          { t: ["Limite raggiunto", "Limite raggiunto"], right: true, why: ["richieste vale 100 e il limite è 100: 100 < 100 è falso, quindi parte il ramo else.", "richieste is 100 and the limit is 100: 100 < 100 is false, so the else branch runs."] },
          { t: ["Puoi chiedere", "Puoi chiedere"], right: false, why: ["Il ramo if parte solo se le richieste sono meno del limite. Qui sono uguali al limite.", "The if branch runs only if requests are fewer than the limit. Here they equal the limit."] },
          { t: ["100", "100"], right: false, why: ["print mostra i messaggi scritti nel codice, non il numero 100.", "print shows the messages written in the code, not the number 100."] }
        ],
        hint: ["100 è minore di 100, oppure è uguale?", "Is 100 less than 100, or equal to it?"]
      },
      compose: {
        q: ["Componi la riga che controlla se le richieste sono ancora sotto il limite.", "Build the line that checks whether requests are still below the limit."],
        pieces: ["if", "richieste", "<", "limite", ":", ">"],
        correct: ["if", "richieste", "<", "limite", ":"],
        why: ["richieste < limite è vero solo finché le richieste fatte sono meno del limite.", "richieste < limite is true only while the requests made are fewer than the limit."],
        solution: "if richieste < limite:"
      },
      write: {
        q: ["Scrivi il codice che salva limite = 3 e richieste = 3. Se le richieste sono sotto il limite mostra \"Richiesta simulata\", altrimenti mostra \"Limite raggiunto: fermati\".", "Write the code that saves limite = 3 and richieste = 3. If requests are below the limit show \"Richiesta simulata\", otherwise show \"Limite raggiunto: fermati\"."],
        hint: ["Due valori prima. Poi if richieste < limite: con il primo messaggio, else: con il secondo.", "Two values first. Then if richieste < limite: with the first message, else: with the second."],
        solution: "limite = 3\nrichieste = 3\nif richieste < limite:\n    print(\"Richiesta simulata\")\nelse:\n    print(\"Limite raggiunto: fermati\")",
        examples: ["richieste = 3\nlimite = 3\nif richieste >= limite:\n    print(\"Limite raggiunto: fermati\")\nelse:\n    print(\"Richiesta simulata\")"],
        check: { env: { limite: 3, richieste: 3 }, output: ["Limite raggiunto: fermati"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*richieste\\s*(?:<|>=)\\s*limite)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: simula un collegamento a un servizio senza chiavi vere e senza costi. Crea il dizionario piano con \"servizio\" = \"meteo simulato\", \"chiave\" = \"mai nel codice\" e \"costo\" = 0. Poi crea la lista controlli con \"costo controllato\" e \"limite controllato\", mostra il servizio, la regola sulla chiave, il costo e i controlli uno alla volta.", "Mini-project: simulate connecting to a service with no real keys and no costs. Create the dictionary piano with \"servizio\" = \"meteo simulato\", \"chiave\" = \"mai nel codice\" and \"costo\" = 0. Then create the list controlli with \"costo controllato\" and \"limite controllato\", show the service, the key rule, the cost and the checks one at a time."],
    hint: ["Dizionario e lista prima. Poi tre print dal dizionario e un ciclo for sui controlli.", "Dictionary and list first. Then three prints from the dictionary and a for loop over the checks."],
    solution: "piano = {\"servizio\": \"meteo simulato\", \"chiave\": \"mai nel codice\", \"costo\": 0}\ncontrolli = [\"costo controllato\", \"limite controllato\"]\nprint(piano[\"servizio\"])\nprint(piano[\"chiave\"])\nprint(piano[\"costo\"])\nfor controllo in controlli:\n    print(controllo)",
    examples: ["controlli = [\"costo controllato\", \"limite controllato\"]\npiano = {}\npiano[\"servizio\"] = \"meteo simulato\"\npiano[\"chiave\"] = \"mai nel codice\"\npiano[\"costo\"] = 0\nfor chiave in [\"servizio\", \"chiave\", \"costo\"]:\n    print(piano[chiave])\ni = 0\nwhile i < len(controlli):\n    print(controlli[i])\n    i = i + 1"],
    check: { env: { controlli: ["costo controllato", "limite controllato"] }, output: ["meteo simulato", "mai nel codice", "0", "costo controllato", "limite controllato"], contains: "(?=[\\s\\S]*piano\\s*=\\s*\\{)(?=[\\s\\S]*\"servizio\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"meteo simulato\")(?=[\\s\\S]*\"chiave\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"mai nel codice\")(?=[\\s\\S]*\"costo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)0)" }
  },
  test: [
    {
      type: "choice",
      q: ["Il tuo programma chiede il tempo a un servizio meteo. Come si chiama questo collegamento?", "Your program asks a weather service for the weather. What is this connection called?"],
      code: "# Richiesta: tempo a Bari",
      options: [
        { t: ["Usare l'API del servizio meteo", "Using the weather service API"], right: true, why: ["L'API è il modo stabilito per mandare la richiesta al servizio e ricevere la risposta.", "The API is the agreed way to send the request to the service and receive the response."] },
        { t: ["Pubblicare una pagina", "Publishing a page"], right: false, why: ["Pubblicare mette online i tuoi file. Qui invece chiedi dati a un servizio di qualcun altro.", "Publishing puts your files online. Here instead you ask someone else's service for data."] },
        { t: ["Fare un commit", "Making a commit"], right: false, why: ["Un commit salva una versione del progetto. Non c'entra con chiedere dati a un servizio.", "A commit saves a version of the project. It has nothing to do with asking a service for data."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi la funzione traduci_finto che riceve una parola e restituisce un dizionario con \"parola\" uguale alla parola ricevuta e \"traduzione\" = \"hello\". Poi chiama la funzione con \"ciao\", salva la risposta e mostra la traduzione.", "Write the traduci_finto function that receives a word and returns a dictionary with \"parola\" equal to the received word and \"traduzione\" = \"hello\". Then call the function with \"ciao\", save the response and show the translation."],
      solution: "def traduci_finto(parola):\n    return {\"parola\": parola, \"traduzione\": \"hello\"}\nrisposta = traduci_finto(\"ciao\")\nprint(risposta[\"traduzione\"])",
      check: { output: ["hello"], contains: "(?=[\\s\\S]*def\\s+traduci_finto\\s*\\(\\s*\\w+\\s*\\))(?=[\\s\\S]*return)(?=[\\s\\S]*traduci_finto\\s*\\(\\s*\"ciao\"\\s*\\))" }
    },
    {
      type: "choice",
      q: ["Hai scritto una chiave vera nel codice e hai pubblicato il codice su GitHub. Cosa fai?", "You wrote a real key in the code and published the code on GitHub. What do you do?"],
      code: "# Codice pubblicato con la chiave dentro",
      options: [
        { t: ["Cambio subito la chiave dal servizio e la tolgo dal codice", "I change the key on the service right away and remove it from the code"], right: true, why: ["Chiunque può averla letta: la chiave vecchia va resa inutile cambiandola, e quella nuova sta fuori dal codice.", "Anyone may have read it: the old key must be made useless by changing it, and the new one stays outside the code."] },
        { t: ["Niente: tanto nessuno guarda il mio codice", "Nothing: nobody looks at my code anyway"], right: false, why: ["Il codice pubblicato si può leggere e cercare automaticamente: una chiave dentro va considerata già vista.", "Published code can be read and searched automatically: a key inside must be considered already seen."] },
        { t: ["Pubblico anche la password", "I publish the password too"], right: false, why: ["Password e chiavi non vanno mai pubblicate: chi le ha può agire a nome tuo.", "Passwords and keys must never be published: whoever has them can act in your name."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista regole con \"mai nel codice\" e \"mai su GitHub\", poi mostra le regole una alla volta con un ciclo for.", "Write the code that creates the list regole with \"mai nel codice\" and \"mai su GitHub\", then shows the rules one at a time with a for loop."],
      solution: "regole = [\"mai nel codice\", \"mai su GitHub\"]\nfor regola in regole:\n    print(regola)",
      check: { env: { regole: ["mai nel codice", "mai su GitHub"] }, output: ["mai nel codice", "mai su GitHub"], contains: "for\\s+\\w+\\s+in\\s+regole\\s*:" }
    },
    {
      type: "choice",
      q: ["Un servizio non dice quanto costa oltre il limite gratis. Cosa fai?", "A service does not say how much it costs beyond the free limit. What do you do?"],
      code: "# Costo oltre il limite: non scritto",
      options: [
        { t: ["Non attivo niente finché costo e limite non sono chiari", "I activate nothing until cost and limit are clear"], right: true, why: ["Prima si capiscono costo, limite e conseguenze: attivare senza saperlo può creare spese a sorpresa.", "First you understand cost, limit and consequences: activating without knowing can create surprise expenses."] },
        { t: ["Attivo e spero che costi poco", "I activate it and hope it costs little"], right: false, why: ["Sperare non è un controllo: le richieste oltre il limite possono diventare a pagamento.", "Hoping is not a check: requests beyond the limit may become paid."] },
        { t: ["Mando tantissime richieste per provare", "I send lots of requests to test"], right: false, why: ["Tante richieste possono superare il limite e creare costi: prima si controllano le condizioni.", "Many requests can exceed the limit and create costs: first you check the conditions."] }
      ]
    }
  ]
},
{
  n: 604,
  seq: 44.5,
  level: 6,
  title: ["Hosting, deployment e monitoraggio", "Hosting, deployment and monitoring"],
  objective: ["Capire dove vive un progetto online, come si pubblica una nuova versione e come si controllano errori e costi dopo la pubblicazione.", "Understand where an online project lives, how a new version is published and how errors and costs are kept under control after publishing."],
  guide: [
    ["L'hosting è il servizio che tiene i file del tuo progetto su un server e li mostra a chi apre il link.", "Hosting is the service that keeps your project files on a server and shows them to whoever opens the link."],
    ["Il deployment è la pubblicazione di una versione: mettere online i file nuovi in modo che il link mostri la versione aggiornata.", "Deployment is publishing a version: putting the new files online so the link shows the updated version."],
    ["Il monitoraggio è il controllo continuo dopo la pubblicazione: il sito si apre? Ci sono errori? I costi restano quelli previsti?", "Monitoring is the ongoing check after publishing: does the site open? Are there errors? Do costs stay as expected?"],
    ["In questa lezione non compri hosting e non pubblichi niente davvero: simuli server, pubblicazione ed errori in Python, con costo 0.", "In this lesson you do not buy hosting and you do not publish anything for real: you simulate server, publishing and errors in Python, at cost 0."]
  ],
  topics: [
    {
      name: ["Hosting: dove vive il progetto online", "Hosting: where the project lives online"],
      explain: [
        ["Il tuo computer non è sempre acceso e raggiungibile da tutti. Per questo i file di un progetto online stanno su un server: un computer sempre acceso, collegato a internet, che risponde a chi apre il link.", "Your computer is not always on and reachable by everyone. That is why an online project's files live on a server: a computer that is always on, connected to the internet, which replies to whoever opens the link."],
        ["L'hosting è il servizio che ti dà spazio su quel server. Può essere gratis per pagine piccole, oppure a pagamento per progetti più grandi: prima di scegliere si controllano costo, limiti e cosa succede se li superi.", "Hosting is the service that gives you space on that server. It can be free for small pages, or paid for larger projects: before choosing you check cost, limits and what happens if you exceed them."],
        ["Qui descriviamo un hosting simulato con un dizionario: nome del progetto, link di esempio e costo 0. Il link è inventato: non porta a nessuna pagina vera.", "Here we describe a simulated hosting with a dictionary: project name, example link and cost 0. The link is made up: it does not lead to any real page."]
      ],
      code: "hosting = {\"progetto\": \"Lista spesa\", \"link\": \"esempio.invalid/lista-spesa\", \"costo\": 0}\nprint(hosting[\"progetto\"])\nprint(hosting[\"costo\"])",
      sim: ["Guarda: il dizionario hosting simula le informazioni del servizio: progetto, link inventato e costo 0. Nessun server vero viene usato.", "Watch: the hosting dictionary simulates the service information: project, made-up link and cost 0. No real server is used."],
      simCode: "hosting = {\"progetto\": \"Segna punti\", \"link\": \"esempio.invalid/punti\", \"costo\": 0}\nprint(hosting[\"link\"])",
      practice: {
        q: ["Che cos'è l'hosting?", "What is hosting?"],
        options: [["Il servizio che tiene i file del progetto su un server e li mostra a chi apre il link", "The service that keeps the project files on a server and shows them to whoever opens the link"], ["Il pulsante per aggiungere una cosa alla lista", "The button to add an item to the list"], ["La password del progetto", "The project password"]],
        correct: 0,
        why: ["L'hosting dà spazio su un server sempre acceso: così il link funziona anche quando il tuo computer è spento.", "Hosting gives space on an always-on server: so the link works even when your computer is off."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "hosting = {\"progetto\": \"Lista spesa\", \"costo\": 0}\nprint(hosting[\"progetto\"])",
        options: [
          { t: ["Lista spesa", "Lista spesa"], right: true, why: ["La chiave \"progetto\" è collegata al valore \"Lista spesa\".", "The key \"progetto\" is connected to the value \"Lista spesa\"."] },
          { t: ["0", "0"], right: false, why: ["0 è il valore della chiave \"costo\". Qui viene chiesta la chiave \"progetto\".", "0 is the value of the key \"costo\". Here the key \"progetto\" is asked for."] },
          { t: ["progetto", "progetto"], right: false, why: ["\"progetto\" è la chiave: print mostra il valore collegato alla chiave.", "\"progetto\" is the key: print shows the value connected to the key."] }
        ],
        hint: ["Guarda quale chiave viene chiesta tra le parentesi quadre.", "Look at which key is asked for inside the square brackets."]
      },
      compose: {
        q: ["Componi la riga che mostra il costo dell'hosting simulato.", "Build the line that shows the cost of the simulated hosting."],
        pieces: ["print", "(", "hosting", "[\"costo\"]", ")", "[\"progetto\"]"],
        correct: ["print", "(", "hosting", "[\"costo\"]", ")"],
        why: ["print(hosting[\"costo\"]) prende il valore della chiave \"costo\" e lo mostra.", "print(hosting[\"costo\"]) takes the value of the key \"costo\" and shows it."],
        solution: "print(hosting[\"costo\"])"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario hosting con \"progetto\" = \"Lista spesa\", \"link\" = \"esempio.invalid/lista-spesa\" e \"costo\" = 0, poi mostra il progetto e il costo.", "Write the code that creates the dictionary hosting with \"progetto\" = \"Lista spesa\", \"link\" = \"esempio.invalid/lista-spesa\" and \"costo\" = 0, then shows the project and the cost."],
        hint: ["Prima il dizionario con le tre chiavi. Poi print(hosting[\"progetto\"]) e print(hosting[\"costo\"]).", "First the dictionary with the three keys. Then print(hosting[\"progetto\"]) and print(hosting[\"costo\"])."],
        solution: "hosting = {\"progetto\": \"Lista spesa\", \"link\": \"esempio.invalid/lista-spesa\", \"costo\": 0}\nprint(hosting[\"progetto\"])\nprint(hosting[\"costo\"])",
        examples: ["hosting = {}\nhosting[\"progetto\"] = \"Lista spesa\"\nhosting[\"link\"] = \"esempio.invalid/lista-spesa\"\nhosting[\"costo\"] = 0\nprint(hosting[\"progetto\"])\nprint(hosting[\"costo\"])", "hosting = {\"costo\": 0, \"link\": \"esempio.invalid/lista-spesa\", \"progetto\": \"Lista spesa\"}\nfor chiave in [\"progetto\", \"costo\"]:\n    print(hosting[chiave])"],
        check: { output: ["Lista spesa", "0"], contains: "(?=[\\s\\S]*hosting\\s*=\\s*\\{)(?=[\\s\\S]*\"progetto\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Lista spesa\")(?=[\\s\\S]*\"link\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"esempio\\.invalid/lista-spesa\")(?=[\\s\\S]*\"costo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)0)" }
      }
    },
    {
      name: ["Deployment: pubblicare una nuova versione", "Deployment: publishing a new version"],
      explain: [
        ["Ogni volta che correggi o aggiungi qualcosa, la nuova versione va messa online: questo passo si chiama deployment. Finché non lo fai, chi apre il link continua a vedere la versione vecchia.", "Every time you fix or add something, the new version must go online: this step is called deployment. Until you do it, whoever opens the link keeps seeing the old version."],
        ["Un deployment fatto bene ha tre passi: provare la versione nuova prima, pubblicarla, poi aprire il link e controllare che funzioni, anche sul telefono. Se la versione nuova è rotta, si torna a quella precedente che funzionava.", "A well-done deployment has three steps: test the new version first, publish it, then open the link and check it works, also on the phone. If the new version is broken, you go back to the previous one that worked."],
        ["Le versioni pubblicate si possono ricordare in una lista: l'ultima è quella che il link mostra adesso. Qui la lista è simulata in Python, nessuna pubblicazione vera avviene.", "Published versions can be remembered in a list: the last one is the one the link shows now. Here the list is simulated in Python, no real publishing happens."]
      ],
      code: "versioni = [\"v1\", \"v2\"]\nversioni.append(\"v3\")\nprint(versioni)\nprint(len(versioni))",
      sim: ["Guarda: append aggiunge \"v3\" alla lista delle versioni simulate. Ora le versioni sono 3 e l'ultima, \"v3\", è quella che il link mostrerebbe.", "Watch: append adds \"v3\" to the list of simulated versions. Now there are 3 versions and the last one, \"v3\", is the one the link would show."],
      simCode: "versioni = [\"v1\"]\nversioni.append(\"v2\")\nprint(versioni[len(versioni) - 1])",
      practice: {
        q: ["Hai corretto un errore nel codice ma il link mostra ancora la versione vecchia. Perché?", "You fixed an error in the code but the link still shows the old version. Why?"],
        options: [["Perché manca il deployment: la versione nuova non è ancora stata pubblicata", "Because deployment is missing: the new version has not been published yet"], ["Perché il telefono è scarico", "Because the phone battery is low"], ["Perché gli errori si correggono da soli online", "Because errors fix themselves online"]],
        correct: 0,
        why: ["Correggere il codice non basta: con il deployment metti online la versione nuova, poi ricontrolli il link.", "Fixing the code is not enough: with deployment you put the new version online, then you check the link again."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "versioni = [\"v1\", \"v2\", \"v3\"]\nprint(versioni[len(versioni) - 1])",
        options: [
          { t: ["v3", "v3"], right: true, why: ["len(versioni) vale 3, quindi l'indice è 2: l'ultimo elemento è \"v3\", la versione attuale.", "len(versioni) is 3, so the index is 2: the last item is \"v3\", the current version."] },
          { t: ["v1", "v1"], right: false, why: ["\"v1\" è il primo elemento, con indice 0. Qui l'indice calcolato è 2, l'ultimo.", "\"v1\" is the first item, with index 0. Here the calculated index is 2, the last one."] },
          { t: ["3", "3"], right: false, why: ["len(versioni) vale 3, ma viene usato come indice per prendere un elemento: print mostra \"v3\".", "len(versioni) is 3, but it is used as an index to take an item: print shows \"v3\"."] }
        ],
        hint: ["Prima calcola len(versioni) - 1, poi guarda quale elemento ha quell'indice.", "First calculate len(versioni) - 1, then look at which item has that index."]
      },
      compose: {
        q: ["Componi la riga che aggiunge la versione \"v3\" alla lista versioni.", "Build the line that adds version \"v3\" to the versioni list."],
        pieces: ["versioni", ".append", "(", "\"v3\"", ")", "print"],
        correct: ["versioni", ".append", "(", "\"v3\"", ")"],
        why: ["versioni.append(\"v3\") aggiunge \"v3\" alla fine della lista: diventa la versione più recente.", "versioni.append(\"v3\") adds \"v3\" to the end of the list: it becomes the most recent version."],
        solution: "versioni.append(\"v3\")"
      },
      write: {
        q: ["Scrivi il codice che crea la lista versioni con \"v1\" e \"v2\", aggiunge \"v3\" con append, poi mostra l'ultima versione usando len e mostra quante versioni ci sono.", "Write the code that creates the list versioni with \"v1\" and \"v2\", adds \"v3\" with append, then shows the last version using len and shows how many versions there are."],
        hint: ["Lista, poi versioni.append(\"v3\"), poi print(versioni[len(versioni) - 1]) e print(len(versioni)).", "List, then versioni.append(\"v3\"), then print(versioni[len(versioni) - 1]) and print(len(versioni))."],
        solution: "versioni = [\"v1\", \"v2\"]\nversioni.append(\"v3\")\nprint(versioni[len(versioni) - 1])\nprint(len(versioni))",
        examples: ["versioni = []\nversioni.append(\"v1\")\nversioni.append(\"v2\")\nversioni.append(\"v3\")\nultima = versioni[len(versioni) - 1]\nprint(ultima)\nprint(len(versioni))"],
        check: { env: { versioni: ["v1", "v2", "v3"] }, output: ["v3", "3"], contains: "(?=[\\s\\S]*\\.append\\s*\\(\\s*\"v3\"\\s*\\))(?=[\\s\\S]*len\\s*\\(\\s*versioni\\s*\\))" }
      }
    },
    {
      name: ["Monitoraggio: errori e costi sotto controllo", "Monitoring: errors and costs under control"],
      explain: [
        ["Pubblicare non è la fine: dopo, il progetto va controllato. Il monitoraggio risponde a tre domande: il link si apre? Ci sono errori? I costi restano quelli previsti, per esempio 0?", "Publishing is not the end: afterwards, the project must be checked. Monitoring answers three questions: does the link open? Are there errors? Do costs stay as expected, for example 0?"],
        ["Gli errori vengono scritti in un registro, chiamato log: una lista di messaggi con cosa è successo e quando. Leggere il log aiuta a capire cosa si è rotto, invece di indovinare.", "Errors are written in a record, called a log: a list of messages with what happened and when. Reading the log helps you understand what broke, instead of guessing."],
        ["Anche i costi vanno guardati: se un servizio è gratis entro un limite, superare il limite può farlo diventare a pagamento. Controllare errori e costi ogni tanto evita sorprese. Qui log e costi sono simulati.", "Costs must be watched too: if a service is free within a limit, exceeding the limit can make it paid. Checking errors and costs from time to time avoids surprises. Here log and costs are simulated."]
      ],
      code: "log = [\"ok\", \"ok\", \"errore\", \"ok\"]\nerrori = 0\nfor messaggio in log:\n    if messaggio == \"errore\":\n        errori = errori + 1\nprint(errori)",
      sim: ["Guarda: il ciclo legge i messaggi del log simulato uno alla volta. Solo il messaggio \"errore\" fa salire il contatore, che alla fine vale 1.", "Watch: the loop reads the simulated log messages one at a time. Only the \"errore\" message raises the counter, which ends at 1."],
      simCode: "log = [\"ok\", \"errore\", \"errore\"]\nerrori = 0\nfor messaggio in log:\n    if messaggio == \"errore\":\n        errori = errori + 1\nprint(errori)",
      practice: {
        q: ["A cosa serve il monitoraggio dopo la pubblicazione?", "What is monitoring for after publishing?"],
        options: [["A controllare che il link si apra, che non ci siano errori e che i costi restino quelli previsti", "To check that the link opens, that there are no errors and that costs stay as expected"], ["A rendere il progetto più bello", "To make the project nicer"], ["A niente: dopo la pubblicazione è tutto finito", "For nothing: after publishing everything is finished"]],
        correct: 0,
        why: ["Senza controllo non sai se il sito è rotto o se i costi stanno salendo: il monitoraggio lo scopre presto.", "Without checking you do not know if the site is broken or costs are rising: monitoring finds out early."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "costi = [0, 0, 0]\ntotale = 0\nfor costo in costi:\n    totale = totale + costo\nprint(totale)",
        options: [
          { t: ["0", "0"], right: true, why: ["Il ciclo somma i tre costi simulati: 0 + 0 + 0 fa 0. Il costo resta quello previsto.", "The loop adds the three simulated costs: 0 + 0 + 0 makes 0. The cost stays as expected."] },
          { t: ["3", "3"], right: false, why: ["3 sarebbe il numero dei costi, non la loro somma. La somma è 0.", "3 would be the number of costs, not their sum. The sum is 0."] },
          { t: ["[0, 0, 0]", "[0, 0, 0]"], right: false, why: ["print mostra totale, cioè la somma calcolata dal ciclo: 0.", "print shows totale, that is the sum calculated by the loop: 0."] }
        ],
        hint: ["Segui il ciclo: totale parte da 0 e ogni giro aggiunge un costo.", "Follow the loop: totale starts at 0 and each round adds one cost."]
      },
      compose: {
        q: ["Componi la riga che controlla se il messaggio del log è un errore.", "Build the line that checks whether the log message is an error."],
        pieces: ["if", "messaggio", "==", "\"errore\"", ":", "\"ok\""],
        correct: ["if", "messaggio", "==", "\"errore\"", ":"],
        why: ["messaggio == \"errore\" è vero solo per i messaggi di errore: così il contatore sale solo per quelli.", "messaggio == \"errore\" is true only for error messages: so the counter rises only for those."],
        solution: "if messaggio == \"errore\":"
      },
      write: {
        q: ["Scrivi il codice che crea la lista log con \"ok\", \"errore\", \"ok\" ed \"errore\", conta gli errori con un ciclo e una condizione, poi mostra quanti errori ci sono.", "Write the code that creates the list log with \"ok\", \"errore\", \"ok\" and \"errore\", counts the errors with a loop and a condition, then shows how many errors there are."],
        hint: ["Lista e contatore errori = 0. Poi ciclo for sul log, con dentro if messaggio == \"errore\": che fa salire il contatore.", "List and counter errori = 0. Then a for loop over the log, with if messaggio == \"errore\": inside raising the counter."],
        solution: "log = [\"ok\", \"errore\", \"ok\", \"errore\"]\nerrori = 0\nfor messaggio in log:\n    if messaggio == \"errore\":\n        errori = errori + 1\nprint(errori)",
        examples: ["log = [\"ok\", \"errore\", \"ok\", \"errore\"]\nerrori = 0\ni = 0\nwhile i < len(log):\n    if log[i] == \"errore\":\n        errori += 1\n    i = i + 1\nprint(errori)"],
        check: { env: { log: ["ok", "errore", "ok", "errore"], errori: 2 }, output: ["2"], contains: "(?=[\\s\\S]*(?:for\\s+\\w+\\s+in\\s+log\\s*:|while\\b))(?=[\\s\\S]*\\bif\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: simula hosting, deployment e monitoraggio. Crea il dizionario hosting con \"progetto\" = \"Lista spesa\" e \"costo\" = 0, la lista versioni con \"v1\" e \"v2\" e la lista log con \"ok\" ed \"ok\". Aggiungi \"v3\" alle versioni, conta gli errori nel log, poi mostra il progetto, l'ultima versione, il numero di errori e il costo.", "Mini-project: simulate hosting, deployment and monitoring. Create the dictionary hosting with \"progetto\" = \"Lista spesa\" and \"costo\" = 0, the list versioni with \"v1\" and \"v2\" and the list log with \"ok\" and \"ok\". Add \"v3\" to the versions, count the errors in the log, then show the project, the last version, the number of errors and the cost."],
    hint: ["Dizionario e due liste prima. Poi append di \"v3\", ciclo per contare gli errori e quattro print nell'ordine chiesto.", "Dictionary and two lists first. Then append of \"v3\", a loop to count errors and four prints in the requested order."],
    solution: "hosting = {\"progetto\": \"Lista spesa\", \"costo\": 0}\nversioni = [\"v1\", \"v2\"]\nlog = [\"ok\", \"ok\"]\nversioni.append(\"v3\")\nerrori = 0\nfor messaggio in log:\n    if messaggio == \"errore\":\n        errori = errori + 1\nprint(hosting[\"progetto\"])\nprint(versioni[len(versioni) - 1])\nprint(errori)\nprint(hosting[\"costo\"])",
    examples: ["versioni = [\"v1\", \"v2\"]\nlog = [\"ok\", \"ok\"]\nhosting = {}\nhosting[\"progetto\"] = \"Lista spesa\"\nhosting[\"costo\"] = 0\nversioni.append(\"v3\")\nerrori = 0\ni = 0\nwhile i < len(log):\n    if log[i] == \"errore\":\n        errori += 1\n    i = i + 1\nprint(hosting[\"progetto\"])\nprint(versioni[len(versioni) - 1])\nprint(errori)\nprint(hosting[\"costo\"])"],
    check: { env: { versioni: ["v1", "v2", "v3"], log: ["ok", "ok"], errori: 0 }, output: ["Lista spesa", "v3", "0", "0"], contains: "(?=[\\s\\S]*hosting\\s*=\\s*\\{)(?=[\\s\\S]*\"progetto\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Lista spesa\")(?=[\\s\\S]*\"costo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)0)(?=[\\s\\S]*\\.append\\s*\\(\\s*\"v3\"\\s*\\))" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cos'è il deployment?", "What is deployment?"],
      code: "# Versione nuova pronta",
      options: [
        { t: ["Mettere online la versione nuova, così il link la mostra", "Putting the new version online, so the link shows it"], right: true, why: ["Senza deployment chi apre il link continua a vedere la versione vecchia.", "Without deployment whoever opens the link keeps seeing the old version."] },
        { t: ["Scrivere il codice sul proprio computer", "Writing the code on your own computer"], right: false, why: ["Scrivere il codice viene prima: il deployment è il passo che lo mette online.", "Writing the code comes first: deployment is the step that puts it online."] },
        { t: ["Leggere gli errori nel log", "Reading the errors in the log"], right: false, why: ["Leggere il log fa parte del monitoraggio, il controllo dopo la pubblicazione.", "Reading the log is part of monitoring, the check after publishing."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista versioni con \"v1\", aggiunge \"v2\" con append e mostra l'ultima versione usando len.", "Write the code that creates the list versioni with \"v1\", adds \"v2\" with append and shows the last version using len."],
      solution: "versioni = [\"v1\"]\nversioni.append(\"v2\")\nprint(versioni[len(versioni) - 1])",
      check: { env: { versioni: ["v1", "v2"] }, output: ["v2"], contains: "(?=[\\s\\S]*\\.append\\s*\\(\\s*\"v2\"\\s*\\))(?=[\\s\\S]*len\\s*\\(\\s*versioni\\s*\\))" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "log = [\"errore\", \"ok\", \"errore\"]\nerrori = 0\nfor messaggio in log:\n    if messaggio == \"errore\":\n        errori = errori + 1\nprint(errori)",
      options: [
        { t: ["2", "2"], right: true, why: ["Nel log simulato i messaggi \"errore\" sono 2, quindi il contatore arriva a 2.", "In the simulated log there are 2 \"errore\" messages, so the counter reaches 2."] },
        { t: ["3", "3"], right: false, why: ["I messaggi sono 3 in tutto, ma il contatore sale solo per gli errori: sono 2.", "There are 3 messages in all, but the counter rises only for errors: there are 2."] },
        { t: ["1", "1"], right: false, why: ["Gli errori sono due, il primo e il terzo messaggio: il contatore sale due volte.", "The errors are two, the first and third messages: the counter rises twice."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista costi con 0, 0 e 0, somma i costi con un ciclo e mostra il totale.", "Write the code that creates the list costi with 0, 0 and 0, adds the costs with a loop and shows the total."],
      solution: "costi = [0, 0, 0]\ntotale = 0\nfor costo in costi:\n    totale = totale + costo\nprint(totale)",
      check: { env: { costi: [0, 0, 0], totale: 0 }, output: ["0"], contains: "for\\s+\\w+\\s+in\\s+costi\\s*:" }
    },
    {
      type: "choice",
      q: ["Dopo un deployment il link non si apre più. Cosa fai?", "After a deployment the link no longer opens. What do you do?"],
      code: "# Controllo dopo la pubblicazione",
      options: [
        { t: ["Leggo il log per capire l'errore e, se serve, torno alla versione precedente che funzionava", "I read the log to understand the error and, if needed, go back to the previous version that worked"], right: true, why: ["Il log dice cosa si è rotto. Tornare alla versione precedente rimette il link in funzione mentre correggi con calma.", "The log says what broke. Going back to the previous version puts the link back in service while you fix calmly."] },
        { t: ["Aspetto qualche giorno senza controllare", "I wait a few days without checking"], right: false, why: ["Senza controllo il link resta rotto per tutti: il monitoraggio serve proprio a scoprirlo e correggerlo presto.", "Without checking the link stays broken for everyone: monitoring exists precisely to discover and fix it early."] },
        { t: ["Cancello il progetto", "I delete the project"], right: false, why: ["Non serve cancellare: si torna alla versione che funzionava e si corregge l'errore.", "There is no need to delete: you go back to the version that worked and fix the error."] }
      ]
    }
  ]
}
];
