// Livello 5 extra: chunk, database vettoriali e ricerca semantica, memoria,
// pianificazione e cicli dell'agente. Ogni testo visibile e' una coppia
// [italiano, inglese]. Il codice Python resta uguale nelle due lingue.
// Nessuna API, nessuna chiave, nessun costo: vettori e somiglianze sono
// simulazioni dichiarate, con numeri inventati per imparare.
var LESSON_DEFS_XL5 = [
{
  n: 501,
  seq: 33.5,
  level: 5,
  title: ["Chunk: dividere i documenti in pezzi", "Chunks: splitting documents into pieces"],
  objective: ["Capire perché un documento lungo si divide in pezzi piccoli, chiamati chunk, prima di cercare le informazioni e di darle al modello.", "Understand why a long document is split into small pieces, called chunks, before searching for information and giving it to the model."],
  guide: [
    ["Un chunk è un pezzo piccolo di un documento: per esempio un paragrafo o poche frasi sullo stesso argomento.", "A chunk is a small piece of a document: for example a paragraph or a few sentences on the same topic."],
    ["Si divide perché il contesto del modello, cioè il testo che può leggere in una volta, non è infinito, e perché così la ricerca trova il pezzo giusto invece di tutto il documento.", "We split because the model's context, that is the text it can read at once, is not endless, and because this way search finds the right piece instead of the whole document."],
    ["Un chunk troppo piccolo perde il senso; uno troppo grande porta dentro cose che non servono. Spesso i pezzi vicini si sovrappongono un po', così un'idea tagliata a metà non si perde.", "A chunk that is too small loses the meaning; one that is too large brings in things that are not needed. Nearby pieces often overlap a little, so an idea cut in half is not lost."],
    ["Ogni chunk deve ricordare da dove viene: fonte e numero del pezzo. Senza queste informazioni non si può citare la fonte.", "Each chunk must remember where it comes from: source and piece number. Without this information the source cannot be cited."]
  ],
  topics: [
    {
      name: ["Perché dividere un documento", "Why split a document"],
      explain: [
        ["Un documento vero può essere lunghissimo: un manuale di cento pagine. Il modello non può leggere tutto in una volta, perché il suo contesto ha un limite, e comunque quasi tutto quel testo non servirebbe per rispondere a una sola domanda.", "A real document can be very long: a hundred-page manual. The model cannot read it all at once, because its context has a limit, and anyway almost all that text would not be needed to answer one question."],
        ["Per questo il documento si divide prima in pezzi piccoli, i chunk. Poi la ricerca confronta la domanda con ogni pezzo e sceglie solo i pezzi utili: al modello arrivano poche frasi giuste invece di cento pagine.", "That is why the document is first split into small pieces, the chunks. Then search compares the question with each piece and picks only the useful pieces: the model receives a few right sentences instead of a hundred pages."],
        ["In Python il metodo split() divide un testo in una lista di pezzi, tagliando dove trova il separatore che gli dai. Con split(\". \") tagliamo a ogni punto seguito da uno spazio, cioè alla fine di ogni frase.", "In Python the split() method divides a text into a list of pieces, cutting where it finds the separator you give it. With split(\". \") we cut at every full stop followed by a space, that is at the end of each sentence."]
      ],
      code: "testo = \"Il sole scalda la terra. La luna brilla di notte. Il mare è blu\"\npezzi = testo.split(\". \")\nprint(len(pezzi))\nprint(pezzi[0])",
      sim: ["Guarda: split(\". \") taglia il testo dove trova punto e spazio. Nasce una lista con tre pezzi, uno per frase. len(pezzi) vale 3 e pezzi[0] è la prima frase, senza il punto finale.", "Watch: split(\". \") cuts the text where it finds a full stop and a space. A list with three pieces is born, one per sentence. len(pezzi) is 3 and pezzi[0] is the first sentence, without the final full stop."],
      simCode: "testo = \"La neve cade. Il vento soffia\"\npezzi = testo.split(\". \")\nprint(pezzi[1])",
      practice: {
        q: ["Perché si divide un documento lungo in chunk prima di cercare?", "Why is a long document split into chunks before searching?"],
        options: [
          ["Perché il modello legge solo testi con le maiuscole", "Because the model only reads texts with capital letters"],
          ["Perché così la ricerca trova il pezzo utile e al modello arriva solo quello", "Because this way search finds the useful piece and only that reaches the model"],
          ["Perché i documenti lunghi si cancellano da soli", "Because long documents delete themselves"]
        ],
        correct: 1,
        why: ["Il contesto del modello è limitato e serve solo la parte giusta: i chunk permettono di scegliere i pezzi utili.", "The model's context is limited and only the right part is needed: chunks let us pick the useful pieces."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "testo = \"Il gatto dorme. Il cane corre\"\npezzi = testo.split(\". \")\nprint(len(pezzi))",
        options: [
          {
            t: ["1", "1"],
            right: false,
            why: ["Il separatore punto e spazio c'è una volta, ma i pezzi sono due: uno prima e uno dopo il taglio.", "The full-stop-and-space separator appears once, but the pieces are two: one before and one after the cut."]
          },
          {
            t: ["2", "2"],
            right: true,
            why: ["split taglia in mezzo e crea due pezzi: la frase sul gatto e quella sul cane. len vale 2.", "split cuts in the middle and creates two pieces: the sentence about the cat and the one about the dog. len is 2."]
          },
          {
            t: ["Il gatto dorme", "Il gatto dorme"],
            right: false,
            why: ["Quello è pezzi[0]. Qui print mostra len(pezzi), cioè quanti pezzi ci sono: 2.", "That is pezzi[0]. Here print shows len(pezzi), that is how many pieces there are: 2."]
          }
        ],
        hint: ["Conta le frasi nel testo: ogni frase diventa un pezzo.", "Count the sentences in the text: each sentence becomes a piece."]
      },
      compose: {
        q: ["Componi la riga che divide il testo in pezzi tagliando a punto e spazio.", "Build the line that splits the text into pieces cutting at full stop and space."],
        pieces: ["pezzi", "=", "testo", ".split", "(", "\". \"", ")", ".lower()"],
        correct: ["pezzi", "=", "testo", ".split", "(", "\". \"", ")"],
        why: ["split riceve il separatore tra parentesi: qui è punto seguito da spazio, scritto come testo tra virgolette.", "split receives the separator in brackets: here it is a full stop followed by a space, written as text in quotes."],
        solution: "pezzi = testo.split(\". \")"
      },
      write: {
        q: ["Scrivi il codice che crea il testo \"Il sole scalda. La luna brilla. Il mare è calmo\", lo divide in pezzi con split(\". \") salvandoli in pezzi, poi mostra quanti pezzi ci sono e il secondo pezzo. Puoi usare qualsiasi forma corretta equivalente.", "Write the code that creates the text \"Il sole scalda. La luna brilla. Il mare è calmo\", splits it into pieces with split(\". \") saving them in pezzi, then shows how many pieces there are and the second piece. You may use any equivalent correct form."],
        hint: ["pezzi = testo.split(\". \"), poi print(len(pezzi)) e print(pezzi[1]): il secondo pezzo ha indice 1.", "pezzi = testo.split(\". \"), then print(len(pezzi)) and print(pezzi[1]): the second piece has index 1."],
        solution: "testo = \"Il sole scalda. La luna brilla. Il mare è calmo\"\npezzi = testo.split(\". \")\nprint(len(pezzi))\nprint(pezzi[1])",
        examples: ["frasi = \"La neve cade. Il vento soffia\".split(\". \")\nprint(len(frasi))", "parole = \"la luna brilla\".split()\nprint(parole[0])"],
        check: {
          env: {
            pezzi: ["Il sole scalda", "La luna brilla", "Il mare è calmo"]
          },
          output: ["3", "La luna brilla"],
          contains: "\\.split\\s*\\("
        }
      }
    },
    {
      name: ["Quanto deve essere grande un chunk", "How big a chunk should be"],
      explain: [
        ["La misura del chunk conta. Se il pezzo è troppo piccolo, per esempio tre parole, perde il senso: la ricerca lo trova ma il modello non capisce di che cosa parla. Se è troppo grande, porta dentro argomenti diversi e la risposta si confonde.", "The size of the chunk matters. If the piece is too small, for example three words, it loses the meaning: search finds it but the model does not understand what it is about. If it is too large, it brings in different topics and the answer gets confused."],
        ["Una regola pratica: un chunk contiene un'idea completa, come un paragrafo o poche frasi sullo stesso argomento. Spesso si aggiunge una piccola sovrapposizione: le ultime parole di un pezzo si ripetono all'inizio del pezzo dopo, così un'idea tagliata sul confine resta intera in almeno un pezzo.", "A practical rule: a chunk holds one complete idea, like a paragraph or a few sentences on the same topic. Often a small overlap is added: the last words of one piece are repeated at the start of the next piece, so an idea cut at the border stays whole in at least one piece."],
        ["Per costruire pezzi di parole si usano due strumenti: parole[0:3] prende le parole con indice 0, 1 e 2 (il 3 è escluso), e \" \".join(...) unisce una lista di parole in un testo, mettendo uno spazio tra una parola e l'altra.", "To build pieces of words we use two tools: parole[0:3] takes the words with index 0, 1 and 2 (the 3 is excluded), and \" \".join(...) joins a list of words into a text, putting a space between one word and the next."]
      ],
      code: "parole = \"il sole scalda la terra verde\".split()\nprimo = \" \".join(parole[0:3])\nsecondo = \" \".join(parole[2:5])\nprint(primo)\nprint(secondo)",
      sim: ["Guarda: parole[0:3] prende il, sole, scalda. parole[2:5] prende scalda, la, terra. La parola scalda sta in tutti e due i pezzi: è la sovrapposizione, che tiene insieme l'idea sul confine.", "Watch: parole[0:3] takes il, sole, scalda. parole[2:5] takes scalda, la, terra. The word scalda is in both pieces: that is the overlap, which keeps the idea at the border together."],
      simCode: "parole = \"la luna brilla forte\".split()\nprint(\" \".join(parole[0:2]))",
      practice: {
        q: ["Che cosa succede se un chunk è troppo piccolo, per esempio tre parole?", "What happens if a chunk is too small, for example three words?"],
        options: [
          ["Perde il senso: si capisce poco di che cosa parla", "It loses the meaning: you can barely tell what it is about"],
          ["Diventa automaticamente più vero", "It automatically becomes more true"],
          ["Il modello lo legge due volte", "The model reads it twice"]
        ],
        correct: 0,
        why: ["Un pezzo minuscolo non contiene un'idea completa: trovato dalla ricerca, non basta per rispondere bene.", "A tiny piece does not hold a complete idea: found by search, it is not enough to answer well."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "parole = [\"sole\", \"luna\", \"mare\", \"monte\"]\nprint(\" \".join(parole[1:3]))",
        options: [
          {
            t: ["sole luna", "sole luna"],
            right: false,
            why: ["parole[1:3] parte dall'indice 1, cioè luna, non da sole.", "parole[1:3] starts at index 1, that is luna, not sole."]
          },
          {
            t: ["luna mare", "luna mare"],
            right: true,
            why: ["Gli indici 1 e 2 sono luna e mare: il 3 è escluso. join li unisce con uno spazio.", "Indexes 1 and 2 are luna and mare: the 3 is excluded. join joins them with a space."]
          },
          {
            t: ["luna mare monte", "luna mare monte"],
            right: false,
            why: ["monte ha indice 3, e il secondo numero della fetta è escluso: non entra nel pezzo.", "monte has index 3, and the second number of the slice is excluded: it does not enter the piece."]
          }
        ],
        hint: ["Ricorda: nella fetta [1:3] il primo indice è incluso e il secondo è escluso.", "Remember: in the slice [1:3] the first index is included and the second is excluded."]
      },
      compose: {
        q: ["Componi la riga che crea il pezzo con le prime tre parole, unite da uno spazio.", "Build the line that creates the piece with the first three words, joined by a space."],
        pieces: ["primo", "=", "\" \"", ".join", "(", "parole", "[0:3]", ")", "[3:6]"],
        correct: ["primo", "=", "\" \"", ".join", "(", "parole", "[0:3]", ")"],
        why: ["join si chiama sul separatore, qui uno spazio, e riceve la fetta di parole da unire.", "join is called on the separator, here a space, and receives the slice of words to join."],
        solution: "primo = \" \".join(parole[0:3])"
      },
      write: {
        q: ["Scrivi il codice che crea la lista parole da \"la pioggia cade sul tetto rosso\" con split(), poi crea primo con le parole di indice da 0 a 2 e secondo con quelle da 2 a 4, unite con \" \".join, in modo che una parola si ripeta nei due pezzi. Mostra primo e secondo.", "Write the code that creates the parole list from \"la pioggia cade sul tetto rosso\" with split(), then creates primo with the words at indexes 0 to 2 and secondo with those at 2 to 4, joined with \" \".join, so that one word is repeated in both pieces. Show primo and secondo."],
        hint: ["primo = \" \".join(parole[0:3]) e secondo = \" \".join(parole[2:5]): la parola con indice 2 sta in tutti e due.", "primo = \" \".join(parole[0:3]) and secondo = \" \".join(parole[2:5]): the word at index 2 is in both."],
        solution: "parole = \"la pioggia cade sul tetto rosso\".split()\nprimo = \" \".join(parole[0:3])\nsecondo = \" \".join(parole[2:5])\nprint(primo)\nprint(secondo)",
        examples: ["parole = \"il vento soffia forte\".split()\nprint(\" \".join(parole[0:2]))", "nomi = [\"Anna\", \"Luca\", \"Sara\"]\nprint(\" \".join(nomi[1:3]))"],
        check: {
          env: {
            primo: "la pioggia cade",
            secondo: "cade sul tetto"
          },
          output: ["la pioggia cade", "cade sul tetto"],
          contains: "\\.join\\s*\\("
        }
      }
    },
    {
      name: ["Ogni pezzo ricorda la sua fonte", "Each piece remembers its source"],
      explain: [
        ["Un pezzo senza nome è un problema: quando la ricerca lo trova, non sappiamo più da quale documento viene, e la citazione della fonte diventa impossibile.", "A piece without a name is a problem: when search finds it, we no longer know which document it comes from, and citing the source becomes impossible."],
        ["Per questo ogni chunk si salva come dizionario con tre informazioni: la fonte, cioè il titolo del documento, il numero del pezzo e il testo del pezzo. Fonte e numero si chiamano metadati: informazioni sul pezzo, non il pezzo stesso.", "That is why each chunk is saved as a dictionary with three pieces of information: the fonte, that is the document title, the piece number and the piece text. Source and number are called metadata: information about the piece, not the piece itself."],
        ["Con un ciclo for si crea un chunk per ogni frase: append lo aggiunge alla lista chunks, e un contatore numero cresce di uno a ogni giro.", "With a for loop we create one chunk for each sentence: append adds it to the chunks list, and a numero counter grows by one each round."]
      ],
      code: "frasi = [\"Il sole scalda\", \"La luna brilla\"]\nchunks = []\nnumero = 1\nfor frase in frasi:\n    chunks.append({\"fonte\": \"Cielo\", \"numero\": numero, \"testo\": frase})\n    numero = numero + 1\nprint(len(chunks))\nprint(chunks[1][\"testo\"])",
      sim: ["Guarda: al primo giro nasce il chunk numero 1 con la frase sul sole. Al secondo giro il contatore vale 2 e nasce il chunk con la frase sulla luna. Alla fine la lista ha due chunk, e chunks[1][\"testo\"] è la seconda frase.", "Watch: on the first round chunk number 1 is born with the sentence about the sun. On the second round the counter is 2 and the chunk with the sentence about the moon is born. In the end the list has two chunks, and chunks[1][\"testo\"] is the second sentence."],
      simCode: "chunk = {\"fonte\": \"Mare\", \"numero\": 1, \"testo\": \"Il mare è blu\"}\nprint(chunk[\"fonte\"])",
      practice: {
        q: ["Perché ogni chunk deve salvare anche fonte e numero?", "Why must each chunk also save source and number?"],
        options: [
          ["Per occupare più spazio", "To take up more space"],
          ["Perché così, quando viene trovato, si sa da dove viene e si può citare", "Because this way, when it is found, we know where it comes from and can cite it"],
          ["Perché il modello li chiede per funzionare", "Because the model asks for them in order to work"]
        ],
        correct: 1,
        why: ["Fonte e numero sono i metadati del pezzo: senza, la citazione della fonte è impossibile.", "Source and number are the piece's metadata: without them, citing the source is impossible."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "chunk = {\"fonte\": \"Lago\", \"numero\": 2, \"testo\": \"Il lago è calmo\"}\nprint(chunk[\"numero\"])",
        options: [
          {
            t: ["Lago", "Lago"],
            right: false,
            why: ["Lago è il valore della chiave fonte. Qui si chiede la chiave numero.", "Lago is the value of the fonte key. Here the numero key is asked for."]
          },
          {
            t: ["2", "2"],
            right: true,
            why: ["chunk[\"numero\"] cerca la chiave numero nel dizionario e trova 2.", "chunk[\"numero\"] looks up the numero key in the dictionary and finds 2."]
          },
          {
            t: ["Il lago è calmo", "Il lago è calmo"],
            right: false,
            why: ["Quello è il valore della chiave testo, non di numero.", "That is the value of the testo key, not of numero."]
          }
        ],
        hint: ["Tra parentesi quadre c'è la chiave: Python mostra il suo valore.", "Inside the square brackets there is the key: Python shows its value."]
      },
      compose: {
        q: ["Componi la riga che aggiunge il chunk alla lista chunks.", "Build the line that adds the chunk to the chunks list."],
        pieces: ["chunks", ".append", "(", "chunk", ")", ".split"],
        correct: ["chunks", ".append", "(", "chunk", ")"],
        why: ["append aggiunge un elemento alla fine della lista: qui aggiunge il dizionario chunk.", "append adds an element at the end of the list: here it adds the chunk dictionary."],
        solution: "chunks.append(chunk)"
      },
      write: {
        q: ["Scrivi il codice che crea la lista frasi con \"La neve cade\" e \"Il vento soffia\", poi con un ciclo for crea la lista chunks: ogni chunk è un dizionario con fonte \"Inverno\", numero che parte da 1 e cresce, e testo uguale alla frase. Alla fine mostra la fonte del primo chunk e il testo del secondo.", "Write the code that creates the frasi list with \"La neve cade\" and \"Il vento soffia\", then with a for loop creates the chunks list: each chunk is a dictionary with fonte \"Inverno\", numero starting at 1 and growing, and testo equal to the sentence. In the end show the source of the first chunk and the text of the second."],
        hint: ["Come nel codice dell'argomento: chunks = [], numero = 1, ciclo for con append del dizionario, poi numero = numero + 1.", "As in the topic code: chunks = [], numero = 1, for loop with append of the dictionary, then numero = numero + 1."],
        solution: "frasi = [\"La neve cade\", \"Il vento soffia\"]\nchunks = []\nnumero = 1\nfor frase in frasi:\n    chunks.append({\"fonte\": \"Inverno\", \"numero\": numero, \"testo\": frase})\n    numero = numero + 1\nprint(chunks[0][\"fonte\"])\nprint(chunks[1][\"testo\"])",
        examples: ["nomi = [\"Anna\", \"Luca\"]\nlista = []\nfor nome in nomi:\n    lista.append(nome)\nprint(len(lista))", "chunk = {\"fonte\": \"Sole\", \"numero\": 1, \"testo\": \"Il sole scalda\"}\nprint(chunk[\"testo\"])"],
        check: {
          env: {
            chunks: [
              {
                fonte: "Inverno",
                numero: 1,
                testo: "La neve cade"
              },
              {
                fonte: "Inverno",
                numero: 2,
                testo: "Il vento soffia"
              }
            ]
          },
          output: ["Inverno", "Il vento soffia"],
          contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*\\.append\\s*\\()"
        }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea il testo \"Il sole scalda la terra. La luna brilla di notte. Il mare è blu\", dividilo in frasi con split(\". \"), poi con un ciclo for crea la lista chunks dove ogni chunk ha fonte \"Natura\", numero da 1 in poi e testo uguale alla frase. Mostra quanti chunk ci sono e il testo del secondo chunk con la sua fonte, così: La luna brilla di notte (Fonte: Natura).", "Mini-project: create the text \"Il sole scalda la terra. La luna brilla di notte. Il mare è blu\", split it into sentences with split(\". \"), then with a for loop create the chunks list where each chunk has fonte \"Natura\", numero from 1 onwards and testo equal to the sentence. Show how many chunks there are and the text of the second chunk with its source, like this: La luna brilla di notte (Fonte: Natura)."],
    hint: ["Tre passi: frasi = testo.split(\". \"); ciclo for con append e contatore; print(len(chunks)) e print unendo testo e fonte con + oppure con una f-string.", "Three steps: frasi = testo.split(\". \"); for loop with append and counter; print(len(chunks)) and print joining text and source with + or with an f-string."],
    solution: "testo = \"Il sole scalda la terra. La luna brilla di notte. Il mare è blu\"\nfrasi = testo.split(\". \")\nchunks = []\nnumero = 1\nfor frase in frasi:\n    chunks.append({\"fonte\": \"Natura\", \"numero\": numero, \"testo\": frase})\n    numero = numero + 1\nprint(len(chunks))\nprint(chunks[1][\"testo\"] + \" (Fonte: \" + chunks[1][\"fonte\"] + \")\")",
    examples: ["frasi = \"La neve cade. Il vento soffia\".split(\". \")\nprint(len(frasi))", "chunk = {\"fonte\": \"Mare\", \"numero\": 1, \"testo\": \"Il mare è blu\"}\nprint(chunk[\"testo\"] + \" (Fonte: \" + chunk[\"fonte\"] + \")\")"],
    check: {
      output: ["3", "La luna brilla di notte (Fonte: Natura)"],
      contains: "(?=[\\s\\S]*\\.split\\s*\\()(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*\\.append\\s*\\()"
    }
  },
  test: [
    {
      type: "choice",
      q: ["Un manuale di cento pagine viene dato tutto al modello per una sola domanda. Qual è il problema principale?", "A hundred-page manual is given all to the model for one question. What is the main problem?"],
      options: [
        {
          t: ["Il contesto del modello è limitato e quasi tutto quel testo non serve per la domanda", "The model's context is limited and almost all that text is not needed for the question"],
          right: true,
          why: ["Per questo si divide in chunk e si scelgono solo i pezzi utili.", "That is why we split into chunks and pick only the useful pieces."]
        },
        {
          t: ["Il modello non sa leggere i manuali", "The model cannot read manuals"],
          right: false,
          why: ["Il modello legge testi: il problema è quanto testo e quale parte serve.", "The model reads texts: the problem is how much text and which part is needed."]
        },
        {
          t: ["Nessun problema: più testo c'è, meglio è sempre", "No problem: the more text there is, the better it always is"],
          right: false,
          why: ["Troppo testo fuori argomento confonde la risposta e può superare il limite del contesto.", "Too much off-topic text confuses the answer and can exceed the context limit."]
        }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea il testo \"Il gatto dorme. Il cane corre. Il pesce nuota\", lo divide in pezzi con split(\". \") salvandoli in pezzi, poi mostra il primo pezzo.", "Write the code that creates the text \"Il gatto dorme. Il cane corre. Il pesce nuota\", splits it into pieces with split(\". \") saving them in pezzi, then shows the first piece."],
      solution: "testo = \"Il gatto dorme. Il cane corre. Il pesce nuota\"\npezzi = testo.split(\". \")\nprint(pezzi[0])",
      check: {
        env: {
          pezzi: ["Il gatto dorme", "Il cane corre", "Il pesce nuota"]
        },
        output: ["Il gatto dorme"],
        contains: "\\.split\\s*\\("
      }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "parole = [\"sole\", \"luna\", \"mare\"]\nprint(\" \".join(parole[0:2]))",
      options: [
        {
          t: ["luna", "luna"],
          right: false,
          why: ["luna è parole[1]. La fetta [0:2] prende gli indici 0 e 1: sole e luna.", "luna is parole[1]. The slice [0:2] takes indexes 0 and 1: sole and luna."]
        },
        {
          t: ["sole luna", "sole luna"],
          right: true,
          why: ["La fetta [0:2] prende sole e luna, e join li unisce con uno spazio.", "The slice [0:2] takes sole and luna, and join joins them with a space."]
        },
        {
          t: ["sole luna mare", "sole luna mare"],
          right: false,
          why: ["mare ha indice 2, escluso dalla fetta [0:2].", "mare has index 2, excluded from the slice [0:2]."]
        }
      ]
    },
    {
      type: "choice",
      q: ["Perché i chunk vicini spesso si sovrappongono un po'?", "Why do nearby chunks often overlap a little?"],
      options: [
        {
          t: ["Per far sembrare il documento più lungo", "To make the document look longer"],
          right: false,
          why: ["La sovrapposizione non serve a ingannare: serve a non perdere idee tagliate sul confine.", "The overlap is not meant to deceive: it keeps ideas cut at the border from being lost."]
        },
        {
          t: ["Così un'idea tagliata sul confine resta intera in almeno un pezzo", "So an idea cut at the border stays whole in at least one piece"],
          right: true,
          why: ["Ripetere le ultime parole nel pezzo dopo tiene insieme il senso.", "Repeating the last words in the next piece keeps the meaning together."]
        },
        {
          t: ["Perché split() lo fa da solo", "Because split() does it by itself"],
          right: false,
          why: ["split() taglia e basta: la sovrapposizione la decide chi costruisce i chunk.", "split() only cuts: the overlap is decided by whoever builds the chunks."]
        }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea il dizionario chunk con fonte \"Monte\", numero 3 e testo \"Il monte è alto\", poi mostra il testo con la fonte, così: Il monte è alto (Fonte: Monte). Puoi usare una f-string o unire i testi con +.", "Write the code that creates the chunk dictionary with fonte \"Monte\", numero 3 and testo \"Il monte è alto\", then shows the text with the source, like this: Il monte è alto (Fonte: Monte). You may use an f-string or join the texts with +."],
      solution: "chunk = {\"fonte\": \"Monte\", \"numero\": 3, \"testo\": \"Il monte è alto\"}\nprint(chunk[\"testo\"] + \" (Fonte: \" + chunk[\"fonte\"] + \")\")",
      check: {
        env: {
          chunk: {
            fonte: "Monte",
            numero: 3,
            testo: "Il monte è alto"
          }
        },
        output: ["Il monte è alto (Fonte: Monte)"],
        contains: "chunk\\s*\\[\\s*[\\\"']fonte[\\\"']\\s*\\]"
      }
    }
  ]
},
{
  n: 502,
  seq: 34.5,
  level: 5,
  title: ["Database vettoriali e ricerca semantica", "Vector databases and semantic search"],
  objective: ["Capire che cosa è un database vettoriale e come la ricerca semantica trova i pezzi con significato più vicino alla domanda, usando somiglianze simulate e dichiarate.", "Understand what a vector database is and how semantic search finds the pieces whose meaning is closest to the question, using declared simulated similarities."],
  guide: [
    ["Un database vettoriale è un archivio che salva, per ogni chunk, il suo embedding: la lista di numeri che rappresenta il significato del pezzo.", "A vector database is an archive that saves, for each chunk, its embedding: the list of numbers that represents the meaning of the piece."],
    ["La ricerca semantica cerca per significato, non per parola esatta: anche la domanda diventa un embedding e si confronta con quelli salvati.", "Semantic search searches by meaning, not by exact word: the question also becomes an embedding and is compared with the saved ones."],
    ["Il confronto dà un punteggio di somiglianza: più è alto, più i significati sono vicini. Qui i punteggi sono inventati da noi: è una simulazione dichiarata, nessun modello vero li calcola.", "The comparison gives a similarity score: the higher it is, the closer the meanings are. Here the scores are invented by us: it is a declared simulation, no real model calculates them."],
    ["Si tengono solo i pezzi sopra una soglia di somiglianza, e il migliore è quello con il punteggio più alto.", "Only the pieces above a similarity threshold are kept, and the best one is the one with the highest score."]
  ],
  topics: [
    {
      name: ["Un archivio di pezzi e numeri", "An archive of pieces and numbers"],
      explain: [
        ["Nella lezione sugli embedding hai visto che il significato di un testo diventa una lista di numeri. Ma dove si salvano i numeri di migliaia di chunk? In un database vettoriale: un archivio fatto apposta per salvare embedding e cercarci dentro in fretta.", "In the embeddings lesson you saw that the meaning of a text becomes a list of numbers. But where are the numbers of thousands of chunks saved? In a vector database: an archive made on purpose to save embeddings and search inside them quickly."],
        ["Ogni riga dell'archivio tiene insieme il pezzo e i suoi numeri: titolo o fonte, testo del chunk e vettore. Se salvi solo i numeri, quando trovi il pezzo giusto non sai più che cosa diceva.", "Each row of the archive keeps the piece and its numbers together: title or source, chunk text and vector. If you save only the numbers, when you find the right piece you no longer know what it said."],
        ["Qui l'archivio è una semplice lista di dizionari e i vettori sono corti e inventati: è una simulazione per imparare. Nei programmi veri il database vettoriale è un programma specializzato e i vettori hanno centinaia di numeri calcolati da un modello.", "Here the archive is a simple list of dictionaries and the vectors are short and invented: it is a simulation for learning. In real programs the vector database is a specialized program and the vectors have hundreds of numbers calculated by a model."]
      ],
      code: "# Simulazione: vettori inventati, nessun modello vero.\narchivio = [{\"titolo\": \"Gatto\", \"vettore\": [1, 2]}, {\"titolo\": \"Automobile\", \"vettore\": [8, 9]}]\nprint(len(archivio))\nprint(archivio[0][\"vettore\"])",
      sim: ["Guarda: archivio è una lista con due dizionari. Ogni dizionario tiene insieme titolo e vettore. archivio[0][\"vettore\"] è la lista di numeri del primo pezzo, quello sul gatto.", "Watch: archivio is a list with two dictionaries. Each dictionary keeps title and vector together. archivio[0][\"vettore\"] is the list of numbers of the first piece, the one about the cat."],
      simCode: "archivio = [{\"titolo\": \"Cane\", \"vettore\": [1, 3]}]\nprint(archivio[0][\"titolo\"])",
      practice: {
        q: ["Che cosa salva un database vettoriale per ogni chunk?", "What does a vector database save for each chunk?"],
        options: [
          ["Solo il titolo del documento", "Only the document title"],
          ["Il pezzo insieme al suo embedding, la lista di numeri del significato", "The piece together with its embedding, the list of numbers of the meaning"],
          ["La password dell'utente", "The user's password"]
        ],
        correct: 1,
        why: ["Pezzo e numeri stanno insieme: i numeri servono per cercare, il pezzo serve per rispondere e citare.", "Piece and numbers stay together: the numbers are for searching, the piece is for answering and citing."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "archivio = [{\"titolo\": \"Mare\", \"vettore\": [2, 2]}, {\"titolo\": \"Monte\", \"vettore\": [7, 7]}]\nprint(archivio[1][\"titolo\"])",
        options: [
          {
            t: ["Mare", "Mare"],
            right: false,
            why: ["Mare è il titolo del primo elemento, indice 0. Qui si chiede l'indice 1.", "Mare is the title of the first element, index 0. Here index 1 is asked for."]
          },
          {
            t: ["Monte", "Monte"],
            right: true,
            why: ["archivio[1] è il secondo dizionario e la sua chiave titolo vale Monte.", "archivio[1] is the second dictionary and its titolo key is Monte."]
          },
          {
            t: ["[7, 7]", "[7, 7]"],
            right: false,
            why: ["Quello è il vettore del secondo elemento. Qui si chiede la chiave titolo.", "That is the vector of the second element. Here the titolo key is asked for."]
          }
        ],
        hint: ["Prima si sceglie l'elemento della lista con l'indice, poi la chiave del dizionario.", "First you pick the list element with the index, then the dictionary key."]
      },
      compose: {
        q: ["Componi la riga che mostra il vettore del primo elemento dell'archivio.", "Build the line that shows the vector of the first element of the archive."],
        pieces: ["print", "(", "archivio", "[0]", "[\"vettore\"]", ")", "[1]"],
        correct: ["print", "(", "archivio", "[0]", "[\"vettore\"]", ")"],
        why: ["archivio[0] è il primo dizionario; [\"vettore\"] prende la sua lista di numeri.", "archivio[0] is the first dictionary; [\"vettore\"] takes its list of numbers."],
        solution: "print(archivio[0][\"vettore\"])"
      },
      write: {
        q: ["Scrivi il codice che crea la lista archivio con due dizionari: titolo \"Luna\" con vettore [3, 3] e titolo \"Sole\" con vettore [9, 1]. Poi mostra quanti elementi ci sono e il titolo del secondo. I vettori sono inventati: è una simulazione.", "Write the code that creates the archivio list with two dictionaries: titolo \"Luna\" with vettore [3, 3] and titolo \"Sole\" with vettore [9, 1]. Then show how many elements there are and the title of the second. The vectors are invented: it is a simulation."],
        hint: ["archivio = [{...}, {...}], poi print(len(archivio)) e print(archivio[1][\"titolo\"]).", "archivio = [{...}, {...}], then print(len(archivio)) and print(archivio[1][\"titolo\"])."],
        solution: "archivio = [{\"titolo\": \"Luna\", \"vettore\": [3, 3]}, {\"titolo\": \"Sole\", \"vettore\": [9, 1]}]\nprint(len(archivio))\nprint(archivio[1][\"titolo\"])",
        examples: ["archivio = [{\"titolo\": \"Mare\", \"vettore\": [2, 2]}]\nprint(len(archivio))", "documento = {\"titolo\": \"Lago\", \"testo\": \"Il lago è calmo\"}\nprint(documento[\"titolo\"])"],
        check: {
          env: {
            archivio: [
              {
                titolo: "Luna",
                vettore: [
                  3,
                  3
                ]
              },
              {
                titolo: "Sole",
                vettore: [
                  9,
                  1
                ]
              }
            ]
          },
          output: ["2", "Sole"],
          contains: "archivio\\s*="
        }
      }
    },
    {
      name: ["Somiglianza e soglia", "Similarity and threshold"],
      explain: [
        ["La ricerca per parola esatta trova solo i pezzi che contengono proprio quella parola. La ricerca semantica invece cerca per significato: se la domanda parla di un animale domestico, può trovare il pezzo che parla del gatto, anche se la parola animale non c'è.", "Exact-word search finds only the pieces that contain that very word. Semantic search instead searches by meaning: if the question talks about a pet, it can find the piece that talks about the cat, even if the word animal is not there."],
        ["Funziona così: anche la domanda diventa un embedding, poi si confronta con l'embedding di ogni chunk. Ogni confronto dà un punteggio di somiglianza, spesso tra 0 e 1: vicino a 1 vuol dire significati molto vicini, vicino a 0 vuol dire significati lontani.", "It works like this: the question also becomes an embedding, then it is compared with the embedding of each chunk. Each comparison gives a similarity score, often between 0 and 1: close to 1 means very close meanings, close to 0 means far meanings."],
        ["In questa lezione i punteggi sono già scritti nei dati e sono inventati da noi: è una simulazione dichiarata, nessun modello li ha calcolati. Con una soglia, per esempio 0.8, teniamo solo i pezzi abbastanza simili e lasciamo fuori gli altri.", "In this lesson the scores are already written in the data and are invented by us: it is a declared simulation, no model calculated them. With a threshold, for example 0.8, we keep only the pieces that are similar enough and leave the others out."]
      ],
      code: "# Simulazione: somiglianze inventate, nessun modello vero.\nrisultati = [{\"titolo\": \"Gatto\", \"somiglianza\": 0.92}, {\"titolo\": \"Automobile\", \"somiglianza\": 0.21}]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] >= 0.8:\n        print(risultato[\"titolo\"])",
      sim: ["Guarda: il ciclo guarda un risultato alla volta. Gatto ha somiglianza 0.92, sopra la soglia 0.8, e viene mostrato. Automobile ha 0.21, sotto la soglia, e resta fuori.", "Watch: the loop looks at one result at a time. Gatto has similarity 0.92, above the 0.8 threshold, and is shown. Automobile has 0.21, below the threshold, and stays out."],
      simCode: "somiglianza = 0.92\nprint(somiglianza >= 0.8)",
      practice: {
        q: ["Un pezzo ha somiglianza 0.95 con la domanda e un altro 0.10. Quale significato è più vicino alla domanda?", "One piece has similarity 0.95 with the question and another 0.10. Which meaning is closer to the question?"],
        options: [
          ["Quello con 0.10, perché il numero è più piccolo", "The one with 0.10, because the number is smaller"],
          ["Quello con 0.95, perché vicino a 1 vuol dire significati vicini", "The one with 0.95, because close to 1 means close meanings"],
          ["Sono uguali", "They are the same"]
        ],
        correct: 1,
        why: ["La somiglianza cresce verso 1 quando i significati si avvicinano: 0.95 è molto più vicino di 0.10.", "Similarity grows towards 1 as meanings get closer: 0.95 is much closer than 0.10."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "risultati = [{\"titolo\": \"Mare\", \"somiglianza\": 0.7}, {\"titolo\": \"Oceano\", \"somiglianza\": 0.95}]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] >= 0.8:\n        print(risultato[\"titolo\"])",
        options: [
          {
            t: ["Mare", "Mare"],
            right: false,
            why: ["Mare ha somiglianza 0.7, sotto la soglia 0.8: resta fuori.", "Mare has similarity 0.7, below the 0.8 threshold: it stays out."]
          },
          {
            t: ["Oceano", "Oceano"],
            right: true,
            why: ["Solo Oceano supera la soglia: 0.95 è maggiore o uguale a 0.8.", "Only Oceano passes the threshold: 0.95 is greater than or equal to 0.8."]
          },
          {
            t: ["Mare e Oceano", "Mare and Oceano"],
            right: false,
            why: ["L'if lascia fuori chi sta sotto la soglia: Mare con 0.7 non passa.", "The if leaves out whoever is below the threshold: Mare with 0.7 does not pass."]
          }
        ],
        hint: ["Confronta ogni somiglianza con la soglia 0.8: passa solo chi è maggiore o uguale.", "Compare each similarity with the 0.8 threshold: only whoever is greater or equal passes."]
      },
      compose: {
        q: ["Componi la riga if che tiene solo i risultati con somiglianza almeno 0.8.", "Build the if line that keeps only the results with similarity at least 0.8."],
        pieces: ["if", "risultato[\"somiglianza\"]", ">=", "0.8", ":", "<"],
        correct: ["if", "risultato[\"somiglianza\"]", ">=", "0.8", ":"],
        why: [">= vuol dire maggiore o uguale: passano i punteggi da 0.8 in su.", " >= means greater than or equal: scores from 0.8 upwards pass."],
        solution: "if risultato[\"somiglianza\"] >= 0.8:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista risultati con tre dizionari: titolo \"Cane\" somiglianza 0.88, titolo \"Tavolo\" somiglianza 0.15 e titolo \"Gatto\" somiglianza 0.93. Poi con un ciclo for e un if mostra solo i titoli con somiglianza maggiore o uguale a 0.8. I punteggi sono inventati: è una simulazione.", "Write the code that creates the risultati list with three dictionaries: titolo \"Cane\" somiglianza 0.88, titolo \"Tavolo\" somiglianza 0.15 and titolo \"Gatto\" somiglianza 0.93. Then with a for loop and an if show only the titles with similarity greater than or equal to 0.8. The scores are invented: it is a simulation."],
        hint: ["for risultato in risultati: dentro, con il rientro, if risultato[\"somiglianza\"] >= 0.8: e dentro ancora print(risultato[\"titolo\"]).", "for risultato in risultati: inside, indented, if risultato[\"somiglianza\"] >= 0.8: and inside that print(risultato[\"titolo\"])."],
        solution: "risultati = [{\"titolo\": \"Cane\", \"somiglianza\": 0.88}, {\"titolo\": \"Tavolo\", \"somiglianza\": 0.15}, {\"titolo\": \"Gatto\", \"somiglianza\": 0.93}]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] >= 0.8:\n        print(risultato[\"titolo\"])",
        examples: ["punti = [3, 9, 5]\nfor punto in punti:\n    if punto >= 5:\n        print(punto)", "risultato = {\"titolo\": \"Mare\", \"somiglianza\": 0.9}\nprint(risultato[\"somiglianza\"] >= 0.8)"],
        check: {
          output: ["Cane", "Gatto"],
          contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*somiglianza[\\\"']?\\s*\\]?\\s*>=\\s*0\\.8)"
        }
      }
    },
    {
      name: ["Il pezzo migliore e i primi risultati", "The best piece and the top results"],
      explain: [
        ["Dopo la soglia possono restare più pezzi. Di solito non si danno tutti al modello: si prendono i primi risultati, quelli con somiglianza più alta, perché ogni pezzo in più occupa contesto e può confondere.", "After the threshold, several pieces may remain. Usually they are not all given to the model: the top results are taken, those with the highest similarity, because each extra piece takes up context and can confuse."],
        ["Il pezzo migliore è quello con la somiglianza più alta. Per trovarlo si parte dal primo risultato e si confronta con gli altri uno alla volta: ogni volta che un risultato ha somiglianza maggiore del migliore finora, diventa lui il nuovo migliore.", "The best piece is the one with the highest similarity. To find it we start from the first result and compare it with the others one at a time: every time a result has higher similarity than the best so far, it becomes the new best."],
        ["Attenzione a un limite vero: somiglianza alta non vuol dire risposta giusta. Vuol dire solo che i significati sono vicini. Il pezzo trovato va comunque letto e citato, come hai visto nella lezione sulle citazioni.", "Watch out for a real limit: high similarity does not mean a right answer. It only means the meanings are close. The found piece must still be read and cited, as you saw in the citations lesson."]
      ],
      code: "# Simulazione: somiglianze inventate, nessun modello vero.\nrisultati = [{\"titolo\": \"Mare\", \"somiglianza\": 0.7}, {\"titolo\": \"Oceano\", \"somiglianza\": 0.95}, {\"titolo\": \"Lago\", \"somiglianza\": 0.6}]\nmigliore = risultati[0]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] > migliore[\"somiglianza\"]:\n        migliore = risultato\nprint(migliore[\"titolo\"])",
      sim: ["Guarda: migliore parte da Mare con 0.7. Oceano ha 0.95, più alto, e diventa il migliore. Lago ha 0.6, più basso, e non cambia niente. Alla fine il migliore è Oceano.", "Watch: migliore starts from Mare with 0.7. Oceano has 0.95, higher, and becomes the best. Lago has 0.6, lower, and changes nothing. In the end the best is Oceano."],
      simCode: "punti = [3, 9, 5]\nprint(max(punti))",
      practice: {
        q: ["Perché di solito si danno al modello solo i primi risultati e non tutti i pezzi trovati?", "Why are usually only the top results given to the model and not all the found pieces?"],
        options: [
          ["Perché ogni pezzo in più occupa contesto e può confondere la risposta", "Because each extra piece takes up context and can confuse the answer"],
          ["Perché il modello si stanca a leggere", "Because the model gets tired of reading"],
          ["Perché i pezzi in più si cancellano", "Because the extra pieces get deleted"]
        ],
        correct: 0,
        why: ["Pochi pezzi giusti valgono più di tanti pezzi quasi giusti: il contesto è limitato.", "A few right pieces are worth more than many almost-right pieces: context is limited."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "risultati = [{\"titolo\": \"Sole\", \"somiglianza\": 0.4}, {\"titolo\": \"Stella\", \"somiglianza\": 0.9}]\nmigliore = risultati[0]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] > migliore[\"somiglianza\"]:\n        migliore = risultato\nprint(migliore[\"titolo\"])",
        options: [
          {
            t: ["Sole", "Sole"],
            right: false,
            why: ["Sole parte come migliore con 0.4, ma Stella con 0.9 lo supera e prende il suo posto.", "Sole starts as best with 0.4, but Stella with 0.9 beats it and takes its place."]
          },
          {
            t: ["Stella", "Stella"],
            right: true,
            why: ["Stella ha la somiglianza più alta, 0.9, quindi alla fine è lei il migliore.", "Stella has the highest similarity, 0.9, so in the end it is the best."]
          },
          {
            t: ["0.9", "0.9"],
            right: false,
            why: ["0.9 è la somiglianza di Stella. Qui print mostra migliore[\"titolo\"], cioè il titolo.", "0.9 is Stella's similarity. Here print shows migliore[\"titolo\"], that is the title."]
          }
        ],
        hint: ["Segui il ciclo: chi ha la somiglianza più alta alla fine resta in migliore.", "Follow the loop: whoever has the highest similarity in the end stays in migliore."]
      },
      compose: {
        q: ["Componi la riga if che controlla se il risultato supera il migliore finora.", "Build the if line that checks whether the result beats the best so far."],
        pieces: ["if", "risultato[\"somiglianza\"]", ">", "migliore[\"somiglianza\"]", ":", "<"],
        correct: ["if", "risultato[\"somiglianza\"]", ">", "migliore[\"somiglianza\"]", ":"],
        why: ["Si confrontano le due somiglianze: se quella del risultato è maggiore, lui diventa il nuovo migliore.", "The two similarities are compared: if the result's one is greater, it becomes the new best."],
        solution: "if risultato[\"somiglianza\"] > migliore[\"somiglianza\"]:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista risultati con titolo \"Fiume\" somiglianza 0.55, titolo \"Mare\" somiglianza 0.91 e titolo \"Monte\" somiglianza 0.30, poi trova il migliore con un ciclo for e un confronto sulla somiglianza, e mostra il suo titolo. I punteggi sono inventati: è una simulazione.", "Write the code that creates the risultati list with titolo \"Fiume\" somiglianza 0.55, titolo \"Mare\" somiglianza 0.91 and titolo \"Monte\" somiglianza 0.30, then finds the best with a for loop and a comparison on similarity, and shows its title. The scores are invented: it is a simulation."],
        hint: ["migliore = risultati[0], poi ciclo for: if risultato[\"somiglianza\"] > migliore[\"somiglianza\"]: migliore = risultato. Alla fine print(migliore[\"titolo\"]).", "migliore = risultati[0], then for loop: if risultato[\"somiglianza\"] > migliore[\"somiglianza\"]: migliore = risultato. In the end print(migliore[\"titolo\"])."],
        solution: "risultati = [{\"titolo\": \"Fiume\", \"somiglianza\": 0.55}, {\"titolo\": \"Mare\", \"somiglianza\": 0.91}, {\"titolo\": \"Monte\", \"somiglianza\": 0.30}]\nmigliore = risultati[0]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] > migliore[\"somiglianza\"]:\n        migliore = risultato\nprint(migliore[\"titolo\"])",
        examples: ["punti = [3, 9, 5]\nmigliore = punti[0]\nfor punto in punti:\n    if punto > migliore:\n        migliore = punto\nprint(migliore)", "risultato = {\"titolo\": \"Mare\", \"somiglianza\": 0.9}\nprint(risultato[\"titolo\"])"],
        check: {
          env: {
            migliore: {
              titolo: "Mare",
              somiglianza: 0.91
            }
          },
          output: ["Mare"],
          contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*somiglianza)"
        }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto (simulazione dichiarata: punteggi inventati, nessun modello vero): crea la lista risultati con titolo \"Gatto\" somiglianza 0.92, titolo \"Automobile\" somiglianza 0.21 e titolo \"Cane\" somiglianza 0.85. Mostra i titoli sopra la soglia 0.8 e poi il titolo del migliore.", "Mini-project (declared simulation: invented scores, no real model): create the risultati list with titolo \"Gatto\" somiglianza 0.92, titolo \"Automobile\" somiglianza 0.21 and titolo \"Cane\" somiglianza 0.85. Show the titles above the 0.8 threshold and then the title of the best one."],
    hint: ["Primo ciclo: if somiglianza >= 0.8 mostra il titolo. Secondo: migliore parte dal primo e si aggiorna quando trova una somiglianza maggiore.", "First loop: if similarity >= 0.8 show the title. Second: migliore starts from the first and updates when it finds a higher similarity."],
    solution: "risultati = [{\"titolo\": \"Gatto\", \"somiglianza\": 0.92}, {\"titolo\": \"Automobile\", \"somiglianza\": 0.21}, {\"titolo\": \"Cane\", \"somiglianza\": 0.85}]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] >= 0.8:\n        print(risultato[\"titolo\"])\nmigliore = risultati[0]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] > migliore[\"somiglianza\"]:\n        migliore = risultato\nprint(migliore[\"titolo\"])",
    examples: ["risultati = [{\"titolo\": \"Mare\", \"somiglianza\": 0.9}]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] >= 0.8:\n        print(risultato[\"titolo\"])", "punti = [3, 9, 5]\nprint(max(punti))"],
    check: {
      output: ["Gatto", "Cane", "Gatto"],
      contains: "(?=[\\s\\S]*>=\\s*0\\.8)(?=[\\s\\S]*\\bfor\\b)"
    }
  },
  test: [
    {
      type: "choice",
      q: ["La domanda parla di un animale domestico e il pezzo giusto parla del gatto, senza la parola animale. Quale ricerca può trovarlo?", "The question talks about a pet and the right piece talks about the cat, without the word animal. Which search can find it?"],
      options: [
        {
          t: ["La ricerca per parola esatta", "Exact-word search"],
          right: false,
          why: ["La parola esatta animale non c'è nel pezzo: la ricerca per parola non lo trova.", "The exact word animal is not in the piece: word search does not find it."]
        },
        {
          t: ["La ricerca semantica, perché confronta i significati", "Semantic search, because it compares meanings"],
          right: true,
          why: ["Gli embedding di animale domestico e gatto sono vicini: la somiglianza è alta anche senza la stessa parola.", "The embeddings of pet and cat are close: similarity is high even without the same word."]
        },
        {
          t: ["Nessuna ricerca può trovarlo", "No search can find it"],
          right: false,
          why: ["La ricerca semantica è fatta proprio per questo caso.", "Semantic search is made exactly for this case."]
        }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista archivio con un dizionario: titolo \"Fiume\" e vettore [4, 4]. Poi mostra il vettore del primo elemento. Il vettore è inventato: è una simulazione.", "Write the code that creates the archivio list with one dictionary: titolo \"Fiume\" and vettore [4, 4]. Then show the vector of the first element. The vector is invented: it is a simulation."],
      solution: "archivio = [{\"titolo\": \"Fiume\", \"vettore\": [4, 4]}]\nprint(archivio[0][\"vettore\"])",
      check: {
        env: {
          archivio: [
            {
              titolo: "Fiume",
              vettore: [
                4,
                4
              ]
            }
          ]
        },
        output: ["[4, 4]"],
        contains: "archivio\\s*\\[\\s*0\\s*\\]"
      }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "somiglianza = 0.5\nprint(somiglianza >= 0.8)",
      options: [
        {
          t: ["True", "True"],
          right: false,
          why: ["0.5 è sotto la soglia 0.8: il confronto >= dà False, cioè falso.", "0.5 is below the 0.8 threshold: the >= comparison gives False."]
        },
        {
          t: ["False", "False"],
          right: true,
          why: ["La somiglianza 0.5 non raggiunge la soglia 0.8, quindi il confronto è falso.", "Similarity 0.5 does not reach the 0.8 threshold, so the comparison is false."]
        },
        {
          t: ["0.5", "0.5"],
          right: false,
          why: ["print mostra il risultato del confronto, True o False, non la somiglianza.", "print shows the result of the comparison, True or False, not the similarity."]
        }
      ]
    },
    {
      type: "choice",
      q: ["Un pezzo ha somiglianza 0.97 con la domanda. Che cosa possiamo dire con sicurezza?", "A piece has similarity 0.97 with the question. What can we say for sure?"],
      options: [
        {
          t: ["La risposta contenuta nel pezzo è sicuramente giusta", "The answer contained in the piece is surely right"],
          right: false,
          why: ["Somiglianza alta vuol dire significati vicini, non verità: il pezzo va letto e citato.", "High similarity means close meanings, not truth: the piece must be read and cited."]
        },
        {
          t: ["Il significato del pezzo è molto vicino a quello della domanda", "The meaning of the piece is very close to that of the question"],
          right: true,
          why: ["È questo che misura la somiglianza: vicinanza di significato, non correttezza.", "That is what similarity measures: closeness of meaning, not correctness."]
        },
        {
          t: ["Il pezzo è stato scritto dal modello", "The piece was written by the model"],
          right: false,
          why: ["Il pezzo viene dai documenti salvati nell'archivio, non dal modello.", "The piece comes from the documents saved in the archive, not from the model."]
        }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista risultati con titolo \"Luna\" somiglianza 0.65 e titolo \"Stella\" somiglianza 0.89, poi con un ciclo for e un if mostra solo i titoli con somiglianza maggiore o uguale a 0.8. I punteggi sono inventati: è una simulazione.", "Write the code that creates the risultati list with titolo \"Luna\" somiglianza 0.65 and titolo \"Stella\" somiglianza 0.89, then with a for loop and an if show only the titles with similarity greater than or equal to 0.8. The scores are invented: it is a simulation."],
      solution: "risultati = [{\"titolo\": \"Luna\", \"somiglianza\": 0.65}, {\"titolo\": \"Stella\", \"somiglianza\": 0.89}]\nfor risultato in risultati:\n    if risultato[\"somiglianza\"] >= 0.8:\n        print(risultato[\"titolo\"])",
      check: {
        output: ["Stella"],
        contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*>=\\s*0\\.8)"
      }
    }
  ]
},
{
  n: 503,
  seq: 38.5,
  level: 5,
  title: ["Memoria, pianificazione e cicli dell'agente", "Memory, planning and agent loops"],
  objective: ["Capire come un agente ricorda quello che ha fatto, pianifica i passi prima di agire e ripete un ciclo con controlli, condizione di stop e approvazione umana.", "Understand how an agent remembers what it has done, plans its steps before acting and repeats a loop with checks, a stop condition and human approval."],
  guide: [
    ["La memoria dell'agente è quello che salva per i passi dopo: fatti importanti, risultati degli strumenti e passi già fatti. Se non lo salva, al giro dopo non lo ricorda.", "The agent's memory is what it saves for later steps: important facts, tool results and steps already done. If it does not save it, on the next round it does not remember it."],
    ["La pianificazione è scrivere i passi in ordine prima di iniziare: così si vede subito se manca qualcosa o se un passo è pericoloso.", "Planning is writing the steps in order before starting: this way you immediately see if something is missing or if a step is dangerous."],
    ["Il ciclo dell'agente ripete: guarda la situazione, decide il passo, lo esegue, controlla il risultato. Senza controllo, un errore si ripete a ogni giro.", "The agent loop repeats: look at the situation, decide the step, run it, check the result. Without checking, a mistake repeats every round."],
    ["Ogni ciclo deve avere una condizione di stop e un numero massimo di giri. Le azioni rischiose o che non si possono annullare chiedono l'approvazione di una persona prima di partire.", "Every loop must have a stop condition and a maximum number of rounds. Risky actions or actions that cannot be undone ask for a person's approval before starting."]
  ],
  topics: [
    {
      name: ["La memoria: salvare per ricordare", "Memory: saving in order to remember"],
      explain: [
        ["Un agente che non salva niente ricomincia da zero a ogni giro: rifà le stesse domande, ripete gli stessi passi e dimentica i risultati già ottenuti. La memoria serve a evitare questo spreco.", "An agent that saves nothing starts from zero every round: it asks the same questions again, repeats the same steps and forgets results already obtained. Memory avoids this waste."],
        ["In pratica la memoria è una lista dove si aggiungono le cose importanti con append: un fatto imparato, il risultato di uno strumento, un passo completato. Nei programmi veri la memoria può stare anche in un file o in un database, così resta anche quando il programma si chiude.", "In practice memory is a list where important things are added with append: a learned fact, a tool result, a completed step. In real programs memory can also live in a file or a database, so it remains even when the program closes."],
        ["Non tutto va salvato: salvare ogni parola rende la memoria lenta da rileggere e piena di cose inutili. Si salvano i fatti che serviranno dopo, scritti in modo chiaro.", "Not everything should be saved: saving every word makes memory slow to re-read and full of useless things. We save the facts that will be needed later, written clearly."]
      ],
      code: "memoria = []\nmemoria.append(\"Il cliente si chiama Anna\")\nmemoria.append(\"Appuntamento fissato per lunedì\")\nprint(len(memoria))\nprint(memoria[0])",
      sim: ["Guarda: memoria parte vuota. Ogni append aggiunge un fatto alla fine della lista. Alla fine ci sono due fatti salvati, e memoria[0] è il primo: il nome della cliente.", "Watch: memoria starts empty. Each append adds a fact at the end of the list. In the end there are two saved facts, and memoria[0] is the first: the client's name."],
      simCode: "memoria = [\"Il sole scalda\"]\nmemoria.append(\"La luna brilla\")\nprint(len(memoria))",
      practice: {
        q: ["Che cosa succede a un agente senza memoria?", "What happens to an agent without memory?"],
        options: [
          ["Diventa più veloce e più giusto", "It becomes faster and more accurate"],
          ["Ricomincia da zero a ogni giro e ripete passi già fatti", "It starts from zero every round and repeats steps already done"],
          ["Ricorda tutto lo stesso, senza salvare", "It remembers everything anyway, without saving"]
        ],
        correct: 1,
        why: ["Se un fatto non viene salvato, al giro dopo non c'è più: l'agente lo richiede o lo rifà.", "If a fact is not saved, on the next round it is gone: the agent asks for it again or redoes it."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "memoria = []\nmemoria.append(\"Primo fatto\")\nmemoria.append(\"Secondo fatto\")\nprint(memoria[1])",
        options: [
          {
            t: ["Primo fatto", "Primo fatto"],
            right: false,
            why: ["Primo fatto ha indice 0. Qui si chiede l'indice 1, il secondo elemento.", "Primo fatto has index 0. Here index 1 is asked for, the second element."]
          },
          {
            t: ["Secondo fatto", "Secondo fatto"],
            right: true,
            why: ["append aggiunge alla fine: il secondo fatto salvato ha indice 1.", "append adds at the end: the second saved fact has index 1."]
          },
          {
            t: ["2", "2"],
            right: false,
            why: ["2 sarebbe len(memoria). Qui print mostra memoria[1], cioè il secondo fatto.", "2 would be len(memoria). Here print shows memoria[1], that is the second fact."]
          }
        ],
        hint: ["Gli indici partono da 0: il secondo elemento ha indice 1.", "Indexes start from 0: the second element has index 1."]
      },
      compose: {
        q: ["Componi la riga che salva nella memoria il fatto \"La riunione è alle 10\".", "Build the line that saves in memory the fact \"La riunione è alle 10\"."],
        pieces: ["memoria", ".append", "(", "\"La riunione è alle 10\"", ")", ".split"],
        correct: ["memoria", ".append", "(", "\"La riunione è alle 10\"", ")"],
        why: ["append aggiunge il fatto alla fine della lista memoria, così resta salvato per i giri dopo.", "append adds the fact at the end of the memoria list, so it stays saved for later rounds."],
        solution: "memoria.append(\"La riunione è alle 10\")"
      },
      write: {
        q: ["Scrivi il codice che crea la lista memoria vuota, ci aggiunge con append i fatti \"Il preventivo è pronto\" e \"La fattura è da inviare\", poi mostra quanti fatti ci sono e il secondo fatto.", "Write the code that creates the empty memoria list, adds to it with append the facts \"Il preventivo è pronto\" and \"La fattura è da inviare\", then shows how many facts there are and the second fact."],
        hint: ["memoria = [], due append, poi print(len(memoria)) e print(memoria[1]).", "memoria = [], two appends, then print(len(memoria)) and print(memoria[1])."],
        solution: "memoria = []\nmemoria.append(\"Il preventivo è pronto\")\nmemoria.append(\"La fattura è da inviare\")\nprint(len(memoria))\nprint(memoria[1])",
        examples: ["lista = []\nlista.append(\"Anna\")\nprint(len(lista))", "memoria = [\"Il sole scalda\"]\nprint(memoria[0])"],
        check: {
          env: {
            memoria: ["Il preventivo è pronto", "La fattura è da inviare"]
          },
          output: ["2", "La fattura è da inviare"],
          contains: "\\.append\\s*\\("
        }
      }
    },
    {
      name: ["Pianificare i passi prima di agire", "Planning the steps before acting"],
      explain: [
        ["Un agente che agisce senza piano improvvisa: può saltare un passo necessario, fare le cose nell'ordine sbagliato o accorgersi tardi che un passo è pericoloso.", "An agent that acts without a plan improvises: it can skip a necessary step, do things in the wrong order or notice late that a step is dangerous."],
        ["Pianificare vuol dire scrivere prima la lista dei passi in ordine. Con il piano davanti si controlla subito: manca qualcosa? Un passo dipende dal risultato di quello prima? Un passo va approvato da una persona?", "Planning means first writing the list of steps in order. With the plan in front of you, you check immediately: is something missing? Does a step depend on the result of the one before? Must a step be approved by a person?"],
        ["In Python il piano è una lista di testi. Con un ciclo for e un contatore si mostrano i passi numerati, uno alla volta, nell'ordine in cui verranno eseguiti.", "In Python the plan is a list of texts. With a for loop and a counter the steps are shown numbered, one at a time, in the order they will be run."]
      ],
      code: "piano = [\"Cerca i documenti\", \"Prepara la risposta\", \"Cita le fonti\"]\nnumero = 1\nfor passo in piano:\n    print(str(numero) + \". \" + passo)\n    numero = numero + 1",
      sim: ["Guarda: il ciclo prende un passo alla volta. str(numero) trasforma il numero in testo, così si può unire con il punto e con il passo. Alla fine i tre passi sono mostrati numerati e in ordine.", "Watch: the loop takes one step at a time. str(numero) turns the number into text, so it can be joined with the full stop and the step. In the end the three steps are shown numbered and in order."],
      simCode: "piano = [\"Cerca\", \"Rispondi\"]\nfor passo in piano:\n    print(passo)",
      practice: {
        q: ["A che cosa serve scrivere il piano prima di iniziare?", "What is writing the plan before starting for?"],
        options: [
          ["A vedere subito passi mancanti, ordine sbagliato o passi pericolosi", "To immediately see missing steps, wrong order or dangerous steps"],
          ["A far sembrare l'agente più intelligente", "To make the agent look smarter"],
          ["A saltare il controllo dei risultati", "To skip checking the results"]
        ],
        correct: 0,
        why: ["Il piano rende visibile il lavoro prima che parta: gli errori si correggono sulla lista, non dopo aver agito.", "The plan makes the work visible before it starts: mistakes are fixed on the list, not after acting."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "piano = [\"Cerca\", \"Rispondi\"]\nprint(len(piano))\nprint(piano[0])",
        options: [
          {
            t: ["2 e poi Cerca", "2 and then Cerca"],
            right: true,
            why: ["Il piano ha due passi, quindi len vale 2, e piano[0] è il primo passo: Cerca.", "The plan has two steps, so len is 2, and piano[0] is the first step: Cerca."]
          },
          {
            t: ["2 e poi Rispondi", "2 and then Rispondi"],
            right: false,
            why: ["Rispondi è piano[1], il secondo passo. piano[0] è Cerca.", "Rispondi is piano[1], the second step. piano[0] is Cerca."]
          },
          {
            t: ["Cerca e poi Rispondi", "Cerca and then Rispondi"],
            right: false,
            why: ["Il primo print mostra len(piano), cioè 2, non il primo passo.", "The first print shows len(piano), that is 2, not the first step."]
          }
        ],
        hint: ["len conta i passi; l'indice 0 è il primo passo.", "len counts the steps; index 0 is the first step."]
      },
      compose: {
        q: ["Componi la riga del ciclo che prende un passo alla volta dal piano.", "Build the loop line that takes one step at a time from the plan."],
        pieces: ["for", "passo", "in", "piano", ":", "memoria"],
        correct: ["for", "passo", "in", "piano", ":"],
        why: ["for passo in piano: ripete il blocco una volta per ogni passo della lista, in ordine.", "for passo in piano: repeats the block once for each step in the list, in order."],
        solution: "for passo in piano:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista piano con i passi \"Leggi la richiesta\", \"Cerca nei documenti\" e \"Scrivi la risposta\", poi con un ciclo for mostra ogni passo numerato a partire da 1, così: 1. Leggi la richiesta. Puoi usare str() con + oppure una f-string.", "Write the code that creates the piano list with the steps \"Leggi la richiesta\", \"Cerca nei documenti\" and \"Scrivi la risposta\", then with a for loop shows each step numbered starting from 1, like this: 1. Leggi la richiesta. You may use str() with + or an f-string."],
        hint: ["numero = 1 prima del ciclo; dentro: print(str(numero) + \". \" + passo), poi numero = numero + 1.", "numero = 1 before the loop; inside: print(str(numero) + \". \" + passo), then numero = numero + 1."],
        solution: "piano = [\"Leggi la richiesta\", \"Cerca nei documenti\", \"Scrivi la risposta\"]\nnumero = 1\nfor passo in piano:\n    print(str(numero) + \". \" + passo)\n    numero = numero + 1",
        examples: ["piano = [\"Cerca\", \"Rispondi\"]\nfor passo in piano:\n    print(passo)", "numero = 1\nprint(str(numero) + \". Cerca\")"],
        check: {
          output: ["1. Leggi la richiesta", "2. Cerca nei documenti", "3. Scrivi la risposta"],
          contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*piano"
        }
      }
    },
    {
      name: ["Il ciclo con controllo, stop e approvazione", "The loop with checks, stop and approval"],
      explain: [
        ["Il cuore di un agente è un ciclo che si ripete: guarda la situazione, decide il passo successivo, lo esegue e controlla il risultato. Se il controllo dice che va bene, si va avanti; se dice che qualcosa è sbagliato, si corregge o ci si ferma.", "The heart of an agent is a loop that repeats: look at the situation, decide the next step, run it and check the result. If the check says it is fine, you move on; if it says something is wrong, you fix it or stop."],
        ["Un ciclo senza freni è pericoloso: può girare all'infinito, ripetere lo stesso errore o consumare tempo e denaro. Per questo servono sempre una condizione di stop, cioè la regola che dice quando fermarsi, e un numero massimo di giri.", "A loop without brakes is dangerous: it can spin forever, repeat the same mistake or consume time and money. That is why there must always be a stop condition, that is the rule that says when to stop, and a maximum number of rounds."],
        ["Alcune azioni sono rischiose o non si possono annullare: inviare un messaggio, pagare, cancellare un file. Queste non partono da sole: l'agente le prepara e aspetta l'approvazione di una persona. In Python l'approvazione può essere una variabile True o False controllata con if.", "Some actions are risky or cannot be undone: sending a message, paying, deleting a file. These do not start by themselves: the agent prepares them and waits for a person's approval. In Python approval can be a True or False variable checked with if."]
      ],
      code: "tentativi = 0\ntrovato = False\nwhile tentativi < 3 and not trovato:\n    tentativi = tentativi + 1\n    print(\"Tentativo \" + str(tentativi))\n    if tentativi == 2:\n        trovato = True\nprint(\"Stop dopo \" + str(tentativi) + \" tentativi\")",
      sim: ["Guarda: il ciclo while continua finché i tentativi sono meno di 3 e trovato è False. Al secondo giro trovato diventa True: la condizione di stop scatta e il ciclo si ferma, anche se il massimo di 3 giri non è stato raggiunto.", "Watch: the while loop continues while attempts are less than 3 and trovato is False. On the second round trovato becomes True: the stop condition triggers and the loop stops, even though the maximum of 3 rounds was not reached."],
      simCode: "approvato = False\nif approvato:\n    print(\"Eseguo\")\nelse:\n    print(\"In attesa di approvazione\")",
      practice: {
        q: ["Perché un ciclo dell'agente deve avere un numero massimo di giri?", "Why must an agent loop have a maximum number of rounds?"],
        options: [
          ["Per girare più in fretta", "To spin faster"],
          ["Perché senza un limite può girare all'infinito ripetendo lo stesso errore", "Because without a limit it can spin forever repeating the same mistake"],
          ["Perché Python lo richiede sempre", "Because Python always requires it"]
        ],
        correct: 1,
        why: ["Il massimo di giri è un freno di sicurezza: anche se la condizione di stop non scatta mai, il ciclo si ferma lo stesso.", "The maximum number of rounds is a safety brake: even if the stop condition never triggers, the loop stops anyway."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "approvato = False\nif approvato:\n    print(\"Invio il messaggio\")\nelse:\n    print(\"In attesa di approvazione\")",
        options: [
          {
            t: ["Invio il messaggio", "Invio il messaggio"],
            right: false,
            why: ["approvato vale False, quindi il ramo if non parte: l'azione aspetta.", "approvato is False, so the if branch does not run: the action waits."]
          },
          {
            t: ["In attesa di approvazione", "In attesa di approvazione"],
            right: true,
            why: ["Senza approvazione l'agente non invia: mostra che sta aspettando una persona.", "Without approval the agent does not send: it shows it is waiting for a person."]
          },
          {
            t: ["Niente", "Nothing"],
            right: false,
            why: ["L'else viene eseguito quando la condizione è falsa: qualcosa viene mostrato.", "The else runs when the condition is false: something is shown."]
          }
        ],
        hint: ["Guarda il valore di approvato: True fa partire l'azione, False la ferma.", "Look at the value of approvato: True starts the action, False stops it."]
      },
      compose: {
        q: ["Componi la riga while che continua finché i tentativi sono meno di 3.", "Build the while line that continues while attempts are less than 3."],
        pieces: ["while", "tentativi", "<", "3", ":", ">"],
        correct: ["while", "tentativi", "<", "3", ":"],
        why: ["while ripete il blocco finché la condizione è vera: qui finché tentativi è minore di 3, il numero massimo di giri.", "while repeats the block as long as the condition is true: here while tentativi is less than 3, the maximum number of rounds."],
        solution: "while tentativi < 3:"
      },
      write: {
        q: ["Scrivi il codice con approvato = False e un if: se approvato è vero mostra \"Eseguo l'azione\", altrimenti mostra \"In attesa di approvazione\". Poi crea tentativi = 0 e un ciclo while che continua finché tentativi è minore di 3: a ogni giro aumenta tentativi di 1 e mostra \"Giro \" seguito dal numero. Alla fine mostra \"Stop\".", "Write the code with approvato = False and an if: if approvato is true show \"Eseguo l'azione\", otherwise show \"In attesa di approvazione\". Then create tentativi = 0 and a while loop that continues while tentativi is less than 3: each round increase tentativi by 1 and show \"Giro \" followed by the number. In the end show \"Stop\"."],
        hint: ["Prima l'if su approvato con else. Poi while tentativi < 3: dentro tentativi = tentativi + 1 e print(\"Giro \" + str(tentativi)) oppure una f-string.", "First the if on approvato with else. Then while tentativi < 3: inside tentativi = tentativi + 1 and print(\"Giro \" + str(tentativi)) or an f-string."],
        solution: "approvato = False\nif approvato:\n    print(\"Eseguo l'azione\")\nelse:\n    print(\"In attesa di approvazione\")\ntentativi = 0\nwhile tentativi < 3:\n    tentativi = tentativi + 1\n    print(\"Giro \" + str(tentativi))\nprint(\"Stop\")",
        examples: ["approvato = True\nif approvato:\n    print(\"Eseguo\")", "tentativi = 0\nwhile tentativi < 2:\n    tentativi = tentativi + 1\n    print(tentativi)"],
        check: {
          env: {
            approvato: false,
            tentativi: 3
          },
          output: ["In attesa di approvazione", "Giro 1", "Giro 2", "Giro 3", "Stop"],
          contains: "(?=[\\s\\S]*\\bwhile\\b[^\\n]*<\\s*3)(?=[\\s\\S]*\\bif\\b[^\\n]*approvato)"
        }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea la lista piano con \"Cerca i documenti\" e \"Invia la risposta\", la lista memoria vuota e approvato = False. Con un ciclo for, per ogni passo: salvalo nella memoria con append e mostralo. Poi, se approvato è vero mostra \"Azione eseguita\", altrimenti mostra \"In attesa di approvazione\". Alla fine mostra quanti passi ci sono nella memoria.", "Mini-project: create the piano list with \"Cerca i documenti\" and \"Invia la risposta\", the empty memoria list and approvato = False. With a for loop, for each step: save it in memory with append and show it. Then, if approvato is true show \"Azione eseguita\", otherwise show \"In attesa di approvazione\". In the end show how many steps are in memory."],
    hint: ["Ciclo for su piano con memoria.append(passo) e print(passo). Poi if approvato con else. Alla fine print(len(memoria)).", "For loop over piano with memoria.append(passo) and print(passo). Then if approvato with else. In the end print(len(memoria))."],
    solution: "piano = [\"Cerca i documenti\", \"Invia la risposta\"]\nmemoria = []\napprovato = False\nfor passo in piano:\n    memoria.append(passo)\n    print(passo)\nif approvato:\n    print(\"Azione eseguita\")\nelse:\n    print(\"In attesa di approvazione\")\nprint(len(memoria))",
    examples: ["piano = [\"Cerca\", \"Rispondi\"]\nfor passo in piano:\n    print(passo)", "approvato = True\nif approvato:\n    print(\"Eseguo\")\nelse:\n    print(\"Aspetto\")"],
    check: {
      output: ["Cerca i documenti", "Invia la risposta", "In attesa di approvazione", "2"],
      contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*\\.append\\s*\\()(?=[\\s\\S]*\\bif\\b[^\\n]*approvato)"
    }
  },
  test: [
    {
      type: "choice",
      q: ["Un agente ripete la stessa domanda a ogni giro perché dimentica la risposta. Che cosa manca?", "An agent repeats the same question every round because it forgets the answer. What is missing?"],
      options: [
        {
          t: ["La memoria: la risposta andava salvata", "Memory: the answer should have been saved"],
          right: true,
          why: ["Se il fatto viene salvato nella memoria, al giro dopo l'agente lo ritrova e non lo richiede.", "If the fact is saved in memory, on the next round the agent finds it again and does not ask again."]
        },
        {
          t: ["Un piano più lungo", "A longer plan"],
          right: false,
          why: ["Il problema non è il piano: è che il risultato non viene salvato.", "The problem is not the plan: it is that the result is not saved."]
        },
        {
          t: ["Più giri di ciclo", "More loop rounds"],
          right: false,
          why: ["Più giri senza memoria vuol dire solo più ripetizioni.", "More rounds without memory only means more repetitions."]
        }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista memoria vuota, ci aggiunge con append il fatto \"La cliente si chiama Sara\", poi mostra il primo fatto salvato.", "Write the code that creates the empty memoria list, adds to it with append the fact \"La cliente si chiama Sara\", then shows the first saved fact."],
      solution: "memoria = []\nmemoria.append(\"La cliente si chiama Sara\")\nprint(memoria[0])",
      check: {
        env: {
          memoria: ["La cliente si chiama Sara"]
        },
        output: ["La cliente si chiama Sara"],
        contains: "\\.append\\s*\\("
      }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "tentativi = 0\nwhile tentativi < 2:\n    tentativi = tentativi + 1\n    print(\"Giro \" + str(tentativi))\nprint(\"Stop\")",
      options: [
        {
          t: ["Giro 1, Giro 2 e poi Stop", "Giro 1, Giro 2 and then Stop"],
          right: true,
          why: ["Il ciclo gira con tentativi 1 e 2, poi la condizione tentativi < 2 diventa falsa e si ferma: viene mostrato Stop.", "The loop runs with tentativi 1 and 2, then the condition tentativi < 2 becomes false and it stops: Stop is shown."]
        },
        {
          t: ["Giro 1, Giro 2, Giro 3 e poi Stop", "Giro 1, Giro 2, Giro 3 and then Stop"],
          right: false,
          why: ["Il massimo è 2 giri: con tentativi uguale a 2 la condizione è già falsa.", "The maximum is 2 rounds: with tentativi equal to 2 the condition is already false."]
        },
        {
          t: ["Solo Stop", "Only Stop"],
          right: false,
          why: ["Il ciclo parte perché all'inizio tentativi vale 0, minore di 2.", "The loop starts because at the beginning tentativi is 0, less than 2."]
        }
      ]
    },
    {
      type: "choice",
      q: ["L'agente deve cancellare un file importante. Qual è il comportamento giusto?", "The agent must delete an important file. What is the right behaviour?"],
      options: [
        {
          t: ["Cancella subito, così fa prima", "Delete immediately, so it is quicker"],
          right: false,
          why: ["Cancellare non si può annullare: è un'azione rischiosa e richiede approvazione.", "Deleting cannot be undone: it is a risky action and requires approval."]
        },
        {
          t: ["Prepara l'azione e aspetta l'approvazione di una persona", "Prepare the action and wait for a person's approval"],
          right: true,
          why: ["Le azioni rischiose o irreversibili partono solo dopo l'approvazione umana.", "Risky or irreversible actions start only after human approval."]
        },
        {
          t: ["Cancella solo metà file", "Delete only half the file"],
          right: false,
          why: ["Mezzo file cancellato è comunque un danno senza approvazione.", "Half a deleted file is still damage without approval."]
        }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista piano con \"Cerca\" e \"Rispondi\", poi con un ciclo for mostra ogni passo.", "Write the code that creates the piano list with \"Cerca\" and \"Rispondi\", then with a for loop shows each step."],
      solution: "piano = [\"Cerca\", \"Rispondi\"]\nfor passo in piano:\n    print(passo)",
      check: {
        env: {
          piano: ["Cerca", "Rispondi"]
        },
        output: ["Cerca", "Rispondi"],
        contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*piano"
      }
    }
  ]
}
];
