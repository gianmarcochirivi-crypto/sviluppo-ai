// Livello 6: pubblicazione di un progetto. Lezioni 40-45.
// Ogni testo visibile e' una coppia [italiano, inglese].
// Il codice Python resta uguale nelle due lingue.
// Nessun account vero, nessun costo e nessuna attivazione: tutto si prova
// dentro l'app, con codice Python semplice.
var LESSON_DEFS_L6 = [
{
  n: 40,
  level: 6,
  title: ["Scegliere e descrivere il progetto", "Choosing and describing the project"],
  objective: ["Imparare a descrivere un progetto in modo chiaro: obiettivo, utente, cosa fa e cosa non fa.", "Learn to describe a project clearly: goal, user, what it does and what it does not do."],
  guide: [
    ["Un progetto è un programma che vuoi costruire per risolvere un problema o fare una cosa utile.", "A project is a program you want to build to solve a problem or do something useful."],
    ["L'obiettivo è il risultato che vuoi ottenere, detto in una frase breve e chiara.", "The goal is the result you want to achieve, said in one short, clear sentence."],
    ["L'utente è la persona che userà il programma: può essere anche solo tu.", "The user is the person who will use the program: it can be just you."],
    ["Scrivi anche cosa il progetto non fa: così resta piccolo e riesci a finirlo.", "Also write what the project does not do: that way it stays small and you can finish it."]
  ],
  topics: [
    {
      name: ["L'obiettivo in una frase", "The goal in one sentence"],
      explain: [
        ["Prima di scrivere codice, decidi cosa vuoi ottenere. Questo risultato si chiama obiettivo. Un obiettivo chiaro si dice in una frase breve: per esempio «Aiutare a ricordare la lista della spesa».", "Before writing code, decide what you want to achieve. This result is called the goal. A clear goal fits in one short sentence: for example \"Help remember the shopping list\"."],
        ["Se l'obiettivo è troppo grande, per esempio «Fare tutto», non sai da dove iniziare. Meglio un obiettivo piccolo e preciso: si finisce prima e si può provare davvero.", "If the goal is too big, for example \"Do everything\", you do not know where to start. A small, precise goal is better: you finish sooner and you can really test it."],
        ["L'obiettivo si può salvare come testo nella memoria del computer, con un nome chiaro come obiettivo. Poi print lo mostra quando vuoi rileggerlo.", "The goal can be saved as text in the computer's memory, with a clear name like obiettivo. Then print shows it whenever you want to read it again."]
      ],
      code: "obiettivo = \"Ricordare la lista della spesa\"\nprint(obiettivo)",
      sim: ["Guarda: il testo tra virgolette viene salvato nella memoria con il nome obiettivo. Poi print(obiettivo) cerca quel nome e mostra il testo salvato.", "Watch: the text in quotes is saved in memory with the name obiettivo. Then print(obiettivo) looks up that name and shows the saved text."],
      simCode: "obiettivo = \"Contare i punti di una partita\"\nprint(obiettivo)",
      practice: {
        q: ["Quale obiettivo è più chiaro e facile da finire?", "Which goal is clearer and easier to finish?"],
        options: [["Fare tutto", "Do everything"], ["Ricordare la lista della spesa", "Remember the shopping list"], ["Essere il migliore", "Be the best"]],
        correct: 1,
        why: ["«Ricordare la lista della spesa» dice una cosa precisa: sai cosa deve fare il programma e quando hai finito.", "\"Remember the shopping list\" says one precise thing: you know what the program must do and when you are done."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "obiettivo = \"Segnare i voti\"\nprint(obiettivo)",
        options: [
          { t: ["Segnare i voti", "Segnare i voti"], right: true, why: ["print mostra il testo salvato con il nome obiettivo: Segnare i voti.", "print shows the text saved with the name obiettivo: Segnare i voti."] },
          { t: ["obiettivo", "obiettivo"], right: false, why: ["Senza virgolette, obiettivo è un nome: Python mostra il valore collegato a quel nome, non la parola obiettivo.", "Without quotes, obiettivo is a name: Python shows the value connected to that name, not the word obiettivo."] },
          { t: ["Niente", "Nothing"], right: false, why: ["print mostra sempre qualcosa: qui mostra il testo salvato nella memoria.", "print always shows something: here it shows the text saved in memory."] }
        ],
        hint: ["Che testo è salvato con il nome obiettivo?", "What text is saved with the name obiettivo?"]
      },
      compose: {
        q: ["Componi la riga che salva l'obiettivo «Ricordare la spesa».", "Build the line that saves the goal \"Ricordare la spesa\"."],
        pieces: ["obiettivo", "=", "\"Ricordare la spesa\"", "print"],
        correct: ["obiettivo", "=", "\"Ricordare la spesa\""],
        why: ["A sinistra il nome obiettivo, poi il segno =, poi il testo tra virgolette.", "On the left the name obiettivo, then the = sign, then the text in quotes."],
        solution: "obiettivo = \"Ricordare la spesa\""
      },
      write: {
        q: ["Scrivi il codice che salva obiettivo = \"Ricordare la lista della spesa\" e poi lo mostra con print.", "Write the code that saves obiettivo = \"Ricordare la lista della spesa\" and then shows it with print."],
        hint: ["Due righe: prima obiettivo = \"...\" con il testo tra virgolette, poi print(obiettivo).", "Two lines: first obiettivo = \"...\" with the text in quotes, then print(obiettivo)."],
        solution: "obiettivo = \"Ricordare la lista della spesa\"\nprint(obiettivo)",
        examples: ["obiettivo = 'Ricordare la lista della spesa'\nprint(obiettivo)", "obiettivo = \"Ricordare\" + \" la lista della spesa\"\nprint(obiettivo)"],
        check: { env: { obiettivo: "Ricordare la lista della spesa" }, output: ["Ricordare la lista della spesa"] }
      }
    },
    {
      name: ["Per chi è il progetto: l'utente", "Who the project is for: the user"],
      explain: [
        ["L'utente è la persona che userà il programma. Può essere una persona sola, per esempio tu, oppure altre persone, per esempio la tua famiglia.", "The user is the person who will use the program. It can be one person, for example you, or other people, for example your family."],
        ["Sapere chi è l'utente aiuta a scegliere le parole e le cose da mostrare. Se l'utente sei solo tu, il programma può essere molto semplice.", "Knowing who the user is helps you choose the words and the things to show. If the user is only you, the program can be very simple."],
        ["Nome del progetto e utente si possono salvare insieme in un dizionario: ogni informazione ha una chiave, cioè un nome breve come \"nome\" o \"utente\", e un valore.", "The project name and the user can be saved together in a dictionary: each piece of information has a key, that is a short name like \"nome\" or \"utente\", and a value."]
      ],
      code: "progetto = {\"nome\": \"Lista spesa\", \"utente\": \"io\"}\nprint(progetto[\"nome\"])\nprint(progetto[\"utente\"])",
      sim: ["Guarda: progetto[\"utente\"] chiede al dizionario il valore collegato alla chiave \"utente\". Quel valore è il testo io, e print lo mostra.", "Watch: progetto[\"utente\"] asks the dictionary for the value connected to the key \"utente\". That value is the text io, and print shows it."],
      simCode: "progetto = {\"nome\": \"Segna punti\", \"utente\": \"la mia famiglia\"}\nprint(progetto[\"utente\"])",
      practice: {
        q: ["Chi è l'utente di un programma?", "Who is the user of a program?"],
        options: [["Il computer", "The computer"], ["La persona che userà il programma", "The person who will use the program"], ["Il linguaggio Python", "The Python language"]],
        correct: 1,
        why: ["L'utente è la persona che userà il programma. Puoi essere tu oppure altre persone.", "The user is the person who will use the program. It can be you or other people."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "progetto = {\"nome\": \"Lista spesa\", \"utente\": \"io\"}\nprint(progetto[\"nome\"])",
        options: [
          { t: ["Lista spesa", "Lista spesa"], right: true, why: ["La chiave \"nome\" è collegata al valore \"Lista spesa\", e print mostra quel valore.", "The key \"nome\" is connected to the value \"Lista spesa\", and print shows that value."] },
          { t: ["io", "io"], right: false, why: ["io è il valore della chiave \"utente\". Qui viene chiesta la chiave \"nome\".", "io is the value of the key \"utente\". Here the key \"nome\" is asked for."] },
          { t: ["nome", "nome"], right: false, why: ["\"nome\" è la chiave, cioè il nome breve dell'informazione. print mostra il valore collegato alla chiave.", "\"nome\" is the key, that is the short name of the information. print shows the value connected to the key."] }
        ],
        hint: ["Guarda quale chiave viene chiesta tra le parentesi quadre.", "Look at which key is asked for inside the square brackets."]
      },
      compose: {
        q: ["Componi la riga che mostra l'utente del progetto.", "Build the line that shows the project's user."],
        pieces: ["print(", "progetto", "[\"utente\"]", ")", "[\"nome\"]"],
        correct: ["print(", "progetto", "[\"utente\"]", ")"],
        why: ["progetto[\"utente\"] prende dal dizionario il valore della chiave \"utente\", e print lo mostra.", "progetto[\"utente\"] takes from the dictionary the value of the key \"utente\", and print shows it."],
        solution: "print(progetto[\"utente\"])"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario progetto con chiave \"nome\" = \"Lista spesa\" e chiave \"utente\" = \"io\", poi mostra l'utente.", "Write the code that creates the dictionary progetto with key \"nome\" = \"Lista spesa\" and key \"utente\" = \"io\", then shows the user."],
        hint: ["Prima riga: progetto = {\"nome\": \"Lista spesa\", \"utente\": \"io\"}. Seconda riga: print(progetto[\"utente\"]).", "First line: progetto = {\"nome\": \"Lista spesa\", \"utente\": \"io\"}. Second line: print(progetto[\"utente\"])."],
        solution: "progetto = {\"nome\": \"Lista spesa\", \"utente\": \"io\"}\nprint(progetto[\"utente\"])",
        examples: ["progetto = {\"utente\": \"io\", \"nome\": \"Lista spesa\"}\nprint(progetto[\"utente\"])", "progetto = {}\nprogetto[\"nome\"] = \"Lista spesa\"\nprogetto[\"utente\"] = \"io\"\nprint(progetto[\"utente\"])"],
        check: { output: ["io"], contains: "(?=[\\s\\S]*progetto\\s*=\\s*\\{)(?=[\\s\\S]*\"nome\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Lista spesa\")(?=[\\s\\S]*\"utente\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"io\")" }
      }
    },
    {
      name: ["Cosa fa e cosa non fa", "What it does and what it does not do"],
      explain: [
        ["Dopo l'obiettivo, scrivi cosa fa il progetto: le azioni precise che il programma deve fare. Per esempio: aggiungere una cosa alla lista, mostrare la lista.", "After the goal, write what the project does: the precise actions the program must do. For example: add an item to the list, show the list."],
        ["Scrivi anche cosa non fa: per esempio non compra le cose e non manda messaggi. Questo aiuta a non aggiungere troppe cose e a finire il progetto.", "Also write what it does not do: for example it does not buy things and does not send messages. This helps you not add too many things and finish the project."],
        ["Le azioni si possono salvare in una lista di testi. Con un ciclo for, Python mostra le azioni una alla volta.", "The actions can be saved in a list of texts. With a for loop, Python shows the actions one at a time."]
      ],
      code: "fa = [\"aggiungere cose\", \"mostrare la lista\"]\nnon_fa = [\"comprare le cose\"]\nfor azione in fa:\n    print(azione)",
      sim: ["Guarda: il ciclo for prende le azioni della lista fa una alla volta. Primo giro: azione vale \"aggiungere cose\" e viene mostrata. Secondo giro: azione vale \"mostrare la lista\" e viene mostrata.", "Watch: the for loop takes the actions from the list fa one at a time. First round: azione is \"aggiungere cose\" and it is shown. Second round: azione is \"mostrare la lista\" and it is shown."],
      simCode: "fa = [\"segnare i punti\", \"mostrare il totale\"]\nfor azione in fa:\n    print(azione)",
      practice: {
        q: ["Perché scrivere anche cosa il progetto non fa?", "Why also write what the project does not do?"],
        options: [["Per farlo più grande", "To make it bigger"], ["Per tenerlo piccolo e riuscire a finirlo", "To keep it small and manage to finish it"], ["Non serve a niente", "It is useless"]],
        correct: 1,
        why: ["Scrivere cosa non fa aiuta a non aggiungere troppe cose: il progetto resta piccolo e si finisce.", "Writing what it does not do helps you not add too many things: the project stays small and gets finished."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "fa = [\"aggiungere cose\", \"mostrare la lista\"]\nprint(len(fa))",
        options: [
          { t: ["2", "2"], right: true, why: ["len conta quanti elementi ci sono nella lista: qui sono 2 azioni.", "len counts how many items are in the list: here there are 2 actions."] },
          { t: ["aggiungere cose", "aggiungere cose"], right: false, why: ["len non mostra le azioni: conta quanti elementi ci sono, cioè 2.", "len does not show the actions: it counts how many items there are, that is 2."] },
          { t: ["0", "0"], right: false, why: ["La lista non è vuota: contiene 2 testi, quindi len(fa) vale 2.", "The list is not empty: it contains 2 texts, so len(fa) is 2."] }
        ],
        hint: ["len conta gli elementi della lista.", "len counts the items in the list."]
      },
      compose: {
        q: ["Componi la prima riga del ciclo che mostra le azioni della lista fa una alla volta.", "Build the first line of the loop that shows the actions in the list fa one at a time."],
        pieces: ["for", "azione", "in", "fa", ":", "non_fa"],
        correct: ["for", "azione", "in", "fa", ":"],
        why: ["for azione in fa: significa: per ogni azione nella lista fa, ripeti le righe indentate.", "for azione in fa: means: for each azione in the list fa, repeat the indented lines."],
        solution: "for azione in fa:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista fa con \"aggiungere cose\" e \"mostrare la lista\", la lista non_fa con \"comprare le cose\", poi mostra le azioni di fa una alla volta con un ciclo.", "Write the code that creates the list fa with \"aggiungere cose\" and \"mostrare la lista\", the list non_fa with \"comprare le cose\", then shows the actions in fa one at a time with a loop."],
        hint: ["Due liste, poi: for azione in fa: e sotto, indentata con 4 spazi, print(azione).", "Two lists, then: for azione in fa: and underneath, indented with 4 spaces, print(azione)."],
        solution: "fa = [\"aggiungere cose\", \"mostrare la lista\"]\nnon_fa = [\"comprare le cose\"]\nfor azione in fa:\n    print(azione)",
        examples: ["fa = [\"aggiungere cose\", \"mostrare la lista\"]\nnon_fa = [\"comprare le cose\"]\nprint(fa[0])\nprint(fa[1])", "non_fa = [\"comprare le cose\"]\nfa = [\"aggiungere cose\", \"mostrare la lista\"]\ni = 0\nwhile i < len(fa):\n    print(fa[i])\n    i = i + 1"],
        check: { env: { fa: ["aggiungere cose", "mostrare la lista"], non_fa: ["comprare le cose"] }, output: ["aggiungere cose", "mostrare la lista"] }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea il dizionario progetto con \"nome\" = \"Lista spesa\", \"obiettivo\" = \"Ricordare la spesa\" e \"utente\" = \"io\". Poi mostra tre righe: il nome, l'obiettivo e l'utente, presi dal dizionario.", "Mini-project: create the dictionary progetto with \"nome\" = \"Lista spesa\", \"obiettivo\" = \"Ricordare la spesa\" and \"utente\" = \"io\". Then show three lines: the name, the goal and the user, taken from the dictionary."],
    hint: ["Prima il dizionario con le tre chiavi. Poi tre print: print(progetto[\"nome\"]), print(progetto[\"obiettivo\"]), print(progetto[\"utente\"]).", "First the dictionary with the three keys. Then three prints: print(progetto[\"nome\"]), print(progetto[\"obiettivo\"]), print(progetto[\"utente\"])."],
    solution: "progetto = {\"nome\": \"Lista spesa\", \"obiettivo\": \"Ricordare la spesa\", \"utente\": \"io\"}\nprint(progetto[\"nome\"])\nprint(progetto[\"obiettivo\"])\nprint(progetto[\"utente\"])",
    examples: ["progetto = {\"utente\": \"io\", \"nome\": \"Lista spesa\", \"obiettivo\": \"Ricordare la spesa\"}\nprint(progetto[\"nome\"])\nprint(progetto[\"obiettivo\"])\nprint(progetto[\"utente\"])", "progetto = {}\nprogetto[\"nome\"] = \"Lista spesa\"\nprogetto[\"obiettivo\"] = \"Ricordare la spesa\"\nprogetto[\"utente\"] = \"io\"\nfor chiave in [\"nome\", \"obiettivo\", \"utente\"]:\n    print(progetto[chiave])"],
    check: { output: ["Lista spesa", "Ricordare la spesa", "io"], contains: "(?=[\\s\\S]*progetto\\s*=\\s*\\{)(?=[\\s\\S]*\"nome\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Lista spesa\")(?=[\\s\\S]*\"obiettivo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Ricordare la spesa\")(?=[\\s\\S]*\"utente\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"io\")" }
  },
  test: [
    {
      type: "choice",
      q: ["Quale frase descrive meglio un obiettivo chiaro?", "Which sentence best describes a clear goal?"],
      code: "# Obiettivo del progetto",
      options: [
        { t: ["Ricordare la lista della spesa", "Remember the shopping list"], right: true, why: ["Dice una cosa precisa: sai cosa deve fare il programma e quando hai finito.", "It says one precise thing: you know what the program must do and when you are done."] },
        { t: ["Fare tutto bene", "Do everything well"], right: false, why: ["È troppo grande e vaga: non dice cosa deve fare il programma.", "It is too big and vague: it does not say what the program must do."] },
        { t: ["Essere famoso", "Be famous"], right: false, why: ["Non dice quale risultato deve dare il programma a chi lo usa.", "It does not say what result the program must give to whoever uses it."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva obiettivo = \"Segnare i voti\" e poi lo mostra.", "Write the code that saves obiettivo = \"Segnare i voti\" and then shows it."],
      solution: "obiettivo = \"Segnare i voti\"\nprint(obiettivo)",
      check: { env: { obiettivo: "Segnare i voti" }, output: ["Segnare i voti"] }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "progetto = {\"nome\": \"Segna punti\", \"utente\": \"la mia famiglia\"}\nprint(progetto[\"utente\"])",
      options: [
        { t: ["la mia famiglia", "la mia famiglia"], right: true, why: ["La chiave \"utente\" è collegata al valore \"la mia famiglia\".", "The key \"utente\" is connected to the value \"la mia famiglia\"."] },
        { t: ["Segna punti", "Segna punti"], right: false, why: ["Segna punti è il valore della chiave \"nome\". Qui viene chiesta la chiave \"utente\".", "Segna punti is the value of the key \"nome\". Here the key \"utente\" is asked for."] },
        { t: ["utente", "utente"], right: false, why: ["\"utente\" è la chiave: print mostra il valore collegato alla chiave.", "\"utente\" is the key: print shows the value connected to the key."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista fa con \"segnare i punti\" e \"mostrare il totale\", poi mostra le azioni una alla volta con un ciclo for.", "Write the code that creates the list fa with \"segnare i punti\" and \"mostrare il totale\", then shows the actions one at a time with a for loop."],
      solution: "fa = [\"segnare i punti\", \"mostrare il totale\"]\nfor azione in fa:\n    print(azione)",
      check: { env: { fa: ["segnare i punti", "mostrare il totale"] }, output: ["segnare i punti", "mostrare il totale"], contains: "for\\s+\\w+\\s+in\\s+fa\\s*:" }
    },
    {
      type: "choice",
      q: ["Un progetto dice cosa fa, ma non cosa non fa. Che rischio c'è?", "A project says what it does, but not what it does not do. What is the risk?"],
      code: "# Cosa fa: aggiungere cose, mostrare la lista",
      options: [
        { t: ["Aggiungere troppe cose e non finirlo", "Adding too many things and never finishing it"], right: true, why: ["Senza un limite scritto, si aggiungono sempre nuove cose e il progetto non si finisce.", "Without a written limit, new things keep being added and the project never gets finished."] },
        { t: ["Il computer si rompe", "The computer breaks"], right: false, why: ["Il computer non si rompe: il rischio è solo aggiungere troppe cose.", "The computer does not break: the risk is only adding too many things."] },
        { t: ["Python smette di funzionare", "Python stops working"], right: false, why: ["Python continua a funzionare: il problema è la dimensione del progetto.", "Python keeps working: the problem is the size of the project."] }
      ]
    }
  ]
},
{
  n: 41,
  level: 6,
  title: ["README e documentazione", "README and documentation"],
  objective: ["Imparare a scrivere la prima pagina del progetto: cosa fa, come si usa e quali sono i limiti.", "Learn to write the project's first page: what it does, how to use it and what its limits are."],
  guide: [
    ["La documentazione sono i testi che spiegano il progetto a chi lo legge.", "Documentation is the text that explains the project to whoever reads it."],
    ["Il README è il file di testo che si legge per primo: README è inglese e significa «leggimi».", "The README is the text file read first: README is English and means \"read me\"."],
    ["Un buon README dice: cosa fa il progetto, come si usa, cosa serve e quali sono i limiti.", "A good README says: what the project does, how to use it, what is needed and what the limits are."],
    ["In questa lezione il README si costruisce con print: nessuna pagina vera viene creata.", "In this lesson the README is built with print: no real page is created."]
  ],
  topics: [
    {
      name: ["Titolo e descrizione", "Title and description"],
      explain: [
        ["Il README inizia con il titolo del progetto. In molti README il titolo si scrive con il segno # davanti: # Lista spesa. Il segno # dice: questa riga è un titolo grande.", "The README starts with the project title. In many READMEs the title is written with the # sign in front: # Lista spesa. The # sign says: this line is a big title."],
        ["Subito sotto il titolo va una descrizione breve: una o due frasi che dicono cosa fa il progetto e per chi è. Chi legge deve capire subito se gli serve.", "Right under the title goes a short description: one or two sentences saying what the project does and who it is for. Whoever reads must understand at once whether they need it."],
        ["Con una f-string puoi mettere il nome del progetto dentro il titolo: f\"# {nome}\" mostra il segno #, uno spazio e il valore salvato con il nome nome.", "With an f-string you can put the project name inside the title: f\"# {nome}\" shows the # sign, a space and the value saved with the name nome."]
      ],
      code: "nome = \"Lista spesa\"\nprint(f\"# {nome}\")\nprint(\"Aiuta a ricordare la lista della spesa.\")",
      sim: ["Guarda: nome vale \"Lista spesa\". La f-string f\"# {nome}\" mette quel valore dopo il segno #: viene mostrato # Lista spesa. Poi viene mostrata la descrizione.", "Watch: nome is \"Lista spesa\". The f-string f\"# {nome}\" puts that value after the # sign: # Lista spesa is shown. Then the description is shown."],
      simCode: "nome = \"Segna punti\"\nprint(f\"# {nome}\")\nprint(\"Segna i punti di una partita.\")",
      practice: {
        q: ["Che cosa significa README?", "What does README mean?"],
        options: [["Leggimi: è il file da leggere per primo", "Read me: it is the file to read first"], ["È un errore del computer", "It is a computer error"], ["È il nome di un linguaggio", "It is the name of a language"]],
        correct: 0,
        why: ["README è inglese e significa «leggimi»: è il file di testo che spiega il progetto e si legge per primo.", "README is English and means \"read me\": it is the text file that explains the project and is read first."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "nome = \"Lista spesa\"\nprint(f\"# {nome}\")",
        options: [
          { t: ["# Lista spesa", "# Lista spesa"], right: true, why: ["La f-string mette il valore di nome dopo il segno # e uno spazio.", "The f-string puts the value of nome after the # sign and a space."] },
          { t: ["# nome", "# nome"], right: false, why: ["Dentro le graffe, nome viene sostituito dal suo valore: Lista spesa.", "Inside the braces, nome is replaced by its value: Lista spesa."] },
          { t: ["Lista spesa", "Lista spesa"], right: false, why: ["Manca il segno #: la f-string inizia con # e uno spazio, poi il valore di nome.", "The # sign is missing: the f-string starts with # and a space, then the value of nome."] }
        ],
        hint: ["La f-string è \"# \" più il valore salvato con il nome nome.", "The f-string is \"# \" plus the value saved with the name nome."]
      },
      compose: {
        q: ["Componi la riga che mostra il titolo: segno #, spazio e nome del progetto.", "Build the line that shows the title: # sign, space and project name."],
        pieces: ["print(", "f\"# {nome}\"", ")", "\"nome\""],
        correct: ["print(", "f\"# {nome}\"", ")"],
        why: ["La f-string f\"# {nome}\" mostra il segno #, uno spazio e il valore di nome.", "The f-string f\"# {nome}\" shows the # sign, a space and the value of nome."],
        solution: "print(f\"# {nome}\")"
      },
      write: {
        q: ["Scrivi il codice che salva nome = \"Lista spesa\", mostra il titolo con # e il nome, poi mostra la descrizione: Aiuta a ricordare la lista della spesa.", "Write the code that saves nome = \"Lista spesa\", shows the title with # and the name, then shows the description: Aiuta a ricordare la lista della spesa."],
        hint: ["Tre righe: nome = \"Lista spesa\", print(f\"# {nome}\"), print(\"Aiuta a ricordare la lista della spesa.\").", "Three lines: nome = \"Lista spesa\", print(f\"# {nome}\"), print(\"Aiuta a ricordare la lista della spesa.\")."],
        solution: "nome = \"Lista spesa\"\nprint(f\"# {nome}\")\nprint(\"Aiuta a ricordare la lista della spesa.\")",
        examples: ["nome = \"Lista spesa\"\nprint(\"# \" + nome)\nprint(\"Aiuta a ricordare la lista della spesa.\")", "nome = 'Lista spesa'\nprint(f'# {nome}')\nprint('Aiuta a ricordare la lista della spesa.')"],
        check: { env: { nome: "Lista spesa" }, output: ["# Lista spesa", "Aiuta a ricordare la lista della spesa."] }
      }
    },
    {
      name: ["Come si usa: i passi", "How to use it: the steps"],
      explain: [
        ["Dopo la descrizione, il README spiega come si usa il progetto. Si scrive una lista di passi brevi, in ordine: prima questo, poi quello.", "After the description, the README explains how to use the project. You write a list of short steps, in order: first this, then that."],
        ["Ogni passo dice una sola cosa. Passi brevi e in ordine aiutano chi legge a non perdersi.", "Each step says only one thing. Short steps in order help the reader not get lost."],
        ["I passi si possono salvare in una lista e mostrare con un ciclo for, con un trattino davanti a ogni passo: \"- \" + passo unisce il trattino e il testo del passo.", "The steps can be saved in a list and shown with a for loop, with a dash in front of each step: \"- \" + passo joins the dash and the step text."]
      ],
      code: "passi = [\"Apri il programma\", \"Scrivi una cosa\", \"Guarda la lista\"]\nfor passo in passi:\n    print(\"- \" + passo)",
      sim: ["Guarda: il ciclo prende i passi uno alla volta. Primo giro: passo vale \"Apri il programma\" e viene mostrato - Apri il programma. Poi tocca agli altri passi, in ordine.", "Watch: the loop takes the steps one at a time. First round: passo is \"Apri il programma\" and - Apri il programma is shown. Then the other steps follow, in order."],
      simCode: "passi = [\"Scrivi un voto\", \"Guarda la media\"]\nfor passo in passi:\n    print(\"- \" + passo)",
      practice: {
        q: ["Come devono essere i passi nel README?", "How should the steps in the README be?"],
        options: [["Lunghi e tutti insieme", "Long and all together"], ["Brevi, uno per riga e in ordine", "Short, one per line and in order"], ["Segreti", "Secret"]],
        correct: 1,
        why: ["Passi brevi, uno per riga e in ordine, aiutano chi legge a seguire senza perdersi.", "Short steps, one per line and in order, help the reader follow without getting lost."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "passo = \"Apri il programma\"\nprint(\"- \" + passo)",
        options: [
          { t: ["- Apri il programma", "- Apri il programma"], right: true, why: ["Il segno + unisce il testo \"- \" e il valore di passo.", "The + sign joins the text \"- \" and the value of passo."] },
          { t: ["Apri il programma", "Apri il programma"], right: false, why: ["Manca il trattino: \"- \" viene unito davanti al passo.", "The dash is missing: \"- \" is joined in front of the step."] },
          { t: ["- passo", "- passo"], right: false, why: ["passo senza virgolette è un nome: viene usato il suo valore, non la parola passo.", "passo without quotes is a name: its value is used, not the word passo."] }
        ],
        hint: ["Il + unisce due testi: \"- \" e il valore di passo.", "The + joins two texts: \"- \" and the value of passo."]
      },
      compose: {
        q: ["Componi la riga che mostra un passo con il trattino davanti.", "Build the line that shows a step with the dash in front."],
        pieces: ["print(", "\"- \"", "+", "passo", ")", "passi"],
        correct: ["print(", "\"- \"", "+", "passo", ")"],
        why: ["\"- \" + passo unisce il trattino e il testo del passo, e print lo mostra.", "\"- \" + passo joins the dash and the step text, and print shows it."],
        solution: "print(\"- \" + passo)"
      },
      write: {
        q: ["Scrivi il codice che crea la lista passi con \"Apri il programma\", \"Scrivi una cosa\" e \"Guarda la lista\", poi mostra ogni passo con il trattino davanti, usando un ciclo for.", "Write the code that creates the list passi with \"Apri il programma\", \"Scrivi una cosa\" and \"Guarda la lista\", then shows each step with the dash in front, using a for loop."],
        hint: ["Prima la lista passi. Poi for passo in passi: e sotto, indentata, print(\"- \" + passo).", "First the list passi. Then for passo in passi: and underneath, indented, print(\"- \" + passo)."],
        solution: "passi = [\"Apri il programma\", \"Scrivi una cosa\", \"Guarda la lista\"]\nfor passo in passi:\n    print(\"- \" + passo)",
        examples: ["passi = [\"Apri il programma\", \"Scrivi una cosa\", \"Guarda la lista\"]\nfor p in passi:\n    print(f\"- {p}\")", "passi = []\npassi.append(\"Apri il programma\")\npassi.append(\"Scrivi una cosa\")\npassi.append(\"Guarda la lista\")\nfor passo in passi:\n    print(\"- \" + passo)"],
        check: { env: { passi: ["Apri il programma", "Scrivi una cosa", "Guarda la lista"] }, output: ["- Apri il programma", "- Scrivi una cosa", "- Guarda la lista"], contains: "for\\s+\\w+\\s+in\\s+passi\\s*:" }
      }
    },
    {
      name: ["Le sezioni e i limiti", "Sections and limits"],
      explain: [
        ["Un README chiaro è diviso in sezioni: parti con un titolo proprio. Per esempio: Cosa fa, Come si usa, Limiti. Il titolo di una sezione si scrive con due segni #: ## Cosa fa.", "A clear README is divided into sections: parts with their own title. For example: Cosa fa, Come si usa, Limiti. A section title is written with two # signs: ## Cosa fa."],
        ["Nella sezione Limiti scrivi cosa il progetto non fa e cosa ancora non funziona. Dirlo chiaramente evita che chi legge si aspetti cose che non ci sono.", "In the Limiti section you write what the project does not do and what does not work yet. Saying it clearly stops the reader expecting things that are not there."],
        ["Le sezioni si possono salvare in una lista e mostrare con un ciclo: \"## \" + sezione mette i due segni # davanti a ogni titolo di sezione.", "The sections can be saved in a list and shown with a loop: \"## \" + sezione puts the two # signs in front of each section title."]
      ],
      code: "sezioni = [\"Cosa fa\", \"Come si usa\", \"Limiti\"]\nfor sezione in sezioni:\n    print(\"## \" + sezione)",
      sim: ["Guarda: il ciclo prende le sezioni una alla volta. Primo giro: sezione vale \"Cosa fa\" e viene mostrato ## Cosa fa. Poi ## Come si usa e ## Limiti.", "Watch: the loop takes the sections one at a time. First round: sezione is \"Cosa fa\" and ## Cosa fa is shown. Then ## Come si usa and ## Limiti."],
      simCode: "sezioni = [\"Cosa fa\", \"Limiti\"]\nfor sezione in sezioni:\n    print(\"## \" + sezione)",
      practice: {
        q: ["Che cosa va scritto nella sezione Limiti?", "What goes in the Limiti section?"],
        options: [["Solo cose belle", "Only nice things"], ["Cosa il progetto non fa e cosa ancora non funziona", "What the project does not do and what does not work yet"], ["Le password", "Passwords"]],
        correct: 1,
        why: ["Nei Limiti si dice chiaramente cosa il progetto non fa: così chi legge non si aspetta cose che non ci sono.", "In Limiti you clearly say what the project does not do: that way the reader does not expect things that are not there."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "sezione = \"Limiti\"\nprint(\"## \" + sezione)",
        options: [
          { t: ["## Limiti", "## Limiti"], right: true, why: ["Il + unisce \"## \" e il valore di sezione: ## Limiti.", "The + joins \"## \" and the value of sezione: ## Limiti."] },
          { t: ["# Limiti", "# Limiti"], right: false, why: ["I segni # sono due: \"## \" più il valore di sezione.", "There are two # signs: \"## \" plus the value of sezione."] },
          { t: ["Limiti", "Limiti"], right: false, why: ["Mancano i due segni #: vengono uniti davanti al titolo della sezione.", "The two # signs are missing: they are joined in front of the section title."] }
        ],
        hint: ["Conta i segni # nel testo tra virgolette.", "Count the # signs in the text in quotes."]
      },
      compose: {
        q: ["Componi la riga che mostra il titolo di una sezione.", "Build the line that shows a section title."],
        pieces: ["print(", "\"## \"", "+", "sezione", ")", "\"# \""],
        correct: ["print(", "\"## \"", "+", "sezione", ")"],
        why: ["Il titolo di una sezione ha due segni #: \"## \" + sezione.", "A section title has two # signs: \"## \" + sezione."],
        solution: "print(\"## \" + sezione)"
      },
      write: {
        q: ["Scrivi il codice che crea la lista sezioni con \"Cosa fa\", \"Come si usa\" e \"Limiti\", poi mostra ogni titolo di sezione con ## davanti, usando un ciclo for.", "Write the code that creates the list sezioni with \"Cosa fa\", \"Come si usa\" and \"Limiti\", then shows each section title with ## in front, using a for loop."],
        hint: ["Prima la lista sezioni. Poi for sezione in sezioni: e sotto, indentata, print(\"## \" + sezione).", "First the list sezioni. Then for sezione in sezioni: and underneath, indented, print(\"## \" + sezione)."],
        solution: "sezioni = [\"Cosa fa\", \"Come si usa\", \"Limiti\"]\nfor sezione in sezioni:\n    print(\"## \" + sezione)",
        examples: ["sezioni = [\"Cosa fa\", \"Come si usa\", \"Limiti\"]\nfor s in sezioni:\n    print(f\"## {s}\")", "sezioni = [\"Cosa fa\", \"Come si usa\", \"Limiti\"]\ni = 0\nwhile i < len(sezioni):\n    print(\"## \" + sezioni[i])\n    i = i + 1"],
        check: { env: { sezioni: ["Cosa fa", "Come si usa", "Limiti"] }, output: ["## Cosa fa", "## Come si usa", "## Limiti"] }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: mostra un piccolo README completo. Titolo: # Lista spesa. Descrizione: Aiuta a ricordare la lista della spesa. Poi la sezione ## Come si usa e i passi \"Apri il programma\" e \"Scrivi una cosa\", ognuno con il trattino davanti, usando una lista e un ciclo.", "Mini-project: show a small complete README. Title: # Lista spesa. Description: Aiuta a ricordare la lista della spesa. Then the section ## Come si usa and the steps \"Apri il programma\" and \"Scrivi una cosa\", each with the dash in front, using a list and a loop."],
    hint: ["Quattro print in ordine: titolo, descrizione, ## Come si usa. Poi la lista passi e il ciclo for con print(\"- \" + passo).", "Four prints in order: title, description, ## Come si usa. Then the list passi and the for loop with print(\"- \" + passo)."],
    solution: "print(\"# Lista spesa\")\nprint(\"Aiuta a ricordare la lista della spesa.\")\nprint(\"## Come si usa\")\npassi = [\"Apri il programma\", \"Scrivi una cosa\"]\nfor passo in passi:\n    print(\"- \" + passo)",
    examples: ["nome = \"Lista spesa\"\nprint(f\"# {nome}\")\nprint(\"Aiuta a ricordare la lista della spesa.\")\nprint(\"## Come si usa\")\npassi = [\"Apri il programma\", \"Scrivi una cosa\"]\nfor p in passi:\n    print(f\"- {p}\")", "print(\"# \" + \"Lista spesa\")\nprint(\"Aiuta a ricordare la lista della spesa.\")\nprint(\"## \" + \"Come si usa\")\npassi = []\npassi.append(\"Apri il programma\")\npassi.append(\"Scrivi una cosa\")\nfor passo in passi:\n    print(\"- \" + passo)"],
    check: { output: ["# Lista spesa", "Aiuta a ricordare la lista della spesa.", "## Come si usa", "- Apri il programma", "- Scrivi una cosa"], contains: "(?=[\\s\\S]*passi\\s*=)(?=[\\s\\S]*for\\s+\\w+\\s+in\\s+passi\\s*:)" }
  },
  test: [
    {
      type: "choice",
      q: ["A cosa serve il README?", "What is the README for?"],
      code: "# Lista spesa",
      options: [
        { t: ["A spiegare il progetto a chi lo legge", "To explain the project to whoever reads it"], right: true, why: ["Il README è il file che si legge per primo: dice cosa fa il progetto, come si usa e i limiti.", "The README is the file read first: it says what the project does, how to use it and the limits."] },
        { t: ["A far girare il programma", "To run the program"], right: false, why: ["Il programma gira con il codice Python. Il README è un testo che spiega, non esegue niente.", "The program runs with the Python code. The README is a text that explains, it runs nothing."] },
        { t: ["A nascondere il progetto", "To hide the project"], right: false, why: ["Il README fa il contrario: rende il progetto chiaro a chi lo legge.", "The README does the opposite: it makes the project clear to whoever reads it."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva nome = \"Segna punti\" e mostra il titolo con # e il nome.", "Write the code that saves nome = \"Segna punti\" and shows the title with # and the name."],
      solution: "nome = \"Segna punti\"\nprint(f\"# {nome}\")",
      check: { env: { nome: "Segna punti" }, output: ["# Segna punti"] }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "passi = [\"Apri il programma\", \"Scrivi una cosa\"]\nprint(len(passi))",
      options: [
        { t: ["2", "2"], right: true, why: ["len conta gli elementi della lista: qui i passi sono 2.", "len counts the items in the list: here there are 2 steps."] },
        { t: ["Apri il programma", "Apri il programma"], right: false, why: ["len non mostra i passi: conta quanti sono, cioè 2.", "len does not show the steps: it counts how many there are, that is 2."] },
        { t: ["0", "0"], right: false, why: ["La lista contiene 2 passi, quindi len(passi) vale 2.", "The list contains 2 steps, so len(passi) is 2."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista sezioni con \"Cosa fa\" e \"Limiti\", poi mostra ogni titolo con ## davanti, usando un ciclo for.", "Write the code that creates the list sezioni with \"Cosa fa\" and \"Limiti\", then shows each title with ## in front, using a for loop."],
      solution: "sezioni = [\"Cosa fa\", \"Limiti\"]\nfor sezione in sezioni:\n    print(\"## \" + sezione)",
      check: { env: { sezioni: ["Cosa fa", "Limiti"] }, output: ["## Cosa fa", "## Limiti"], contains: "for\\s+\\w+\\s+in\\s+sezioni\\s*:" }
    },
    {
      type: "choice",
      q: ["Nel README manca la sezione Limiti. Che problema può dare?", "The README has no Limiti section. What problem can that cause?"],
      code: "## Cosa fa",
      options: [
        { t: ["Chi legge può aspettarsi cose che il progetto non fa", "The reader may expect things the project does not do"], right: true, why: ["Senza i limiti scritti, chi legge può aspettarsi cose che non ci sono.", "Without the limits written down, the reader may expect things that are not there."] },
        { t: ["Il codice smette di funzionare", "The code stops working"], right: false, why: ["Il codice funziona lo stesso: il problema è solo per chi legge.", "The code still works: the problem is only for the reader."] },
        { t: ["Il titolo sparisce", "The title disappears"], right: false, why: ["Il titolo resta: manca solo la parte che dice cosa il progetto non fa.", "The title stays: only the part saying what the project does not do is missing."] }
      ]
    }
  ]
},
{
  n: 42,
  level: 6,
  title: ["GitHub: repository, commit e pubblicazione", "GitHub: repository, commits and publishing"],
  objective: ["Capire cos'è un repository, cos'è un commit e cosa significa pubblicare su GitHub, senza creare nessun account vero.", "Understand what a repository is, what a commit is and what publishing on GitHub means, without creating any real account."],
  guide: [
    ["Git è un programma che ricorda le versioni dei file di un progetto.", "Git is a program that remembers the versions of a project's files."],
    ["Un repository è la cartella del progetto insieme alla storia delle sue versioni.", "A repository is the project folder together with the history of its versions."],
    ["Un commit è il salvataggio di una versione, con un messaggio breve che dice cosa è cambiato.", "A commit is the saving of one version, with a short message saying what changed."],
    ["GitHub è un sito che ospita copie dei repository online. Qui si impara come funziona: nessun account vero serve.", "GitHub is a website that hosts copies of repositories online. Here you learn how it works: no real account is needed."]
  ],
  topics: [
    {
      name: ["Il repository e i suoi file", "The repository and its files"],
      explain: [
        ["Un repository è la cartella di un progetto insieme alla storia delle sue versioni. Repository è una parola inglese: vuol dire deposito, il posto dove si tengono le cose. Spesso si dice in breve repo.", "A repository is a project's folder together with the history of its versions. Repository is an English word: it means a store, the place where things are kept. It is often shortened to repo."],
        ["Dentro il repository ci sono i file del progetto. Un file è un documento salvato con un nome, per esempio main.py oppure README.md. La parte dopo il punto dice il tipo di file: .py è codice Python, .md è testo con titoli come nel README.", "Inside the repository are the project files. A file is a document saved with a name, for example main.py or README.md. The part after the dot says the file type: .py is Python code, .md is text with titles like in the README."],
        ["I nomi dei file si possono salvare in una lista di testi e mostrare uno alla volta con un ciclo for.", "File names can be saved in a list of texts and shown one at a time with a for loop."]
      ],
      code: "file = [\"main.py\", \"README.md\"]\nfor nome_file in file:\n    print(nome_file)",
      sim: ["Guarda: il ciclo prende i nomi dei file uno alla volta. Primo giro: nome_file vale \"main.py\" e viene mostrato. Secondo giro: nome_file vale \"README.md\" e viene mostrato.", "Watch: the loop takes the file names one at a time. First round: nome_file is \"main.py\" and it is shown. Second round: nome_file is \"README.md\" and it is shown."],
      simCode: "file = [\"main.py\", \"README.md\", \"dati.txt\"]\nfor nome_file in file:\n    print(nome_file)",
      practice: {
        q: ["Cos'è un repository?", "What is a repository?"],
        options: [["La cartella del progetto con la storia delle sue versioni", "The project folder with the history of its versions"], ["Un errore di Python", "A Python error"], ["Una password", "A password"]],
        correct: 0,
        why: ["Il repository è la cartella del progetto insieme alla storia delle versioni dei suoi file.", "The repository is the project folder together with the history of the versions of its files."]
      },
      choice: {
        q: ["Nel file main.py, cosa dice la parte .py?", "In the file main.py, what does the .py part say?"],
        code: "main.py",
        options: [
          { t: ["Che è un file di codice Python", "That it is a Python code file"], right: true, why: ["La parte dopo il punto dice il tipo di file: .py è codice Python.", "The part after the dot says the file type: .py is Python code."] },
          { t: ["Che è un file segreto", "That it is a secret file"], right: false, why: [".py dice solo il tipo di file: codice Python. Non dice niente sul segreto.", ".py only says the file type: Python code. It says nothing about secrets."] },
          { t: ["Che il file è vuoto", "That the file is empty"], right: false, why: ["Il nome non dice se il file è vuoto: .py dice solo che è codice Python.", "The name does not say whether the file is empty: .py only says it is Python code."] }
        ],
        hint: ["La parte dopo il punto dice il tipo di file.", "The part after the dot says the file type."]
      },
      compose: {
        q: ["Componi la riga che crea la lista dei file del repository.", "Build the line that creates the list of the repository's files."],
        pieces: ["file", "=", "[\"main.py\", \"README.md\"]", "print"],
        correct: ["file", "=", "[\"main.py\", \"README.md\"]"],
        why: ["A sinistra il nome file, poi =, poi la lista con i nomi dei file tra virgolette.", "On the left the name file, then =, then the list with the file names in quotes."],
        solution: "file = [\"main.py\", \"README.md\"]"
      },
      write: {
        q: ["Scrivi il codice che crea la lista file con \"main.py\" e \"README.md\", poi mostra i nomi uno alla volta con un ciclo for.", "Write the code that creates the list file with \"main.py\" and \"README.md\", then shows the names one at a time with a for loop."],
        hint: ["Prima la lista file. Poi for nome_file in file: e sotto, indentata, print(nome_file).", "First the list file. Then for nome_file in file: and underneath, indented, print(nome_file)."],
        solution: "file = [\"main.py\", \"README.md\"]\nfor nome_file in file:\n    print(nome_file)",
        examples: ["file = [\"main.py\", \"README.md\"]\nfor f in file:\n    print(f)", "file = []\nfile.append(\"main.py\")\nfile.append(\"README.md\")\nprint(file[0])\nprint(file[1])"],
        check: { env: { file: ["main.py", "README.md"] }, output: ["main.py", "README.md"] }
      }
    },
    {
      name: ["Il commit: salvare una versione", "The commit: saving a version"],
      explain: [
        ["Quando il progetto cambia, puoi salvare una nuova versione. Questo salvataggio si chiama commit. Commit è una parola inglese che qui significa: registro questa versione.", "When the project changes, you can save a new version. This saving is called a commit. Commit is an English word that here means: I record this version."],
        ["Ogni commit ha un messaggio breve che dice cosa è cambiato, per esempio «Aggiunta la lista della spesa». Così, dopo, si capisce la storia del progetto.", "Each commit has a short message saying what changed, for example \"Aggiunta la lista della spesa\". That way, later, the project's history is clear."],
        ["I messaggi dei commit si possono salvare in una lista. Con append aggiungi un nuovo messaggio in fondo alla lista, come un nuovo commit. Con len conti quanti commit ci sono.", "Commit messages can be saved in a list. With append you add a new message at the end of the list, like a new commit. With len you count how many commits there are."]
      ],
      code: "commit = [\"Primo salvataggio\"]\ncommit.append(\"Aggiunta la lista\")\nprint(len(commit))",
      sim: ["Guarda: la lista commit parte con un messaggio. append aggiunge un secondo messaggio in fondo. Ora gli elementi sono 2, quindi print(len(commit)) mostra 2.", "Watch: the list commit starts with one message. append adds a second message at the end. Now there are 2 items, so print(len(commit)) shows 2."],
      simCode: "commit = [\"Primo salvataggio\", \"Aggiunto il titolo\"]\ncommit.append(\"Corretto un errore\")\nprint(len(commit))",
      practice: {
        q: ["Cos'è un commit?", "What is a commit?"],
        options: [["Il salvataggio di una versione, con un messaggio", "The saving of one version, with a message"], ["La cancellazione del progetto", "Deleting the project"], ["Un tipo di file", "A type of file"]],
        correct: 0,
        why: ["Il commit salva una versione del progetto, con un messaggio breve che dice cosa è cambiato.", "The commit saves one version of the project, with a short message saying what changed."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "commit = [\"Primo salvataggio\"]\ncommit.append(\"Aggiunta la lista\")\nprint(commit[-1])",
        options: [
          { t: ["Aggiunta la lista", "Aggiunta la lista"], right: true, why: ["commit[-1] è l'ultimo elemento della lista: il messaggio appena aggiunto con append.", "commit[-1] is the last item in the list: the message just added with append."] },
          { t: ["Primo salvataggio", "Primo salvataggio"], right: false, why: ["Primo salvataggio è il primo elemento. commit[-1] prende l'ultimo.", "Primo salvataggio is the first item. commit[-1] takes the last one."] },
          { t: ["2", "2"], right: false, why: ["2 sarebbe il conteggio con len. Qui viene mostrato l'ultimo messaggio.", "2 would be the count with len. Here the last message is shown."] }
        ],
        hint: ["append aggiunge in fondo, e [-1] prende l'ultimo elemento.", "append adds at the end, and [-1] takes the last item."]
      },
      compose: {
        q: ["Componi la riga che aggiunge un nuovo commit con messaggio «Aggiunto il README».", "Build the line that adds a new commit with the message \"Aggiunto il README\"."],
        pieces: ["commit", ".append(", "\"Aggiunto il README\"", ")", "print"],
        correct: ["commit", ".append(", "\"Aggiunto il README\"", ")"],
        why: ["commit.append(...) aggiunge il nuovo messaggio in fondo alla lista dei commit.", "commit.append(...) adds the new message at the end of the commit list."],
        solution: "commit.append(\"Aggiunto il README\")"
      },
      write: {
        q: ["Scrivi il codice che crea la lista commit con \"Primo salvataggio\", aggiunge con append il messaggio \"Aggiunta la lista\", poi mostra quanti commit ci sono con len.", "Write the code that creates the list commit with \"Primo salvataggio\", adds the message \"Aggiunta la lista\" with append, then shows how many commits there are with len."],
        hint: ["Tre righe: commit = [\"Primo salvataggio\"], commit.append(\"Aggiunta la lista\"), print(len(commit)).", "Three lines: commit = [\"Primo salvataggio\"], commit.append(\"Aggiunta la lista\"), print(len(commit))."],
        solution: "commit = [\"Primo salvataggio\"]\ncommit.append(\"Aggiunta la lista\")\nprint(len(commit))",
        examples: ["commit = []\ncommit.append(\"Primo salvataggio\")\ncommit.append(\"Aggiunta la lista\")\nprint(len(commit))", "commit = [\"Primo salvataggio\", \"Aggiunta la lista\"]\nprint(len(commit))"],
        check: { env: { commit: ["Primo salvataggio", "Aggiunta la lista"] }, output: ["2"] }
      }
    },
    {
      name: ["Pubblicare su GitHub: pubblico o privato", "Publishing on GitHub: public or private"],
      explain: [
        ["GitHub è un sito internet che ospita copie dei repository. Pubblicare significa mettere una copia del repository su GitHub, così sta online e non solo sul tuo computer.", "GitHub is a website that hosts copies of repositories. Publishing means putting a copy of the repository on GitHub, so it is online and not only on your computer."],
        ["Un repository su GitHub può essere pubblico o privato. Pubblico significa che chiunque può vederlo. Privato significa che lo vedi solo tu e le persone che scegli tu.", "A repository on GitHub can be public or private. Public means anyone can see it. Private means only you and the people you choose can see it."],
        ["In questa app non si crea nessun account e non si pubblica niente davvero: si prova solo l'idea con Python. La scelta pubblico o privato si può salvare in un dizionario e controllare con if.", "In this app no account is created and nothing is really published: you only try the idea with Python. The public or private choice can be saved in a dictionary and checked with if."]
      ],
      code: "repo = {\"nome\": \"lista-spesa\", \"visibilita\": \"privata\"}\nif repo[\"visibilita\"] == \"pubblica\":\n    print(\"Tutti possono vederlo\")\nelse:\n    print(\"Lo vedi solo tu\")",
      sim: ["Guarda: la visibilità è \"privata\", quindi il confronto con \"pubblica\" è falso. Python salta il blocco dell'if ed esegue l'else: mostra Lo vedi solo tu.", "Watch: the visibility is \"privata\", so the comparison with \"pubblica\" is false. Python skips the if block and runs the else: it shows Lo vedi solo tu."],
      simCode: "repo = {\"nome\": \"segna-punti\", \"visibilita\": \"pubblica\"}\nif repo[\"visibilita\"] == \"pubblica\":\n    print(\"Tutti possono vederlo\")\nelse:\n    print(\"Lo vedi solo tu\")",
      practice: {
        q: ["Cosa significa repository privato?", "What does a private repository mean?"],
        options: [["Lo vedono tutti", "Everyone can see it"], ["Lo vedi solo tu e chi scegli tu", "Only you and who you choose can see it"], ["È rotto", "It is broken"]],
        correct: 1,
        why: ["Privato significa che il repository lo vedi solo tu e le persone che scegli tu.", "Private means only you and the people you choose can see the repository."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "visibilita = \"pubblica\"\nif visibilita == \"pubblica\":\n    print(\"Tutti possono vederlo\")\nelse:\n    print(\"Lo vedi solo tu\")",
        options: [
          { t: ["Tutti possono vederlo", "Tutti possono vederlo"], right: true, why: ["Il confronto è vero: viene eseguito il blocco dell'if.", "The comparison is true: the if block runs."] },
          { t: ["Lo vedi solo tu", "Lo vedi solo tu"], right: false, why: ["Quella riga è nell'else: viene eseguita solo se il confronto è falso, ma qui è vero.", "That line is in the else: it runs only if the comparison is false, but here it is true."] },
          { t: ["pubblica", "pubblica"], right: false, why: ["print mostra il messaggio del blocco eseguito, non il valore di visibilita.", "print shows the message of the block that runs, not the value of visibilita."] }
        ],
        hint: ["visibilita vale \"pubblica\": il confronto è vero o falso?", "visibilita is \"pubblica\": is the comparison true or false?"]
      },
      compose: {
        q: ["Componi la riga dell'if che controlla se la visibilità è pubblica.", "Build the if line that checks whether the visibility is public."],
        pieces: ["if", "repo[\"visibilita\"]", "==", "\"pubblica\"", ":", "="],
        correct: ["if", "repo[\"visibilita\"]", "==", "\"pubblica\"", ":"],
        why: ["Per fare la domanda «è uguale?» serve il doppio uguale ==, e alla fine i due punti.", "To ask \"is it equal?\" you need the double equals ==, and the colon at the end."],
        solution: "if repo[\"visibilita\"] == \"pubblica\":"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario repo con \"nome\" = \"lista-spesa\" e \"visibilita\" = \"privata\". Poi: se la visibilità è \"pubblica\" mostra Tutti possono vederlo, altrimenti mostra Lo vedi solo tu.", "Write the code that creates the dictionary repo with \"nome\" = \"lista-spesa\" and \"visibilita\" = \"privata\". Then: if the visibility is \"pubblica\" show Tutti possono vederlo, otherwise show Lo vedi solo tu."],
        hint: ["Prima il dizionario repo. Poi if repo[\"visibilita\"] == \"pubblica\": con print indentata, else: con print indentata.", "First the dictionary repo. Then if repo[\"visibilita\"] == \"pubblica\": with indented print, else: with indented print."],
        solution: "repo = {\"nome\": \"lista-spesa\", \"visibilita\": \"privata\"}\nif repo[\"visibilita\"] == \"pubblica\":\n    print(\"Tutti possono vederlo\")\nelse:\n    print(\"Lo vedi solo tu\")",
        examples: ["repo = {\"visibilita\": \"privata\", \"nome\": \"lista-spesa\"}\nif repo[\"visibilita\"] == \"privata\":\n    print(\"Lo vedi solo tu\")\nelse:\n    print(\"Tutti possono vederlo\")", "repo = {}\nrepo[\"nome\"] = \"lista-spesa\"\nrepo[\"visibilita\"] = \"privata\"\nif repo[\"visibilita\"] == \"privata\":\n    print(\"Lo vedi solo tu\")\nelse:\n    print(\"Tutti possono vederlo\")"],
        check: { output: ["Lo vedi solo tu"], contains: "(?=[\\s\\S]*repo\\s*=\\s*\\{)(?=[\\s\\S]*\"nome\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"lista-spesa\")(?=[\\s\\S]*\"visibilita\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"privata\")(?=[\\s\\S]*\\bif\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea il dizionario repo con \"nome\" = \"lista-spesa\" e \"visibilita\" = \"privata\", la lista file con \"main.py\" e \"README.md\" e la lista commit con \"Primo salvataggio\". Poi mostra il nome del repo, quanti file ci sono e quanti commit ci sono.", "Mini-project: create the dictionary repo with \"nome\" = \"lista-spesa\" and \"visibilita\" = \"privata\", the list file with \"main.py\" and \"README.md\" and the list commit with \"Primo salvataggio\". Then show the repo name, how many files there are and how many commits there are."],
    hint: ["Tre righe per creare repo, file e commit. Poi print(repo[\"nome\"]), print(len(file)), print(len(commit)).", "Three lines to create repo, file and commit. Then print(repo[\"nome\"]), print(len(file)), print(len(commit))."],
    solution: "repo = {\"nome\": \"lista-spesa\", \"visibilita\": \"privata\"}\nfile = [\"main.py\", \"README.md\"]\ncommit = [\"Primo salvataggio\"]\nprint(repo[\"nome\"])\nprint(len(file))\nprint(len(commit))",
    examples: ["repo = {\"visibilita\": \"privata\", \"nome\": \"lista-spesa\"}\nfile = [\"main.py\", \"README.md\"]\ncommit = [\"Primo salvataggio\"]\nprint(repo[\"nome\"])\nprint(len(file))\nprint(len(commit))", "file = []\nfile.append(\"main.py\")\nfile.append(\"README.md\")\ncommit = []\ncommit.append(\"Primo salvataggio\")\nrepo = {}\nrepo[\"nome\"] = \"lista-spesa\"\nrepo[\"visibilita\"] = \"privata\"\nprint(repo[\"nome\"])\nprint(len(file))\nprint(len(commit))"],
    check: { output: ["lista-spesa", "2", "1"], contains: "(?=[\\s\\S]*repo\\s*=\\s*\\{)(?=[\\s\\S]*\"visibilita\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"privata\")(?=[\\s\\S]*file\\s*=)(?=[\\s\\S]*commit\\s*=)" }
  },
  test: [
    {
      type: "choice",
      q: ["A cosa serve Git?", "What is Git for?"],
      code: "# Git e le versioni",
      options: [
        { t: ["A ricordare le versioni dei file di un progetto", "To remember the versions of a project's files"], right: true, why: ["Git ricorda le versioni dei file: ogni commit salva una versione con un messaggio.", "Git remembers the versions of the files: each commit saves one version with a message."] },
        { t: ["A scrivere codice al posto tuo", "To write code instead of you"], right: false, why: ["Git non scrive codice: ricorda solo le versioni dei file.", "Git does not write code: it only remembers the versions of the files."] },
        { t: ["A comprare computer", "To buy computers"], right: false, why: ["Git non compra niente: è un programma che ricorda le versioni dei file.", "Git buys nothing: it is a program that remembers the versions of the files."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista commit con \"Primo salvataggio\" e \"Aggiunto il README\", poi mostra l'ultimo messaggio con commit[-1].", "Write the code that creates the list commit with \"Primo salvataggio\" and \"Aggiunto il README\", then shows the last message with commit[-1]."],
      solution: "commit = [\"Primo salvataggio\", \"Aggiunto il README\"]\nprint(commit[-1])",
      check: { env: { commit: ["Primo salvataggio", "Aggiunto il README"] }, output: ["Aggiunto il README"] }
    },
    {
      type: "choice",
      q: ["Un repository è pubblico. Chi può vederlo?", "A repository is public. Who can see it?"],
      code: "visibilita = \"pubblica\"",
      options: [
        { t: ["Chiunque", "Anyone"], right: true, why: ["Pubblico significa che chiunque può vedere il repository.", "Public means anyone can see the repository."] },
        { t: ["Solo tu", "Only you"], right: false, why: ["Solo tu è il caso del repository privato. Pubblico vuol dire chiunque.", "Only you is the private repository case. Public means anyone."] },
        { t: ["Nessuno", "Nobody"], right: false, why: ["Pubblico non vuol dire nascosto: vuol dire visibile a chiunque.", "Public does not mean hidden: it means visible to anyone."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista file con \"main.py\" e \"README.md\", poi mostra quanti file ci sono con len.", "Write the code that creates the list file with \"main.py\" and \"README.md\", then shows how many files there are with len."],
      solution: "file = [\"main.py\", \"README.md\"]\nprint(len(file))",
      check: { env: { file: ["main.py", "README.md"] }, output: ["2"] }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "commit = [\"Primo salvataggio\"]\ncommit.append(\"Corretto un errore\")\nprint(len(commit))",
      options: [
        { t: ["2", "2"], right: true, why: ["La lista parte con un messaggio e append ne aggiunge un secondo: len vale 2.", "The list starts with one message and append adds a second one: len is 2."] },
        { t: ["1", "1"], right: false, why: ["append aggiunge un elemento: gli elementi diventano 2, non restano 1.", "append adds an item: the items become 2, they do not stay 1."] },
        { t: ["Corretto un errore", "Corretto un errore"], right: false, why: ["print mostra len(commit), cioè il conteggio: 2. Non mostra il messaggio.", "print shows len(commit), that is the count: 2. It does not show the message."] }
      ]
    }
  ]
},
{
  n: 43,
  level: 6,
  title: ["Test e prove reali", "Tests and real checks"],
  objective: ["Imparare a provare un programma: caso giusto, caso sbagliato e prova ripetuta dopo la ricarica.", "Learn to test a program: the right case, the wrong case and the check repeated after reloading."],
  guide: [
    ["Un test è una prova: dai un valore al programma e controlli se il risultato è quello atteso.", "A test is a check: you give the program a value and check whether the result is the expected one."],
    ["Prova sempre tre casi: un caso giusto, un caso sbagliato e i valori al limite.", "Always test three cases: a right case, a wrong case and the values at the limit."],
    ["Dopo una modifica, ripeti le prove: anche ricaricando la pagina, come farebbe l'utente.", "After a change, repeat the checks: also by reloading the page, as the user would."],
    ["Una prova vera si fa sul programma vero, non solo immaginando il risultato.", "A real check is done on the real program, not just by imagining the result."]
  ],
  topics: [
    {
      name: ["Il caso giusto: risultato atteso", "The right case: expected result"],
      explain: [
        ["Un test è una prova con un risultato atteso: prima decidi cosa deve uscire, poi fai girare il programma e confronti. Atteso significa: il risultato che ti aspetti se tutto funziona.", "A test is a check with an expected result: first you decide what must come out, then you run the program and compare. Expected means: the result you expect if everything works."],
        ["Il caso giusto è il caso normale: valori normali, come quelli che l'utente userà davvero. Per esempio due voti normali e la loro media.", "The right case is the normal case: normal values, like the ones the user will really use. For example two normal grades and their average."],
        ["Il confronto si fa con ==: se il risultato è uguale a quello atteso, il test passa. Passare un test significa che la prova è riuscita.", "The comparison is done with ==: if the result equals the expected one, the test passes. Passing a test means the check succeeded."]
      ],
      code: "voti = [6, 8]\nmedia = (voti[0] + voti[1]) / 2\nif media == 7:\n    print(\"Test passato\")\nelse:\n    print(\"Da correggere\")",
      sim: ["Guarda: i voti sono 6 e 8, la media è 7. Il risultato atteso è 7, il confronto media == 7 è vero: viene mostrato Test passato.", "Watch: the grades are 6 and 8, the average is 7. The expected result is 7, the comparison media == 7 is true: Test passato is shown."],
      simCode: "totale = 4 + 5\nif totale == 9:\n    print(\"Test passato\")\nelse:\n    print(\"Da correggere\")",
      practice: {
        q: ["Cos'è il risultato atteso di un test?", "What is the expected result of a test?"],
        options: [["Il risultato che ti aspetti se tutto funziona", "The result you expect if everything works"], ["Un numero a caso", "A random number"], ["Il primo numero della lista", "The first number in the list"]],
        correct: 0,
        why: ["Prima decidi cosa deve uscire, poi fai girare il programma e confronti con il risultato atteso.", "First you decide what must come out, then you run the program and compare with the expected result."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "totale = 4 + 5\nif totale == 10:\n    print(\"Test passato\")\nelse:\n    print(\"Da correggere\")",
        options: [
          { t: ["Da correggere", "Da correggere"], right: true, why: ["4 + 5 fa 9, non 10: il confronto è falso e viene eseguito l'else. Il test ha trovato un problema.", "4 + 5 makes 9, not 10: the comparison is false and the else runs. The test found a problem."] },
          { t: ["Test passato", "Test passato"], right: false, why: ["Il totale è 9 e il risultato atteso scritto è 10: non sono uguali.", "The total is 9 and the written expected result is 10: they are not equal."] },
          { t: ["9", "9"], right: false, why: ["print mostra il messaggio del blocco eseguito, non il valore di totale.", "print shows the message of the block that runs, not the value of totale."] }
        ],
        hint: ["Quanto fa 4 + 5? È uguale a 10?", "How much is 4 + 5? Is it equal to 10?"]
      },
      compose: {
        q: ["Componi la riga dell'if che controlla se la media è uguale a 7.", "Build the if line that checks whether the average equals 7."],
        pieces: ["if", "media", "==", "7", ":", "="],
        correct: ["if", "media", "==", "7", ":"],
        why: ["Per confrontare serve il doppio uguale ==, e alla fine i due punti.", "To compare you need the double equals ==, and the colon at the end."],
        solution: "if media == 7:"
      },
      write: {
        q: ["Scrivi il codice che salva voti = [6, 8], calcola media come (voti[0] + voti[1]) / 2, poi: se media == 7 mostra Test passato, altrimenti mostra Da correggere.", "Write the code that saves voti = [6, 8], calculates media as (voti[0] + voti[1]) / 2, then: if media == 7 shows Test passato, otherwise shows Da correggere."],
        hint: ["Tre parti: la lista voti, il calcolo della media, poi if media == 7: con print indentata ed else: con print indentata.", "Three parts: the list voti, the average calculation, then if media == 7: with indented print and else: with indented print."],
        solution: "voti = [6, 8]\nmedia = (voti[0] + voti[1]) / 2\nif media == 7:\n    print(\"Test passato\")\nelse:\n    print(\"Da correggere\")",
        examples: ["voti = [6, 8]\nmedia = (6 + 8) / 2\nif media == 7:\n    print(\"Test passato\")\nelse:\n    print(\"Da correggere\")", "voti = [6, 8]\ntotale = voti[0] + voti[1]\nmedia = totale / 2\nif media == 7:\n    print(\"Test passato\")\nelse:\n    print(\"Da correggere\")"],
        check: { env: { voti: [6, 8], media: 7 }, output: ["Test passato"], contains: "media\\s*==\\s*7|7\\s*==\\s*media" }
      }
    },
    {
      name: ["Il caso sbagliato e i valori al limite", "The wrong case and limit values"],
      explain: [
        ["Il caso sbagliato è quando l'utente scrive un valore che non va bene: per esempio un'età negativa, come -5. Il programma deve accorgersene e rispondere con un messaggio chiaro, non rompersi.", "The wrong case is when the user writes a value that is not good: for example a negative age, like -5. The program must notice and answer with a clear message, not break."],
        ["I valori al limite sono i valori proprio sul confine: per esempio 0, oppure il voto 6 che è il primo voto sufficiente. Spesso gli errori stanno proprio lì.", "Limit values are the values right on the border: for example 0, or the grade 6 which is the first passing grade. Errors are often right there."],
        ["Per controllare un valore si usa if: se eta < 0, il valore non è valido. Valido significa: va bene, si può usare.", "To check a value you use if: if eta < 0, the value is not valid. Valid means: it is fine, it can be used."]
      ],
      code: "eta = -5\nif eta < 0:\n    print(\"Valore non valido\")\nelse:\n    print(\"Valore valido\")",
      sim: ["Guarda: eta vale -5, quindi eta < 0 è vero. Viene mostrato Valore non valido: il programma si è accorto del caso sbagliato.", "Watch: eta is -5, so eta < 0 is true. Valore non valido is shown: the program noticed the wrong case."],
      simCode: "eta = 30\nif eta < 0:\n    print(\"Valore non valido\")\nelse:\n    print(\"Valore valido\")",
      practice: {
        q: ["Perché provare anche il caso sbagliato?", "Why test the wrong case too?"],
        options: [["Per vedere se il programma risponde bene anche con valori che non vanno bene", "To see if the program answers well also with values that are not good"], ["Per rompere il computer", "To break the computer"], ["Non serve", "It is not needed"]],
        correct: 0,
        why: ["L'utente può scrivere valori sbagliati: il programma deve accorgersene e rispondere con un messaggio chiaro.", "The user can write wrong values: the program must notice and answer with a clear message."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "voto = 6\nif voto >= 6:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")",
        options: [
          { t: ["Promosso", "Promosso"], right: true, why: ["Il voto 6 è il valore al limite: >= significa maggiore o uguale, quindi 6 va bene.", "The grade 6 is the limit value: >= means greater than or equal, so 6 is fine."] },
          { t: ["Da riprovare", "Da riprovare"], right: false, why: ["Con >= anche il 6 passa: è maggiore o uguale a 6.", "With >= the 6 passes too: it is greater than or equal to 6."] },
          { t: ["6", "6"], right: false, why: ["print mostra il messaggio del blocco eseguito, non il voto.", "print shows the message of the block that runs, not the grade."] }
        ],
        hint: [">= significa maggiore o uguale: il 6 è uguale a 6.", ">= means greater than or equal: 6 equals 6."]
      },
      compose: {
        q: ["Componi la riga dell'if che controlla se l'età è negativa.", "Build the if line that checks whether the age is negative."],
        pieces: ["if", "eta", "<", "0", ":", ">"],
        correct: ["if", "eta", "<", "0", ":"],
        why: ["eta < 0 chiede: l'età è più piccola di 0? Se sì, il valore non è valido.", "eta < 0 asks: is the age smaller than 0? If yes, the value is not valid."],
        solution: "if eta < 0:"
      },
      write: {
        q: ["Scrivi il codice che salva eta = -5, poi: se eta < 0 mostra Valore non valido, altrimenti mostra Valore valido.", "Write the code that saves eta = -5, then: if eta < 0 shows Valore non valido, otherwise shows Valore valido."],
        hint: ["eta = -5, poi if eta < 0: con print indentata, else: con print indentata.", "eta = -5, then if eta < 0: with indented print, else: with indented print."],
        solution: "eta = -5\nif eta < 0:\n    print(\"Valore non valido\")\nelse:\n    print(\"Valore valido\")",
        examples: ["eta = -5\nif eta >= 0:\n    print(\"Valore valido\")\nelse:\n    print(\"Valore non valido\")", "eta = 0 - 5\nif eta < 0:\n    print(\"Valore non valido\")\nelse:\n    print(\"Valore valido\")"],
        check: { env: { eta: -5 }, output: ["Valore non valido"], contains: "if\\s+eta\\s*(<\\s*0|>=\\s*0)\\s*:" }
      }
    },
    {
      name: ["Ripetere le prove: anche dopo la ricarica", "Repeating the checks: also after reloading"],
      explain: [
        ["Dopo ogni modifica, le prove vanno ripetute: una correzione può rompere una cosa che prima funzionava. Ripetere le prove dopo una modifica si chiama anche prova di regressione: regressione significa tornare indietro, peggiorare.", "After every change, the checks must be repeated: a fix can break something that worked before. Repeating checks after a change is also called a regression test: regression means going backwards, getting worse."],
        ["Prova anche ricaricando la pagina: ricaricare significa far ripartire la pagina da capo, come quando chiudi e riapri. Se i dati devono restare, controlla che dopo la ricarica ci siano ancora.", "Also test by reloading the page: reloading means starting the page again from scratch, like when you close and reopen. If the data must stay, check that after reloading it is still there."],
        ["Più prove insieme si possono fare con un ciclo: una lista di casi, e un contatore che conta quante prove passano. Il contatore parte da 0 e cresce di 1 a ogni prova riuscita.", "Several checks together can be done with a loop: a list of cases, and a counter that counts how many checks pass. The counter starts at 0 and grows by 1 at each successful check."]
      ],
      code: "casi = [6, 8, 10]\npassate = 0\nfor voto in casi:\n    if voto >= 6:\n        passate = passate + 1\nprint(passate)",
      sim: ["Guarda: i casi sono 6, 8 e 10. Tutti sono maggiori o uguali a 6, quindi il contatore passate cresce tre volte: 1, 2, 3. Alla fine viene mostrato 3.", "Watch: the cases are 6, 8 and 10. All are greater than or equal to 6, so the counter passate grows three times: 1, 2, 3. At the end 3 is shown."],
      simCode: "casi = [4, 6, 8]\npassate = 0\nfor voto in casi:\n    if voto >= 6:\n        passate = passate + 1\nprint(passate)",
      practice: {
        q: ["Dopo una modifica al programma, cosa bisogna fare?", "After a change to the program, what must you do?"],
        options: [["Ripetere le prove, anche ricaricando la pagina", "Repeat the checks, also by reloading the page"], ["Non provare più niente", "Not test anything anymore"], ["Cancellare il README", "Delete the README"]],
        correct: 0,
        why: ["Una correzione può rompere una cosa che funzionava: le prove vanno ripetute, anche dopo la ricarica.", "A fix can break something that worked: the checks must be repeated, also after reloading."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "casi = [4, 6, 8]\npassate = 0\nfor voto in casi:\n    if voto >= 6:\n        passate = passate + 1\nprint(passate)",
        options: [
          { t: ["2", "2"], right: true, why: ["Il 4 non passa, il 6 e l'8 passano: il contatore arriva a 2.", "The 4 does not pass, the 6 and the 8 pass: the counter reaches 2."] },
          { t: ["3", "3"], right: false, why: ["I casi sono 3, ma il 4 è sotto il 6: le prove passate sono 2.", "There are 3 cases, but the 4 is below 6: the passed checks are 2."] },
          { t: ["1", "1"], right: false, why: ["Passano due casi, il 6 e l'8: il contatore cresce due volte.", "Two cases pass, the 6 and the 8: the counter grows twice."] }
        ],
        hint: ["Conta quanti casi sono maggiori o uguali a 6.", "Count how many cases are greater than or equal to 6."]
      },
      compose: {
        q: ["Componi la riga che fa crescere il contatore di 1.", "Build the line that makes the counter grow by 1."],
        pieces: ["passate", "=", "passate", "+", "1", "-"],
        correct: ["passate", "=", "passate", "+", "1"],
        why: ["A destra si calcola passate + 1, poi il risultato viene salvato di nuovo con il nome passate.", "On the right passate + 1 is calculated, then the result is saved again with the name passate."],
        solution: "passate = passate + 1"
      },
      write: {
        q: ["Scrivi il codice che crea la lista casi con 6, 8 e 10, il contatore passate = 0, poi con un ciclo for conta quanti voti sono maggiori o uguali a 6 e alla fine mostra passate.", "Write the code that creates the list casi with 6, 8 and 10, the counter passate = 0, then with a for loop counts how many grades are greater than or equal to 6 and at the end shows passate."],
        hint: ["casi = [6, 8, 10], passate = 0, for voto in casi:, sotto if voto >= 6: e sotto ancora, più indentata, passate = passate + 1. Alla fine print(passate) senza indentazione.", "casi = [6, 8, 10], passate = 0, for voto in casi:, underneath if voto >= 6: and underneath that, more indented, passate = passate + 1. At the end print(passate) without indentation."],
        solution: "casi = [6, 8, 10]\npassate = 0\nfor voto in casi:\n    if voto >= 6:\n        passate = passate + 1\nprint(passate)",
        examples: ["casi = [6, 8, 10]\npassate = 0\nfor v in casi:\n    if v >= 6:\n        passate += 1\nprint(passate)", "casi = [6, 8, 10]\npassate = 0\ni = 0\nwhile i < len(casi):\n    if casi[i] >= 6:\n        passate = passate + 1\n    i = i + 1\nprint(passate)"],
        check: { env: { casi: [6, 8, 10], passate: 3 }, output: ["3"], contains: "(for\\s+\\w+\\s+in\\s+casi|while\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea la funzione controlla(voto) che restituisce \"Promosso\" se voto >= 6, altrimenti \"Da riprovare\". Poi prova tre casi veri: mostra controlla(8), controlla(4) e controlla(6), il valore al limite.", "Mini-project: create the function controlla(voto) that returns \"Promosso\" if voto >= 6, otherwise \"Da riprovare\". Then test three real cases: show controlla(8), controlla(4) and controlla(6), the limit value."],
    hint: ["def controlla(voto):, sotto if voto >= 6: con return \"Promosso\" indentato, else: con return \"Da riprovare\" indentato. Poi tre print con le tre chiamate.", "def controlla(voto):, underneath if voto >= 6: with indented return \"Promosso\", else: with indented return \"Da riprovare\". Then three prints with the three calls."],
    solution: "def controlla(voto):\n    if voto >= 6:\n        return \"Promosso\"\n    else:\n        return \"Da riprovare\"\nprint(controlla(8))\nprint(controlla(4))\nprint(controlla(6))",
    examples: ["def controlla(voto):\n    if voto < 6:\n        return \"Da riprovare\"\n    return \"Promosso\"\nprint(controlla(8))\nprint(controlla(4))\nprint(controlla(6))", "def controlla(v):\n    if v >= 6:\n        return \"Promosso\"\n    else:\n        return \"Da riprovare\"\nfor voto in [8, 4, 6]:\n    print(controlla(voto))"],
    check: { output: ["Promosso", "Da riprovare", "Promosso"], contains: "(?=[\\s\\S]*def\\s+controlla\\s*\\(\\s*\\w+\\s*\\))(?=[\\s\\S]*return)" }
  },
  test: [
    {
      type: "choice",
      q: ["Quali casi va bene provare sempre?", "Which cases is it good to always test?"],
      code: "# Prove da fare",
      options: [
        { t: ["Caso giusto, caso sbagliato e valori al limite", "Right case, wrong case and limit values"], right: true, why: ["Il caso normale, il valore che non va bene e i valori sul confine: gli errori stanno spesso lì.", "The normal case, the value that is not good and the values on the border: errors are often there."] },
        { t: ["Solo il caso giusto", "Only the right case"], right: false, why: ["Con solo il caso giusto non scopri cosa succede con valori sbagliati o al limite.", "With only the right case you do not discover what happens with wrong or limit values."] },
        { t: ["Nessun caso: basta immaginare", "No case: imagining is enough"], right: false, why: ["Una prova vera si fa sul programma vero, non solo immaginando il risultato.", "A real check is done on the real program, not just by imagining the result."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva eta = 30, poi: se eta < 0 mostra Valore non valido, altrimenti mostra Valore valido.", "Write the code that saves eta = 30, then: if eta < 0 shows Valore non valido, otherwise shows Valore valido."],
      solution: "eta = 30\nif eta < 0:\n    print(\"Valore non valido\")\nelse:\n    print(\"Valore valido\")",
      check: { env: { eta: 30 }, output: ["Valore valido"], contains: "if\\s+eta\\s*(<\\s*0|>=\\s*0)\\s*:" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "media = 7\nif media == 7:\n    print(\"Test passato\")\nelse:\n    print(\"Da correggere\")",
      options: [
        { t: ["Test passato", "Test passato"], right: true, why: ["Il risultato è uguale a quello atteso: il confronto è vero.", "The result equals the expected one: the comparison is true."] },
        { t: ["Da correggere", "Da correggere"], right: false, why: ["Quella riga è nell'else: viene eseguita solo se il confronto è falso.", "That line is in the else: it runs only if the comparison is false."] },
        { t: ["7", "7"], right: false, why: ["print mostra il messaggio, non il valore di media.", "print shows the message, not the value of media."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista casi con 4, 6 e 8, il contatore passate = 0, poi con un ciclo for conta quanti voti sono maggiori o uguali a 6 e mostra passate.", "Write the code that creates the list casi with 4, 6 and 8, the counter passate = 0, then with a for loop counts how many grades are greater than or equal to 6 and shows passate."],
      solution: "casi = [4, 6, 8]\npassate = 0\nfor voto in casi:\n    if voto >= 6:\n        passate = passate + 1\nprint(passate)",
      check: { env: { casi: [4, 6, 8], passate: 2 }, output: ["2"], contains: "for\\s+\\w+\\s+in\\s+casi\\s*:" }
    },
    {
      type: "choice",
      q: ["Hai corretto un errore. Le prove di prima passavano. Cosa fai?", "You fixed an error. The earlier checks passed. What do you do?"],
      code: "# Dopo la correzione",
      options: [
        { t: ["Ripeto le prove, anche ricaricando la pagina", "I repeat the checks, also by reloading the page"], right: true, why: ["Una correzione può rompere una cosa che funzionava: le prove vanno ripetute.", "A fix can break something that worked: the checks must be repeated."] },
        { t: ["Non provo più niente", "I do not test anything anymore"], right: false, why: ["Senza riprovare, non sai se la correzione ha rotto qualcos'altro.", "Without retesting, you do not know whether the fix broke something else."] },
        { t: ["Cancello le prove", "I delete the checks"], right: false, why: ["Le prove servono proprio dopo le modifiche: non vanno cancellate.", "The checks are needed exactly after changes: they must not be deleted."] }
      ]
    }
  ]
},
{
  n: 44,
  level: 6,
  title: ["Costi, privacy e sicurezza", "Costs, privacy and safety"],
  objective: ["Imparare le regole base: chiavi mai nel codice, pochi dati personali e spese solo con il tuo ok.", "Learn the basic rules: keys never in the code, few personal data and spending only with your ok."],
  guide: [
    ["Una chiave segreta è come una password: chi ce l'ha può entrare a nome tuo.", "A secret key is like a password: whoever has it can get in as you."],
    ["Le chiavi segrete non si scrivono mai nel codice e non si pubblicano mai.", "Secret keys are never written in the code and never published."],
    ["I dati personali sono informazioni su una persona: raccogli solo quelli che servono davvero.", "Personal data is information about a person: collect only what is really needed."],
    ["Se un progetto costa soldi, la spesa si fa solo con il tuo ok, dopo aver visto quanto costa.", "If a project costs money, the spending happens only with your ok, after seeing how much it costs."]
  ],
  topics: [
    {
      name: ["Chiavi segrete: mai nel codice", "Secret keys: never in the code"],
      explain: [
        ["Alcuni servizi danno una chiave segreta: un testo lungo e segreto, come una password, che dice al servizio «sono io». Chi ha la chiave può usare il servizio a nome tuo, anche spendendo i tuoi soldi.", "Some services give a secret key: a long secret text, like a password, that tells the service \"it is me\". Whoever has the key can use the service as you, even spending your money."],
        ["La chiave non si scrive mai nel codice. Se il codice viene pubblicato, per esempio in un repository pubblico, chiunque può leggere la chiave e usarla. Anche cancellarla dopo non basta: qualcuno può averla già copiata.", "The key is never written in the code. If the code is published, for example in a public repository, anyone can read the key and use it. Even deleting it afterwards is not enough: someone may already have copied it."],
        ["La regola si può salvare come testo e mostrare: nel codice si scrive solo il promemoria, mai la chiave vera. In questa app nessuna chiave vera esiste e nessuna serve.", "The rule can be saved as text and shown: in the code you write only the reminder, never the real key. In this app no real key exists and none is needed."]
      ],
      code: "regola = \"Chiave segreta: mai nel codice\"\nprint(regola)",
      sim: ["Guarda: nel codice c'è solo il testo della regola, nessuna chiave vera. print mostra la regola: Chiave segreta: mai nel codice.", "Watch: in the code there is only the text of the rule, no real key. print shows the rule: Chiave segreta: mai nel codice."],
      simCode: "regole = [\"Mai chiavi nel codice\", \"Mai password nel README\"]\nfor regola in regole:\n    print(regola)",
      practice: {
        q: ["Dove si scrive la chiave segreta?", "Where do you write the secret key?"],
        options: [["Nel codice, così è comoda", "In the code, so it is handy"], ["Mai nel codice e mai pubblicata", "Never in the code and never published"], ["Nel README pubblico", "In the public README"]],
        correct: 1,
        why: ["Se il codice viene pubblicato, chiunque può leggere la chiave e usarla a nome tuo.", "If the code is published, anyone can read the key and use it as you."]
      },
      choice: {
        q: ["Hai pubblicato per errore una chiave segreta e poi l'hai cancellata. Sei a posto?", "You published a secret key by mistake and then deleted it. Are you fine?"],
        code: "# Chiave pubblicata e poi cancellata",
        options: [
          { t: ["No: qualcuno può averla già copiata, va cambiata", "No: someone may already have copied it, it must be changed"], right: true, why: ["Cancellarla non basta: chi l'ha vista può averla copiata. La chiave va cambiata con una nuova.", "Deleting it is not enough: whoever saw it may have copied it. The key must be changed for a new one."] },
          { t: ["Sì: cancellata vuol dire sparita", "Yes: deleted means gone"], right: false, why: ["Chi l'ha letta mentre era pubblica può averla copiata: cancellarla non la fa sparire dalle copie.", "Whoever read it while it was public may have copied it: deleting it does not make it disappear from copies."] },
          { t: ["Sì, se nessuno ha detto niente", "Yes, if nobody said anything"], right: false, why: ["Il silenzio non prova niente: la chiave pubblicata va sempre cambiata.", "Silence proves nothing: a published key must always be changed."] }
        ],
        hint: ["Pensa a chi può averla letta mentre era pubblica.", "Think about who may have read it while it was public."]
      },
      compose: {
        q: ["Componi la riga che salva la regola sulle chiavi segrete.", "Build the line that saves the rule about secret keys."],
        pieces: ["regola", "=", "\"Chiave segreta: mai nel codice\"", "chiave_vera"],
        correct: ["regola", "=", "\"Chiave segreta: mai nel codice\""],
        why: ["Nel codice si scrive solo il promemoria della regola, mai la chiave vera.", "In the code you write only the reminder of the rule, never the real key."],
        solution: "regola = \"Chiave segreta: mai nel codice\""
      },
      write: {
        q: ["Scrivi il codice che crea la lista regole con \"Mai chiavi nel codice\" e \"Mai password nel README\", poi mostra le regole una alla volta con un ciclo for.", "Write the code that creates the list regole with \"Mai chiavi nel codice\" and \"Mai password nel README\", then shows the rules one at a time with a for loop."],
        hint: ["Prima la lista regole. Poi for regola in regole: e sotto, indentata, print(regola).", "First the list regole. Then for regola in regole: and underneath, indented, print(regola)."],
        solution: "regole = [\"Mai chiavi nel codice\", \"Mai password nel README\"]\nfor regola in regole:\n    print(regola)",
        examples: ["regole = [\"Mai chiavi nel codice\", \"Mai password nel README\"]\nfor r in regole:\n    print(r)", "regole = []\nregole.append(\"Mai chiavi nel codice\")\nregole.append(\"Mai password nel README\")\nprint(regole[0])\nprint(regole[1])"],
        check: { env: { regole: ["Mai chiavi nel codice", "Mai password nel README"] }, output: ["Mai chiavi nel codice", "Mai password nel README"] }
      }
    },
    {
      name: ["Dati personali: solo quelli che servono", "Personal data: only what is needed"],
      explain: [
        ["I dati personali sono informazioni su una persona: nome, indirizzo, numero di telefono, foto. Privacy è una parola inglese che significa riservatezza: il diritto di tenere private le proprie informazioni.", "Personal data is information about a person: name, address, phone number, photos. Privacy means keeping your own information private."],
        ["La regola semplice è: raccogli solo i dati che servono davvero al progetto. Se il progetto è una lista della spesa per te, non serve l'indirizzo di nessuno.", "The simple rule is: collect only the data the project really needs. If the project is a shopping list for you, nobody's address is needed."],
        ["I dati raccolti si possono elencare in una lista e contare con len: meno dati ci sono, meno cose possono andare storte se qualcuno li legge.", "The collected data can be listed and counted with len: the less data there is, the fewer things can go wrong if someone reads it."]
      ],
      code: "dati = [\"nome\"]\nprint(len(dati))",
      sim: ["Guarda: la lista dati contiene una sola informazione, \"nome\". len(dati) vale 1: il progetto raccoglie un solo dato personale.", "Watch: the list dati contains only one piece of information, \"nome\". len(dati) is 1: the project collects only one personal data item."],
      simCode: "dati = [\"nome\", \"telefono\"]\nfor dato in dati:\n    print(dato)",
      practice: {
        q: ["Quanti dati personali deve raccogliere un progetto?", "How much personal data should a project collect?"],
        options: [["Tutti quelli possibili", "As much as possible"], ["Solo quelli che servono davvero", "Only what is really needed"], ["Quelli degli amici", "Friends' data"]],
        correct: 1,
        why: ["Meno dati raccogli, meno cose possono andare storte se qualcuno li legge.", "The less data you collect, the fewer things can go wrong if someone reads it."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "dati = [\"nome\", \"telefono\", \"indirizzo\"]\nprint(len(dati))",
        options: [
          { t: ["3", "3"], right: true, why: ["len conta gli elementi della lista: qui i dati raccolti sono 3.", "len counts the items in the list: here the collected data items are 3."] },
          { t: ["nome", "nome"], right: false, why: ["len non mostra i dati: conta quanti sono, cioè 3.", "len does not show the data: it counts how many there are, that is 3."] },
          { t: ["0", "0"], right: false, why: ["La lista contiene 3 testi, quindi len(dati) vale 3.", "The list contains 3 texts, so len(dati) is 3."] }
        ],
        hint: ["len conta gli elementi della lista dati.", "len counts the items in the list dati."]
      },
      compose: {
        q: ["Componi la riga che mostra quanti dati personali raccoglie il progetto.", "Build the line that shows how much personal data the project collects."],
        pieces: ["print(", "len(dati)", ")", "dati"],
        correct: ["print(", "len(dati)", ")"],
        why: ["len(dati) conta i dati nella lista, e print mostra il numero.", "len(dati) counts the data in the list, and print shows the number."],
        solution: "print(len(dati))"
      },
      write: {
        q: ["Scrivi il codice che crea la lista dati con solo \"nome\", poi mostra quanti dati ci sono con len. Il progetto raccoglie solo ciò che serve.", "Write the code that creates the list dati with only \"nome\", then shows how much data there is with len. The project collects only what is needed."],
        hint: ["Due righe: dati = [\"nome\"], poi print(len(dati)).", "Two lines: dati = [\"nome\"], then print(len(dati))."],
        solution: "dati = [\"nome\"]\nprint(len(dati))",
        examples: ["dati = []\ndati.append(\"nome\")\nprint(len(dati))", "dati = [\"nome\"]\nquanti = len(dati)\nprint(quanti)"],
        check: { env: { dati: ["nome"] }, output: ["1"] }
      }
    },
    {
      name: ["Costi: spese solo con il tuo ok", "Costs: spending only with your ok"],
      explain: [
        ["Alcuni servizi online sono gratis, altri costano soldi ogni mese. Prima di usare un servizio a pagamento, bisogna sapere quanto costa davvero, anche dopo il primo mese.", "Some online services are free, others cost money every month. Before using a paid service, you must know how much it really costs, also after the first month."],
        ["La regola è: nessuna spesa senza il tuo ok. Ok significa: hai visto il costo e hai detto di sì tu. Senza il tuo sì, non si attiva niente e non si paga niente.", "The rule is: no spending without your ok. Ok means: you saw the cost and you said yes. Without your yes, nothing is activated and nothing is paid."],
        ["I costi si possono salvare in una lista di numeri e sommare con un ciclo. Se il totale è più grande di 0, serve il tuo ok prima di spendere.", "Costs can be saved in a list of numbers and added up with a loop. If the total is bigger than 0, your ok is needed before spending."]
      ],
      code: "costi = [0, 0]\ntotale = 0\nfor costo in costi:\n    totale = totale + costo\nif totale > 0:\n    print(\"Serve il tuo ok prima di spendere\")\nelse:\n    print(\"Gratis: nessuna spesa\")",
      sim: ["Guarda: i costi sono 0 e 0, il totale resta 0. Il confronto totale > 0 è falso, quindi viene mostrato Gratis: nessuna spesa.", "Watch: the costs are 0 and 0, the total stays 0. The comparison totale > 0 is false, so Gratis: nessuna spesa is shown."],
      simCode: "costi = [5, 3]\ntotale = 0\nfor costo in costi:\n    totale = totale + costo\nprint(totale)",
      practice: {
        q: ["Quando si può fare una spesa per un progetto?", "When can money be spent on a project?"],
        options: [["Subito, senza chiedere", "At once, without asking"], ["Solo con il tuo ok, dopo aver visto il costo", "Only with your ok, after seeing the cost"], ["Quando il servizio lo chiede", "When the service asks"]],
        correct: 1,
        why: ["Nessuna spesa senza il tuo ok: prima vedi quanto costa, poi decidi tu.", "No spending without your ok: first you see how much it costs, then you decide."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "costi = [5, 3]\ntotale = 0\nfor costo in costi:\n    totale = totale + costo\nprint(totale)",
        options: [
          { t: ["8", "8"], right: true, why: ["Il ciclo somma i costi uno alla volta: 0 + 5 = 5, poi 5 + 3 = 8.", "The loop adds the costs one at a time: 0 + 5 = 5, then 5 + 3 = 8."] },
          { t: ["5", "5"], right: false, why: ["5 è solo il primo costo: il ciclo aggiunge anche il secondo, 3.", "5 is only the first cost: the loop also adds the second one, 3."] },
          { t: ["2", "2"], right: false, why: ["2 è quanti costi ci sono. Qui viene sommato il loro valore: 8.", "2 is how many costs there are. Here their value is added up: 8."] }
        ],
        hint: ["Segui il totale giro per giro: parte da 0.", "Follow the total round by round: it starts at 0."]
      },
      compose: {
        q: ["Componi la riga dell'if che controlla se il totale costa qualcosa.", "Build the if line that checks whether the total costs anything."],
        pieces: ["if", "totale", ">", "0", ":", "<"],
        correct: ["if", "totale", ">", "0", ":"],
        why: ["totale > 0 chiede: il totale è più grande di 0? Se sì, serve il tuo ok prima di spendere.", "totale > 0 asks: is the total bigger than 0? If yes, your ok is needed before spending."],
        solution: "if totale > 0:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista costi con 0 e 0, somma i costi in totale con un ciclo for, poi: se totale > 0 mostra Serve il tuo ok prima di spendere, altrimenti mostra Gratis: nessuna spesa.", "Write the code that creates the list costi with 0 and 0, adds the costs into totale with a for loop, then: if totale > 0 shows Serve il tuo ok prima di spendere, otherwise shows Gratis: nessuna spesa."],
        hint: ["costi = [0, 0], totale = 0, for costo in costi: con totale = totale + costo indentata. Poi if totale > 0: con print indentata ed else: con print indentata.", "costi = [0, 0], totale = 0, for costo in costi: with indented totale = totale + costo. Then if totale > 0: with indented print and else: with indented print."],
        solution: "costi = [0, 0]\ntotale = 0\nfor costo in costi:\n    totale = totale + costo\nif totale > 0:\n    print(\"Serve il tuo ok prima di spendere\")\nelse:\n    print(\"Gratis: nessuna spesa\")",
        examples: ["costi = [0, 0]\ntotale = costi[0] + costi[1]\nif totale > 0:\n    print(\"Serve il tuo ok prima di spendere\")\nelse:\n    print(\"Gratis: nessuna spesa\")", "costi = [0, 0]\ntotale = 0\nfor c in costi:\n    totale += c\nif totale > 0:\n    print(\"Serve il tuo ok prima di spendere\")\nelse:\n    print(\"Gratis: nessuna spesa\")"],
        check: { env: { costi: [0, 0], totale: 0 }, output: ["Gratis: nessuna spesa"], contains: "totale\\s*>\\s*0|0\\s*<\\s*totale" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea il dizionario piano con \"chiavi\" = \"mai nel codice\", \"dati\" = \"solo quelli che servono\" e \"costi\" = 0. Poi mostra le tre regole: le due frasi e il costo, presi dal dizionario.", "Mini-project: create the dictionary piano with \"chiavi\" = \"mai nel codice\", \"dati\" = \"solo quelli che servono\" and \"costi\" = 0. Then show the three rules: the two sentences and the cost, taken from the dictionary."],
    hint: ["Prima il dizionario piano con le tre chiavi. Poi print(piano[\"chiavi\"]), print(piano[\"dati\"]), print(piano[\"costi\"]).", "First the dictionary piano with the three keys. Then print(piano[\"chiavi\"]), print(piano[\"dati\"]), print(piano[\"costi\"])."],
    solution: "piano = {\"chiavi\": \"mai nel codice\", \"dati\": \"solo quelli che servono\", \"costi\": 0}\nprint(piano[\"chiavi\"])\nprint(piano[\"dati\"])\nprint(piano[\"costi\"])",
    examples: ["piano = {\"costi\": 0, \"chiavi\": \"mai nel codice\", \"dati\": \"solo quelli che servono\"}\nprint(piano[\"chiavi\"])\nprint(piano[\"dati\"])\nprint(piano[\"costi\"])", "piano = {}\npiano[\"chiavi\"] = \"mai nel codice\"\npiano[\"dati\"] = \"solo quelli che servono\"\npiano[\"costi\"] = 0\nfor chiave in [\"chiavi\", \"dati\", \"costi\"]:\n    print(piano[chiave])"],
    check: { output: ["mai nel codice", "solo quelli che servono", "0"], contains: "(?=[\\s\\S]*piano\\s*=\\s*\\{)(?=[\\s\\S]*\"chiavi\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"mai nel codice\")(?=[\\s\\S]*\"dati\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"solo quelli che servono\")(?=[\\s\\S]*\"costi\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)0)" }
  },
  test: [
    {
      type: "choice",
      q: ["Un repository pubblico contiene una chiave segreta nel codice. Che rischio c'è?", "A public repository contains a secret key in the code. What is the risk?"],
      code: "# Repository pubblico",
      options: [
        { t: ["Chiunque può leggere la chiave e usarla a nome tuo", "Anyone can read the key and use it as you"], right: true, why: ["Pubblico vuol dire visibile a chiunque: anche la chiave dentro il codice.", "Public means visible to anyone: including the key inside the code."] },
        { t: ["Nessuno: il codice è difficile da leggere", "None: code is hard to read"], right: false, why: ["La chiave è un testo: chiunque può copiarla, anche senza capire il codice.", "The key is a text: anyone can copy it, even without understanding the code."] },
        { t: ["Il repository diventa privato da solo", "The repository becomes private by itself"], right: false, why: ["Non succede da solo: pubblico resta pubblico finché non lo cambi tu.", "It does not happen by itself: public stays public until you change it."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista dati con \"nome\" e \"telefono\", poi mostra quanti dati ci sono con len.", "Write the code that creates the list dati with \"nome\" and \"telefono\", then shows how much data there is with len."],
      solution: "dati = [\"nome\", \"telefono\"]\nprint(len(dati))",
      check: { env: { dati: ["nome", "telefono"] }, output: ["2"] }
    },
    {
      type: "choice",
      q: ["Un servizio costa 5 euro al mese. Cosa fai prima di attivarlo?", "A service costs 5 euros a month. What do you do before activating it?"],
      code: "costo_mese = 5",
      options: [
        { t: ["Guardo il costo vero e decido io con il mio ok", "I look at the real cost and I decide with my ok"], right: true, why: ["Nessuna spesa senza il tuo ok: prima il costo vero, poi la tua decisione.", "No spending without your ok: first the real cost, then your decision."] },
        { t: ["Lo attivo subito e vedo dopo", "I activate it at once and see later"], right: false, why: ["Attivare prima di sapere il costo vero può far spendere soldi senza aver deciso.", "Activating before knowing the real cost can make you spend money without having decided."] },
        { t: ["Scrivo la chiave segreta nel codice", "I write the secret key in the code"], right: false, why: ["La chiave segreta non si scrive mai nel codice.", "The secret key is never written in the code."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista costi con 5 e 3, somma i costi in totale con un ciclo for e mostra totale.", "Write the code that creates the list costi with 5 and 3, adds the costs into totale with a for loop and shows totale."],
      solution: "costi = [5, 3]\ntotale = 0\nfor costo in costi:\n    totale = totale + costo\nprint(totale)",
      check: { env: { costi: [5, 3], totale: 8 }, output: ["8"], contains: "for\\s+\\w+\\s+in\\s+costi\\s*:" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "totale = 0\nif totale > 0:\n    print(\"Serve il tuo ok prima di spendere\")\nelse:\n    print(\"Gratis: nessuna spesa\")",
      options: [
        { t: ["Gratis: nessuna spesa", "Gratis: nessuna spesa"], right: true, why: ["Il totale è 0, il confronto totale > 0 è falso: viene eseguito l'else.", "The total is 0, the comparison totale > 0 is false: the else runs."] },
        { t: ["Serve il tuo ok prima di spendere", "Serve il tuo ok prima di spendere"], right: false, why: ["Quella riga è nel blocco dell'if: serve un totale più grande di 0.", "That line is in the if block: it needs a total bigger than 0."] },
        { t: ["0", "0"], right: false, why: ["print mostra il messaggio, non il valore di totale.", "print shows the message, not the value of totale."] }
      ]
    }
  ]
},
{
  n: 45,
  level: 6,
  title: ["Pubblicare e mantenere il progetto", "Publishing and maintaining the project"],
  objective: ["Imparare la lista dei controlli prima di pubblicare, come mantenere il progetto e scrivere il piano completo del tuo progetto.", "Learn the checklist before publishing, how to maintain the project and write the complete plan of your project."],
  guide: [
    ["Prima di pubblicare si controlla una lista: README, prove, chiavi, dati e costi.", "Before publishing you check a list: README, tests, keys, data and costs."],
    ["Pubblicare non è la fine: il progetto va mantenuto, cioè corretto e aggiornato nel tempo.", "Publishing is not the end: the project must be maintained, that is fixed and updated over time."],
    ["Ogni cambiamento importante è un nuovo commit con un messaggio chiaro.", "Every important change is a new commit with a clear message."],
    ["Alla fine scrivi il piano completo del tuo progetto in Python: è il mini-progetto finale del percorso.", "At the end you write the complete plan of your project in Python: it is the final mini-project of the whole path."]
  ],
  topics: [
    {
      name: ["La lista dei controlli prima di pubblicare", "The checklist before publishing"],
      explain: [
        ["Prima di pubblicare, controlla una lista di cose, una alla volta. Questa lista si chiama anche checklist: è una parola inglese che significa lista di controlli.", "Before publishing, check a list of things, one at a time. This list is also called a checklist: an English word meaning a list of checks."],
        ["I controlli sono quelli visti in questo livello: il README è chiaro, le prove passano (caso giusto, sbagliato e ricarica), nessuna chiave segreta nel codice, pochi dati personali, costi conosciuti e spesa solo con il tuo ok.", "The checks are the ones seen in this level: the README is clear, the tests pass (right case, wrong case and reloading), no secret key in the code, little personal data, known costs and spending only with your ok."],
        ["La lista dei controlli si può salvare in una lista e mostrare con un ciclo, con [ ] davanti a ogni controllo: le parentesi quadre vuote ricordano una casella da segnare quando il controllo è fatto.", "The checklist can be saved in a list and shown with a loop, with [ ] in front of each check: the empty square brackets look like a box to tick when the check is done."]
      ],
      code: "controlli = [\"README chiaro\", \"Prove passate\", \"Nessuna chiave nel codice\"]\nfor controllo in controlli:\n    print(\"[ ] \" + controllo)",
      sim: ["Guarda: il ciclo prende i controlli uno alla volta e mostra [ ] davanti a ognuno: [ ] README chiaro, [ ] Prove passate, [ ] Nessuna chiave nel codice.", "Watch: the loop takes the checks one at a time and shows [ ] in front of each: [ ] README chiaro, [ ] Prove passate, [ ] Nessuna chiave nel codice."],
      simCode: "controlli = [\"Dati personali pochi\", \"Costi conosciuti\"]\nfor controllo in controlli:\n    print(\"[ ] \" + controllo)",
      practice: {
        q: ["Cosa si controlla prima di pubblicare?", "What do you check before publishing?"],
        options: [["Solo il titolo", "Only the title"], ["README, prove, chiavi, dati e costi", "README, tests, keys, data and costs"], ["Niente, si pubblica e basta", "Nothing, you just publish"]],
        correct: 1,
        why: ["La lista dei controlli copre tutto il livello: README chiaro, prove passate, nessuna chiave, pochi dati, costi con il tuo ok.", "The checklist covers the whole level: clear README, passed tests, no key, little data, costs with your ok."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "controllo = \"Prove passate\"\nprint(\"[ ] \" + controllo)",
        options: [
          { t: ["[ ] Prove passate", "[ ] Prove passate"], right: true, why: ["Il + unisce \"[ ] \" e il valore di controllo.", "The + joins \"[ ] \" and the value of controllo."] },
          { t: ["Prove passate", "Prove passate"], right: false, why: ["Manca la casella [ ] davanti: viene unita con il +.", "The [ ] box in front is missing: it is joined with the +."] },
          { t: ["[ ] controllo", "[ ] controllo"], right: false, why: ["controllo senza virgolette è un nome: viene usato il suo valore.", "controllo without quotes is a name: its value is used."] }
        ],
        hint: ["Il + unisce due testi: \"[ ] \" e il valore di controllo.", "The + joins two texts: \"[ ] \" and the value of controllo."]
      },
      compose: {
        q: ["Componi la riga che mostra un controllo con la casella davanti.", "Build the line that shows a check with the box in front."],
        pieces: ["print(", "\"[ ] \"", "+", "controllo", ")", "controlli"],
        correct: ["print(", "\"[ ] \"", "+", "controllo", ")"],
        why: ["\"[ ] \" + controllo mette la casella vuota davanti al controllo.", "\"[ ] \" + controllo puts the empty box in front of the check."],
        solution: "print(\"[ ] \" + controllo)"
      },
      write: {
        q: ["Scrivi il codice che crea la lista controlli con \"README chiaro\", \"Prove passate\" e \"Nessuna chiave nel codice\", poi mostra ogni controllo con [ ] davanti, usando un ciclo for.", "Write the code that creates the list controlli with \"README chiaro\", \"Prove passate\" and \"Nessuna chiave nel codice\", then shows each check with [ ] in front, using a for loop."],
        hint: ["Prima la lista controlli. Poi for controllo in controlli: e sotto, indentata, print(\"[ ] \" + controllo).", "First the list controlli. Then for controllo in controlli: and underneath, indented, print(\"[ ] \" + controllo)."],
        solution: "controlli = [\"README chiaro\", \"Prove passate\", \"Nessuna chiave nel codice\"]\nfor controllo in controlli:\n    print(\"[ ] \" + controllo)",
        examples: ["controlli = [\"README chiaro\", \"Prove passate\", \"Nessuna chiave nel codice\"]\nfor c in controlli:\n    print(f\"[ ] {c}\")", "controlli = []\ncontrolli.append(\"README chiaro\")\ncontrolli.append(\"Prove passate\")\ncontrolli.append(\"Nessuna chiave nel codice\")\nfor controllo in controlli:\n    print(\"[ ] \" + controllo)"],
        check: { env: { controlli: ["README chiaro", "Prove passate", "Nessuna chiave nel codice"] }, output: ["[ ] README chiaro", "[ ] Prove passate", "[ ] Nessuna chiave nel codice"], contains: "for\\s+\\w+\\s+in\\s+controlli\\s*:" }
      }
    },
    {
      name: ["Mantenere: correggere e aggiornare", "Maintaining: fixing and updating"],
      explain: [
        ["Mantenere un progetto significa prendersene cura nel tempo: correggere gli errori che si trovano, aggiornare il README quando qualcosa cambia e ripetere le prove dopo ogni modifica.", "Maintaining a project means taking care of it over time: fixing the errors that are found, updating the README when something changes and repeating the tests after every change."],
        ["Ogni cambiamento importante si salva con un nuovo commit e un messaggio chiaro, per esempio «Corretto l'errore della media». Così la storia del progetto resta leggibile.", "Every important change is saved with a new commit and a clear message, for example \"Corretto l'errore della media\". That way the project's history stays readable."],
        ["Le versioni si possono elencare in una lista: la prima versione si chiama spesso 1.0, la successiva con piccole correzioni 1.1. Con append aggiungi la nuova versione in fondo.", "Versions can be listed: the first version is often called 1.0, the next one with small fixes 1.1. With append you add the new version at the end."]
      ],
      code: "versioni = [\"1.0\"]\nversioni.append(\"1.1\")\nprint(versioni[-1])",
      sim: ["Guarda: la lista versioni parte con \"1.0\". append aggiunge \"1.1\" in fondo. versioni[-1] è l'ultimo elemento, cioè la versione più nuova: viene mostrato 1.1.", "Watch: the list versioni starts with \"1.0\". append adds \"1.1\" at the end. versioni[-1] is the last item, that is the newest version: 1.1 is shown."],
      simCode: "versioni = [\"1.0\", \"1.1\"]\nversioni.append(\"1.2\")\nprint(len(versioni))",
      practice: {
        q: ["Cosa significa mantenere un progetto?", "What does maintaining a project mean?"],
        options: [["Dimenticarlo dopo la pubblicazione", "Forgetting it after publishing"], ["Correggere gli errori, aggiornare il README e riprovare", "Fixing errors, updating the README and retesting"], ["Cambiare tutto ogni giorno", "Changing everything every day"]],
        correct: 1,
        why: ["Mantenere è prendersi cura del progetto nel tempo: correzioni, README aggiornato e prove ripetute.", "Maintaining is taking care of the project over time: fixes, updated README and repeated tests."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "versioni = [\"1.0\", \"1.1\"]\nprint(len(versioni))",
        options: [
          { t: ["2", "2"], right: true, why: ["len conta gli elementi: le versioni nella lista sono 2.", "len counts the items: there are 2 versions in the list."] },
          { t: ["1.1", "1.1"], right: false, why: ["1.1 è l'ultima versione. len mostra quante versioni ci sono: 2.", "1.1 is the last version. len shows how many versions there are: 2."] },
          { t: ["1.0", "1.0"], right: false, why: ["1.0 è la prima versione. len conta gli elementi: 2.", "1.0 is the first version. len counts the items: 2."] }
        ],
        hint: ["len conta, non mostra gli elementi.", "len counts, it does not show the items."]
      },
      compose: {
        q: ["Componi la riga che aggiunge la nuova versione 1.1.", "Build the line that adds the new version 1.1."],
        pieces: ["versioni", ".append(", "\"1.1\"", ")", "print"],
        correct: ["versioni", ".append(", "\"1.1\"", ")"],
        why: ["versioni.append(\"1.1\") aggiunge la nuova versione in fondo alla lista.", "versioni.append(\"1.1\") adds the new version at the end of the list."],
        solution: "versioni.append(\"1.1\")"
      },
      write: {
        q: ["Scrivi il codice che crea la lista versioni con \"1.0\", aggiunge con append la versione \"1.1\", poi mostra la versione più nuova con versioni[-1].", "Write the code that creates the list versioni with \"1.0\", adds version \"1.1\" with append, then shows the newest version with versioni[-1]."],
        hint: ["Tre righe: versioni = [\"1.0\"], versioni.append(\"1.1\"), print(versioni[-1]).", "Three lines: versioni = [\"1.0\"], versioni.append(\"1.1\"), print(versioni[-1])."],
        solution: "versioni = [\"1.0\"]\nversioni.append(\"1.1\")\nprint(versioni[-1])",
        examples: ["versioni = []\nversioni.append(\"1.0\")\nversioni.append(\"1.1\")\nprint(versioni[-1])", "versioni = [\"1.0\", \"1.1\"]\nprint(versioni[1])"],
        check: { env: { versioni: ["1.0", "1.1"] }, output: ["1.1"] }
      }
    },
    {
      name: ["Il piano completo in un dizionario", "The complete plan in a dictionary"],
      explain: [
        ["Ora metti tutto insieme: il piano del progetto sta in un dizionario. Le chiavi sono le parti del piano: nome, obiettivo, utente. Dentro il dizionario possono stare anche liste, per esempio la lista di cosa fa il progetto.", "Now put everything together: the project plan lives in a dictionary. The keys are the parts of the plan: nome, obiettivo, utente. Lists can also live inside the dictionary, for example the list of what the project does."],
        ["Una funzione può mostrare il piano: riceve il dizionario e stampa le sue parti una alla volta. Così il piano si rilegge quando vuoi, sempre uguale.", "A function can show the plan: it receives the dictionary and prints its parts one at a time. That way you can read the plan again whenever you want, always the same."],
        ["Dentro la funzione, progetto[\"fa\"] prende la lista dal dizionario, e il ciclo for mostra le azioni una alla volta.", "Inside the function, progetto[\"fa\"] takes the list from the dictionary, and the for loop shows the actions one at a time."]
      ],
      code: "progetto = {\"nome\": \"Lista spesa\", \"fa\": [\"aggiungere cose\", \"mostrare la lista\"]}\ndef mostra_piano(p):\n    print(p[\"nome\"])\n    for azione in p[\"fa\"]:\n        print(\"- \" + azione)\nmostra_piano(progetto)",
      sim: ["Guarda: la funzione mostra_piano riceve il dizionario con il nome p. Prima mostra il nome, Lista spesa. Poi il ciclo mostra le azioni della lista fa, ognuna con il trattino davanti.", "Watch: the function mostra_piano receives the dictionary with the name p. First it shows the name, Lista spesa. Then the loop shows the actions in the list fa, each with the dash in front."],
      simCode: "progetto = {\"nome\": \"Segna punti\", \"fa\": [\"segnare i punti\"]}\ndef mostra_piano(p):\n    print(p[\"nome\"])\n    for azione in p[\"fa\"]:\n        print(\"- \" + azione)\nmostra_piano(progetto)",
      practice: {
        q: ["Dove può stare la lista di cosa fa il progetto?", "Where can the list of what the project does live?"],
        options: [["Dentro il dizionario del piano, con una chiave", "Inside the plan dictionary, with a key"], ["Solo nella tua testa", "Only in your head"], ["In una password", "In a password"]],
        correct: 0,
        why: ["Dentro un dizionario possono stare anche liste: progetto[\"fa\"] prende la lista delle azioni.", "Lists can also live inside a dictionary: progetto[\"fa\"] takes the list of actions."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "progetto = {\"nome\": \"Lista spesa\", \"fa\": [\"aggiungere cose\", \"mostrare la lista\"]}\nprint(len(progetto[\"fa\"]))",
        options: [
          { t: ["2", "2"], right: true, why: ["progetto[\"fa\"] è la lista delle azioni: contiene 2 testi, quindi len vale 2.", "progetto[\"fa\"] is the list of actions: it contains 2 texts, so len is 2."] },
          { t: ["Lista spesa", "Lista spesa"], right: false, why: ["Lista spesa è il valore della chiave \"nome\". Qui viene contata la lista della chiave \"fa\".", "Lista spesa is the value of the key \"nome\". Here the list of the key \"fa\" is counted."] },
          { t: ["aggiungere cose", "aggiungere cose"], right: false, why: ["len conta gli elementi della lista, non li mostra.", "len counts the items in the list, it does not show them."] }
        ],
        hint: ["Prima prendi la lista con progetto[\"fa\"], poi contala con len.", "First take the list with progetto[\"fa\"], then count it with len."]
      },
      compose: {
        q: ["Componi la prima riga della funzione che mostra il piano.", "Build the first line of the function that shows the plan."],
        pieces: ["def", "mostra_piano(p)", ":", "print"],
        correct: ["def", "mostra_piano(p)", ":"],
        why: ["def mostra_piano(p): crea la funzione che riceve il piano con il nome p.", "def mostra_piano(p): creates the function that receives the plan with the name p."],
        solution: "def mostra_piano(p):"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario progetto con \"nome\" = \"Lista spesa\" e \"fa\" = lista con \"aggiungere cose\" e \"mostrare la lista\". Poi mostra il nome e le azioni una alla volta con il trattino davanti, usando un ciclo for sulla lista dentro il dizionario.", "Write the code that creates the dictionary progetto with \"nome\" = \"Lista spesa\" and \"fa\" = list with \"aggiungere cose\" and \"mostrare la lista\". Then shows the name and the actions one at a time with the dash in front, using a for loop on the list inside the dictionary."],
        hint: ["Prima il dizionario con la lista dentro. Poi print(progetto[\"nome\"]), for azione in progetto[\"fa\"]: e sotto, indentata, print(\"- \" + azione).", "First the dictionary with the list inside. Then print(progetto[\"nome\"]), for azione in progetto[\"fa\"]: and underneath, indented, print(\"- \" + azione)."],
        solution: "progetto = {\"nome\": \"Lista spesa\", \"fa\": [\"aggiungere cose\", \"mostrare la lista\"]}\nprint(progetto[\"nome\"])\nfor azione in progetto[\"fa\"]:\n    print(\"- \" + azione)",
        examples: ["progetto = {\"fa\": [\"aggiungere cose\", \"mostrare la lista\"], \"nome\": \"Lista spesa\"}\nprint(progetto[\"nome\"])\nfor a in progetto[\"fa\"]:\n    print(f\"- {a}\")", "progetto = {}\nprogetto[\"nome\"] = \"Lista spesa\"\nprogetto[\"fa\"] = [\"aggiungere cose\", \"mostrare la lista\"]\nprint(progetto[\"nome\"])\nprint(\"- \" + progetto[\"fa\"][0])\nprint(\"- \" + progetto[\"fa\"][1])"],
        check: { output: ["Lista spesa", "- aggiungere cose", "- mostrare la lista"], contains: "(?=[\\s\\S]*progetto\\s*=\\s*\\{)(?=[\\s\\S]*\"fa\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\\[)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto finale del percorso: scrivi il piano completo del tuo progetto in Python. Crea il dizionario progetto con \"nome\" = \"Lista spesa\", \"obiettivo\" = \"Ricordare la spesa\", \"utente\" = \"io\", \"fa\" = lista con \"aggiungere cose\" e \"mostrare la lista\", \"non_fa\" = lista con \"comprare le cose\" e \"costi\" = 0. Poi stampa il piano: nome, obiettivo e utente presi dal dizionario, le azioni di fa con il trattino davanti usando un ciclo, le cose di non_fa con il trattino davanti usando un ciclo, e alla fine i costi.", "Final mini-project of the whole path: write the complete plan of your project in Python. Create the dictionary progetto with \"nome\" = \"Lista spesa\", \"obiettivo\" = \"Ricordare la spesa\", \"utente\" = \"io\", \"fa\" = list with \"aggiungere cose\" and \"mostrare la lista\", \"non_fa\" = list with \"comprare le cose\" and \"costi\" = 0. Then print the plan: name, goal and user taken from the dictionary, the actions in fa with the dash in front using a loop, the things in non_fa with the dash in front using a loop, and at the end the costs."],
    hint: ["Prima il dizionario con tutte le chiavi, liste comprese. Poi tre print per nome, obiettivo e utente. Poi un ciclo su progetto[\"fa\"], un ciclo su progetto[\"non_fa\"], e alla fine print(progetto[\"costi\"]).", "First the dictionary with all the keys, lists included. Then three prints for name, goal and user. Then a loop on progetto[\"fa\"], a loop on progetto[\"non_fa\"], and at the end print(progetto[\"costi\"])."],
    solution: "progetto = {\"nome\": \"Lista spesa\", \"obiettivo\": \"Ricordare la spesa\", \"utente\": \"io\", \"fa\": [\"aggiungere cose\", \"mostrare la lista\"], \"non_fa\": [\"comprare le cose\"], \"costi\": 0}\nprint(progetto[\"nome\"])\nprint(progetto[\"obiettivo\"])\nprint(progetto[\"utente\"])\nfor azione in progetto[\"fa\"]:\n    print(\"- \" + azione)\nfor cosa in progetto[\"non_fa\"]:\n    print(\"- \" + cosa)\nprint(progetto[\"costi\"])",
    examples: ["progetto = {\"costi\": 0, \"non_fa\": [\"comprare le cose\"], \"fa\": [\"aggiungere cose\", \"mostrare la lista\"], \"utente\": \"io\", \"obiettivo\": \"Ricordare la spesa\", \"nome\": \"Lista spesa\"}\nprint(progetto[\"nome\"])\nprint(progetto[\"obiettivo\"])\nprint(progetto[\"utente\"])\nfor a in progetto[\"fa\"]:\n    print(f\"- {a}\")\nfor c in progetto[\"non_fa\"]:\n    print(f\"- {c}\")\nprint(progetto[\"costi\"])", "progetto = {}\nprogetto[\"nome\"] = \"Lista spesa\"\nprogetto[\"obiettivo\"] = \"Ricordare la spesa\"\nprogetto[\"utente\"] = \"io\"\nprogetto[\"fa\"] = [\"aggiungere cose\", \"mostrare la lista\"]\nprogetto[\"non_fa\"] = [\"comprare le cose\"]\nprogetto[\"costi\"] = 0\ndef mostra(p):\n    print(p[\"nome\"])\n    print(p[\"obiettivo\"])\n    print(p[\"utente\"])\n    for azione in p[\"fa\"]:\n        print(\"- \" + azione)\n    for cosa in p[\"non_fa\"]:\n        print(\"- \" + cosa)\n    print(p[\"costi\"])\nmostra(progetto)"],
    check: { output: ["Lista spesa", "Ricordare la spesa", "io", "- aggiungere cose", "- mostrare la lista", "- comprare le cose", "0"], contains: "(?=[\\s\\S]*progetto\\s*=\\s*\\{)(?=[\\s\\S]*\"obiettivo\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Ricordare la spesa\")(?=[\\s\\S]*\"fa\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\\[)(?=[\\s\\S]*\"non_fa\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\\[)(?=[\\s\\S]*\"costi\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)0)(?=[\\s\\S]*for\\s+\\w+\\s+in\\s+\\w+\\[\"fa\"\\])(?=[\\s\\S]*for\\s+\\w+\\s+in\\s+\\w+\\[\"non_fa\"\\])" }
  },
  test: [
    {
      type: "choice",
      q: ["Test finale: prima di pubblicare, la lista dei controlli dice «Nessuna chiave nel codice». Perché?", "Final test: before publishing, the checklist says \"No key in the code\". Why?"],
      code: "[ ] Nessuna chiave nel codice",
      options: [
        { t: ["Perché chi legge il codice pubblico potrebbe usare la chiave a nome tuo", "Because whoever reads the public code could use the key as you"], right: true, why: ["Pubblico vuol dire visibile a chiunque: la chiave segreta non va mai nel codice.", "Public means visible to anyone: the secret key never goes in the code."] },
        { t: ["Perché la chiave rallenta il programma", "Because the key slows the program down"], right: false, why: ["Il problema non è la velocità: è che chiunque potrebbe copiare e usare la chiave.", "The problem is not speed: it is that anyone could copy and use the key."] },
        { t: ["Perché Python non accetta le chiavi", "Because Python does not accept keys"], right: false, why: ["Python accetterebbe il testo: la regola è di sicurezza, non del linguaggio.", "Python would accept the text: the rule is about safety, not the language."] }
      ]
    },
    {
      type: "write",
      q: ["Test finale: scrivi il codice che crea il dizionario progetto con \"nome\" = \"Segna punti\" e \"utente\" = \"la mia famiglia\", poi mostra il nome e l'utente presi dal dizionario.", "Final test: write the code that creates the dictionary progetto with \"nome\" = \"Segna punti\" and \"utente\" = \"la mia famiglia\", then shows the name and the user taken from the dictionary."],
      solution: "progetto = {\"nome\": \"Segna punti\", \"utente\": \"la mia famiglia\"}\nprint(progetto[\"nome\"])\nprint(progetto[\"utente\"])",
      check: { output: ["Segna punti", "la mia famiglia"], contains: "(?=[\\s\\S]*progetto\\s*=\\s*\\{)(?=[\\s\\S]*\"nome\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"Segna punti\")(?=[\\s\\S]*\"utente\"(?:\\s*:\\s*|\\s*\\]\\s*=\\s*)\"la mia famiglia\")" }
    },
    {
      type: "choice",
      q: ["Test finale: che cosa mostra questo codice?", "Final test: what does this code show?"],
      code: "commit = [\"Primo salvataggio\"]\ncommit.append(\"Aggiunto il README\")\nprint(len(commit))",
      options: [
        { t: ["2", "2"], right: true, why: ["La lista parte con un commit e append ne aggiunge un secondo: len vale 2.", "The list starts with one commit and append adds a second one: len is 2."] },
        { t: ["1", "1"], right: false, why: ["append aggiunge un elemento: i commit diventano 2.", "append adds an item: the commits become 2."] },
        { t: ["Aggiunto il README", "Aggiunto il README"], right: false, why: ["print mostra len(commit), il conteggio, non il messaggio.", "print shows len(commit), the count, not the message."] }
      ]
    },
    {
      type: "write",
      q: ["Test finale: scrivi il codice che crea la lista controlli con \"README chiaro\" e \"Prove passate\", poi mostra ogni controllo con [ ] davanti, usando un ciclo for.", "Final test: write the code that creates the list controlli with \"README chiaro\" and \"Prove passate\", then shows each check with [ ] in front, using a for loop."],
      solution: "controlli = [\"README chiaro\", \"Prove passate\"]\nfor controllo in controlli:\n    print(\"[ ] \" + controllo)",
      check: { env: { controlli: ["README chiaro", "Prove passate"] }, output: ["[ ] README chiaro", "[ ] Prove passate"], contains: "for\\s+\\w+\\s+in\\s+controlli\\s*:" }
    },
    {
      type: "choice",
      q: ["Test finale: il progetto è pubblicato e trovi un errore. Cosa fai?", "Final test: the project is published and you find an error. What do you do?"],
      code: "# Errore trovato dopo la pubblicazione",
      options: [
        { t: ["Correggo, ripeto le prove e salvo un nuovo commit con messaggio chiaro", "I fix it, repeat the tests and save a new commit with a clear message"], right: true, why: ["Mantenere significa correggere, riprovare (anche dopo la ricarica) e salvare la nuova versione.", "Maintaining means fixing, retesting (also after reloading) and saving the new version."] },
        { t: ["Lascio l'errore: pubblicato è finito", "I leave the error: published means finished"], right: false, why: ["Pubblicare non è la fine: il progetto va mantenuto nel tempo.", "Publishing is not the end: the project must be maintained over time."] },
        { t: ["Cancello tutto senza dire niente", "I delete everything without saying anything"], right: false, why: ["Un errore si corregge e si prova: cancellare tutto non è mantenere.", "An error is fixed and tested: deleting everything is not maintaining."] }
      ]
    }
  ]
}
];
