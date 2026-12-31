// Livello 5: RAG e agenti. Ogni testo visibile e' una coppia [italiano, inglese].
// Il codice Python resta uguale nelle due lingue. Nessuna API e nessuna chiave:
// le risposte del modello sono simulate e dichiarate come simulazione.
var LESSON_DEFS_L5 = [
{
  n: 33,
  level: 5,
  title: ["Documenti e ricerca", "Documents and search"],
  objective: ["Capire perché il modello da solo non basta e imparare a cercare una parola nei tuoi documenti con Python.", "Understand why the model alone is not enough and learn to search for a word in your documents with Python."],
  guide: [
    ["Un modello conosce solo quello che ha imparato durante l'addestramento: non conosce i tuoi documenti e non sa le cose successe dopo.", "A model only knows what it learned during training: it does not know your documents and does not know things that happened later."],
    ["Se il modello non sa una cosa, a volte la inventa con parole sicure: questo errore si chiama allucinazione.", "If the model does not know something, it sometimes invents it with confident words: this mistake is called a hallucination."],
    ["Un documento, in Python, può essere un testo oppure un dizionario con un titolo e un testo.", "A document, in Python, can be a text or a dictionary with a title and a text."],
    ["Per cercare una parola in un testo si usa in, e con lower() si rendono tutte le lettere minuscole prima di cercare.", "To search for a word in a text you use in, and with lower() you make all the letters lowercase before searching."]
  ],
  topics: [
    {
      name: ["Perché il modello da solo non basta", "Why the model alone is not enough"],
      explain: [
        ["Un modello di linguaggio è un programma addestrato su moltissimi testi. Ha imparato a scrivere frasi che sembrano giuste, ma conosce solo i testi usati per addestrarlo.", "A language model is a program trained on very many texts. It learned to write sentences that look right, but it only knows the texts used to train it."],
        ["Il modello non ha letto i tuoi documenti personali e non sa le notizie arrivate dopo l'addestramento. Se gli chiedi una cosa che non sa, può inventare la risposta: questa invenzione si chiama allucinazione.", "The model has not read your personal documents and does not know news that arrived after training. If you ask it something it does not know, it may invent the answer: this invention is called a hallucination."],
        ["La soluzione di questo livello è semplice: prima cerchiamo nei documenti veri, poi diamo al modello solo i pezzi trovati. Intanto i documenti li salviamo in una lista di testi.", "The solution in this level is simple: first we search in real documents, then we give the model only the pieces we found. For now we save the documents in a list of texts."]
      ],
      code: "documenti = [\"Il sole scalda la terra.\", \"La luna gira intorno alla terra.\"]\nprint(len(documenti))\nprint(documenti[0])",
      sim: ["Guarda: documenti è una lista con due testi. len(documenti) conta i testi nella lista e mostra 2. documenti[0] è il primo testo, quello sul sole.", "Watch: documenti is a list with two texts. len(documenti) counts the texts in the list and shows 2. documenti[0] is the first text, the one about the sun."],
      simCode: "documenti = [\"Il sole scalda la terra.\", \"La luna gira intorno alla terra.\"]\nprint(len(documenti))",
      practice: {
        q: ["Perché il modello da solo non basta per rispondere sui tuoi documenti?", "Why is the model alone not enough to answer about your documents?"],
        options: [["Perché scrive troppo piano", "Because it writes too slowly"], ["Perché non ha letto i tuoi documenti e può inventare", "Because it has not read your documents and may invent"], ["Perché non sa l'italiano", "Because it does not know Italian"]],
        correct: 1,
        why: ["Il modello conosce solo i testi dell'addestramento. Sui tuoi documenti può inventare: è l'allucinazione.", "The model only knows the training texts. About your documents it may invent: that is the hallucination."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "documenti = [\"Sole\", \"Luna\", \"Mare\"]\nprint(len(documenti))",
        options: [
          { t: ["3", "3"], right: true, why: ["Nella lista ci sono tre testi, quindi len(documenti) vale 3.", "There are three texts in the list, so len(documenti) is 3."] },
          { t: ["Sole", "Sole"], right: false, why: ["Sole è documenti[0]. Qui print mostra len(documenti), cioè quanti testi ci sono: 3.", "Sole is documenti[0]. Here print shows len(documenti), that is how many texts there are: 3."] },
          { t: ["12", "12"], right: false, why: ["12 sarebbe il totale delle lettere. len su una lista conta gli elementi: sono 3.", "12 would be the total of the letters. len on a list counts the elements: there are 3."] }
        ],
        hint: ["len su una lista conta gli elementi della lista.", "len on a list counts the elements of the list."]
      },
      compose: {
        q: ["Componi la riga che crea la lista documenti con i testi Sole e Luna.", "Build the line that creates the documenti list with the texts Sole and Luna."],
        pieces: ["documenti", "=", "[", "\"Sole\"", ",", "\"Luna\"", "]", "{"],
        correct: ["documenti", "=", "[", "\"Sole\"", ",", "\"Luna\"", "]"],
        why: ["Una lista si scrive con le parentesi quadre [ ], e i testi sono separati da una virgola.", "A list is written with square brackets [ ], and the texts are separated by a comma."],
        solution: "documenti = [\"Sole\", \"Luna\"]"
      },
      write: {
        q: ["Scrivi il codice che crea la lista documenti con i due testi \"Il sole scalda.\" e \"La luna brilla.\", poi mostra quanti documenti ci sono con len. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that creates the documenti list with the two texts \"Il sole scalda.\" and \"La luna brilla.\", then shows how many documents there are with len. You can write it in any equivalent correct form."],
        hint: ["Prima la lista tra parentesi quadre, poi print(len(documenti)).", "First the list in square brackets, then print(len(documenti))."],
        solution: "documenti = [\"Il sole scalda.\", \"La luna brilla.\"]\nprint(len(documenti))",
        examples: ["libri = [\"Storie\", \"Poesie\", \"Atlante\"]\nprint(len(libri))", "nomi = [\"Anna\"]\nprint(nomi[0])"],
        check: { env: { documenti: ["Il sole scalda.", "La luna brilla."] }, output: ["2"], contains: "len\\s*\\(\\s*documenti\\s*\\)" }
      }
    },
    {
      name: ["Un documento con titolo e testo", "A document with a title and a text"],
      explain: [
        ["Un testo da solo non dice da dove viene. Per questo un documento si salva spesso come dizionario: una chiave \"titolo\" con il nome del documento e una chiave \"testo\" con il contenuto.", "A text alone does not say where it comes from. That is why a document is often saved as a dictionary: a \"titolo\" key with the document name and a \"testo\" key with the content."],
        ["Il titolo serve dopo, per dire da quale documento viene una risposta. Dire da dove viene una risposta si chiama citare la fonte: la fonte è il documento da cui viene l'informazione. Ne parliamo bene nella lezione 36.", "The title is useful later, to say which document an answer comes from. Saying where an answer comes from is called citing the source: the source is the document the information comes from. We will talk about it properly in lesson 36."],
        ["Più documenti si mettono in una lista: ogni elemento della lista è un dizionario con titolo e testo.", "Several documents go in a list: each element of the list is a dictionary with a title and a text."]
      ],
      code: "documento = {\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}\nprint(documento[\"titolo\"])\nprint(documento[\"testo\"])",
      sim: ["Guarda: documento è un dizionario con due chiavi. documento[\"titolo\"] cerca la chiave titolo e mostra Sole. documento[\"testo\"] mostra il contenuto.", "Watch: documento is a dictionary with two keys. documento[\"titolo\"] looks up the titolo key and shows Sole. documento[\"testo\"] shows the content."],
      simCode: "documento = {\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}\nprint(documento[\"titolo\"])",
      practice: {
        q: ["A che cosa serve il titolo salvato insieme al testo?", "What is the title saved together with the text for?"],
        options: [["A dire da quale documento viene l'informazione", "To say which document the information comes from"], ["A rendere il testo più lungo", "To make the text longer"], ["A niente, si può togliere sempre", "Nothing, it can always be removed"]],
        correct: 0,
        why: ["Il titolo permette di citare la fonte: dire da quale documento viene la risposta.", "The title lets you cite the source: say which document the answer comes from."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "documento = {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}\nprint(documento[\"testo\"])",
        options: [
          { t: ["Luna", "Luna"], right: false, why: ["Luna è il valore della chiave titolo. Qui si chiede la chiave testo.", "Luna is the value of the titolo key. Here the testo key is asked for."] },
          { t: ["La luna brilla.", "La luna brilla."], right: true, why: ["documento[\"testo\"] dà il valore collegato alla chiave testo: La luna brilla.", "documento[\"testo\"] gives the value linked to the testo key: La luna brilla."] },
          { t: ["testo", "testo"], right: false, why: ["testo è il nome della chiave. Python mostra il valore collegato a quella chiave.", "testo is the name of the key. Python shows the value linked to that key."] }
        ],
        hint: ["Tra parentesi quadre c'è la chiave: Python mostra il suo valore.", "Inside the square brackets there is the key: Python shows its value."]
      },
      compose: {
        q: ["Componi la riga che mostra il titolo del documento.", "Build the line that shows the title of the document."],
        pieces: ["print", "(", "documento", "[", "\"titolo\"", "]", ")", "\"testo\""],
        correct: ["print", "(", "documento", "[", "\"titolo\"", "]", ")"],
        why: ["documento[\"titolo\"] cerca la chiave titolo nel dizionario, e print mostra il valore trovato.", "documento[\"titolo\"] looks up the titolo key in the dictionary, and print shows the value found."],
        solution: "print(documento[\"titolo\"])"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario documento con titolo \"Mare\" e testo \"Il mare è blu.\", poi mostra prima il titolo e poi il testo.", "Write the code that creates the documento dictionary with titolo \"Mare\" and testo \"Il mare è blu.\", then shows first the title and then the text."],
        hint: ["Il dizionario si scrive con le parentesi graffe: chiave, due punti, valore. Poi due print con documento[\"titolo\"] e documento[\"testo\"].", "The dictionary is written with curly braces: key, colon, value. Then two prints with documento[\"titolo\"] and documento[\"testo\"]."],
        solution: "documento = {\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}\nprint(documento[\"titolo\"])\nprint(documento[\"testo\"])",
        examples: ["libro = {\"titolo\": \"Storie\", \"pagine\": 100}\nprint(libro[\"titolo\"])", "persona = {\"nome\": \"Anna\", \"eta\": 30}\nprint(persona[\"nome\"])"],
        check: { env: { documento: { titolo: "Mare", testo: "Il mare è blu." } }, output: ["Mare", "Il mare è blu."], contains: "documento\\s*=\\s*\\{" }
      }
    },
    {
      name: ["Cercare una parola nei documenti", "Search for a word in the documents"],
      explain: [
        ["La parola in controlla se un pezzo di testo sta dentro un altro testo: \"sole\" in \"il sole scalda\" vale True, cioè vero. Se il pezzo non c'è, vale False, cioè falso.", "The word in checks whether a piece of text is inside another text: \"sole\" in \"il sole scalda\" is True. If the piece is not there, it is False."],
        ["Python distingue le lettere maiuscole dalle minuscole: \"Sole\" e \"sole\" sono testi diversi. Il metodo lower() rende tutto minuscolo: \"Il Sole\".lower() dà \"il sole\". Così la ricerca trova la parola anche se inizia con la maiuscola.", "Python distinguishes uppercase letters from lowercase ones: \"Sole\" and \"sole\" are different texts. The lower() method makes everything lowercase: \"Il Sole\".lower() gives \"il sole\". This way the search finds the word even if it starts with a capital letter."],
        ["Con un ciclo for si guarda un documento alla volta, e con if si mostra solo il documento che contiene la parola cercata.", "With a for loop you look at one document at a time, and with if you show only the document that contains the searched word."]
      ],
      code: "documenti = [\"Il sole scalda la terra.\", \"La luna brilla.\", \"Il sole tramonta.\"]\nfor testo in documenti:\n    if \"sole\" in testo.lower():\n        print(testo)",
      sim: ["Guarda: il ciclo prende un testo alla volta. Per il primo testo, testo.lower() dà \"il sole scalda la terra.\" e \"sole\" c'è dentro, quindi viene mostrato. Il secondo testo parla della luna: niente sole, non viene mostrato. Il terzo viene mostrato.", "Watch: the loop takes one text at a time. For the first text, testo.lower() gives \"il sole scalda la terra.\" and \"sole\" is inside, so it is shown. The second text is about the moon: no sun, it is not shown. The third one is shown."],
      simCode: "testo = \"Il Sole scalda.\"\nprint(\"sole\" in testo.lower())",
      practice: {
        q: ["Che cosa vale \"luna\" in \"La luna brilla.\"?", "What is \"luna\" in \"La luna brilla.\"?"],
        options: [["True", "True"], ["False", "False"], ["Un errore", "An error"]],
        correct: 0,
        why: ["La parola luna sta dentro il testo, quindi in dà True, cioè vero.", "The word luna is inside the text, so in gives True."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "testo = \"Il Sole scalda.\"\nprint(\"sole\" in testo)",
        options: [
          { t: ["True", "True"], right: false, why: ["Nel testo c'è Sole con la maiuscola. Senza lower(), \"sole\" minuscolo non viene trovato.", "In the text there is Sole with a capital letter. Without lower(), lowercase \"sole\" is not found."] },
          { t: ["False", "False"], right: true, why: ["Python distingue maiuscole e minuscole: \"sole\" non sta dentro \"Il Sole scalda.\". Con testo.lower() invece varrebbe True.", "Python distinguishes uppercase and lowercase: \"sole\" is not inside \"Il Sole scalda.\". With testo.lower() it would be True instead."] },
          { t: ["Sole", "Sole"], right: false, why: ["in non mostra la parola trovata: dà solo True o False.", "in does not show the found word: it only gives True or False."] }
        ],
        hint: ["Guarda la prima lettera di Sole nel testo: è maiuscola o minuscola?", "Look at the first letter of Sole in the text: is it uppercase or lowercase?"]
      },
      compose: {
        q: ["Componi la riga if che controlla se la parola sole sta nel testo reso minuscolo.", "Build the if line that checks whether the word sole is in the text made lowercase."],
        pieces: ["if", "\"sole\"", "in", "testo.lower()", ":", "\"luna\""],
        correct: ["if", "\"sole\"", "in", "testo.lower()", ":"],
        why: ["Si scrive: if, la parola cercata, in, il testo con lower(), e i due punti alla fine.", "You write: if, the searched word, in, the text with lower(), and the colon at the end."],
        solution: "if \"sole\" in testo.lower():"
      },
      write: {
        q: ["Scrivi il codice che crea la lista documenti con i testi \"La pioggia cade.\", \"Il sole scalda.\" e \"Il sole tramonta.\", poi con un ciclo for e un if mostra solo i testi che contengono la parola sole, usando lower() per non sbagliare con le maiuscole.", "Write the code that creates the documenti list with the texts \"La pioggia cade.\", \"Il sole scalda.\" and \"Il sole tramonta.\", then with a for loop and an if shows only the texts that contain the word sole, using lower() to avoid mistakes with capital letters."],
        hint: ["for testo in documenti: poi dentro, con il rientro, if \"sole\" in testo.lower(): e dentro ancora print(testo).", "for testo in documenti: then inside, indented, if \"sole\" in testo.lower(): and inside that print(testo)."],
        solution: "documenti = [\"La pioggia cade.\", \"Il sole scalda.\", \"Il sole tramonta.\"]\nfor testo in documenti:\n    if \"sole\" in testo.lower():\n        print(testo)",
        examples: ["frasi = [\"Il gatto dorme.\", \"Il cane corre.\"]\nfor frase in frasi:\n    if \"gatto\" in frase.lower():\n        print(frase)", "parole = [\"Mare\", \"Monte\"]\nfor parola in parole:\n    print(parola.lower())"],
        check: { output: ["Il sole scalda.", "Il sole tramonta."], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*\\bin\\b[^\\n]*documenti)(?=[\\s\\S]*[\"']sole[\"']\\s+in\\s+\\w+\\.lower\\s*\\(\\s*\\))" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea la lista documenti con i tre testi \"L'acqua bolle.\", \"Il fuoco scalda.\" e \"L'acqua è fredda.\". Poi cerca la parola acqua con un ciclo for, un if e lower(), e mostra solo i testi che la contengono.", "Mini-project: create the documenti list with the three texts \"L'acqua bolle.\", \"Il fuoco scalda.\" and \"L'acqua è fredda.\". Then search for the word acqua with a for loop, an if and lower(), and show only the texts that contain it."],
    hint: ["Come nell'ultimo argomento: for testo in documenti, dentro if \"acqua\" in testo.lower():, dentro ancora print(testo).", "As in the last topic: for testo in documenti, inside it if \"acqua\" in testo.lower():, inside that print(testo)."],
    solution: "documenti = [\"L'acqua bolle.\", \"Il fuoco scalda.\", \"L'acqua è fredda.\"]\nfor testo in documenti:\n    if \"acqua\" in testo.lower():\n        print(testo)",
    examples: ["frasi = [\"La neve cade.\", \"Il vento soffia.\"]\nfor frase in frasi:\n    if \"neve\" in frase.lower():\n        print(frase)", "titoli = [\"Mare\", \"Lago\"]\nprint(len(titoli))"],
    check: { output: ["L'acqua bolle.", "L'acqua è fredda."], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*[\"']acqua[\"']\\s+in\\s+\\w+\\.lower\\s*\\(\\s*\\))" }
  },
  test: [
    {
      type: "choice",
      q: ["Un modello risponde con sicurezza su un tuo documento che non ha mai letto. Che cosa può essere successo?", "A model answers confidently about one of your documents that it has never read. What may have happened?"],
      options: [
        { t: ["Ha letto il documento da solo, senza dirlo", "It read the document by itself, without saying so"], right: false, why: ["Il modello non legge i tuoi documenti da solo: conosce solo i testi dell'addestramento.", "The model does not read your documents by itself: it only knows the training texts."] },
        { t: ["Ha inventato la risposta: è un'allucinazione", "It invented the answer: it is a hallucination"], right: true, why: ["Quando non sa, il modello può inventare con parole sicure. Per questo prima si cerca nei documenti veri.", "When it does not know, the model may invent with confident words. That is why we first search in real documents."] },
        { t: ["La risposta è sicuramente giusta perché è scritta bene", "The answer is surely right because it is well written"], right: false, why: ["Scrivere bene non vuol dire dire il vero: il modello può inventare frasi perfette.", "Writing well does not mean telling the truth: the model can invent perfect sentences."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista documenti con i testi \"Sole\", \"Luna\" e \"Mare\", poi mostra quanti documenti ci sono con len.", "Write the code that creates the documenti list with the texts \"Sole\", \"Luna\" and \"Mare\", then shows how many documents there are with len."],
      solution: "documenti = [\"Sole\", \"Luna\", \"Mare\"]\nprint(len(documenti))",
      check: { env: { documenti: ["Sole", "Luna", "Mare"] }, output: ["3"], contains: "len\\s*\\(\\s*documenti\\s*\\)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "documenti = [\"Il mare è blu.\", \"Il monte è alto.\"]\nfor testo in documenti:\n    if \"mare\" in testo.lower():\n        print(testo)",
      options: [
        { t: ["Il mare è blu.", "The sea is blue."], right: true, why: ["Solo il primo testo contiene la parola mare, quindi solo quello viene mostrato.", "Only the first text contains the word mare, so only that one is shown."] },
        { t: ["Il mare è blu. e Il monte è alto.", "Il mare è blu. and Il monte è alto."], right: false, why: ["Il secondo testo non contiene mare: l'if lo lascia fuori.", "The second text does not contain mare: the if leaves it out."] },
        { t: ["Niente", "Nothing"], right: false, why: ["Il primo testo contiene mare, e lower() rende la ricerca giusta anche con le maiuscole.", "The first text contains mare, and lower() makes the search work even with capital letters."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea il dizionario documento con titolo \"Lago\" e testo \"Il lago è calmo.\", poi mostra il titolo.", "Write the code that creates the documento dictionary with titolo \"Lago\" and testo \"Il lago è calmo.\", then shows the title."],
      solution: "documento = {\"titolo\": \"Lago\", \"testo\": \"Il lago è calmo.\"}\nprint(documento[\"titolo\"])",
      check: { env: { documento: { titolo: "Lago", testo: "Il lago è calmo." } }, output: ["Lago"], contains: "documento\\s*\\[\\s*[\"']titolo[\"']\\s*\\]" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "print(\"LUNA\" in \"La luna brilla.\".lower())",
      options: [
        { t: ["True", "True"], right: false, why: ["lower() rende minuscolo il testo grande, ma \"LUNA\" resta maiuscolo: non viene trovato.", "lower() makes the big text lowercase, but \"LUNA\" stays uppercase: it is not found."] },
        { t: ["False", "False"], right: true, why: ["Dopo lower() il testo è tutto minuscolo, mentre la parola cercata è maiuscola: in dà False. Anche la parola cercata va scritta minuscola.", "After lower() the text is all lowercase, while the searched word is uppercase: in gives False. The searched word must also be written in lowercase."] },
        { t: ["luna", "luna"], right: false, why: ["in dà solo True o False, non mostra la parola.", "in only gives True or False, it does not show the word."] }
      ]
    }
  ]
},
{
  n: 34,
  level: 5,
  title: ["Embedding: il significato come numeri", "Embeddings: meaning as numbers"],
  objective: ["Capire che cosa è un embedding: una lista di numeri che rappresenta il significato di un testo, per trovare i testi più simili.", "Understand what an embedding is: a list of numbers that represents the meaning of a text, to find the most similar texts."],
  guide: [
    ["Un embedding è una lista di numeri che rappresenta il significato di una parola o di un testo.", "An embedding is a list of numbers that represents the meaning of a word or a text."],
    ["Significati simili hanno numeri simili: gatto e cane stanno vicini, gatto e automobile stanno lontani.", "Similar meanings have similar numbers: cat and dog are close, cat and car are far apart."],
    ["Qui usiamo liste corte con numeri inventati, per capire l'idea: i veri embedding hanno centinaia di numeri e li calcola un modello addestrato.", "Here we use short lists with invented numbers, to understand the idea: real embeddings have hundreds of numbers and a trained model calculates them."],
    ["La somiglianza si misura con la distanza: numeri vicini vuol dire distanza piccola, cioè significati simili.", "Similarity is measured with distance: close numbers mean a small distance, that is, similar meanings."]
  ],
  topics: [
    {
      name: ["Il significato come lista di numeri", "Meaning as a list of numbers"],
      explain: [
        ["Cercare una parola esatta ha un limite: se cerchi \"animale\" e il documento dice \"gatto\", la ricerca per parola non trova niente, anche se il significato è vicino.", "Searching for an exact word has a limit: if you search for \"animale\" and the document says \"gatto\", the word search finds nothing, even though the meaning is close."],
        ["Un embedding è una lista di numeri che rappresenta il significato di un testo. Un modello addestrato trasforma ogni testo in numeri: testi con significato simile ricevono numeri simili.", "An embedding is a list of numbers that represents the meaning of a text. A trained model turns each text into numbers: texts with similar meaning receive similar numbers."],
        ["In questa lezione i numeri sono inventati da noi e sono solo due per parola, per vedere l'idea. Nei programmi veri gli embedding hanno centinaia di numeri e li calcola il modello: qui non c'è nessun modello, è una simulazione per imparare.", "In this lesson the numbers are invented by us and there are only two per word, to see the idea. In real programs embeddings have hundreds of numbers and the model calculates them: here there is no model, it is a simulation for learning."]
      ],
      code: "# Numeri inventati per imparare: non sono veri embedding.\nvettori = {\"gatto\": [1, 2], \"cane\": [1, 3], \"automobile\": [8, 9]}\nprint(vettori[\"gatto\"])\nprint(vettori[\"automobile\"])",
      sim: ["Guarda: vettori è un dizionario. A ogni parola è collegata una lista di due numeri. gatto ha [1, 2] e cane ha [1, 3]: numeri vicini, perché i significati sono vicini. automobile ha [8, 9]: numeri lontani.", "Watch: vettori is a dictionary. Each word is linked to a list of two numbers. gatto has [1, 2] and cane has [1, 3]: close numbers, because the meanings are close. automobile has [8, 9]: far numbers."],
      simCode: "vettori = {\"gatto\": [1, 2], \"cane\": [1, 3]}\nprint(vettori[\"cane\"])",
      practice: {
        q: ["Che cosa è un embedding?", "What is an embedding?"],
        options: [["Una lista di numeri che rappresenta il significato di un testo", "A list of numbers that represents the meaning of a text"], ["Una parola segreta per entrare in un programma", "A secret word to enter a program"], ["Un documento molto lungo", "A very long document"]],
        correct: 0,
        why: ["L'embedding trasforma il significato in numeri: significati simili, numeri simili.", "The embedding turns meaning into numbers: similar meanings, similar numbers."]
      },
      choice: {
        q: ["gatto ha i numeri [1, 2]. Quale parola ha il significato più simile a gatto?", "gatto has the numbers [1, 2]. Which word has the meaning most similar to gatto?"],
        code: "vettori = {\"gatto\": [1, 2], \"cane\": [1, 3], \"automobile\": [8, 9]}",
        options: [
          { t: ["cane, perché [1, 3] è vicino a [1, 2]", "cane, because [1, 3] is close to [1, 2]"], right: true, why: ["I numeri di cane sono quasi uguali a quelli di gatto: significati vicini.", "The numbers of cane are almost the same as those of gatto: close meanings."] },
          { t: ["automobile, perché [8, 9] è più grande", "automobile, because [8, 9] is bigger"], right: false, why: ["Numeri più grandi non vuol dire più simili: conta quanto sono vicini. [8, 9] è lontano da [1, 2].", "Bigger numbers do not mean more similar: what counts is how close they are. [8, 9] is far from [1, 2]."] },
          { t: ["Nessuna, i numeri non dicono niente", "None, numbers say nothing"], right: false, why: ["I numeri rappresentano il significato: vicini vuol dire significati simili.", "The numbers represent the meaning: close means similar meanings."] }
        ],
        hint: ["Confronta i numeri con [1, 2]: quali sono più vicini?", "Compare the numbers with [1, 2]: which ones are closer?"]
      },
      compose: {
        q: ["Componi la riga che mostra i numeri collegati alla parola gatto.", "Build the line that shows the numbers linked to the word gatto."],
        pieces: ["print", "(", "vettori", "[", "\"gatto\"", "]", ")", "\"cane\""],
        correct: ["print", "(", "vettori", "[", "\"gatto\"", "]", ")"],
        why: ["vettori[\"gatto\"] cerca la chiave gatto nel dizionario e dà la sua lista di numeri.", "vettori[\"gatto\"] looks up the gatto key in the dictionary and gives its list of numbers."],
        solution: "print(vettori[\"gatto\"])"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario vettori con gatto collegato a [1, 2] e cane collegato a [1, 3], poi mostra i numeri di cane. Sono numeri inventati per imparare.", "Write the code that creates the vettori dictionary with gatto linked to [1, 2] and cane linked to [1, 3], then shows the numbers of cane. These are invented numbers for learning."],
        hint: ["Dizionario con le graffe: parola, due punti, lista di numeri. Poi print(vettori[\"cane\"]).", "Dictionary with curly braces: word, colon, list of numbers. Then print(vettori[\"cane\"])."],
        solution: "vettori = {\"gatto\": [1, 2], \"cane\": [1, 3]}\nprint(vettori[\"cane\"])",
        examples: ["punti = {\"Anna\": [3, 4], \"Luca\": [3, 5]}\nprint(punti[\"Anna\"])", "misure = {\"corto\": [1], \"lungo\": [9]}\nprint(misure[\"lungo\"])"],
        check: { env: { vettori: { gatto: [1, 2], cane: [1, 3] } }, output: ["[1, 3]"], contains: "vettori\\s*=\\s*\\{" }
      }
    },
    {
      name: ["Misurare la somiglianza con la distanza", "Measure similarity with distance"],
      explain: [
        ["Per dire quanto due significati sono simili, si misura la distanza tra i loro numeri: si sottrae un numero dall'altro e si sommano le differenze.", "To say how similar two meanings are, you measure the distance between their numbers: you subtract one number from the other and add up the differences."],
        ["Una differenza può venire negativa: 1 - 3 fa -2. La funzione abs() toglie il segno meno: abs(-2) vale 2. Così la distanza è sempre un numero positivo o zero.", "A difference can come out negative: 1 - 3 makes -2. The abs() function removes the minus sign: abs(-2) is 2. This way the distance is always a positive number or zero."],
        ["Distanza piccola vuol dire numeri vicini, cioè significati simili. Distanza grande vuol dire significati lontani. Nei programmi veri la misura è più precisa, ma l'idea è questa.", "A small distance means close numbers, that is, similar meanings. A large distance means far meanings. In real programs the measure is more precise, but the idea is this."]
      ],
      code: "a = [1, 2]\nb = [1, 3]\ndistanza = abs(a[0] - b[0]) + abs(a[1] - b[1])\nprint(distanza)",
      sim: ["Guarda: a[0] è 1 e b[0] è 1, differenza 0. a[1] è 2 e b[1] è 3, differenza -1, e abs(-1) vale 1. La distanza totale è 0 + 1, cioè 1: piccola, significati simili.", "Watch: a[0] is 1 and b[0] is 1, difference 0. a[1] is 2 and b[1] is 3, difference -1, and abs(-1) is 1. The total distance is 0 + 1, that is 1: small, similar meanings."],
      simCode: "print(abs(2 - 5))",
      practice: {
        q: ["Che cosa vale abs(-4)?", "What is abs(-4)?"],
        options: [["-4", "-4"], ["4", "4"], ["0", "0"]],
        correct: 1,
        why: ["abs() toglie il segno meno: abs(-4) vale 4.", "abs() removes the minus sign: abs(-4) is 4."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "a = [2, 2]\nb = [5, 2]\nprint(abs(a[0] - b[0]) + abs(a[1] - b[1]))",
        options: [
          { t: ["3", "3"], right: true, why: ["Prima differenza: abs(2 - 5) vale 3. Seconda: abs(2 - 2) vale 0. Totale 3.", "First difference: abs(2 - 5) is 3. Second: abs(2 - 2) is 0. Total 3."] },
          { t: ["-3", "-3"], right: false, why: ["abs() toglie il segno meno, quindi la distanza non viene mai negativa: vale 3.", "abs() removes the minus sign, so the distance is never negative: it is 3."] },
          { t: ["7", "7"], right: false, why: ["7 sarebbe 2 + 5. Qui si fa la differenza tra i numeri nella stessa posizione: 2 - 5 e 2 - 2.", "7 would be 2 + 5. Here we take the difference between the numbers in the same position: 2 - 5 and 2 - 2."] }
        ],
        hint: ["Calcola una differenza alla volta, con abs() che toglie il meno.", "Calculate one difference at a time, with abs() removing the minus."]
      },
      compose: {
        q: ["Componi la riga che salva in distanza la differenza senza segno tra a[0] e b[0].", "Build the line that saves in distanza the difference without sign between a[0] and b[0]."],
        pieces: ["distanza", "=", "abs", "(", "a[0]", "-", "b[0]", ")", "+"],
        correct: ["distanza", "=", "abs", "(", "a[0]", "-", "b[0]", ")"],
        why: ["abs(a[0] - b[0]) calcola la differenza e toglie l'eventuale segno meno.", "abs(a[0] - b[0]) calculates the difference and removes any minus sign."],
        solution: "distanza = abs(a[0] - b[0])"
      },
      write: {
        q: ["Scrivi il codice che crea a = [1, 2] e b = [4, 6], poi salva in distanza la somma delle due differenze senza segno, usando abs, e mostra distanza.", "Write the code that creates a = [1, 2] and b = [4, 6], then saves in distanza the sum of the two differences without sign, using abs, and shows distanza."],
        hint: ["distanza = abs(a[0] - b[0]) + abs(a[1] - b[1]), poi print(distanza).", "distanza = abs(a[0] - b[0]) + abs(a[1] - b[1]), then print(distanza)."],
        solution: "a = [1, 2]\nb = [4, 6]\ndistanza = abs(a[0] - b[0]) + abs(a[1] - b[1])\nprint(distanza)",
        examples: ["x = [3, 3]\ny = [3, 5]\nprint(abs(x[0] - y[0]) + abs(x[1] - y[1]))", "print(abs(10 - 4))"],
        check: { env: { distanza: 7 }, output: ["7"], contains: "abs\\s*\\(" }
      }
    },
    {
      name: ["Trovare il significato più simile", "Find the most similar meaning"],
      explain: [
        ["Ora mettiamo insieme le due idee: data una parola cercata con i suoi numeri, guardiamo tutte le altre parole e teniamo quella con la distanza più piccola.", "Now we put the two ideas together: given a searched word with its numbers, we look at all the other words and keep the one with the smallest distance."],
        ["Servono due nomi in memoria: migliore, per la parola più simile trovata finora, e distanza_minima, per la sua distanza. All'inizio distanza_minima è un numero grandissimo, così la prima parola vince sempre.", "We need two names in memory: migliore, for the most similar word found so far, and distanza_minima, for its distance. At the start distanza_minima is a very large number, so the first word always wins."],
        ["Il ciclo for guarda una parola alla volta nel dizionario. Se la sua distanza è più piccola di distanza_minima, aggiorniamo migliore e distanza_minima. Alla fine migliore è la parola più simile.", "The for loop looks at one word at a time in the dictionary. If its distance is smaller than distanza_minima, we update migliore and distanza_minima. At the end migliore is the most similar word."]
      ],
      code: "cercato = [1, 2]\nvettori = {\"cane\": [1, 3], \"automobile\": [8, 9], \"gatto\": [2, 2]}\nmigliore = \"\"\ndistanza_minima = 1000\nfor parola in vettori:\n    v = vettori[parola]\n    distanza = abs(cercato[0] - v[0]) + abs(cercato[1] - v[1])\n    if distanza < distanza_minima:\n        distanza_minima = distanza\n        migliore = parola\nprint(migliore)",
      sim: ["Guarda: cercato è [1, 2]. cane ha distanza 1 e diventa il migliore. automobile ha distanza 14, non vince. gatto ha distanza 1 anche lui: non è più piccola di 1, quindi resta cane. Alla fine print mostra cane. I numeri sono inventati: è una simulazione.", "Watch: cercato is [1, 2]. cane has distance 1 and becomes the best. automobile has distance 14, it does not win. gatto also has distance 1: it is not smaller than 1, so cane stays. At the end print shows cane. The numbers are invented: it is a simulation."],
      simCode: "vettori = {\"cane\": [1, 3], \"automobile\": [8, 9]}\nfor parola in vettori:\n    print(parola)",
      practice: {
        q: ["Perché distanza_minima inizia con un numero grandissimo?", "Why does distanza_minima start with a very large number?"],
        options: [["Perché così la prima parola guardata vince sempre e diventa il migliore provvisorio", "Because this way the first word looked at always wins and becomes the temporary best"], ["Perché i numeri grandi sono più simili", "Because large numbers are more similar"], ["Per errore, dovrebbe iniziare da zero", "By mistake, it should start from zero"]],
        correct: 0,
        why: ["Con un numero grandissimo, la prima distanza è sicuramente più piccola: così abbiamo subito un migliore provvisorio da confrontare.", "With a very large number, the first distance is surely smaller: this way we immediately have a temporary best to compare with."]
      },
      choice: {
        q: ["cercato è [5, 5]. Quale parola vince, cioè ha la distanza più piccola?", "cercato is [5, 5]. Which word wins, that is, has the smallest distance?"],
        code: "vettori = {\"sole\": [5, 6], \"luna\": [9, 9], \"mare\": [4, 5]}",
        options: [
          { t: ["mare, perché viene guardato per ultimo", "mare, because it is looked at last"], right: false, why: ["mare ha distanza 1 come sole, ma il codice aggiorna solo se la distanza è più piccola, non uguale: resta sole, guardato per primo.", "mare has distance 1 like sole, but the code updates only if the distance is smaller, not equal: sole stays, looked at first."] },
          { t: ["luna, distanza 8", "luna, distance 8"], right: false, why: ["luna ha la distanza più grande: significato più lontano, non più simile.", "luna has the largest distance: farthest meaning, not most similar."] },
          { t: ["sole e mare sono pari: vince sole perché guardato per primo", "sole and mare are tied: sole wins because it is looked at first"], right: true, why: ["sole e mare hanno entrambi distanza 1. Il codice aggiorna solo se la distanza è più piccola, non uguale: resta il primo, sole.", "sole and mare both have distance 1. The code updates only if the distance is smaller, not equal: the first one stays, sole."] }
        ],
        hint: ["Calcola le tre distanze da [5, 5] e guarda anche l'ordine nel dizionario.", "Calculate the three distances from [5, 5] and also look at the order in the dictionary."]
      },
      compose: {
        q: ["Componi la riga if che controlla se la distanza è più piccola della distanza minima.", "Build the if line that checks whether the distance is smaller than the minimum distance."],
        pieces: ["if", "distanza", "<", "distanza_minima", ":", ">"],
        correct: ["if", "distanza", "<", "distanza_minima", ":"],
        why: ["Il segno < vuol dire più piccolo: si aggiorna il migliore solo se la nuova distanza è più piccola.", "The < sign means smaller: the best is updated only if the new distance is smaller."],
        solution: "if distanza < distanza_minima:"
      },
      write: {
        q: ["Scrivi il codice che crea cercato = [2, 2] e il dizionario vettori con sole collegato a [2, 3], luna a [7, 7] e mare a [3, 3]. Poi con un ciclo for trova la parola con la distanza più piccola da cercato, salvala in migliore e mostra migliore. Usa abs per le differenze.", "Write the code that creates cercato = [2, 2] and the vettori dictionary with sole linked to [2, 3], luna to [7, 7] and mare to [3, 3]. Then with a for loop find the word with the smallest distance from cercato, save it in migliore and show migliore. Use abs for the differences."],
        hint: ["migliore = \"\" e distanza_minima = 1000. Nel ciclo: v = vettori[parola], distanza con abs, e if distanza < distanza_minima aggiorna i due nomi.", "migliore = \"\" and distanza_minima = 1000. In the loop: v = vettori[parola], distance with abs, and if distanza < distanza_minima update the two names."],
        solution: "cercato = [2, 2]\nvettori = {\"sole\": [2, 3], \"luna\": [7, 7], \"mare\": [3, 3]}\nmigliore = \"\"\ndistanza_minima = 1000\nfor parola in vettori:\n    v = vettori[parola]\n    distanza = abs(cercato[0] - v[0]) + abs(cercato[1] - v[1])\n    if distanza < distanza_minima:\n        distanza_minima = distanza\n        migliore = parola\nprint(migliore)",
        examples: ["cercato = [0, 0]\nvettori = {\"vicino\": [0, 1], \"lontano\": [9, 9]}\nmigliore = \"\"\ndistanza_minima = 1000\nfor parola in vettori:\n    v = vettori[parola]\n    distanza = abs(cercato[0] - v[0]) + abs(cercato[1] - v[1])\n    if distanza < distanza_minima:\n        distanza_minima = distanza\n        migliore = parola\nprint(migliore)", "numeri = {\"a\": 3, \"b\": 8}\nfor chiave in numeri:\n    print(chiave)"],
        check: { env: { migliore: "sole" }, output: ["sole"], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*\\bin\\b[^\\n]*vettori)(?=[\\s\\S]*abs\\s*\\()" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: la domanda dell'utente ha i numeri cercato = [3, 3] (inventati per imparare). I documenti hanno questi numeri: vettori con \"gatto\" collegato a [3, 4], \"automobile\" a [9, 8] e \"cane\" a [4, 4]. Trova con un ciclo for il documento più simile, salvalo in migliore e mostralo.", "Mini-project: the user's question has the numbers cercato = [3, 3] (invented for learning). The documents have these numbers: vettori with \"gatto\" linked to [3, 4], \"automobile\" to [9, 8] and \"cane\" to [4, 4]. With a for loop find the most similar document, save it in migliore and show it."],
    hint: ["Come nell'ultimo argomento: migliore e distanza_minima, ciclo sulle parole, distanza con abs, aggiorna solo se è più piccola.", "As in the last topic: migliore and distanza_minima, loop over the words, distance with abs, update only if it is smaller."],
    solution: "cercato = [3, 3]\nvettori = {\"gatto\": [3, 4], \"automobile\": [9, 8], \"cane\": [4, 4]}\nmigliore = \"\"\ndistanza_minima = 1000\nfor parola in vettori:\n    v = vettori[parola]\n    distanza = abs(cercato[0] - v[0]) + abs(cercato[1] - v[1])\n    if distanza < distanza_minima:\n        distanza_minima = distanza\n        migliore = parola\nprint(migliore)",
    examples: ["cercato = [1, 1]\nvettori = {\"luna\": [1, 2], \"sole\": [6, 6]}\nmigliore = \"\"\ndistanza_minima = 1000\nfor parola in vettori:\n    v = vettori[parola]\n    distanza = abs(cercato[0] - v[0]) + abs(cercato[1] - v[1])\n    if distanza < distanza_minima:\n        distanza_minima = distanza\n        migliore = parola\nprint(migliore)", "a = [2, 2]\nb = [2, 4]\nprint(abs(a[0] - b[0]) + abs(a[1] - b[1]))"],
    check: { env: { migliore: "gatto" }, output: ["gatto"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*abs\\s*\\()(?=[\\s\\S]*<)" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa è un embedding?", "What is an embedding?"],
      options: [
        { t: ["Una lista di numeri che rappresenta il significato di un testo", "A list of numbers that represents the meaning of a text"], right: true, why: ["Significati simili ricevono numeri simili: così si trovano i testi vicini per significato.", "Similar meanings receive similar numbers: this way texts close in meaning are found."] },
        { t: ["Il nome segreto di un documento", "The secret name of a document"], right: false, why: ["Non è un nome: è una lista di numeri che rappresenta il significato.", "It is not a name: it is a list of numbers that represents the meaning."] },
        { t: ["Una risposta inventata dal modello", "An answer invented by the model"], right: false, why: ["Quella è un'allucinazione. L'embedding è la lista di numeri del significato.", "That is a hallucination. The embedding is the list of numbers of the meaning."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea a = [3, 1] e b = [3, 4], poi salva in distanza la somma delle due differenze senza segno con abs e mostra distanza.", "Write the code that creates a = [3, 1] and b = [3, 4], then saves in distanza the sum of the two differences without sign with abs and shows distanza."],
      solution: "a = [3, 1]\nb = [3, 4]\ndistanza = abs(a[0] - b[0]) + abs(a[1] - b[1])\nprint(distanza)",
      check: { env: { distanza: 3 }, output: ["3"], contains: "abs\\s*\\(" }
    },
    {
      type: "choice",
      q: ["Nei programmi veri, chi calcola i numeri di un embedding e quanti sono?", "In real programs, who calculates the numbers of an embedding and how many are there?"],
      options: [
        { t: ["Li inventa la persona, e sono sempre due", "The person invents them, and there are always two"], right: false, why: ["Qui li inventiamo noi solo per imparare. Nei programmi veri li calcola un modello addestrato e sono centinaia.", "Here we invent them only for learning. In real programs a trained model calculates them and there are hundreds."] },
        { t: ["Li calcola un modello addestrato, e sono centinaia", "A trained model calculates them, and there are hundreds"], right: true, why: ["Il modello trasforma il testo in centinaia di numeri: significati simili, numeri simili.", "The model turns the text into hundreds of numbers: similar meanings, similar numbers."] },
        { t: ["Li calcola Python da solo con print", "Python calculates them by itself with print"], right: false, why: ["print mostra soltanto. I numeri li calcola un modello addestrato apposta.", "print only shows. The numbers are calculated by a model trained for that."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea il dizionario vettori con luna collegata a [5, 5] e sole collegato a [6, 5], poi mostra i numeri di luna.", "Write the code that creates the vettori dictionary with luna linked to [5, 5] and sole linked to [6, 5], then shows the numbers of luna."],
      solution: "vettori = {\"luna\": [5, 5], \"sole\": [6, 5]}\nprint(vettori[\"luna\"])",
      check: { env: { vettori: { luna: [5, 5], sole: [6, 5] } }, output: ["[5, 5]"], contains: "vettori\\s*\\[\\s*[\"']luna[\"']\\s*\\]" }
    },
    {
      type: "choice",
      q: ["Due testi hanno distanza 1, altri due hanno distanza 20. Quali hanno il significato più simile?", "Two texts have distance 1, two others have distance 20. Which ones have the most similar meaning?"],
      options: [
        { t: ["Quelli con distanza 20, perché il numero è più grande", "Those with distance 20, because the number is bigger"], right: false, why: ["Distanza grande vuol dire numeri lontani, cioè significati lontani.", "A large distance means far numbers, that is, far meanings."] },
        { t: ["Quelli con distanza 1, perché i numeri sono vicini", "Those with distance 1, because the numbers are close"], right: true, why: ["Distanza piccola vuol dire numeri vicini, cioè significati simili.", "A small distance means close numbers, that is, similar meanings."] },
        { t: ["Non si può sapere dai numeri", "You cannot tell from the numbers"], right: false, why: ["Si può: la distanza misura proprio quanto i significati sono vicini.", "You can: the distance measures exactly how close the meanings are."] }
      ]
    }
  ]
},
{
  n: 35,
  level: 5,
  title: ["RAG passo passo", "RAG step by step"],
  objective: ["Imparare i tre passi del RAG: cercare nei documenti, dare i pezzi trovati al modello, rispondere usando solo quei pezzi.", "Learn the three steps of RAG: search in the documents, give the found pieces to the model, answer using only those pieces."],
  guide: [
    ["RAG è una sigla inglese: vuol dire, in parole semplici, risposta aiutata dalla ricerca nei documenti.", "RAG is an English acronym: in simple words it means an answer helped by searching in the documents."],
    ["Passo 1: cerca nei documenti i pezzi utili per la domanda. Un pezzo di documento si chiama anche chunk.", "Step 1: search in the documents for the pieces useful for the question. A piece of a document is also called a chunk."],
    ["Passo 2: metti i pezzi trovati insieme alla domanda. I pezzi dati al modello si chiamano contesto, e il testo completo dato al modello si chiama prompt.", "Step 2: put the found pieces together with the question. The pieces given to the model are called context, and the complete text given to the model is called the prompt."],
    ["Passo 3: il modello risponde usando il contesto. Se nei documenti non c'è niente di utile, la risposta giusta è dire che non si sa, non inventare.", "Step 3: the model answers using the context. If there is nothing useful in the documents, the right answer is to say that we do not know, not to invent."]
  ],
  topics: [
    {
      name: ["Passo 1: cercare i pezzi utili", "Step 1: search for the useful pieces"],
      explain: [
        ["RAG è una sigla inglese. In parole semplici vuol dire: prima cerca nei documenti, poi fai rispondere il modello con i pezzi trovati davanti agli occhi. Così il modello non deve inventare.", "RAG is an English acronym. In simple words it means: first search in the documents, then let the model answer with the found pieces in front of its eyes. This way the model does not have to invent."],
        ["I documenti lunghi si dividono in pezzi più piccoli: un pezzo si chiama anche chunk, parola inglese che vuol dire pezzo. Qui i nostri documenti sono già corti, quindi ogni documento è un pezzo.", "Long documents are divided into smaller pieces: a piece is also called a chunk, an English word that means piece. Here our documents are already short, so each document is one piece."],
        ["Il passo 1 è la ricerca che conosci già: una funzione cerca() guarda i documenti e restituisce, con return, la lista dei pezzi che contengono la parola cercata. Nei programmi veri la ricerca usa spesso gli embedding della lezione 34.", "Step 1 is the search you already know: a cerca() function looks at the documents and returns, with return, the list of pieces that contain the searched word. In real programs the search often uses the embeddings from lesson 34."]
      ],
      code: "def cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\nrisultato = cerca(\"sole\", documenti)\nprint(len(risultato))\nprint(risultato[0][\"titolo\"])",
      sim: ["Guarda: cerca() guarda i due documenti. Il primo contiene sole e viene aggiunto a trovati con append. Il secondo no. Alla fine return dà la lista con un solo documento: len vale 1 e il titolo è Sole.", "Watch: cerca() looks at the two documents. The first contains sole and is added to trovati with append. The second does not. At the end return gives the list with only one document: len is 1 and the title is Sole."],
      simCode: "documenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}]\nprint(documenti[0][\"testo\"])",
      practice: {
        q: ["Che cosa vuol dire RAG, in parole semplici?", "What does RAG mean, in simple words?"],
        options: [["Risposta aiutata dalla ricerca nei documenti", "An answer helped by searching in the documents"], ["Un modello più grande e più veloce", "A bigger and faster model"], ["Una parola segreta per il modello", "A secret word for the model"]],
        correct: 0,
        why: ["Prima si cerca nei documenti, poi il modello risponde con i pezzi trovati: così non deve inventare.", "First we search in the documents, then the model answers with the found pieces: this way it does not have to invent."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndocumenti = [{\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}, {\"titolo\": \"Lago\", \"testo\": \"Il lago è calmo.\"}]\nprint(len(cerca(\"mare\", documenti)))",
        options: [
          { t: ["1", "1"], right: true, why: ["Solo il documento Mare contiene la parola mare, quindi la lista trovati ha un elemento.", "Only the Mare document contains the word mare, so the trovati list has one element."] },
          { t: ["2", "2"], right: false, why: ["I documenti sono due, ma solo uno contiene mare: cerca() restituisce solo quelli utili.", "There are two documents, but only one contains mare: cerca() returns only the useful ones."] },
          { t: ["0", "0"], right: false, why: ["La parola mare c'è nel primo documento, e lower() aiuta con le maiuscole.", "The word mare is in the first document, and lower() helps with capital letters."] }
        ],
        hint: ["Conta quanti documenti contengono la parola mare.", "Count how many documents contain the word mare."]
      },
      compose: {
        q: ["Componi la riga che aggiunge il documento alla lista trovati.", "Build the line that adds the document to the trovati list."],
        pieces: ["trovati", ".append", "(", "documento", ")", ".lower"],
        correct: ["trovati", ".append", "(", "documento", ")"],
        why: ["append aggiunge un elemento alla fine della lista: qui aggiunge il documento trovato.", "append adds an element at the end of the list: here it adds the found document."],
        solution: "trovati.append(documento)"
      },
      write: {
        q: ["Scrivi la funzione cerca(parola, documenti) che restituisce la lista dei documenti il cui testo contiene la parola, usando lower(). Poi crea documenti con Sole (testo \"Il sole scalda.\") e Luna (testo \"La luna brilla.\"), cerca \"luna\" e mostra quanti documenti hai trovato con len.", "Write the cerca(parola, documenti) function that returns the list of documents whose text contains the word, using lower(). Then create documenti with Sole (testo \"Il sole scalda.\") and Luna (testo \"La luna brilla.\"), search for \"luna\" and show how many documents you found with len."],
        hint: ["Dentro cerca: trovati = [], ciclo for, if parola in documento[\"testo\"].lower(): append, alla fine return trovati. Fuori: print(len(cerca(\"luna\", documenti))).", "Inside cerca: trovati = [], for loop, if parola in documento[\"testo\"].lower(): append, at the end return trovati. Outside: print(len(cerca(\"luna\", documenti)))."],
        solution: "def cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\nprint(len(cerca(\"luna\", documenti)))",
        examples: ["def conta(parola, frasi):\n    totale = 0\n    for frase in frasi:\n        if parola in frase.lower():\n            totale = totale + 1\n    return totale\n\nprint(conta(\"sole\", [\"Il sole scalda.\", \"La luna brilla.\"]))", "nomi = []\nnomi.append(\"Anna\")\nprint(len(nomi))"],
        check: { output: ["1"], contains: "(?=[\\s\\S]*\\bdef\\s+cerca\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\))(?=[\\s\\S]*\\.append\\s*\\()(?=[\\s\\S]*\\breturn\\b)" }
      }
    },
    {
      name: ["Passo 2: preparare il contesto e il prompt", "Step 2: prepare the context and the prompt"],
      explain: [
        ["I pezzi trovati dalla ricerca, messi insieme, si chiamano contesto: sono le informazioni che diamo al modello insieme alla domanda.", "The pieces found by the search, put together, are called the context: they are the information we give to the model together with the question."],
        ["Il testo completo che si dà al modello si chiama prompt: dentro ci sono le istruzioni, il contesto e la domanda. Per esempio: \"Rispondi usando solo questi documenti: ... Domanda: ...\".", "The complete text given to the model is called the prompt: inside it there are the instructions, the context and the question. For example: \"Answer using only these documents: ... Question: ...\"."],
        ["In Python il contesto si costruisce un pezzo alla volta: si parte da un testo vuoto e si aggiunge ogni documento trovato, con il suo titolo. Il segno += aggiunge testo a quello che c'è già.", "In Python the context is built one piece at a time: you start from an empty text and add each found document, with its title. The += sign adds text to what is already there."]
      ],
      code: "trovati = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}]\ncontesto = \"\"\nfor documento in trovati:\n    contesto += documento[\"titolo\"] + \": \" + documento[\"testo\"] + \" \"\ndomanda = \"Che cosa scalda la terra?\"\nprompt = \"Rispondi usando solo questi documenti: \" + contesto + \"Domanda: \" + domanda\nprint(prompt)",
      sim: ["Guarda: contesto parte vuoto. Il ciclo aggiunge titolo e testo del documento trovato. Poi prompt unisce istruzioni, contesto e domanda in un solo testo, pronto da dare al modello. Qui non c'è nessun modello vero: prepariamo solo il testo.", "Watch: contesto starts empty. The loop adds the title and text of the found document. Then prompt joins instructions, context and question into one text, ready to give to the model. Here there is no real model: we only prepare the text."],
      simCode: "contesto = \"\"\ncontesto += \"Sole: Il sole scalda. \"\nprint(contesto)",
      practice: {
        q: ["Che cosa è il contesto, nel RAG?", "What is the context, in RAG?"],
        options: [["La domanda dell'utente", "The user's question"], ["I pezzi di documento trovati, dati al modello insieme alla domanda", "The pieces of document found, given to the model together with the question"], ["La risposta finale", "The final answer"]],
        correct: 1,
        why: ["Il contesto sono i pezzi trovati dalla ricerca: il modello risponde usando quelli.", "The context is the pieces found by the search: the model answers using those."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "contesto = \"\"\ncontesto += \"Sole: scalda. \"\ncontesto += \"Luna: brilla.\"\nprint(contesto)",
        options: [
          { t: ["Sole: scalda. Luna: brilla.", "Sole: scalda. Luna: brilla."], right: true, why: ["Ogni += aggiunge testo alla fine: alla fine ci sono entrambi i pezzi, uno dopo l'altro.", "Each += adds text at the end: at the end both pieces are there, one after the other."] },
          { t: ["Luna: brilla.", "Luna: brilla."], right: false, why: ["+= aggiunge, non sostituisce. Per sostituire servirebbe solo =.", "+= adds, it does not replace. To replace you would need only =."] },
          { t: ["Un errore", "An error"], right: false, why: ["Aggiungere testo a un testo con += è corretto in Python.", "Adding text to a text with += is correct in Python."] }
        ],
        hint: ["+= vuol dire: prendi quello che c'è già e aggiungi.", "+= means: take what is already there and add."]
      },
      compose: {
        q: ["Componi la riga che aggiunge titolo e testo del documento al contesto.", "Build the line that adds the title and text of the document to the context."],
        pieces: ["contesto", "+=", "documento[\"titolo\"]", "+", "\": \"", "+", "documento[\"testo\"]", "-"],
        correct: ["contesto", "+=", "documento[\"titolo\"]", "+", "\": \"", "+", "documento[\"testo\"]"],
        why: ["Con += si aggiunge al contesto il titolo, poi \": \", poi il testo del documento.", "With += you add to the context the title, then \": \", then the text of the document."],
        solution: "contesto += documento[\"titolo\"] + \": \" + documento[\"testo\"]"
      },
      write: {
        q: ["Scrivi il codice che crea trovati con un documento titolo \"Luna\" e testo \"La luna brilla.\", poi costruisce contesto partendo da testo vuoto e aggiungendo con un ciclo for titolo, \": \" e testo di ogni documento, e mostra contesto.", "Write the code that creates trovati with one document titolo \"Luna\" and testo \"La luna brilla.\", then builds contesto starting from empty text and adding with a for loop the title, \": \" and text of each document, and shows contesto."],
        hint: ["contesto = \"\", poi for documento in trovati: dentro, contesto += documento[\"titolo\"] + \": \" + documento[\"testo\"]. Alla fine print(contesto).", "contesto = \"\", then for documento in trovati: inside, contesto += documento[\"titolo\"] + \": \" + documento[\"testo\"]. At the end print(contesto)."],
        solution: "trovati = [{\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\ncontesto = \"\"\nfor documento in trovati:\n    contesto += documento[\"titolo\"] + \": \" + documento[\"testo\"]\nprint(contesto)",
        examples: ["frasi = [\"Il sole scalda.\", \"La luna brilla.\"]\ntesto = \"\"\nfor frase in frasi:\n    testo += frase + \" \"\nprint(testo)", "saluto = \"Ciao\"\nsaluto += \" Anna\"\nprint(saluto)"],
        check: { env: { contesto: "Luna: La luna brilla." }, output: ["Luna: La luna brilla."], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*\\bin\\b[^\\n]*trovati)(?=[\\s\\S]*contesto\\s*(\\+=|=\\s*contesto\\s*\\+))" }
      }
    },
    {
      name: ["Passo 3: rispondere solo con il contesto", "Step 3: answer only with the context"],
      explain: [
        ["Nel passo 3 il modello legge il prompt e scrive la risposta usando il contesto. Nei programmi veri lo fa un modello vero, collegato con una chiave di accesso: qui non abbiamo né modello né chiave.", "In step 3 the model reads the prompt and writes the answer using the context. In real programs a real model does this, connected with an access key: here we have neither a model nor a key."],
        ["Per imparare i passi, simuliamo il modello con una piccola funzione Python: se il contesto è vuoto, risponde che non lo sa; se c'è contesto, lo ripete come risposta. È una simulazione dichiarata: una funzione così non capisce niente, ma ci fa vedere il giro completo.", "To learn the steps, we simulate the model with a small Python function: if the context is empty, it answers that it does not know; if there is context, it repeats it as the answer. It is a declared simulation: such a function understands nothing, but it lets us see the complete round."],
        ["La regola importante è questa: se la ricerca non trova niente, la risposta giusta è \"non lo so\" oppure \"non trovato nei documenti\". Inventare una risposta è l'errore da evitare.", "The important rule is this: if the search finds nothing, the right answer is \"I do not know\" or \"not found in the documents\". Inventing an answer is the mistake to avoid."]
      ],
      code: "# Simulazione didattica: nessun modello vero, nessuna chiave.\ndef rispondi(contesto):\n    if contesto == \"\":\n        return \"Non lo so: non ho trovato niente nei documenti.\"\n    return \"Secondo i documenti: \" + contesto\n\nprint(rispondi(\"Sole: Il sole scalda la terra.\"))\nprint(rispondi(\"\"))",
      sim: ["Guarda: la prima chiamata ha un contesto, quindi la funzione restituisce \"Secondo i documenti:\" più il contesto. La seconda ha il contesto vuoto, quindi restituisce \"Non lo so\". Nessun modello vero ha risposto: è la nostra funzione.", "Watch: the first call has a context, so the function returns \"Secondo i documenti:\" plus the context. The second has an empty context, so it returns \"Non lo so\". No real model answered: it is our function."],
      simCode: "contesto = \"\"\nif contesto == \"\":\n    print(\"Non lo so.\")",
      practice: {
        q: ["La ricerca non trova niente nei documenti. Che cosa deve rispondere il programma?", "The search finds nothing in the documents. What should the program answer?"],
        options: [["Una risposta inventata ma scritta bene", "An invented but well-written answer"], ["Che non lo sa, o che non è stato trovato nei documenti", "That it does not know, or that it was not found in the documents"], ["Niente, si chiude senza dire niente", "Nothing, it closes without saying anything"]],
        correct: 1,
        why: ["Senza contesto, inventare è un'allucinazione. La risposta onesta è dire che non si sa.", "Without context, inventing is a hallucination. The honest answer is to say that we do not know."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def rispondi(contesto):\n    if contesto == \"\":\n        return \"Non lo so.\"\n    return \"Secondo i documenti: \" + contesto\n\nprint(rispondi(\"\"))",
        options: [
          { t: ["Non lo so.", "Non lo so."], right: true, why: ["Il contesto è vuoto, quindi l'if è vero e la funzione restituisce \"Non lo so.\".", "The context is empty, so the if is true and the function returns \"Non lo so.\"."] },
          { t: ["Secondo i documenti: ", "Secondo i documenti: "], right: false, why: ["Quella riga viene eseguita solo se il contesto non è vuoto. Qui è vuoto.", "That line runs only if the context is not empty. Here it is empty."] },
          { t: ["Un errore", "An error"], right: false, why: ["Confrontare un testo con il testo vuoto usando == è corretto.", "Comparing a text with the empty text using == is correct."] }
        ],
        hint: ["Guarda che cosa viene passato alla funzione: è un testo vuoto?", "Look at what is passed to the function: is it an empty text?"]
      },
      compose: {
        q: ["Componi la riga if che controlla se il contesto è vuoto.", "Build the if line that checks whether the context is empty."],
        pieces: ["if", "contesto", "==", "\"\"", ":", "!="],
        correct: ["if", "contesto", "==", "\"\"", ":"],
        why: ["Il testo vuoto si scrive con due virgolette senza niente dentro, e == confronta i due testi.", "The empty text is written with two quotes with nothing inside, and == compares the two texts."],
        solution: "if contesto == \"\":"
      },
      write: {
        q: ["Scrivi la funzione rispondi(contesto) della simulazione: se contesto è vuoto restituisce \"Non lo so.\", altrimenti restituisce \"Secondo i documenti: \" + contesto. Poi mostra rispondi(\"Mare: Il mare è blu.\") e rispondi(\"\").", "Write the rispondi(contesto) function of the simulation: if contesto is empty it returns \"Non lo so.\", otherwise it returns \"Secondo i documenti: \" + contesto. Then show rispondi(\"Mare: Il mare è blu.\") and rispondi(\"\")."],
        hint: ["def rispondi(contesto): dentro, if contesto == \"\": return \"Non lo so.\". Sotto, fuori dall'if: return \"Secondo i documenti: \" + contesto. Poi due print.", "def rispondi(contesto): inside, if contesto == \"\": return \"Non lo so.\". Below, outside the if: return \"Secondo i documenti: \" + contesto. Then two prints."],
        solution: "def rispondi(contesto):\n    if contesto == \"\":\n        return \"Non lo so.\"\n    return \"Secondo i documenti: \" + contesto\n\nprint(rispondi(\"Mare: Il mare è blu.\"))\nprint(rispondi(\"\"))",
        examples: ["def saluta(nome):\n    if nome == \"\":\n        return \"Ciao!\"\n    return \"Ciao \" + nome\n\nprint(saluta(\"Anna\"))", "def doppio(numero):\n    return numero * 2\n\nprint(doppio(4))"],
        check: { output: ["Secondo i documenti: Mare: Il mare è blu.", "Non lo so."], contains: "(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*\\bif\\b[^\\n]*==\\s*[\"'][\"'])(?=[\\s\\S]*\\breturn\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto RAG completo (simulazione, nessun modello vero): crea documenti con Sole (testo \"Il sole scalda la terra.\") e Luna (testo \"La luna brilla.\"). Scrivi cerca(parola, documenti) che restituisce i documenti che contengono la parola. Cerca \"sole\", costruisci il contesto con titolo e testo dei trovati, poi scrivi rispondi(contesto) come nella lezione e mostra la risposta.", "Complete RAG mini-project (simulation, no real model): create documenti with Sole (testo \"Il sole scalda la terra.\") and Luna (testo \"La luna brilla.\"). Write cerca(parola, documenti) that returns the documents containing the word. Search for \"sole\", build the context with title and text of those found, then write rispondi(contesto) as in the lesson and show the answer."],
    hint: ["Tre pezzi in ordine: cerca() con for, if e append; contesto costruito con +=; rispondi() con l'if sul contesto vuoto. Alla fine print(rispondi(contesto)).", "Three pieces in order: cerca() with for, if and append; context built with +=; rispondi() with the if on the empty context. At the end print(rispondi(contesto))."],
    solution: "def cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndef rispondi(contesto):\n    if contesto == \"\":\n        return \"Non lo so.\"\n    return \"Secondo i documenti: \" + contesto\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\ntrovati = cerca(\"sole\", documenti)\ncontesto = \"\"\nfor documento in trovati:\n    contesto += documento[\"titolo\"] + \": \" + documento[\"testo\"]\nprint(rispondi(contesto))",
    examples: ["def cerca(parola, frasi):\n    trovate = []\n    for frase in frasi:\n        if parola in frase.lower():\n            trovate.append(frase)\n    return trovate\n\nprint(cerca(\"mare\", [\"Il mare è blu.\", \"Il lago è calmo.\"]))", "contesto = \"\"\ncontesto += \"Luna: La luna brilla.\"\nprint(contesto)"],
    check: { output: ["Secondo i documenti: Sole: Il sole scalda la terra."], contains: "(?=[\\s\\S]*\\bdef\\s+cerca\\s*\\()(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*contesto\\s*(\\+=|=\\s*contesto\\s*\\+))" }
  },
  test: [
    {
      type: "choice",
      q: ["Qual è l'ordine giusto dei tre passi del RAG?", "What is the right order of the three RAG steps?"],
      options: [
        { t: ["Rispondi, cerca nei documenti, prepara il contesto", "Answer, search in the documents, prepare the context"], right: false, why: ["Se rispondi prima di cercare, il modello non ha i documenti davanti e può inventare.", "If you answer before searching, the model does not have the documents in front of it and may invent."] },
        { t: ["Cerca nei documenti, prepara il contesto, rispondi usando il contesto", "Search in the documents, prepare the context, answer using the context"], right: true, why: ["Prima la ricerca, poi il contesto nel prompt, poi la risposta basata sul contesto.", "First the search, then the context in the prompt, then the answer based on the context."] },
        { t: ["Prepara il contesto, rispondi, cerca nei documenti", "Prepare the context, answer, search in the documents"], right: false, why: ["Il contesto viene dai pezzi trovati: senza ricerca non c'è contesto.", "The context comes from the found pieces: without searching there is no context."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea trovati con un documento titolo \"Mare\" e testo \"Il mare è blu.\", poi costruisce contesto partendo da testo vuoto e aggiungendo con un ciclo for titolo, \": \" e testo, e mostra contesto.", "Write the code that creates trovati with one document titolo \"Mare\" and testo \"Il mare è blu.\", then builds contesto starting from empty text and adding with a for loop the title, \": \" and text, and shows contesto."],
      solution: "trovati = [{\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}]\ncontesto = \"\"\nfor documento in trovati:\n    contesto += documento[\"titolo\"] + \": \" + documento[\"testo\"]\nprint(contesto)",
      check: { env: { contesto: "Mare: Il mare è blu." }, output: ["Mare: Il mare è blu."], contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*trovati" }
    },
    {
      type: "choice",
      q: ["Che cosa è il prompt?", "What is the prompt?"],
      options: [
        { t: ["Solo la domanda dell'utente", "Only the user's question"], right: false, why: ["Nel RAG il prompt contiene anche istruzioni e contesto, non solo la domanda.", "In RAG the prompt also contains instructions and context, not only the question."] },
        { t: ["Il testo completo dato al modello: istruzioni, contesto e domanda", "The complete text given to the model: instructions, context and question"], right: true, why: ["Il modello legge tutto il prompt e risponde usando il contesto che sta dentro.", "The model reads the whole prompt and answers using the context inside it."] },
        { t: ["La chiave segreta per usare il modello", "The secret key to use the model"], right: false, why: ["La chiave è un'altra cosa: serve per accedere al servizio del modello. Il prompt è il testo dato al modello.", "The key is something else: it is for accessing the model service. The prompt is the text given to the model."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi la funzione rispondi(contesto): se contesto è vuoto restituisce \"Non lo so.\", altrimenti restituisce \"Secondo i documenti: \" + contesto. Poi mostra rispondi(\"\").", "Write the rispondi(contesto) function: if contesto is empty it returns \"Non lo so.\", otherwise it returns \"Secondo i documenti: \" + contesto. Then show rispondi(\"\")."],
      solution: "def rispondi(contesto):\n    if contesto == \"\":\n        return \"Non lo so.\"\n    return \"Secondo i documenti: \" + contesto\n\nprint(rispondi(\"\"))",
      check: { output: ["Non lo so."], contains: "(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\breturn\\b)" }
    },
    {
      type: "choice",
      q: ["Nella nostra simulazione RAG, chi scrive la risposta?", "In our RAG simulation, who writes the answer?"],
      options: [
        { t: ["Un modello vero collegato con una chiave", "A real model connected with a key"], right: false, why: ["Qui non c'è nessun modello vero e nessuna chiave: risponde la nostra piccola funzione Python.", "Here there is no real model and no key: our small Python function answers."] },
        { t: ["La nostra funzione Python, che ripete il contesto o dice che non lo sa", "Our Python function, which repeats the context or says it does not know"], right: true, why: ["È una simulazione dichiarata per imparare i passi: la funzione non capisce, ma il giro è quello vero.", "It is a declared simulation to learn the steps: the function does not understand, but the round is the real one."] },
        { t: ["Python da solo, perché capisce i documenti", "Python by itself, because it understands the documents"], right: false, why: ["Python esegue le nostre istruzioni: non capisce i documenti e non scrive risposte da solo.", "Python runs our instructions: it does not understand documents and does not write answers by itself."] }
      ]
    }
  ]
},
{
  n: 36,
  level: 5,
  title: ["Citazioni e verifica delle fonti", "Citations and checking sources"],
  objective: ["Imparare a citare la fonte di ogni risposta e a verificare che la fonte esista davvero e dica davvero quella cosa.", "Learn to cite the source of every answer and to check that the source really exists and really says that thing."],
  guide: [
    ["Citare vuol dire dire da quale documento viene l'informazione: la fonte è quel documento.", "Citing means saying which document the information comes from: the source is that document."],
    ["Una citazione si scrive vicino alla risposta, per esempio: Il sole scalda la terra. (Fonte: Sole)", "A citation is written next to the answer, for example: Il sole scalda la terra. (Fonte: Sole)"],
    ["Verificare vuol dire controllare due cose: la fonte esiste nei documenti, e nel suo testo c'è davvero l'informazione detta.", "Checking means verifying two things: the source exists in the documents, and in its text the stated information is really there."],
    ["Anche un modello può citare una fonte inventata: per questo la verifica la fa il programma, non il modello.", "A model can also cite an invented source: that is why the program does the checking, not the model."]
  ],
  topics: [
    {
      name: ["Citare la fonte", "Cite the source"],
      explain: [
        ["Citare vuol dire dire da dove viene un'informazione. La fonte è il documento da cui viene: per questo nei nostri documenti salviamo sempre il titolo insieme al testo.", "Citing means saying where a piece of information comes from. The source is the document it comes from: that is why in our documents we always save the title together with the text."],
        ["La citazione si scrive vicino alla risposta, così chi legge può controllare. Per esempio: \"Il sole scalda la terra. (Fonte: Sole)\".", "The citation is written next to the answer, so whoever reads can check. For example: \"Il sole scalda la terra. (Fonte: Sole)\"."],
        ["In Python la citazione si costruisce unendo testo e titolo, oppure con una f-string: f\"{testo} (Fonte: {titolo})\".", "In Python the citation is built by joining text and title, or with an f-string: f\"{testo} (Fonte: {titolo})\"."]
      ],
      code: "documento = {\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}\nprint(f\"{documento['testo']} (Fonte: {documento['titolo']})\")",
      sim: ["Guarda: la f-string mette dentro la frase il testo del documento e il suo titolo. Il risultato è la risposta con la fonte scritta vicino, pronta da controllare.", "Watch: the f-string puts the document text and its title inside the sentence. The result is the answer with the source written next to it, ready to be checked."],
      simCode: "titolo = \"Sole\"\nprint(f\"(Fonte: {titolo})\")",
      practice: {
        q: ["Che cosa vuol dire citare la fonte?", "What does citing the source mean?"],
        options: [["Dire da quale documento viene l'informazione", "Saying which document the information comes from"], ["Scrivere la risposta più lunga", "Writing a longer answer"], ["Ripetere la domanda", "Repeating the question"]],
        correct: 0,
        why: ["La citazione dice da dove viene l'informazione, così chi legge può controllare.", "The citation says where the information comes from, so whoever reads can check."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "documento = {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}\nprint(documento[\"testo\"] + \" (Fonte: \" + documento[\"titolo\"] + \")\")",
        options: [
          { t: ["La luna brilla. (Fonte: Luna)", "La luna brilla. (Fonte: Luna)"], right: true, why: ["Il codice unisce testo, \" (Fonte: \", titolo e \")\": risposta con citazione.", "The code joins text, \" (Fonte: \", title and \")\": answer with citation."] },
          { t: ["Luna (Fonte: La luna brilla.)", "Luna (Fonte: La luna brilla.)"], right: false, why: ["Prima viene il testo, poi la fonte tra parentesi: non il contrario.", "First comes the text, then the source in parentheses: not the other way round."] },
          { t: ["La luna brilla.Luna", "La luna brilla.Luna"], right: false, why: ["In mezzo ci sono anche i pezzi \" (Fonte: \" e \")\", uniti con +.", "In between there are also the pieces \" (Fonte: \" and \")\", joined with +."] }
        ],
        hint: ["Segui i pezzi uniti con + da sinistra a destra.", "Follow the pieces joined with + from left to right."]
      },
      compose: {
        q: ["Componi la riga che mostra solo la fonte del documento, con la f-string.", "Build the line that shows only the source of the document, with the f-string."],
        pieces: ["print", "(", "f\"(Fonte: {documento['titolo']})\"", ")", "\"testo\""],
        correct: ["print", "(", "f\"(Fonte: {documento['titolo']})\"", ")"],
        why: ["Nella f-string, {documento['titolo']} mette nella frase il titolo del documento.", "In the f-string, {documento['titolo']} puts the document title into the sentence."],
        solution: "print(f\"(Fonte: {documento['titolo']})\")"
      },
      write: {
        q: ["Scrivi il codice che crea documento con titolo \"Mare\" e testo \"Il mare è blu.\", poi mostra il testo con la citazione, così: Il mare è blu. (Fonte: Mare). Puoi usare una f-string o unire i testi con +.", "Write the code that creates documento with titolo \"Mare\" and testo \"Il mare è blu.\", then shows the text with the citation, like this: Il mare è blu. (Fonte: Mare). You can use an f-string or join the texts with +."],
        hint: ["print(f\"{documento['testo']} (Fonte: {documento['titolo']})\") oppure unisci i pezzi con +.", "print(f\"{documento['testo']} (Fonte: {documento['titolo']})\") or join the pieces with +."],
        solution: "documento = {\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}\nprint(f\"{documento['testo']} (Fonte: {documento['titolo']})\")",
        examples: ["libro = {\"titolo\": \"Storie\", \"testo\": \"C'era una volta.\"}\nprint(libro[\"testo\"] + \" (Fonte: \" + libro[\"titolo\"] + \")\")", "nome = \"Anna\"\nprint(f\"Ciao {nome}\")"],
        check: { output: ["Il mare è blu. (Fonte: Mare)"], contains: "documento\\s*\\[\\s*[\"']titolo[\"']\\s*\\]" }
      }
    },
    {
      name: ["Verificare che la fonte esista", "Check that the source exists"],
      explain: [
        ["Una citazione scritta bene non basta: anche un modello può inventare una fonte che non esiste, con un titolo che sembra vero. Per questo la verifica la fa il programma, guardando i documenti veri.", "A well-written citation is not enough: a model can also invent a source that does not exist, with a title that looks real. That is why the program does the checking, looking at the real documents."],
        ["Verificare la fonte vuol dire cercare il suo titolo tra i documenti: se il titolo c'è, la fonte esiste; se non c'è, la citazione è falsa o sbagliata.", "Checking the source means looking for its title among the documents: if the title is there, the source exists; if it is not there, the citation is false or wrong."],
        ["In Python si scrive una funzione verifica(fonte, documenti): guarda un documento alla volta e restituisce True appena trova il titolo, altrimenti alla fine restituisce False.", "In Python you write a verifica(fonte, documenti) function: it looks at one document at a time and returns True as soon as it finds the title, otherwise at the end it returns False."]
      ],
      code: "def verifica(fonte, documenti):\n    for documento in documenti:\n        if documento[\"titolo\"] == fonte:\n            return True\n    return False\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\nprint(verifica(\"Sole\", documenti))\nprint(verifica(\"Stelle\", documenti))",
      sim: ["Guarda: verifica(\"Sole\", documenti) trova il titolo Sole nel primo documento e restituisce subito True. verifica(\"Stelle\", documenti) guarda tutti i documenti, non trova Stelle e alla fine restituisce False: quella fonte non esiste.", "Watch: verifica(\"Sole\", documenti) finds the title Sole in the first document and immediately returns True. verifica(\"Stelle\", documenti) looks at all the documents, does not find Stelle and at the end returns False: that source does not exist."],
      simCode: "documenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}]\nfor documento in documenti:\n    print(documento[\"titolo\"] == \"Sole\")",
      practice: {
        q: ["Perché la verifica della fonte la deve fare il programma e non il modello?", "Why must the program check the source and not the model?"],
        options: [["Perché il programma è più veloce a scrivere", "Because the program writes faster"], ["Perché anche il modello può inventare una fonte che non esiste", "Because the model can also invent a source that does not exist"], ["Perché il modello non sa leggere i titoli", "Because the model cannot read titles"]],
        correct: 1,
        why: ["Una citazione può essere inventata: solo il controllo sui documenti veri dice se la fonte esiste.", "A citation can be invented: only checking against the real documents says whether the source exists."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def verifica(fonte, documenti):\n    for documento in documenti:\n        if documento[\"titolo\"] == fonte:\n            return True\n    return False\n\ndocumenti = [{\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}]\nprint(verifica(\"Lago\", documenti))",
        options: [
          { t: ["True", "True"], right: false, why: ["Nei documenti c'è solo Mare. Il titolo Lago non viene trovato.", "In the documents there is only Mare. The title Lago is not found."] },
          { t: ["False", "False"], right: true, why: ["Il ciclo finisce senza trovare Lago, quindi la funzione restituisce False: la fonte non esiste.", "The loop ends without finding Lago, so the function returns False: the source does not exist."] },
          { t: ["Mare", "Mare"], right: false, why: ["La funzione restituisce solo True o False, non i titoli.", "The function returns only True or False, not the titles."] }
        ],
        hint: ["Cerca il titolo Lago tra i documenti: c'è?", "Look for the title Lago among the documents: is it there?"]
      },
      compose: {
        q: ["Componi la riga if che controlla se il titolo del documento è uguale alla fonte cercata.", "Build the if line that checks whether the document title is equal to the searched source."],
        pieces: ["if", "documento[\"titolo\"]", "==", "fonte", ":", "!="],
        correct: ["if", "documento[\"titolo\"]", "==", "fonte", ":"],
        why: ["== confronta i due testi: titolo del documento e fonte cercata.", "== compares the two texts: document title and searched source."],
        solution: "if documento[\"titolo\"] == fonte:"
      },
      write: {
        q: ["Scrivi la funzione verifica(fonte, documenti) che restituisce True se un documento ha quel titolo, altrimenti False. Poi crea documenti con Mare (testo \"Il mare è blu.\") e Lago (testo \"Il lago è calmo.\"), e mostra verifica(\"Lago\", documenti) e verifica(\"Fiume\", documenti).", "Write the verifica(fonte, documenti) function that returns True if a document has that title, otherwise False. Then create documenti with Mare (testo \"Il mare è blu.\") and Lago (testo \"Il lago è calmo.\"), and show verifica(\"Lago\", documenti) and verifica(\"Fiume\", documenti)."],
        hint: ["Ciclo for sui documenti: se documento[\"titolo\"] == fonte, return True. Dopo il ciclo, fuori dal for: return False.", "For loop over the documents: if documento[\"titolo\"] == fonte, return True. After the loop, outside the for: return False."],
        solution: "def verifica(fonte, documenti):\n    for documento in documenti:\n        if documento[\"titolo\"] == fonte:\n            return True\n    return False\n\ndocumenti = [{\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}, {\"titolo\": \"Lago\", \"testo\": \"Il lago è calmo.\"}]\nprint(verifica(\"Lago\", documenti))\nprint(verifica(\"Fiume\", documenti))",
        examples: ["def esiste(nome, nomi):\n    for elemento in nomi:\n        if elemento == nome:\n            return True\n    return False\n\nprint(esiste(\"Anna\", [\"Anna\", \"Luca\"]))", "titoli = [\"Sole\", \"Luna\"]\nprint(\"Sole\" in titoli)"],
        check: { output: ["True", "False"], contains: "(?=[\\s\\S]*\\bdef\\s+verifica\\s*\\()(?=[\\s\\S]*\\breturn\\s+True\\b)(?=[\\s\\S]*\\breturn\\s+False\\b)" }
      }
    },
    {
      name: ["Verificare che la fonte dica davvero quella cosa", "Check that the source really says that thing"],
      explain: [
        ["La fonte può esistere ma non dire quello che la risposta afferma. Esempio: la risposta dice \"il sole è freddo (Fonte: Sole)\", ma il documento Sole dice \"il sole scalda\". La fonte esiste, l'informazione è falsa.", "The source may exist but not say what the answer claims. Example: the answer says \"il sole è freddo (Fonte: Sole)\", but the Sole document says \"il sole scalda\". The source exists, the information is false."],
        ["Quindi la verifica completa controlla due cose: il titolo esiste, e nel testo di quel documento c'è la parola o la frase importante della risposta. Per la seconda si usa in con lower(), come nella ricerca.", "So the complete check verifies two things: the title exists, and in the text of that document there is the important word or phrase from the answer. For the second one you use in with lower(), as in the search."],
        ["Se una delle due verifiche fallisce, la risposta non va mostrata come vera: si dice che non è stata trovata nei documenti, oppure si cerca di nuovo. Mai fidarsi della citazione senza controllo.", "If one of the two checks fails, the answer must not be shown as true: you say it was not found in the documents, or you search again. Never trust a citation without checking."]
      ],
      code: "def verifica_tutto(fonte, parola, documenti):\n    for documento in documenti:\n        if documento[\"titolo\"] == fonte:\n            return parola in documento[\"testo\"].lower()\n    return False\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}]\nprint(verifica_tutto(\"Sole\", \"scalda\", documenti))\nprint(verifica_tutto(\"Sole\", \"freddo\", documenti))",
      sim: ["Guarda: la prima verifica trova il documento Sole e la parola scalda c'è nel testo: True. La seconda trova il documento, ma freddo non c'è: False. La fonte esiste, ma non dice quella cosa.", "Watch: the first check finds the Sole document and the word scalda is in the text: True. The second finds the document, but freddo is not there: False. The source exists, but it does not say that thing."],
      simCode: "documento = {\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}\nprint(\"scalda\" in documento[\"testo\"].lower())",
      practice: {
        q: ["La fonte esiste, ma nel suo testo non c'è l'informazione detta nella risposta. La risposta è verificata?", "The source exists, but in its text the information stated in the answer is not there. Is the answer checked?"],
        options: [["Sì, basta che la fonte esista", "Yes, it is enough that the source exists"], ["No: deve anche dire davvero quella cosa", "No: it must also really say that thing"], ["Sì, se la risposta è scritta bene", "Yes, if the answer is well written"]],
        correct: 1,
        why: ["Servono tutte e due le verifiche: fonte esistente e informazione presente nel suo testo.", "Both checks are needed: existing source and information present in its text."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "documenti = [{\"titolo\": \"Luna\", \"testo\": \"La luna brilla di notte.\"}]\nfor documento in documenti:\n    if documento[\"titolo\"] == \"Luna\":\n        print(\"giorno\" in documento[\"testo\"].lower())",
        options: [
          { t: ["True", "True"], right: false, why: ["Nel testo c'è notte, non giorno: la parola giorno non viene trovata.", "In the text there is notte, not giorno: the word giorno is not found."] },
          { t: ["False", "False"], right: true, why: ["Il documento Luna esiste, ma la parola giorno non sta nel suo testo: in dà False.", "The Luna document exists, but the word giorno is not in its text: in gives False."] },
          { t: ["Niente", "Nothing"], right: false, why: ["Il titolo Luna viene trovato, quindi il print dentro l'if viene eseguito e mostra False.", "The title Luna is found, so the print inside the if runs and shows False."] }
        ],
        hint: ["Prima guarda se il titolo c'è, poi se la parola c'è nel testo.", "First look whether the title is there, then whether the word is in the text."]
      },
      compose: {
        q: ["Componi la riga che restituisce se la parola sta nel testo del documento reso minuscolo.", "Build the line that returns whether the word is in the document text made lowercase."],
        pieces: ["return", "parola", "in", "documento[\"testo\"].lower()", "=="],
        correct: ["return", "parola", "in", "documento[\"testo\"].lower()"],
        why: ["parola in testo vale True o False, e return lo restituisce subito come risultato della verifica.", "parola in testo is True or False, and return gives it back immediately as the result of the check."],
        solution: "return parola in documento[\"testo\"].lower()"
      },
      write: {
        q: ["Scrivi la funzione verifica_tutto(fonte, parola, documenti): cerca il documento con quel titolo e restituisce se parola sta nel suo testo con lower(); se il titolo non c'è, restituisce False. Poi crea documenti con Luna (testo \"La luna brilla.\") e mostra verifica_tutto(\"Luna\", \"brilla\", documenti) e verifica_tutto(\"Luna\", \"scalda\", documenti).", "Write the verifica_tutto(fonte, parola, documenti) function: it looks for the document with that title and returns whether parola is in its text with lower(); if the title is not there, it returns False. Then create documenti with Luna (testo \"La luna brilla.\") and show verifica_tutto(\"Luna\", \"brilla\", documenti) and verifica_tutto(\"Luna\", \"scalda\", documenti)."],
        hint: ["Ciclo for: se documento[\"titolo\"] == fonte, return parola in documento[\"testo\"].lower(). Dopo il ciclo: return False.", "For loop: if documento[\"titolo\"] == fonte, return parola in documento[\"testo\"].lower(). After the loop: return False."],
        solution: "def verifica_tutto(fonte, parola, documenti):\n    for documento in documenti:\n        if documento[\"titolo\"] == fonte:\n            return parola in documento[\"testo\"].lower()\n    return False\n\ndocumenti = [{\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\nprint(verifica_tutto(\"Luna\", \"brilla\", documenti))\nprint(verifica_tutto(\"Luna\", \"scalda\", documenti))",
        examples: ["def contiene(parola, testo):\n    return parola in testo.lower()\n\nprint(contiene(\"mare\", \"Il mare è blu.\"))", "documento = {\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}\nprint(\"blu\" in documento[\"testo\"].lower())"],
        check: { output: ["True", "False"], contains: "(?=[\\s\\S]*\\bdef\\s+verifica_tutto\\s*\\()(?=[\\s\\S]*\\bin\\b[^\\n]*\\.lower\\s*\\(\\s*\\))(?=[\\s\\S]*\\breturn\\s+False\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea documenti con Sole (testo \"Il sole scalda la terra.\") e Luna (testo \"La luna brilla.\"). Cerca con un ciclo for il documento che contiene la parola sole e mostra la sua risposta con la citazione, così: Il sole scalda la terra. (Fonte: Sole). Se nessun documento contiene la parola, mostra: Non trovato nei documenti.", "Mini-project: create documenti with Sole (testo \"Il sole scalda la terra.\") and Luna (testo \"La luna brilla.\"). With a for loop search for the document containing the word sole and show its answer with the citation, like this: Il sole scalda la terra. (Fonte: Sole). If no document contains the word, show: Non trovato nei documenti."],
    hint: ["trovato = False. Nel ciclo: se \"sole\" in documento[\"testo\"].lower(), mostra testo e fonte e metti trovato = True. Dopo il ciclo: se trovato è False, mostra il messaggio.", "trovato = False. In the loop: if \"sole\" in documento[\"testo\"].lower(), show text and source and set trovato = True. After the loop: if trovato is False, show the message."],
    solution: "documenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\ntrovato = False\nfor documento in documenti:\n    if \"sole\" in documento[\"testo\"].lower():\n        print(f\"{documento['testo']} (Fonte: {documento['titolo']})\")\n        trovato = True\nif trovato == False:\n    print(\"Non trovato nei documenti.\")",
    examples: ["frasi = [\"Il gatto dorme.\", \"Il cane corre.\"]\ntrovato = False\nfor frase in frasi:\n    if \"gatto\" in frase.lower():\n        print(frase)\n        trovato = True\nif trovato == False:\n    print(\"Non trovato.\")", "documento = {\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}\nprint(documento[\"testo\"] + \" (Fonte: \" + documento[\"titolo\"] + \")\")"],
    check: { output: ["Il sole scalda la terra. (Fonte: Sole)"], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*\\bin\\b[^\\n]*documenti)(?=[\\s\\S]*[\"']sole[\"']\\s+in\\s+\\w+\\[\\s*[\"']testo[\"']\\s*\\]\\.lower\\s*\\(\\s*\\))(?=[\\s\\S]*Fonte:)" }
  },
  test: [
    {
      type: "choice",
      q: ["Una risposta cita la fonte \"Stelle\", ma nei documenti non c'è nessun documento con quel titolo. Che cosa vuol dire?", "An answer cites the source \"Stelle\", but in the documents there is no document with that title. What does it mean?"],
      options: [
        { t: ["La citazione è falsa o inventata: la risposta non è verificata", "The citation is false or invented: the answer is not checked"], right: true, why: ["Se la fonte non esiste nei documenti, la citazione non vale niente.", "If the source does not exist in the documents, the citation is worth nothing."] },
        { t: ["Va bene lo stesso, il titolo sembra vero", "It is fine anyway, the title looks real"], right: false, why: ["Un titolo che sembra vero può essere inventato: conta solo se esiste nei documenti.", "A title that looks real can be invented: what counts is only whether it exists in the documents."] },
        { t: ["Vuol dire che il documento è segreto", "It means the document is secret"], right: false, why: ["Non c'è nessun documento segreto: semplicemente quella fonte non esiste.", "There is no secret document: that source simply does not exist."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea documento con titolo \"Lago\" e testo \"Il lago è calmo.\", poi mostra il testo con la citazione, così: Il lago è calmo. (Fonte: Lago).", "Write the code that creates documento with titolo \"Lago\" and testo \"Il lago è calmo.\", then shows the text with the citation, like this: Il lago è calmo. (Fonte: Lago)."],
      solution: "documento = {\"titolo\": \"Lago\", \"testo\": \"Il lago è calmo.\"}\nprint(f\"{documento['testo']} (Fonte: {documento['titolo']})\")",
      check: { output: ["Il lago è calmo. (Fonte: Lago)"], contains: "documento\\s*\\[\\s*[\"']titolo[\"']\\s*\\]" }
    },
    {
      type: "choice",
      q: ["Quali sono le due verifiche complete di una citazione?", "What are the two complete checks of a citation?"],
      options: [
        { t: ["La risposta è lunga e scritta bene", "The answer is long and well written"], right: false, why: ["Lunghezza e bella scrittura non provano niente.", "Length and nice writing prove nothing."] },
        { t: ["La fonte esiste nei documenti e nel suo testo c'è davvero l'informazione", "The source exists in the documents and in its text the information is really there"], right: true, why: ["Tutte e due: fonte esistente e informazione presente nel suo testo.", "Both: existing source and information present in its text."] },
        { t: ["Il modello è sicuro e risponde in fretta", "The model is confident and answers quickly"], right: false, why: ["Sicurezza e velocità non sono verifiche: anche un'allucinazione può essere sicura e veloce.", "Confidence and speed are not checks: a hallucination can also be confident and fast."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi la funzione verifica(fonte, documenti) che restituisce True se un documento ha quel titolo, altrimenti False. Poi crea documenti con Sole (testo \"Il sole scalda.\") e mostra verifica(\"Stelle\", documenti).", "Write the verifica(fonte, documenti) function that returns True if a document has that title, otherwise False. Then create documenti with Sole (testo \"Il sole scalda.\") and show verifica(\"Stelle\", documenti)."],
      solution: "def verifica(fonte, documenti):\n    for documento in documenti:\n        if documento[\"titolo\"] == fonte:\n            return True\n    return False\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}]\nprint(verifica(\"Stelle\", documenti))",
      check: { output: ["False"], contains: "(?=[\\s\\S]*\\bdef\\s+verifica\\s*\\()(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*\\breturn\\s+False\\b)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "documento = {\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}\nprint(\"freddo\" in documento[\"testo\"].lower())",
      options: [
        { t: ["True", "True"], right: false, why: ["Nel testo c'è scalda, non freddo.", "In the text there is scalda, not freddo."] },
        { t: ["False", "False"], right: true, why: ["La parola freddo non sta nel testo, quindi in dà False: la fonte non dice quella cosa.", "The word freddo is not in the text, so in gives False: the source does not say that thing."] },
        { t: ["Sole", "Sole"], right: false, why: ["in dà True o False, non il titolo.", "in gives True or False, not the title."] }
      ]
    }
  ]
},
{
  n: 37,
  level: 5,
  title: ["Strumenti per il modello", "Tools for the model"],
  objective: ["Capire che cosa è uno strumento: una funzione che il programma mette a disposizione del modello, che la chiede e riceve il risultato.", "Understand what a tool is: a function that the program makes available to the model, which asks for it and receives the result."],
  guide: [
    ["Uno strumento, in inglese tool, è una funzione Python che il programma mette a disposizione del modello.", "A tool is a Python function that the program makes available to the model."],
    ["Il modello non esegue niente da solo: chiede lo strumento, il programma lo esegue, e il risultato torna al modello.", "The model does not run anything by itself: it asks for the tool, the program runs it, and the result goes back to the model."],
    ["La richiesta dello strumento si può scrivere come un dizionario: nome dello strumento e valori da usare.", "The tool request can be written as a dictionary: name of the tool and values to use."],
    ["Qui simuliamo le richieste con dizionari scritti da noi: nessun modello vero sta chiedendo niente.", "Here we simulate the requests with dictionaries written by us: no real model is asking for anything."]
  ],
  topics: [
    {
      name: ["Uno strumento è una funzione", "A tool is a function"],
      explain: [
        ["Un modello sa scrivere testo, ma non sa fare tutto: non può cercare nei tuoi documenti, non può contare con precisione, non può leggere l'ora. Per queste cose il programma gli mette a disposizione degli strumenti.", "A model can write text, but it cannot do everything: it cannot search in your documents, it cannot count precisely, it cannot read the time. For these things the program makes tools available to it."],
        ["Uno strumento, in inglese tool, è una normale funzione Python scritta da noi: per esempio una funzione somma(a, b) che restituisce a + b, o la funzione cerca() della lezione 35.", "A tool is a normal Python function written by us: for example a somma(a, b) function that returns a + b, or the cerca() function from lesson 35."],
        ["Il modello non esegue la funzione da solo: il modello chiede, il programma esegue la funzione, e il risultato torna al modello, che lo usa per rispondere. Chi comanda è sempre il programma.", "The model does not run the function by itself: the model asks, the program runs the function, and the result goes back to the model, which uses it to answer. The program is always in charge."]
      ],
      code: "def somma(a, b):\n    return a + b\n\nrisultato = somma(7, 5)\nprint(risultato)",
      sim: ["Guarda: somma è una funzione come quelle che conosci. somma(7, 5) la esegue e restituisce 12. Come strumento, sarebbe il modello a chiedere questa somma e il programma a eseguirla.", "Watch: somma is a function like the ones you know. somma(7, 5) runs it and returns 12. As a tool, the model would ask for this sum and the program would run it."],
      simCode: "def somma(a, b):\n    return a + b\n\nprint(somma(3, 4))",
      practice: {
        q: ["Che cosa è uno strumento (tool) per il modello?", "What is a tool for the model?"],
        options: [["Una funzione Python che il programma mette a disposizione del modello", "A Python function that the program makes available to the model"], ["Un modello più grande", "A bigger model"], ["Una parola segreta", "A secret word"]],
        correct: 0,
        why: ["Lo strumento è una funzione scritta da noi: il modello la chiede, il programma la esegue.", "The tool is a function written by us: the model asks for it, the program runs it."]
      },
      choice: {
        q: ["Chi esegue davvero lo strumento quando il modello lo chiede?", "Who really runs the tool when the model asks for it?"],
        options: [
          { t: ["Il modello da solo, dentro di sé", "The model by itself, inside itself"], right: false, why: ["Il modello scrive solo testo: chiede lo strumento, ma a eseguirlo è il programma.", "The model only writes text: it asks for the tool, but the program runs it."] },
          { t: ["Il programma, che poi dà il risultato al modello", "The program, which then gives the result to the model"], right: true, why: ["Il giro è: il modello chiede, il programma esegue la funzione, il risultato torna al modello.", "The round is: the model asks, the program runs the function, the result goes back to the model."] },
          { t: ["Nessuno: lo strumento si esegue da solo", "Nobody: the tool runs by itself"], right: false, why: ["Una funzione viene eseguita solo quando il programma la chiama.", "A function runs only when the program calls it."] }
        ],
        hint: ["Il modello sa scrivere testo. Chi sa eseguire le funzioni Python?", "The model can write text. Who can run Python functions?"]
      },
      compose: {
        q: ["Componi la riga che chiama lo strumento somma con i valori 7 e 5 e salva il risultato.", "Build the line that calls the somma tool with the values 7 and 5 and saves the result."],
        pieces: ["risultato", "=", "somma", "(", "7", ",", "5", ")", "+"],
        correct: ["risultato", "=", "somma", "(", "7", ",", "5", ")"],
        why: ["Si chiama la funzione con i valori tra parentesi, separati da una virgola, e il risultato si salva con =.", "You call the function with the values in parentheses, separated by a comma, and save the result with =."],
        solution: "risultato = somma(7, 5)"
      },
      write: {
        q: ["Scrivi lo strumento conta_parole(testo) che restituisce quante parole ci sono nel testo: testo.split() divide il testo in parole, e len le conta. Poi mostra conta_parole(\"il sole scalda la terra\").", "Write the conta_parole(testo) tool that returns how many words are in the text: testo.split() splits the text into words, and len counts them. Then show conta_parole(\"il sole scalda la terra\")."],
        hint: ["def conta_parole(testo): dentro, return len(testo.split()). Poi print(conta_parole(\"il sole scalda la terra\")).", "def conta_parole(testo): inside, return len(testo.split()). Then print(conta_parole(\"il sole scalda la terra\"))."],
        solution: "def conta_parole(testo):\n    return len(testo.split())\n\nprint(conta_parole(\"il sole scalda la terra\"))",
        examples: ["def somma(a, b):\n    return a + b\n\nprint(somma(10, 2))", "parole = \"la luna brilla\".split()\nprint(len(parole))"],
        check: { output: ["5"], contains: "(?=[\\s\\S]*\\bdef\\s+conta_parole\\s*\\()(?=[\\s\\S]*\\.split\\s*\\(\\s*\\))(?=[\\s\\S]*\\breturn\\b)" }
      }
    },
    {
      name: ["La richiesta dello strumento come dizionario", "The tool request as a dictionary"],
      explain: [
        ["Quando il modello vuole uno strumento, la sua richiesta arriva al programma come dati ordinati: il nome dello strumento e i valori da usare. Noi la simuliamo con un dizionario, per esempio {\"strumento\": \"somma\", \"a\": 7, \"b\": 5}.", "When the model wants a tool, its request arrives at the program as ordered data: the name of the tool and the values to use. We simulate it with a dictionary, for example {\"strumento\": \"somma\", \"a\": 7, \"b\": 5}."],
        ["Il programma legge la richiesta, controlla il nome dello strumento con un if, ed esegue la funzione giusta con i valori della richiesta.", "The program reads the request, checks the name of the tool with an if, and runs the right function with the values from the request."],
        ["Qui la richiesta è scritta da noi, a mano: è una simulazione dichiarata. Nei programmi veri la richiesta la scrive il modello, ma il programma decide sempre se eseguirla.", "Here the request is written by us, by hand: it is a declared simulation. In real programs the model writes the request, but the program always decides whether to run it."]
      ],
      code: "# Simulazione: la richiesta e' scritta da noi, nessun modello vero.\ndef somma(a, b):\n    return a + b\n\nrichiesta = {\"strumento\": \"somma\", \"a\": 7, \"b\": 5}\nif richiesta[\"strumento\"] == \"somma\":\n    risultato = somma(richiesta[\"a\"], richiesta[\"b\"])\n    print(risultato)",
      sim: ["Guarda: la richiesta dice strumento somma, a uguale 7, b uguale 5. Il programma controlla il nome con l'if, chiama somma(7, 5) e mostra 12. Nei programmi veri il 12 tornerebbe al modello.", "Watch: the request says tool somma, a equal to 7, b equal to 5. The program checks the name with the if, calls somma(7, 5) and shows 12. In real programs the 12 would go back to the model."],
      simCode: "richiesta = {\"strumento\": \"somma\", \"a\": 7, \"b\": 5}\nprint(richiesta[\"strumento\"])",
      practice: {
        q: ["Nella richiesta {\"strumento\": \"somma\", \"a\": 7, \"b\": 5}, che cosa dice al programma quale funzione eseguire?", "In the request {\"strumento\": \"somma\", \"a\": 7, \"b\": 5}, what tells the program which function to run?"],
        options: [["Il valore della chiave strumento", "The value of the strumento key"], ["Il numero 7", "The number 7"], ["Niente, il programma indovina", "Nothing, the program guesses"]],
        correct: 0,
        why: ["La chiave strumento contiene il nome della funzione da eseguire: somma.", "The strumento key contains the name of the function to run: somma."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "richiesta = {\"strumento\": \"somma\", \"a\": 3, \"b\": 4}\nif richiesta[\"strumento\"] == \"conta\":\n    print(\"conto\")\nelse:\n    print(\"altro strumento\")",
        options: [
          { t: ["conto", "conto"], right: false, why: ["Lo strumento chiesto è somma, non conta: l'if è falso.", "The requested tool is somma, not conta: the if is false."] },
          { t: ["altro strumento", "altro strumento"], right: true, why: ["richiesta[\"strumento\"] vale somma, quindi il confronto con conta è falso e viene eseguito l'else.", "richiesta[\"strumento\"] is somma, so the comparison with conta is false and the else runs."] },
          { t: ["somma", "somma"], right: false, why: ["Nessun print mostra il nome dello strumento: i print mostrano conto oppure altro strumento.", "No print shows the tool name: the prints show conto or altro strumento."] }
        ],
        hint: ["Guarda il valore della chiave strumento nella richiesta.", "Look at the value of the strumento key in the request."]
      },
      compose: {
        q: ["Componi la riga if che controlla se lo strumento chiesto è somma.", "Build the if line that checks whether the requested tool is somma."],
        pieces: ["if", "richiesta[\"strumento\"]", "==", "\"somma\"", ":", "\"a\""],
        correct: ["if", "richiesta[\"strumento\"]", "==", "\"somma\"", ":"],
        why: ["Si confronta il valore della chiave strumento con il nome somma.", "You compare the value of the strumento key with the name somma."],
        solution: "if richiesta[\"strumento\"] == \"somma\":"
      },
      write: {
        q: ["Scrivi lo strumento somma(a, b) che restituisce a + b. Poi crea la richiesta {\"strumento\": \"somma\", \"a\": 8, \"b\": 6} e, se lo strumento chiesto è somma, esegui somma con i valori della richiesta, salva il risultato in risultato e mostralo.", "Write the somma(a, b) tool that returns a + b. Then create the request {\"strumento\": \"somma\", \"a\": 8, \"b\": 6} and, if the requested tool is somma, run somma with the values from the request, save the result in risultato and show it."],
        hint: ["if richiesta[\"strumento\"] == \"somma\": dentro, risultato = somma(richiesta[\"a\"], richiesta[\"b\"]) e print(risultato).", "if richiesta[\"strumento\"] == \"somma\": inside, risultato = somma(richiesta[\"a\"], richiesta[\"b\"]) and print(risultato)."],
        solution: "def somma(a, b):\n    return a + b\n\nrichiesta = {\"strumento\": \"somma\", \"a\": 8, \"b\": 6}\nif richiesta[\"strumento\"] == \"somma\":\n    risultato = somma(richiesta[\"a\"], richiesta[\"b\"])\n    print(risultato)",
        examples: ["def doppio(numero):\n    return numero * 2\n\nrichiesta = {\"strumento\": \"doppio\", \"numero\": 9}\nif richiesta[\"strumento\"] == \"doppio\":\n    print(doppio(richiesta[\"numero\"]))", "richiesta = {\"strumento\": \"somma\", \"a\": 1, \"b\": 2}\nprint(richiesta[\"a\"])"],
        check: { env: { risultato: 14 }, output: ["14"], contains: "(?=[\\s\\S]*\\bdef\\s+somma\\s*\\()(?=[\\s\\S]*richiesta\\s*\\[\\s*[\"']strumento[\"']\\s*\\]\\s*==)" }
      }
    },
    {
      name: ["Più strumenti e il risultato che torna", "Several tools and the result going back"],
      explain: [
        ["Un programma può offrire più strumenti: per esempio somma e conta_parole. Il programma guarda il nome nella richiesta e chiama la funzione giusta, con un if per ogni strumento.", "A program can offer several tools: for example somma and conta_parole. The program looks at the name in the request and calls the right function, with an if for each tool."],
        ["Se il nome chiesto non è tra gli strumenti offerti, il programma non esegue niente e risponde che quello strumento non esiste. Il modello può chiedere solo gli strumenti che il programma gli ha messo a disposizione.", "If the requested name is not among the offered tools, the program runs nothing and answers that that tool does not exist. The model can only ask for the tools the program made available to it."],
        ["Il risultato dello strumento torna al modello come nuovo testo nel prompt: così il modello può usarlo per scrivere la risposta finale. Qui lo mostriamo con print, perché il modello è simulato.", "The tool result goes back to the model as new text in the prompt: this way the model can use it to write the final answer. Here we show it with print, because the model is simulated."]
      ],
      code: "# Simulazione: richieste scritte da noi, nessun modello vero.\ndef somma(a, b):\n    return a + b\n\ndef conta_parole(testo):\n    return len(testo.split())\n\ndef esegui(richiesta):\n    if richiesta[\"strumento\"] == \"somma\":\n        return somma(richiesta[\"a\"], richiesta[\"b\"])\n    if richiesta[\"strumento\"] == \"conta_parole\":\n        return conta_parole(richiesta[\"testo\"])\n    return \"Strumento non esistente.\"\n\nprint(esegui({\"strumento\": \"somma\", \"a\": 2, \"b\": 3}))\nprint(esegui({\"strumento\": \"conta_parole\", \"testo\": \"la luna brilla\"}))\nprint(esegui({\"strumento\": \"vola\"}))",
      sim: ["Guarda: esegui() guarda il nome nella richiesta. Per somma chiama somma(2, 3) e restituisce 5. Per conta_parole conta le parole e restituisce 3. Per vola, che non è tra gli strumenti, restituisce il messaggio di errore senza eseguire niente.", "Watch: esegui() looks at the name in the request. For somma it calls somma(2, 3) and returns 5. For conta_parole it counts the words and returns 3. For vola, which is not among the tools, it returns the error message without running anything."],
      simCode: "def esegui(richiesta):\n    if richiesta[\"strumento\"] == \"somma\":\n        return \"faccio la somma\"\n    return \"Strumento non esistente.\"\n\nprint(esegui({\"strumento\": \"vola\"}))",
      practice: {
        q: ["Il modello chiede uno strumento che il programma non gli ha messo a disposizione. Che cosa succede?", "The model asks for a tool that the program did not make available to it. What happens?"],
        options: [["Il programma lo crea da solo", "The program creates it by itself"], ["Il programma non esegue niente e risponde che lo strumento non esiste", "The program runs nothing and answers that the tool does not exist"], ["Il modello lo esegue da solo", "The model runs it by itself"]],
        correct: 1,
        why: ["Il modello può chiedere solo gli strumenti offerti: gli altri non vengono eseguiti.", "The model can only ask for the offered tools: the others are not run."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def esegui(richiesta):\n    if richiesta[\"strumento\"] == \"somma\":\n        return richiesta[\"a\"] + richiesta[\"b\"]\n    return \"Strumento non esistente.\"\n\nprint(esegui({\"strumento\": \"conta\", \"a\": 1, \"b\": 2}))",
        options: [
          { t: ["3", "3"], right: false, why: ["Lo strumento chiesto è conta, non somma: la somma non viene eseguita.", "The requested tool is conta, not somma: the sum is not run."] },
          { t: ["Strumento non esistente.", "Strumento non esistente."], right: true, why: ["Il nome conta non è tra gli strumenti gestiti dall'if, quindi la funzione restituisce il messaggio.", "The name conta is not among the tools handled by the if, so the function returns the message."] },
          { t: ["conta", "conta"], right: false, why: ["Nessun return restituisce il nome chiesto.", "No return gives back the requested name."] }
        ],
        hint: ["Guarda il nome dello strumento nella richiesta e confronta con l'if.", "Look at the tool name in the request and compare it with the if."]
      },
      compose: {
        q: ["Componi la riga che restituisce il messaggio per uno strumento non esistente.", "Build the line that returns the message for a non-existing tool."],
        pieces: ["return", "\"Strumento non esistente.\"", "\"somma\""],
        correct: ["return", "\"Strumento non esistente.\""],
        why: ["return restituisce il messaggio come risultato, senza eseguire nessuno strumento.", "return gives back the message as the result, without running any tool."],
        solution: "return \"Strumento non esistente.\""
      },
      write: {
        q: ["Scrivi gli strumenti somma(a, b) e conta_parole(testo), poi la funzione esegui(richiesta) che chiama lo strumento giusto guardando richiesta[\"strumento\"], e restituisce \"Strumento non esistente.\" se il nome non è tra i due. Poi mostra esegui({\"strumento\": \"conta_parole\", \"testo\": \"il sole scalda\"}) e esegui({\"strumento\": \"vola\"}).", "Write the somma(a, b) and conta_parole(testo) tools, then the esegui(richiesta) function that calls the right tool by looking at richiesta[\"strumento\"], and returns \"Strumento non esistente.\" if the name is not one of the two. Then show esegui({\"strumento\": \"conta_parole\", \"testo\": \"il sole scalda\"}) and esegui({\"strumento\": \"vola\"})."],
        hint: ["In esegui: un if per somma, un if per conta_parole, alla fine return \"Strumento non esistente.\".", "In esegui: one if for somma, one if for conta_parole, at the end return \"Strumento non esistente.\"."],
        solution: "def somma(a, b):\n    return a + b\n\ndef conta_parole(testo):\n    return len(testo.split())\n\ndef esegui(richiesta):\n    if richiesta[\"strumento\"] == \"somma\":\n        return somma(richiesta[\"a\"], richiesta[\"b\"])\n    if richiesta[\"strumento\"] == \"conta_parole\":\n        return conta_parole(richiesta[\"testo\"])\n    return \"Strumento non esistente.\"\n\nprint(esegui({\"strumento\": \"conta_parole\", \"testo\": \"il sole scalda\"}))\nprint(esegui({\"strumento\": \"vola\"}))",
        examples: ["def saluta(nome):\n    return \"Ciao \" + nome\n\ndef esegui(richiesta):\n    if richiesta[\"strumento\"] == \"saluta\":\n        return saluta(richiesta[\"nome\"])\n    return \"Strumento non esistente.\"\n\nprint(esegui({\"strumento\": \"saluta\", \"nome\": \"Anna\"}))", "print(len(\"la luna brilla\".split()))"],
        check: { output: ["3", "Strumento non esistente."], contains: "(?=[\\s\\S]*\\bdef\\s+esegui\\s*\\()(?=[\\s\\S]*\\bdef\\s+somma\\s*\\()(?=[\\s\\S]*\\bdef\\s+conta_parole\\s*\\()" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: scrivi lo strumento cerca_documenti(parola) che cerca la parola nei documenti già pronti nel codice e restituisce la lista dei titoli trovati. I documenti sono Sole (testo \"Il sole scalda.\") e Luna (testo \"La luna brilla.\"). Poi simula la richiesta {\"strumento\": \"cerca_documenti\", \"parola\": \"luna\"}: se lo strumento chiesto è cerca_documenti, esegui la ricerca, salva i titoli in risultato e mostra risultato.", "Mini-project: write the cerca_documenti(parola) tool that searches for the word in the documents already ready in the code and returns the list of found titles. The documents are Sole (testo \"Il sole scalda.\") and Luna (testo \"La luna brilla.\"). Then simulate the request {\"strumento\": \"cerca_documenti\", \"parola\": \"luna\"}: if the requested tool is cerca_documenti, run the search, save the titles in risultato and show risultato."],
    hint: ["documenti è una lista di dizionari. In cerca_documenti: titoli = [], ciclo for, se parola in documento[\"testo\"].lower() aggiungi documento[\"titolo\"], return titoli. Poi l'if sulla richiesta.", "documenti is a list of dictionaries. In cerca_documenti: titoli = [], for loop, if parola in documento[\"testo\"].lower() add documento[\"titolo\"], return titoli. Then the if on the request."],
    solution: "documenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\n\ndef cerca_documenti(parola):\n    titoli = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            titoli.append(documento[\"titolo\"])\n    return titoli\n\nrichiesta = {\"strumento\": \"cerca_documenti\", \"parola\": \"luna\"}\nif richiesta[\"strumento\"] == \"cerca_documenti\":\n    risultato = cerca_documenti(richiesta[\"parola\"])\n    print(risultato)",
    examples: ["def conta_parole(testo):\n    return len(testo.split())\n\nrichiesta = {\"strumento\": \"conta_parole\", \"testo\": \"la luna brilla\"}\nif richiesta[\"strumento\"] == \"conta_parole\":\n    print(conta_parole(richiesta[\"testo\"]))", "titoli = []\ntitoli.append(\"Sole\")\nprint(titoli)"],
    check: { env: { risultato: ["Luna"] }, output: ["['Luna']"], contains: "(?=[\\s\\S]*\\bdef\\s+cerca_documenti\\s*\\()(?=[\\s\\S]*richiesta\\s*\\[\\s*[\"']strumento[\"']\\s*\\]\\s*==)" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa è uno strumento (tool)?", "What is a tool?"],
      options: [
        { t: ["Una funzione Python che il programma mette a disposizione del modello", "A Python function that the program makes available to the model"], right: true, why: ["Il modello chiede lo strumento, il programma esegue la funzione e restituisce il risultato.", "The model asks for the tool, the program runs the function and gives back the result."] },
        { t: ["Una parte del modello che esegue codice da sola", "A part of the model that runs code by itself"], right: false, why: ["Il modello non esegue codice: scrive richieste, e il programma esegue.", "The model does not run code: it writes requests, and the program runs them."] },
        { t: ["Un documento con il titolo", "A document with a title"], right: false, why: ["Quello è un documento. Lo strumento è una funzione.", "That is a document. The tool is a function."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi lo strumento conta_parole(testo) che restituisce quante parole ci sono nel testo, usando split() e len. Poi mostra conta_parole(\"la luna brilla di notte\").", "Write the conta_parole(testo) tool that returns how many words are in the text, using split() and len. Then show conta_parole(\"la luna brilla di notte\")."],
      solution: "def conta_parole(testo):\n    return len(testo.split())\n\nprint(conta_parole(\"la luna brilla di notte\"))",
      check: { output: ["5"], contains: "(?=[\\s\\S]*\\bdef\\s+conta_parole\\s*\\()(?=[\\s\\S]*\\.split\\s*\\(\\s*\\))" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "richiesta = {\"strumento\": \"somma\", \"a\": 4, \"b\": 1}\nprint(richiesta[\"a\"] + richiesta[\"b\"])",
      options: [
        { t: ["5", "5"], right: true, why: ["richiesta[\"a\"] vale 4 e richiesta[\"b\"] vale 1: la somma fa 5.", "richiesta[\"a\"] is 4 and richiesta[\"b\"] is 1: the sum makes 5."] },
        { t: ["somma", "somma"], right: false, why: ["Il print somma i valori di a e b, non mostra il nome dello strumento.", "The print adds the values of a and b, it does not show the tool name."] },
        { t: ["41", "41"], right: false, why: ["4 e 1 sono numeri: Python li somma e fa 5, non li mette uno accanto all'altro.", "4 and 1 are numbers: Python adds them and makes 5, it does not put them side by side."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi lo strumento somma(a, b), poi crea la richiesta {\"strumento\": \"somma\", \"a\": 9, \"b\": 1} e, se lo strumento chiesto è somma, mostra il risultato di somma con i valori della richiesta.", "Write the somma(a, b) tool, then create the request {\"strumento\": \"somma\", \"a\": 9, \"b\": 1} and, if the requested tool is somma, show the result of somma with the values from the request."],
      solution: "def somma(a, b):\n    return a + b\n\nrichiesta = {\"strumento\": \"somma\", \"a\": 9, \"b\": 1}\nif richiesta[\"strumento\"] == \"somma\":\n    print(somma(richiesta[\"a\"], richiesta[\"b\"]))",
      check: { output: ["10"], contains: "(?=[\\s\\S]*\\bdef\\s+somma\\s*\\()(?=[\\s\\S]*richiesta\\s*\\[\\s*[\"']strumento[\"']\\s*\\]\\s*==)" }
    },
    {
      type: "choice",
      q: ["Il risultato di uno strumento, a chi torna e a che cosa serve?", "The result of a tool, who does it go back to and what is it for?"],
      options: [
        { t: ["Torna al modello, che lo usa per scrivere la risposta", "It goes back to the model, which uses it to write the answer"], right: true, why: ["Il modello chiede, il programma esegue, il risultato torna al modello per la risposta finale.", "The model asks, the program runs, the result goes back to the model for the final answer."] },
        { t: ["Si perde: nessuno lo usa", "It gets lost: nobody uses it"], right: false, why: ["Il risultato serve proprio al modello per rispondere con dati veri.", "The result is exactly what the model needs to answer with real data."] },
        { t: ["Torna ai documenti e li cambia", "It goes back to the documents and changes them"], right: false, why: ["Il risultato non cambia i documenti: va al modello.", "The result does not change the documents: it goes to the model."] }
      ]
    }
  ]
},
{
  n: 38,
  level: 5,
  title: ["Agente con regole e approvazioni", "Agent with rules and approvals"],
  objective: ["Capire che cosa è un agente e la regola più importante: le azioni importanti non si fanno mai senza l'ok di una persona.", "Understand what an agent is and the most important rule: important actions are never done without a person's ok."],
  guide: [
    ["Un agente è un programma che ripete un giro: guarda la situazione, decide il passo dopo, usa uno strumento, controlla il risultato.", "An agent is a program that repeats a round: it looks at the situation, decides the next step, uses a tool, checks the result."],
    ["L'agente ha regole e limiti scritti nel programma: quali strumenti può usare e quanti passi può fare al massimo.", "The agent has rules and limits written in the program: which tools it can use and how many steps it can take at most."],
    ["Le azioni importanti, come inviare, pagare o cancellare, non si fanno mai senza l'ok di una persona: questa conferma si chiama approvazione.", "Important actions, like sending, paying or deleting, are never done without a person's ok: this confirmation is called approval."],
    ["Qui l'agente è simulato con liste e dizionari: nessuna azione vera viene fatta.", "Here the agent is simulated with lists and dictionaries: no real action is done."]
  ],
  topics: [
    {
      name: ["Il giro dell'agente", "The agent's round"],
      explain: [
        ["Un agente è un programma che lavora a passi verso un obiettivo. A ogni passo ripete lo stesso giro: guarda la situazione, decide che cosa fare, usa uno strumento, controlla il risultato. Poi ricomincia, finché l'obiettivo è raggiunto o i passi finiscono.", "An agent is a program that works in steps towards a goal. At each step it repeats the same round: it looks at the situation, decides what to do, uses a tool, checks the result. Then it starts again, until the goal is reached or the steps run out."],
        ["Nei programmi veri a decidere il passo dopo è spesso un modello, e gli strumenti sono quelli della lezione 37. Qui simuliamo i passi con una lista di testi scritta da noi: nessun modello vero sta decidendo niente.", "In real programs a model often decides the next step, and the tools are those from lesson 37. Here we simulate the steps with a list of texts written by us: no real model is deciding anything."],
        ["Un limite importante è il numero massimo di passi: senza limite, un agente potrebbe girare per sempre. Nel programma si scrive quanti passi sono permessi, per esempio con una lista di passi già decisa o con un contatore.", "An important limit is the maximum number of steps: without a limit, an agent could go round forever. In the program you write how many steps are allowed, for example with a list of steps already decided or with a counter."]
      ],
      code: "# Simulazione: passi scritti da noi, nessun modello vero.\npassi = [\"cerca nei documenti\", \"leggi il risultato\", \"scrivi la risposta\"]\nfor passo in passi:\n    print(\"Passo:\", passo)\nprint(\"Finito.\")",
      sim: ["Guarda: il ciclo for fa un passo alla volta, nell'ordine della lista, e mostra ogni passo. Alla fine mostra Finito. I passi sono tre e non di più: questo è il limite.", "Watch: the for loop takes one step at a time, in the order of the list, and shows each step. At the end it shows Finito. The steps are three and no more: this is the limit."],
      simCode: "passi = [\"cerca\", \"rispondi\"]\nfor passo in passi:\n    print(passo)",
      practice: {
        q: ["Che cosa è un agente?", "What is an agent?"],
        options: [["Un programma che ripete un giro di passi: guarda, decide, usa uno strumento, controlla", "A program that repeats a round of steps: looks, decides, uses a tool, checks"], ["Un modello che non ha bisogno di regole", "A model that needs no rules"], ["Un documento con molti titoli", "A document with many titles"]],
        correct: 0,
        why: ["L'agente lavora a passi verso un obiettivo, usando strumenti e controllando i risultati.", "The agent works in steps towards a goal, using tools and checking the results."]
      },
      choice: {
        q: ["Perché un agente deve avere un numero massimo di passi?", "Why must an agent have a maximum number of steps?"],
        options: [
          { t: ["Per andare più veloce", "To go faster"], right: false, why: ["Il limite non serve per la velocità: serve per fermarsi.", "The limit is not for speed: it is for stopping."] },
          { t: ["Senza limite potrebbe girare per sempre senza fermarsi", "Without a limit it could go round forever without stopping"], right: true, why: ["Il limite dei passi è una regola di sicurezza: a un certo punto l'agente si ferma.", "The step limit is a safety rule: at some point the agent stops."] },
          { t: ["Perché i passi costano e vanno pagati subito", "Because steps cost money and must be paid immediately"], right: false, why: ["Il motivo principale è fermarsi: un giro senza fine è un errore, non solo un costo.", "The main reason is stopping: an endless round is a mistake, not only a cost."] }
        ],
        hint: ["Che cosa succede a un giro che non finisce mai?", "What happens to a round that never ends?"]
      },
      compose: {
        q: ["Componi la riga del ciclo che guarda un passo alla volta nella lista passi.", "Build the loop line that looks at one step at a time in the passi list."],
        pieces: ["for", "passo", "in", "passi", ":", "if"],
        correct: ["for", "passo", "in", "passi", ":"],
        why: ["for passo in passi: prende un elemento della lista alla volta e lo chiama passo.", "for passo in passi: takes one element of the list at a time and calls it passo."],
        solution: "for passo in passi:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista passi con i testi \"cerca\", \"leggi\" e \"rispondi\", poi con un ciclo for mostra ogni passo, e alla fine mostra \"Finito.\".", "Write the code that creates the passi list with the texts \"cerca\", \"leggi\" and \"rispondi\", then with a for loop shows each step, and at the end shows \"Finito.\"."],
        hint: ["for passo in passi: dentro, print(passo). Fuori dal ciclo, print(\"Finito.\").", "for passo in passi: inside, print(passo). Outside the loop, print(\"Finito.\")."],
        solution: "passi = [\"cerca\", \"leggi\", \"rispondi\"]\nfor passo in passi:\n    print(passo)\nprint(\"Finito.\")",
        examples: ["azioni = [\"apri\", \"leggi\"]\nfor azione in azioni:\n    print(azione)", "numeri = [1, 2, 3]\nfor numero in numeri:\n    print(numero)"],
        check: { output: ["cerca", "leggi", "rispondi", "Finito."], contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*passi" }
      }
    },
    {
      name: ["Azioni sicure e azioni importanti", "Safe actions and important actions"],
      explain: [
        ["Non tutte le azioni sono uguali. Cercare in un documento o contare le parole è un'azione sicura: non cambia niente fuori dal programma. Inviare un messaggio, pagare o cancellare un file sono azioni importanti: cambiano le cose vere e spesso non si può tornare indietro.", "Not all actions are the same. Searching in a document or counting words is a safe action: it changes nothing outside the program. Sending a message, paying or deleting a file are important actions: they change real things and often you cannot go back."],
        ["Nel programma ogni azione si può scrivere come un dizionario: il nome dell'azione e se è importante, con True per sì e False per no. Per esempio {\"nome\": \"invia messaggio\", \"importante\": True}.", "In the program each action can be written as a dictionary: the name of the action and whether it is important, with True for yes and False for no. For example {\"nome\": \"invia messaggio\", \"importante\": True}."],
        ["La regola è: le azioni sicure l'agente le può fare da solo, le azioni importanti le deve prima far approvare da una persona. Nella prossima parte vediamo l'approvazione.", "The rule is: safe actions the agent can do by itself, important actions it must first get approved by a person. In the next part we will see approval."]
      ],
      code: "azioni = [{\"nome\": \"cerca nei documenti\", \"importante\": False}, {\"nome\": \"invia messaggio\", \"importante\": True}]\nfor azione in azioni:\n    if azione[\"importante\"]:\n        print(azione[\"nome\"], \"-> serve approvazione\")\n    else:\n        print(azione[\"nome\"], \"-> sicura\")",
      sim: ["Guarda: il ciclo guarda un'azione alla volta. Cerca nei documenti ha importante uguale a False, quindi è sicura. Invia messaggio ha importante uguale a True, quindi serve approvazione. Nessuna azione vera viene fatta: mostriamo solo le parole.", "Watch: the loop looks at one action at a time. Cerca nei documenti has importante equal to False, so it is safe. Invia messaggio has importante equal to True, so approval is needed. No real action is done: we only show words."],
      simCode: "azione = {\"nome\": \"invia messaggio\", \"importante\": True}\nprint(azione[\"importante\"])",
      practice: {
        q: ["Quale di queste è un'azione importante, da far approvare?", "Which of these is an important action, to be approved?"],
        options: [["Cercare una parola nei documenti", "Searching for a word in the documents"], ["Contare le parole di un testo", "Counting the words of a text"], ["Pagare una fattura", "Paying an invoice"]],
        correct: 2,
        why: ["Pagare cambia le cose vere e non si torna indietro facilmente: serve l'ok di una persona.", "Paying changes real things and you cannot easily go back: a person's ok is needed."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "azione = {\"nome\": \"cancella file\", \"importante\": True}\nif azione[\"importante\"]:\n    print(\"serve approvazione\")\nelse:\n    print(\"sicura\")",
        options: [
          { t: ["serve approvazione", "serve approvazione"], right: true, why: ["importante vale True, quindi l'if è vero e viene mostrato serve approvazione.", "importante is True, so the if is true and serve approvazione is shown."] },
          { t: ["sicura", "sicura"], right: false, why: ["sicura verrebbe mostrato solo se importante fosse False. Qui è True.", "sicura would be shown only if importante were False. Here it is True."] },
          { t: ["cancella file", "cancella file"], right: false, why: ["Nessun print mostra il nome: i print mostrano serve approvazione oppure sicura.", "No print shows the name: the prints show serve approvazione or sicura."] }
        ],
        hint: ["Guarda il valore della chiave importante.", "Look at the value of the importante key."]
      },
      compose: {
        q: ["Componi la riga if che controlla se l'azione è importante.", "Build the if line that checks whether the action is important."],
        pieces: ["if", "azione[\"importante\"]", ":", "\"nome\"", "else"],
        correct: ["if", "azione[\"importante\"]", ":"],
        why: ["azione[\"importante\"] vale True o False: l'if lo usa direttamente come condizione.", "azione[\"importante\"] is True or False: the if uses it directly as the condition."],
        solution: "if azione[\"importante\"]:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista azioni con due dizionari: nome \"cerca\" e importante False, nome \"paga\" e importante True. Poi con un ciclo for mostra per ogni azione il nome seguito da \"sicura\" se non è importante, oppure da \"serve approvazione\" se è importante. Usa print(azione[\"nome\"], \"sicura\") e print(azione[\"nome\"], \"serve approvazione\").", "Write the code that creates the azioni list with two dictionaries: nome \"cerca\" and importante False, nome \"paga\" and importante True. Then with a for loop show for each action the name followed by \"sicura\" if it is not important, or by \"serve approvazione\" if it is important. Use print(azione[\"nome\"], \"sicura\") and print(azione[\"nome\"], \"serve approvazione\")."],
        hint: ["for azione in azioni: dentro, if azione[\"importante\"]: print con serve approvazione, else: print con sicura.", "for azione in azioni: inside, if azione[\"importante\"]: print with serve approvazione, else: print with sicura."],
        solution: "azioni = [{\"nome\": \"cerca\", \"importante\": False}, {\"nome\": \"paga\", \"importante\": True}]\nfor azione in azioni:\n    if azione[\"importante\"]:\n        print(azione[\"nome\"], \"serve approvazione\")\n    else:\n        print(azione[\"nome\"], \"sicura\")",
        examples: ["azioni = [{\"nome\": \"leggi\", \"importante\": False}]\nfor azione in azioni:\n    print(azione[\"nome\"])", "attivo = True\nif attivo:\n    print(\"acceso\")\nelse:\n    print(\"spento\")"],
        check: { output: ["cerca sicura", "paga serve approvazione"], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*\\bin\\b[^\\n]*azioni)(?=[\\s\\S]*\\bif\\b[^\\n]*importante)" }
      }
    },
    {
      name: ["L'approvazione di una persona", "A person's approval"],
      explain: [
        ["L'approvazione è l'ok di una persona prima di un'azione importante: l'agente si ferma, mostra che cosa vuole fare, e aspetta. Solo se la persona dice sì, l'azione viene fatta. Se la persona dice no, o non risponde, l'azione non viene fatta.", "Approval is a person's ok before an important action: the agent stops, shows what it wants to do, and waits. Only if the person says yes is the action done. If the person says no, or does not answer, the action is not done."],
        ["Nel codice l'approvazione si rappresenta con un valore True o False: approvato vale True se la persona ha detto sì. Qui lo scriviamo noi a mano, per simulare la risposta della persona: nei programmi veri la risposta arriva dalla persona vera.", "In code approval is represented with a True or False value: approvato is True if the person said yes. Here we write it by hand, to simulate the person's answer: in real programs the answer comes from the real person."],
        ["La regola nel codice è: se l'azione è importante e non è approvata, fermati. In Python si scrive if azione[\"importante\"] and not approvato: la parola and vuol dire che servono tutte e due le condizioni, e not vuol dire non.", "The rule in code is: if the action is important and not approved, stop. In Python you write if azione[\"importante\"] and not approvato: the word and means both conditions are needed, and not means not."]
      ],
      code: "# Simulazione: approvato simula la risposta della persona.\ndef esegui(azione, approvato):\n    if azione[\"importante\"] and not approvato:\n        return \"Fermato: serve l'ok di una persona.\"\n    return \"Eseguita: \" + azione[\"nome\"]\n\nprint(esegui({\"nome\": \"cerca\", \"importante\": False}, False))\nprint(esegui({\"nome\": \"invia messaggio\", \"importante\": True}, False))\nprint(esegui({\"nome\": \"invia messaggio\", \"importante\": True}, True))",
      sim: ["Guarda le tre chiamate. Cerca non è importante: viene eseguita anche senza approvazione. Invia messaggio è importante e approvato è False: fermato. Invia messaggio con approvato True: eseguita, perché la persona ha detto sì.", "Watch the three calls. Cerca is not important: it runs even without approval. Invia messaggio is important and approvato is False: stopped. Invia messaggio with approvato True: run, because the person said yes."],
      simCode: "approvato = False\nprint(not approvato)",
      practice: {
        q: ["L'agente vuole inviare un messaggio, ma la persona non ha ancora risposto. Che cosa deve fare l'agente?", "The agent wants to send a message, but the person has not answered yet. What must the agent do?"],
        options: [["Inviare lo stesso, tanto è urgente", "Send anyway, it is urgent"], ["Aspettare: senza ok l'azione importante non si fa", "Wait: without ok the important action is not done"], ["Inviare a metà", "Send half of it"]],
        correct: 1,
        why: ["Senza approvazione l'azione importante resta ferma: niente ok, niente azione.", "Without approval the important action stays stopped: no ok, no action."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def esegui(azione, approvato):\n    if azione[\"importante\"] and not approvato:\n        return \"Fermato.\"\n    return \"Eseguita.\"\n\nprint(esegui({\"nome\": \"paga\", \"importante\": True}, True))",
        options: [
          { t: ["Fermato.", "Fermato."], right: false, why: ["L'azione è importante ma approvato è True: not approvato è False, quindi l'if è falso.", "The action is important but approvato is True: not approvato is False, so the if is false."] },
          { t: ["Eseguita.", "Eseguita."], right: true, why: ["La persona ha dato l'ok: l'azione importante può essere eseguita.", "The person gave the ok: the important action can be run."] },
          { t: ["Un errore", "An error"], right: false, why: ["and e not con valori True e False sono corretti in Python.", "and and not with True and False values are correct in Python."] }
        ],
        hint: ["Servono tutte e due le condizioni dell'if: importante vera e approvato falso.", "Both conditions of the if are needed: importante true and approvato false."]
      },
      compose: {
        q: ["Componi la riga if della regola: azione importante e non approvata.", "Build the if line of the rule: important action and not approved."],
        pieces: ["if", "azione[\"importante\"]", "and", "not", "approvato", ":", "or"],
        correct: ["if", "azione[\"importante\"]", "and", "not", "approvato", ":"],
        why: ["and chiede tutte e due le condizioni: importante vera e approvato falso, cioè not approvato vero.", "and requires both conditions: importante true and approvato false, that is, not approvato true."],
        solution: "if azione[\"importante\"] and not approvato:"
      },
      write: {
        q: ["Scrivi la funzione esegui(azione, approvato): se l'azione è importante e non approvata restituisce \"Fermato.\", altrimenti restituisce \"Eseguita: \" + azione[\"nome\"]. Poi mostra esegui({\"nome\": \"cancella\", \"importante\": True}, False) e esegui({\"nome\": \"leggi\", \"importante\": False}, False).", "Write the esegui(azione, approvato) function: if the action is important and not approved it returns \"Fermato.\", otherwise it returns \"Eseguita: \" + azione[\"nome\"]. Then show esegui({\"nome\": \"cancella\", \"importante\": True}, False) and esegui({\"nome\": \"leggi\", \"importante\": False}, False)."],
        hint: ["if azione[\"importante\"] and not approvato: return \"Fermato.\". Sotto, fuori dall'if: return \"Eseguita: \" + azione[\"nome\"].", "if azione[\"importante\"] and not approvato: return \"Fermato.\". Below, outside the if: return \"Eseguita: \" + azione[\"nome\"]."],
        solution: "def esegui(azione, approvato):\n    if azione[\"importante\"] and not approvato:\n        return \"Fermato.\"\n    return \"Eseguita: \" + azione[\"nome\"]\n\nprint(esegui({\"nome\": \"cancella\", \"importante\": True}, False))\nprint(esegui({\"nome\": \"leggi\", \"importante\": False}, False))",
        examples: ["def apri(porta, chiave):\n    if porta == \"chiusa\" and not chiave:\n        return \"Fermato.\"\n    return \"Aperta.\"\n\nprint(apri(\"chiusa\", False))", "approvato = True\nprint(not approvato)"],
        check: { output: ["Fermato.", "Eseguita: leggi"], contains: "(?=[\\s\\S]*\\bdef\\s+esegui\\s*\\()(?=[\\s\\S]*\\band\\b[^\\n]*\\bnot\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: simula un agente con tre azioni: cerca (importante False), invia (importante True) e cancella (importante True). La persona ha approvato solo invia: approvato è una lista con il nome \"invia\". Con un ciclo for, per ogni azione mostra \"Eseguita: nome\" se è sicura o approvata, altrimenti \"In attesa di approvazione: nome\". Nessuna azione vera viene fatta.", "Mini-project: simulate an agent with three actions: cerca (importante False), invia (importante True) and cancella (importante True). The person approved only invia: approvato is a list with the name \"invia\". With a for loop, for each action show \"Eseguita: nome\" if it is safe or approved, otherwise \"In attesa di approvazione: nome\". No real action is done."],
    hint: ["for azione in azioni: se azione[\"importante\"] and azione[\"nome\"] not in approvato, mostra l'attesa; altrimenti mostra Eseguita. not in vuol dire: non sta dentro la lista.", "for azione in azioni: if azione[\"importante\"] and azione[\"nome\"] not in approvato, show the waiting message; otherwise show Eseguita. not in means: it is not inside the list."],
    solution: "azioni = [{\"nome\": \"cerca\", \"importante\": False}, {\"nome\": \"invia\", \"importante\": True}, {\"nome\": \"cancella\", \"importante\": True}]\napprovato = [\"invia\"]\nfor azione in azioni:\n    if azione[\"importante\"] and azione[\"nome\"] not in approvato:\n        print(\"In attesa di approvazione:\", azione[\"nome\"])\n    else:\n        print(\"Eseguita:\", azione[\"nome\"])",
    examples: ["azioni = [{\"nome\": \"leggi\", \"importante\": False}, {\"nome\": \"paga\", \"importante\": True}]\napprovato = []\nfor azione in azioni:\n    if azione[\"importante\"] and azione[\"nome\"] not in approvato:\n        print(\"In attesa:\", azione[\"nome\"])\n    else:\n        print(\"Eseguita:\", azione[\"nome\"])", "nomi = [\"Anna\", \"Luca\"]\nprint(\"Marco\" not in nomi)"],
    check: { output: ["Eseguita: cerca", "Eseguita: invia", "In attesa di approvazione: cancella"], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*\\bin\\b[^\\n]*azioni)(?=[\\s\\S]*\\bif\\b[^\\n]*importante)(?=[\\s\\S]*\\bnot\\b)" }
  },
  test: [
    {
      type: "choice",
      q: ["Qual è la regola per le azioni importanti di un agente?", "What is the rule for an agent's important actions?"],
      options: [
        { t: ["Si fanno subito, l'agente sa che cosa è giusto", "They are done immediately, the agent knows what is right"], right: false, why: ["L'agente può sbagliare: per le azioni importanti serve l'ok di una persona.", "The agent can make mistakes: for important actions a person's ok is needed."] },
        { t: ["Non si fanno mai senza l'ok di una persona", "They are never done without a person's ok"], right: true, why: ["Inviare, pagare, cancellare: prima l'approvazione, poi l'azione.", "Sending, paying, deleting: first the approval, then the action."] },
        { t: ["Si fanno solo di notte", "They are done only at night"], right: false, why: ["L'orario non c'entra: conta l'approvazione della persona.", "The time of day does not matter: what counts is the person's approval."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi la funzione esegui(azione, approvato): se l'azione è importante e non approvata restituisce \"Fermato.\", altrimenti restituisce \"Eseguita.\". Poi mostra esegui({\"nome\": \"paga\", \"importante\": True}, False).", "Write the esegui(azione, approvato) function: if the action is important and not approved it returns \"Fermato.\", otherwise it returns \"Eseguita.\". Then show esegui({\"nome\": \"paga\", \"importante\": True}, False)."],
      solution: "def esegui(azione, approvato):\n    if azione[\"importante\"] and not approvato:\n        return \"Fermato.\"\n    return \"Eseguita.\"\n\nprint(esegui({\"nome\": \"paga\", \"importante\": True}, False))",
      check: { output: ["Fermato."], contains: "(?=[\\s\\S]*\\bdef\\s+esegui\\s*\\()(?=[\\s\\S]*\\band\\b[^\\n]*\\bnot\\b)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "passi = [\"cerca\", \"rispondi\"]\nfor passo in passi:\n    print(passo)",
      options: [
        { t: ["cerca e poi rispondi, uno per riga", "cerca and then rispondi, one per line"], right: true, why: ["Il ciclo prende un passo alla volta, nell'ordine della lista.", "The loop takes one step at a time, in the order of the list."] },
        { t: ["rispondi e poi cerca", "rispondi and then cerca"], right: false, why: ["La lista viene letta dall'inizio: prima cerca, poi rispondi.", "The list is read from the start: first cerca, then rispondi."] },
        { t: ["2", "2"], right: false, why: ["2 sarebbe len(passi). Qui print mostra ogni passo.", "2 would be len(passi). Here print shows each step."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea azioni con due dizionari: nome \"leggi\" e importante False, nome \"invia\" e importante True. Poi con un ciclo for mostra il nome di ogni azione seguito da \"sicura\" o da \"serve approvazione\", usando print(azione[\"nome\"], \"sicura\") e print(azione[\"nome\"], \"serve approvazione\").", "Write the code that creates azioni with two dictionaries: nome \"leggi\" and importante False, nome \"invia\" and importante True. Then with a for loop show the name of each action followed by \"sicura\" or by \"serve approvazione\", using print(azione[\"nome\"], \"sicura\") and print(azione[\"nome\"], \"serve approvazione\")."],
      solution: "azioni = [{\"nome\": \"leggi\", \"importante\": False}, {\"nome\": \"invia\", \"importante\": True}]\nfor azione in azioni:\n    if azione[\"importante\"]:\n        print(azione[\"nome\"], \"serve approvazione\")\n    else:\n        print(azione[\"nome\"], \"sicura\")",
      check: { output: ["leggi sicura", "invia serve approvazione"], contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*azioni" }
    },
    {
      type: "choice",
      q: ["Nella nostra simulazione, chi decide l'approvazione?", "In our simulation, who decides the approval?"],
      options: [
        { t: ["Il modello, da solo", "The model, by itself"], right: false, why: ["L'approvazione è l'ok di una persona, non del modello.", "Approval is a person's ok, not the model's."] },
        { t: ["Noi, scrivendo True o False per simulare la risposta della persona", "We do, writing True or False to simulate the person's answer"], right: true, why: ["È una simulazione: nei programmi veri la risposta arriva dalla persona vera.", "It is a simulation: in real programs the answer comes from the real person."] },
        { t: ["Python, a caso", "Python, at random"], right: false, why: ["Python esegue le regole scritte nel programma: non decide a caso.", "Python runs the rules written in the program: it does not decide at random."] }
      ]
    }
  ]
},
{
  n: 39,
  level: 5,
  title: ["Mini-progetto: ricerca nei documenti", "Mini-project: search in the documents"],
  objective: ["Mettere insieme tutto il livello: cercare nei documenti, preparare il contesto con le fonti e rispondere in modo onesto, anche quando non si trova niente.", "Put the whole level together: search in the documents, prepare the context with the sources and answer honestly, even when nothing is found."],
  guide: [
    ["Questo è un progetto didattico: nessuna API, nessuna chiave, nessun modello vero. Una API è un modo per chiedere un servizio a un altro programma, e la chiave è il codice segreto per usarlo: qui non ci servono.", "This is a learning project: no API, no key, no real model. An API is a way to ask another program for a service, and the key is the secret code to use it: here we do not need them."],
    ["Il giro completo è quello del RAG: cerca i pezzi utili, prepara il contesto con le fonti, rispondi usando il contesto.", "The complete round is the RAG one: search for the useful pieces, prepare the context with the sources, answer using the context."],
    ["La risposta simulata ripete il contesto con la fonte: una funzione Python non capisce, ma il giro e le regole sono quelli veri.", "The simulated answer repeats the context with the source: a Python function does not understand, but the round and the rules are the real ones."],
    ["Se la ricerca non trova niente, la risposta è \"Non trovato nei documenti.\": mai inventare.", "If the search finds nothing, the answer is \"Non trovato nei documenti.\": never invent."]
  ],
  topics: [
    {
      name: ["Preparare documenti e domanda", "Prepare documents and question"],
      explain: [
        ["In questo mini-progetto mettiamo insieme tutto il Livello 5 in un piccolo programma Python. È una simulazione didattica dichiarata: nessuna API, nessuna chiave e nessun modello vero. Una API è un modo per chiedere un servizio a un altro programma, e la chiave è il codice segreto per poterlo usare: qui facciamo tutto con Python di base.", "In this mini-project we put the whole of Level 5 together in a small Python program. It is a declared learning simulation: no API, no key and no real model. An API is a way to ask another program for a service, and the key is the secret code to be able to use it: here we do everything with basic Python."],
        ["Prima prepariamo i documenti: una lista di dizionari con titolo e testo, come nella lezione 33. Il titolo servirà per citare la fonte, come nella lezione 36.", "First we prepare the documents: a list of dictionaries with title and text, as in lesson 33. The title will be used to cite the source, as in lesson 36."],
        ["Poi prepariamo la domanda e la parola chiave da cercare. Nei programmi veri la ricerca può usare gli embedding della lezione 34; qui cerchiamo la parola esatta con in e lower(), così il codice resta semplice e si vede ogni passo.", "Then we prepare the question and the keyword to search for. In real programs the search can use the embeddings from lesson 34; here we search for the exact word with in and lower(), so the code stays simple and every step is visible."]
      ],
      code: "documenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla di notte.\"}, {\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}]\ndomanda = \"Che cosa scalda la terra?\"\nparola = \"sole\"\nprint(domanda)\nprint(len(documenti))",
      sim: ["Guarda: documenti ha tre dizionari con titolo e testo. domanda è la domanda dell'utente e parola è la parola chiave da cercare nei documenti. print mostra la domanda e poi 3, il numero dei documenti.", "Watch: documenti has three dictionaries with title and text. domanda is the user's question and parola is the keyword to search for in the documents. print shows the question and then 3, the number of documents."],
      simCode: "documenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}]\nprint(documenti[0][\"titolo\"])",
      practice: {
        q: ["In questo mini-progetto, che cosa usiamo per rispondere?", "In this mini-project, what do we use to answer?"],
        options: [["Un modello vero collegato con una chiave", "A real model connected with a key"], ["Solo Python di base: è una simulazione didattica, nessuna API e nessuna chiave", "Only basic Python: it is a learning simulation, no API and no key"], ["Un sito internet", "A website"]],
        correct: 1,
        why: ["Nessun modello vero e nessuna chiave: il giro è quello vero del RAG, la risposta è simulata.", "No real model and no key: the round is the real RAG one, the answer is simulated."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "documenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\nprint(documenti[1][\"titolo\"])",
        options: [
          { t: ["Sole", "Sole"], right: false, why: ["Sole è documenti[0]. Qui si chiede documenti[1], il secondo documento.", "Sole is documenti[0]. Here documenti[1] is asked for, the second document."] },
          { t: ["Luna", "Luna"], right: true, why: ["documenti[1] è il secondo dizionario, e la sua chiave titolo vale Luna.", "documenti[1] is the second dictionary, and its titolo key is Luna."] },
          { t: ["La luna brilla.", "La luna brilla."], right: false, why: ["Quello è il valore della chiave testo. Qui si chiede la chiave titolo.", "That is the value of the testo key. Here the titolo key is asked for."] }
        ],
        hint: ["Prima l'indice nella lista, poi la chiave nel dizionario.", "First the index in the list, then the key in the dictionary."]
      },
      compose: {
        q: ["Componi la riga che salva in parola la parola chiave sole.", "Build the line that saves the keyword sole in parola."],
        pieces: ["parola", "=", "\"sole\"", "\"luna\""],
        correct: ["parola", "=", "\"sole\""],
        why: ["La parola chiave si scrive minuscola, perché la ricerca usa lower() sui testi.", "The keyword is written in lowercase, because the search uses lower() on the texts."],
        solution: "parola = \"sole\""
      },
      write: {
        q: ["Scrivi il codice che crea documenti con Sole (testo \"Il sole scalda.\") e Luna (testo \"La luna brilla.\"), salva domanda = \"Che cosa brilla di notte?\" e parola = \"luna\", poi mostra domanda e quanti documenti ci sono con len.", "Write the code that creates documenti with Sole (testo \"Il sole scalda.\") and Luna (testo \"La luna brilla.\"), saves domanda = \"Che cosa brilla di notte?\" and parola = \"luna\", then shows domanda and how many documents there are with len."],
        hint: ["Lista di due dizionari, poi domanda e parola, poi print(domanda) e print(len(documenti)).", "List of two dictionaries, then domanda and parola, then print(domanda) and print(len(documenti))."],
        solution: "documenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\ndomanda = \"Che cosa brilla di notte?\"\nparola = \"luna\"\nprint(domanda)\nprint(len(documenti))",
        examples: ["libri = [{\"titolo\": \"Storie\", \"testo\": \"C'era una volta.\"}]\nprint(len(libri))", "domanda = \"Come stai?\"\nprint(domanda)"],
        check: { env: { parola: "luna" }, output: ["Che cosa brilla di notte?", "2"], contains: "len\\s*\\(\\s*documenti\\s*\\)" }
      }
    },
    {
      name: ["Cerca e contesto con le fonti", "Search and context with the sources"],
      explain: [
        ["Il secondo passo è la funzione cerca(parola, documenti) della lezione 35: restituisce la lista dei documenti che contengono la parola. È il passo 1 del RAG.", "The second step is the cerca(parola, documenti) function from lesson 35: it returns the list of documents containing the word. It is step 1 of RAG."],
        ["Il terzo passo è il contesto con le fonti: per ogni documento trovato si aggiunge al contesto il testo e la sua fonte, così la risposta potrà citare da dove viene, come nella lezione 36.", "The third step is the context with the sources: for each found document you add to the context the text and its source, so the answer will be able to cite where it comes from, as in lesson 36."],
        ["Il contesto si costruisce con +=, un documento alla volta, partendo dal testo vuoto. Se nessun documento viene trovato, il contesto resta vuoto: sarà il segnale per rispondere che non si è trovato niente.", "The context is built with +=, one document at a time, starting from the empty text. If no document is found, the context stays empty: that will be the signal to answer that nothing was found."]
      ],
      code: "def cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\ntrovati = cerca(\"sole\", documenti)\ncontesto = \"\"\nfor documento in trovati:\n    contesto += documento[\"testo\"] + \" (Fonte: \" + documento[\"titolo\"] + \") \"\nprint(contesto)",
      sim: ["Guarda: cerca(\"sole\", documenti) trova solo il documento Sole. Il ciclo sul contesto aggiunge il suo testo e la fonte: il contesto finale è \"Il sole scalda la terra. (Fonte: Sole) \", pronto per la risposta.", "Watch: cerca(\"sole\", documenti) finds only the Sole document. The context loop adds its text and the source: the final context is \"Il sole scalda la terra. (Fonte: Sole) \", ready for the answer."],
      simCode: "contesto = \"\"\ncontesto += \"Il sole scalda. (Fonte: Sole) \"\nprint(contesto)",
      practice: {
        q: ["Perché nel contesto mettiamo anche la fonte?", "Why do we also put the source in the context?"],
        options: [["Per rendere il contesto più lungo", "To make the context longer"], ["Così la risposta può citare da quale documento viene l'informazione", "So the answer can cite which document the information comes from"], ["Perché Python lo chiede", "Because Python requires it"]],
        correct: 1,
        why: ["Con la fonte nel contesto, la risposta può essere controllata: è la citazione della lezione 36.", "With the source in the context, the answer can be checked: it is the citation from lesson 36."]
      },
      choice: {
        q: ["La ricerca non trova nessun documento. Che cosa vale il contesto alla fine?", "The search finds no document. What is the context at the end?"],
        code: "trovati = []\ncontesto = \"\"\nfor documento in trovati:\n    contesto += documento[\"testo\"]\nprint(contesto == \"\")",
        options: [
          { t: ["True", "True"], right: true, why: ["La lista trovati è vuota, il ciclo non aggiunge niente e il contesto resta il testo vuoto.", "The trovati list is empty, the loop adds nothing and the context stays the empty text."] },
          { t: ["False", "False"], right: false, why: ["Nessun documento viene aggiunto: il contesto non cambia e resta vuoto.", "No document is added: the context does not change and stays empty."] },
          { t: ["Un errore", "An error"], right: false, why: ["Un ciclo su una lista vuota è corretto: semplicemente non fa niente.", "A loop over an empty list is correct: it simply does nothing."] }
        ],
        hint: ["Quante volte gira il ciclo se la lista è vuota?", "How many times does the loop run if the list is empty?"]
      },
      compose: {
        q: ["Componi la riga che aggiunge al contesto il testo del documento con la sua fonte.", "Build the line that adds to the context the document text with its source."],
        pieces: ["contesto", "+=", "documento[\"testo\"]", "+", "\" (Fonte: \"", "+", "documento[\"titolo\"]", "+", "\")\"", "-"],
        correct: ["contesto", "+=", "documento[\"testo\"]", "+", "\" (Fonte: \"", "+", "documento[\"titolo\"]", "+", "\")\""],
        why: ["Si uniscono testo, \" (Fonte: \", titolo e \")\", e il tutto si aggiunge al contesto con +=.", "You join text, \" (Fonte: \", title and \")\", and add it all to the context with +=."],
        solution: "contesto += documento[\"testo\"] + \" (Fonte: \" + documento[\"titolo\"] + \")\""
      },
      write: {
        q: ["Scrivi la funzione cerca(parola, documenti) che restituisce i documenti che contengono la parola, usando lower(). Poi crea documenti con Luna (testo \"La luna brilla.\") e Mare (testo \"Il mare è blu.\"), cerca \"mare\", costruisci il contesto aggiungendo per ogni trovato testo e fonte nel formato testo + \" (Fonte: \" + titolo + \")\", e mostra il contesto.", "Write the cerca(parola, documenti) function that returns the documents containing the word, using lower(). Then create documenti with Luna (testo \"La luna brilla.\") and Mare (testo \"Il mare è blu.\"), search for \"mare\", build the context by adding for each found document the text and source in the format testo + \" (Fonte: \" + titolo + \")\", and show the context."],
        hint: ["trovati = cerca(\"mare\", documenti), contesto = \"\", ciclo sui trovati con +=, alla fine print(contesto).", "trovati = cerca(\"mare\", documenti), contesto = \"\", loop over those found with +=, at the end print(contesto)."],
        solution: "def cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndocumenti = [{\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}, {\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}]\ntrovati = cerca(\"mare\", documenti)\ncontesto = \"\"\nfor documento in trovati:\n    contesto += documento[\"testo\"] + \" (Fonte: \" + documento[\"titolo\"] + \")\"\nprint(contesto)",
        examples: ["def cerca(parola, frasi):\n    trovate = []\n    for frase in frasi:\n        if parola in frase.lower():\n            trovate.append(frase)\n    return trovate\n\nprint(cerca(\"luna\", [\"La luna brilla.\", \"Il sole scalda.\"]))", "contesto = \"\"\ncontesto += \"Il mare è blu. (Fonte: Mare)\"\nprint(contesto)"],
        check: { env: { contesto: "Il mare è blu. (Fonte: Mare)" }, output: ["Il mare è blu. (Fonte: Mare)"], contains: "(?=[\\s\\S]*\\bdef\\s+cerca\\s*\\()(?=[\\s\\S]*contesto\\s*(\\+=|=\\s*contesto\\s*\\+))(?=[\\s\\S]*Fonte:)" }
      }
    },
    {
      name: ["La risposta onesta, anche quando non si trova niente", "The honest answer, even when nothing is found"],
      explain: [
        ["L'ultimo passo è la risposta. Nei programmi veri la scrive un modello usando il contesto; qui la simula la funzione rispondi(contesto) della lezione 35: se il contesto c'è, lo ripete come risposta con la fonte; se è vuoto, dice che non ha trovato niente.", "The last step is the answer. In real programs a model writes it using the context; here the rispondi(contesto) function from lesson 35 simulates it: if the context is there, it repeats it as the answer with the source; if it is empty, it says it found nothing."],
        ["La simulazione è onesta e dichiarata: la funzione non capisce la domanda e non scrive frasi nuove. Ma le regole sono quelle vere: rispondere solo con i documenti trovati, citare la fonte, e dire \"non trovato\" invece di inventare.", "The simulation is honest and declared: the function does not understand the question and does not write new sentences. But the rules are the real ones: answer only with the found documents, cite the source, and say \"not found\" instead of inventing."],
        ["Proviamo il giro completo due volte: una parola che c'è nei documenti e una che non c'è. Così si vedono tutte e due le risposte giuste.", "We try the complete round twice: a word that is in the documents and one that is not. This way both right answers are seen."]
      ],
      code: "# Simulazione didattica: nessuna API, nessuna chiave, nessun modello vero.\ndef cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndef rispondi(contesto):\n    if contesto == \"\":\n        return \"Non trovato nei documenti.\"\n    return \"Secondo i documenti: \" + contesto\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\nfor parola in [\"sole\", \"stelle\"]:\n    contesto = \"\"\n    for documento in cerca(parola, documenti):\n        contesto += documento[\"testo\"] + \" (Fonte: \" + documento[\"titolo\"] + \")\"\n    print(rispondi(contesto))",
      sim: ["Guarda: con la parola sole la ricerca trova il documento Sole, il contesto ha testo e fonte, e la risposta li ripete. Con stelle la ricerca non trova niente, il contesto resta vuoto e la risposta è Non trovato nei documenti. Nessuna invenzione.", "Watch: with the word sole the search finds the Sole document, the context has text and source, and the answer repeats them. With stelle the search finds nothing, the context stays empty and the answer is Non trovato nei documenti. No invention."],
      simCode: "def rispondi(contesto):\n    if contesto == \"\":\n        return \"Non trovato nei documenti.\"\n    return \"Secondo i documenti: \" + contesto\n\nprint(rispondi(\"\"))",
      practice: {
        q: ["La parola cercata non c'è in nessun documento. Qual è la risposta giusta del programma?", "The searched word is in no document. What is the program's right answer?"],
        options: [["Una risposta inventata ma plausibile", "An invented but plausible answer"], ["Non trovato nei documenti.", "Non trovato nei documenti."], ["La risposta del documento più lungo", "The answer from the longest document"]],
        correct: 1,
        why: ["Senza documenti trovati, inventare è un'allucinazione: si dice che non si è trovato niente.", "With no documents found, inventing is a hallucination: you say that nothing was found."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def rispondi(contesto):\n    if contesto == \"\":\n        return \"Non trovato nei documenti.\"\n    return \"Secondo i documenti: \" + contesto\n\nprint(rispondi(\"La luna brilla. (Fonte: Luna)\"))",
        options: [
          { t: ["Non trovato nei documenti.", "Non trovato nei documenti."], right: false, why: ["Il contesto non è vuoto: contiene testo e fonte, quindi l'if è falso.", "The context is not empty: it contains text and source, so the if is false."] },
          { t: ["Secondo i documenti: La luna brilla. (Fonte: Luna)", "Secondo i documenti: La luna brilla. (Fonte: Luna)"], right: true, why: ["Con il contesto pieno, la funzione restituisce \"Secondo i documenti:\" più il contesto con la fonte.", "With a full context, the function returns \"Secondo i documenti:\" plus the context with the source."] },
          { t: ["La luna brilla.", "La luna brilla."], right: false, why: ["La risposta contiene anche \"Secondo i documenti:\" e la fonte tra parentesi.", "The answer also contains \"Secondo i documenti:\" and the source in parentheses."] }
        ],
        hint: ["Guarda se il contesto passato alla funzione è vuoto o pieno.", "Look whether the context passed to the function is empty or full."]
      },
      compose: {
        q: ["Componi la riga che restituisce il messaggio quando non si trova niente.", "Build the line that returns the message when nothing is found."],
        pieces: ["return", "\"Non trovato nei documenti.\"", "\"Secondo i documenti:\""],
        correct: ["return", "\"Non trovato nei documenti.\""],
        why: ["return restituisce il messaggio onesto: niente invenzioni quando la ricerca è vuota.", "return gives back the honest message: no inventions when the search is empty."],
        solution: "return \"Non trovato nei documenti.\""
      },
      write: {
        q: ["Scrivi la funzione rispondi(contesto): se contesto è vuoto restituisce \"Non trovato nei documenti.\", altrimenti restituisce \"Secondo i documenti: \" + contesto. Poi mostra rispondi(\"Il mare è blu. (Fonte: Mare)\") e rispondi(\"\").", "Write the rispondi(contesto) function: if contesto is empty it returns \"Non trovato nei documenti.\", otherwise it returns \"Secondo i documenti: \" + contesto. Then show rispondi(\"Il mare è blu. (Fonte: Mare)\") and rispondi(\"\")."],
        hint: ["Come nella lezione 35: if contesto == \"\": return il messaggio. Sotto: return \"Secondo i documenti: \" + contesto. Poi due print.", "As in lesson 35: if contesto == \"\": return the message. Below: return \"Secondo i documenti: \" + contesto. Then two prints."],
        solution: "def rispondi(contesto):\n    if contesto == \"\":\n        return \"Non trovato nei documenti.\"\n    return \"Secondo i documenti: \" + contesto\n\nprint(rispondi(\"Il mare è blu. (Fonte: Mare)\"))\nprint(rispondi(\"\"))",
        examples: ["def saluta(nome):\n    if nome == \"\":\n        return \"Ciao!\"\n    return \"Ciao \" + nome\n\nprint(saluta(\"\"))", "contesto = \"Il sole scalda. (Fonte: Sole)\"\nprint(\"Secondo i documenti: \" + contesto)"],
        check: { output: ["Secondo i documenti: Il mare è blu. (Fonte: Mare)", "Non trovato nei documenti."], contains: "(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*\\bif\\b[^\\n]*==\\s*[\"'][\"'])" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto finale del livello (simulazione didattica: nessuna API, nessuna chiave, nessun modello vero). Scrivi tutto il programma: documenti con Sole (testo \"Il sole scalda la terra.\"), Luna (testo \"La luna brilla di notte.\") e Mare (testo \"Il mare è blu.\"). Scrivi cerca(parola, documenti) e rispondi(contesto) come nella lezione. Cerca la parola luna, costruisci il contesto con testo e fonte dei trovati nel formato testo + \" (Fonte: \" + titolo + \")\", e mostra la risposta. Poi cerca la parola stelle, costruisci di nuovo il contesto e mostra anche questa risposta.", "Final mini-project of the level (learning simulation: no API, no key, no real model). Write the whole program: documenti with Sole (testo \"Il sole scalda la terra.\"), Luna (testo \"La luna brilla di notte.\") and Mare (testo \"Il mare è blu.\"). Write cerca(parola, documenti) and rispondi(contesto) as in the lesson. Search for the word luna, build the context with text and source of those found in the format testo + \" (Fonte: \" + titolo + \")\", and show the answer. Then search for the word stelle, build the context again and show this answer too."],
    hint: ["Puoi fare un ciclo for parola in [\"luna\", \"stelle\"]: dentro, contesto = \"\", ciclo sui trovati con +=, print(rispondi(contesto)). Oppure ripeti i passi due volte.", "You can make a for loop parola in [\"luna\", \"stelle\"]: inside, contesto = \"\", loop over those found with +=, print(rispondi(contesto)). Or repeat the steps twice."],
    solution: "# Simulazione didattica: nessuna API, nessuna chiave, nessun modello vero.\ndef cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndef rispondi(contesto):\n    if contesto == \"\":\n        return \"Non trovato nei documenti.\"\n    return \"Secondo i documenti: \" + contesto\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda la terra.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla di notte.\"}, {\"titolo\": \"Mare\", \"testo\": \"Il mare è blu.\"}]\nfor parola in [\"luna\", \"stelle\"]:\n    contesto = \"\"\n    for documento in cerca(parola, documenti):\n        contesto += documento[\"testo\"] + \" (Fonte: \" + documento[\"titolo\"] + \")\"\n    print(rispondi(contesto))",
    examples: ["def cerca(parola, frasi):\n    trovate = []\n    for frase in frasi:\n        if parola in frase.lower():\n            trovate.append(frase)\n    return trovate\n\nprint(cerca(\"mare\", [\"Il mare è blu.\", \"Il lago è calmo.\"]))", "contesto = \"\"\nfor testo in [\"Il sole scalda.\"]:\n    contesto += testo\nprint(contesto)"],
    check: { output: ["Secondo i documenti: La luna brilla di notte. (Fonte: Luna)", "Non trovato nei documenti."], contains: "(?=[\\s\\S]*\\bdef\\s+cerca\\s*\\()(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*\\bif\\b[^\\n]*\\bin\\b[^\\n]*\\.lower\\s*\\(\\s*\\))" }
  },
  test: [
    {
      type: "choice",
      q: ["Test finale di livello. Qual è l'ordine giusto del giro RAG?", "Final level test. What is the right order of the RAG round?"],
      options: [
        { t: ["Rispondi, poi cerca nei documenti se serve", "Answer, then search in the documents if needed"], right: false, why: ["Se rispondi prima di cercare, il modello può inventare: è l'allucinazione.", "If you answer before searching, the model may invent: that is the hallucination."] },
        { t: ["Cerca nei documenti, prepara il contesto con le fonti, rispondi usando il contesto", "Search in the documents, prepare the context with the sources, answer using the context"], right: true, why: ["Ricerca, contesto, risposta: così la risposta viene dai documenti veri e si può verificare.", "Search, context, answer: this way the answer comes from real documents and can be checked."] },
        { t: ["Prepara la risposta, poi inventa le fonti", "Prepare the answer, then invent the sources"], right: false, why: ["Le fonti inventate sono citazioni false: le fonti devono esistere nei documenti.", "Invented sources are false citations: sources must exist in the documents."] }
      ]
    },
    {
      type: "write",
      q: ["Test finale di livello. Scrivi la funzione cerca(parola, documenti) che restituisce i documenti che contengono la parola, usando lower(). Poi crea documenti con Sole (testo \"Il sole scalda.\") e Luna (testo \"La luna brilla.\"), cerca \"sole\" e mostra il titolo del primo documento trovato.", "Final level test. Write the cerca(parola, documenti) function that returns the documents containing the word, using lower(). Then create documenti with Sole (testo \"Il sole scalda.\") and Luna (testo \"La luna brilla.\"), search for \"sole\" and show the title of the first found document."],
      solution: "def cerca(parola, documenti):\n    trovati = []\n    for documento in documenti:\n        if parola in documento[\"testo\"].lower():\n            trovati.append(documento)\n    return trovati\n\ndocumenti = [{\"titolo\": \"Sole\", \"testo\": \"Il sole scalda.\"}, {\"titolo\": \"Luna\", \"testo\": \"La luna brilla.\"}]\ntrovati = cerca(\"sole\", documenti)\nprint(trovati[0][\"titolo\"])",
      check: { output: ["Sole"], contains: "(?=[\\s\\S]*\\bdef\\s+cerca\\s*\\()(?=[\\s\\S]*\\.append\\s*\\()(?=[\\s\\S]*\\breturn\\b)" }
    },
    {
      type: "choice",
      q: ["Test finale di livello. Che cosa è un embedding e a che cosa serve nella ricerca?", "Final level test. What is an embedding and what is it for in search?"],
      options: [
        { t: ["Una lista di numeri del significato: serve a trovare testi simili per significato, anche senza la parola esatta", "A list of numbers of the meaning: it is used to find texts similar in meaning, even without the exact word"], right: true, why: ["Significati simili, numeri vicini: la ricerca trova i pezzi utili anche con parole diverse.", "Similar meanings, close numbers: the search finds the useful pieces even with different words."] },
        { t: ["La chiave segreta per usare il modello", "The secret key to use the model"], right: false, why: ["La chiave serve per accedere al servizio. L'embedding è la lista di numeri del significato.", "The key is for accessing the service. The embedding is the list of numbers of the meaning."] },
        { t: ["Una risposta inventata dal modello", "An answer invented by the model"], right: false, why: ["Quella è un'allucinazione. L'embedding rappresenta il significato con numeri.", "That is a hallucination. The embedding represents meaning with numbers."] }
      ]
    },
    {
      type: "write",
      q: ["Test finale di livello. Scrivi la funzione esegui(azione, approvato) dell'agente: se l'azione è importante e non approvata restituisce \"Fermato.\", altrimenti restituisce \"Eseguita.\". Poi mostra esegui({\"nome\": \"invia\", \"importante\": True}, False) e esegui({\"nome\": \"cerca\", \"importante\": False}, False).", "Final level test. Write the agent's esegui(azione, approvato) function: if the action is important and not approved it returns \"Fermato.\", otherwise it returns \"Eseguita.\". Then show esegui({\"nome\": \"invia\", \"importante\": True}, False) and esegui({\"nome\": \"cerca\", \"importante\": False}, False)."],
      solution: "def esegui(azione, approvato):\n    if azione[\"importante\"] and not approvato:\n        return \"Fermato.\"\n    return \"Eseguita.\"\n\nprint(esegui({\"nome\": \"invia\", \"importante\": True}, False))\nprint(esegui({\"nome\": \"cerca\", \"importante\": False}, False))",
      check: { output: ["Fermato.", "Eseguita."], contains: "(?=[\\s\\S]*\\bdef\\s+esegui\\s*\\()(?=[\\s\\S]*\\band\\b[^\\n]*\\bnot\\b)" }
    },
    {
      type: "choice",
      q: ["Test finale di livello. Un agente con strumenti vuole cancellare un file. Qual è la regola giusta?", "Final level test. An agent with tools wants to delete a file. What is the right rule?"],
      options: [
        { t: ["Lo strumento lo esegue il programma, ma cancellare è importante: prima serve l'ok di una persona", "The program runs the tool, but deleting is important: first a person's ok is needed"], right: true, why: ["Due regole insieme: il programma esegue gli strumenti, e le azioni importanti si fanno solo con approvazione.", "Two rules together: the program runs the tools, and important actions are done only with approval."] },
        { t: ["Il modello cancella da solo, perché ha lo strumento", "The model deletes by itself, because it has the tool"], right: false, why: ["Il modello non esegue niente da solo e comunque serve l'approvazione.", "The model runs nothing by itself and approval is needed anyway."] },
        { t: ["Si cancella subito e poi si avvisa la persona", "Delete immediately and then tell the person"], right: false, why: ["Dopo la cancellazione può essere troppo tardi: l'ok serve prima.", "After deletion it may be too late: the ok is needed before."] }
      ]
    }
  ]
}
];
