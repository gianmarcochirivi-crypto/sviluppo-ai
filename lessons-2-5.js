// Lezioni 2-5 del Livello 1. Ogni testo visibile e' una coppia [italiano, inglese].
// Il codice Python resta uguale nelle due lingue.
var LESSON_DEFS_2_5 = [
{
  n: 2,
  title: ["Numeri e calcoli", "Numbers and calculations"],
  objective: ["Imparare a far fare calcoli a Python e a salvare i risultati nella memoria del computer.", "Learn to make Python do calculations and save the results in the computer's memory."],
  guide: [
    ["Il segno + somma e il segno - sottrae.", "The + sign adds and the - sign subtracts."],
    ["Per moltiplicare si usa *, non la lettera x. Per dividere si usa /.", "To multiply you use *, not the letter x. To divide you use /."],
    ["I numeri decimali si scrivono con il punto: 3.5, non 3,5.", "Decimal numbers are written with a dot: 3.5, not 3,5."],
    ["Moltiplicazioni e divisioni vengono prima di somme e sottrazioni. Le parentesi cambiano l'ordine.", "Multiplications and divisions come before additions and subtractions. Parentheses change the order."]
  ],
  topics: [
    {
      name: ["Sommare, sottrarre, moltiplicare", "Add, subtract, multiply"],
      explain: [
        ["Python sa fare i calcoli. Il segno + somma due numeri. Il segno - sottrae un numero da un altro.", "Python can do calculations. The + sign adds two numbers. The - sign subtracts one number from another."],
        ["Per moltiplicare si usa il segno *. Non si usa la lettera x, perché in Python x è un nome come gli altri.", "To multiply you use the * sign. You do not use the letter x, because in Python x is a name like any other."],
        ["Il risultato di un calcolo si può salvare nella memoria con il segno =, come hai già visto: a sinistra il nome, a destra il calcolo.", "The result of a calculation can be saved in memory with the = sign, as you have already seen: the name on the left, the calculation on the right."]
      ],
      code: "totale = 8 + 5\nresto = 10 - 3\ndoppio = 4 * 2\nprint(totale)\nprint(resto)\nprint(doppio)",
      sim: ["Guarda: prima Python calcola 8 + 5, cioè 13. Poi salva 13 nella memoria con il nome totale. Infine print(totale) cerca totale nella memoria e mostra 13.", "Watch: first Python calculates 8 + 5, which is 13. Then it saves 13 in memory with the name totale. Finally print(totale) looks up totale in memory and shows 13."],
      simCode: "totale = 8 + 5\nprint(totale)",
      practice: {
        q: ["In Python, quale simbolo si usa per moltiplicare?", "In Python, which symbol is used to multiply?"],
        options: [["x", "x"], ["*", "*"], ["+", "+"]],
        correct: 1,
        why: ["In Python si moltiplica con *. La lettera x è un nome, come eta o punti.", "In Python you multiply with *. The letter x is a name, like eta or punti."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "punti = 6 * 3\nprint(punti)",
        options: [
          { t: ["18", "18"], right: true, why: ["6 * 3 fa 18. Il 18 viene salvato con il nome punti e poi mostrato.", "6 * 3 makes 18. The 18 is saved with the name punti and then shown."] },
          { t: ["9", "9"], right: false, why: ["9 sarebbe 6 + 3. Qui c'è *, che moltiplica: 6 * 3 fa 18.", "9 would be 6 + 3. Here there is *, which multiplies: 6 * 3 makes 18."] },
          { t: ["63", "63"], right: false, why: ["63 sono le due cifre una accanto all'altra. Python invece calcola: 6 * 3 fa 18.", "63 is the two digits side by side. Python calculates instead: 6 * 3 makes 18."] }
        ],
        hint: ["Il segno * moltiplica: quanto fa 6 per 3?", "The * sign multiplies: how much is 6 times 3?"]
      },
      compose: {
        q: ["Componi la riga che salva in totale il risultato di 8 + 5.", "Build the line that saves the result of 8 + 5 in totale."],
        pieces: ["totale", "=", "8", "+", "5", "*"],
        correct: ["totale", "=", "8", "+", "5"],
        why: ["A sinistra dell'= va il nome totale, a destra il calcolo 8 + 5.", "The name totale goes on the left of the =, the calculation 8 + 5 on the right."],
        solution: "totale = 8 + 5"
      },
      write: {
        q: ["Scrivi il codice che salva in totale il risultato di 9 + 6 e poi mostra totale. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that saves the result of 9 + 6 in totale and then shows totale. You can write it in any equivalent correct form."],
        hint: ["Prima la riga con totale, =, 9, +, 6. Poi una riga print con totale tra parentesi.", "First the line with totale, =, 9, +, 6. Then a print line with totale in parentheses."],
        solution: "totale = 9 + 6\nprint(totale)",
        examples: ["totale = 4 + 2\nprint(totale)", "prezzo = 10 - 3\nprint(prezzo)"],
        check: { env: { totale: 15 }, output: ["15"], contains: "\\+" }
      }
    },
    {
      name: ["Divisione e numeri decimali", "Division and decimal numbers"],
      explain: [
        ["Per dividere si usa il segno /. Per esempio, 10 / 2 significa 10 diviso 2.", "To divide you use the / sign. For example, 10 / 2 means 10 divided by 2."],
        ["Un numero intero è un numero senza parte decimale, come 3 o 10. Il risultato di una divisione può invece essere un numero decimale, cioè un numero con una parte dopo la virgola. In Python la virgola dei decimali si scrive con il punto: tre e mezzo si scrive 3.5.", "A whole number is a number with no decimal part, like 3 or 10. The result of a division can instead be a decimal number, that is, a number with a part after the decimal point. In Python decimals are written with a dot: three and a half is written 3.5."],
        ["Con il segno / il risultato è sempre un numero decimale, anche quando la divisione è esatta: 6 / 2 dà 3.0, non 3.", "With the / sign the result is always a decimal number, even when the division is exact: 6 / 2 gives 3.0, not 3."]
      ],
      code: "meta = 7 / 2\nprint(meta)\nintero = 6 / 2\nprint(intero)",
      sim: ["Guarda: Python calcola 7 / 2, cioè 3.5. Salva 3.5 nella memoria con il nome meta. Poi print(meta) mostra 3.5, con il punto.", "Watch: Python calculates 7 / 2, which is 3.5. It saves 3.5 in memory with the name meta. Then print(meta) shows 3.5, with a dot."],
      simCode: "meta = 7 / 2\nprint(meta)",
      practice: {
        q: ["Come si scrive tre e mezzo in Python?", "How do you write three and a half in Python?"],
        options: [["3,5", "3,5"], ["3.5", "3.5"], ["\"3.5\"", "\"3.5\""]],
        correct: 1,
        why: ["In Python i decimali si scrivono con il punto: 3.5. Con le virgolette sarebbe un testo, non un numero.", "In Python decimals are written with a dot: 3.5. With quotes it would be text, not a number."],
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "print(9 / 2)",
        options: [
          { t: ["4.5", "4.5"], right: true, why: ["9 diviso 2 fa 4.5, e Python lo mostra con il punto.", "9 divided by 2 makes 4.5, and Python shows it with a dot."] },
          { t: ["4", "4"], right: false, why: ["4 è solo la parte intera. La divisione con / dà il risultato completo: 4.5.", "4 is only the whole part. Division with / gives the full result: 4.5."] },
          { t: ["4,5", "4,5"], right: false, why: ["Il valore è giusto, ma Python usa il punto per i decimali: 4.5.", "The value is right, but Python uses a dot for decimals: 4.5."] }
        ],
        hint: ["9 diviso 2 non è un numero intero. Ricorda il punto per i decimali.", "9 divided by 2 is not a whole number. Remember the dot for decimals."]
      },
      compose: {
        q: ["Componi la riga che salva in meta il risultato di 10 / 4.", "Build the line that saves the result of 10 / 4 in meta."],
        pieces: ["meta", "=", "10", "/", "4", "+"],
        correct: ["meta", "=", "10", "/", "4"],
        why: ["A sinistra dell'= va il nome meta, a destra la divisione 10 / 4.", "The name meta goes on the left of the =, the division 10 / 4 on the right."],
        solution: "meta = 10 / 4"
      },
      write: {
        q: ["Scrivi il codice che salva in meta il risultato di 9 / 2 e poi mostra meta. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that saves the result of 9 / 2 in meta and then shows meta. You can write it in any equivalent correct form."],
        hint: ["Prima la riga con meta, =, 9, /, 2. Poi print(meta).", "First the line with meta, =, 9, /, 2. Then print(meta)."],
        solution: "meta = 9 / 2\nprint(meta)",
        examples: ["meta = 8 / 2\nprint(meta)", "prezzo = 4.5\nprint(prezzo)"],
        check: { env: { meta: 4.5 }, output: ["4.5"], contains: "/" }
      }
    },
    {
      name: ["Calcoli con i valori in memoria", "Calculations with values in memory"],
      explain: [
        ["In un calcolo puoi usare i nomi salvati nella memoria. Python cerca il valore di ogni nome e lo usa nel calcolo.", "In a calculation you can use the names saved in memory. Python looks up the value of each name and uses it in the calculation."],
        ["Python fa prima le moltiplicazioni e le divisioni, poi le somme e le sottrazioni. Per esempio in 2 + 3 * 4 calcola prima 3 * 4.", "Python does multiplications and divisions first, then additions and subtractions. For example, in 2 + 3 * 4 it calculates 3 * 4 first."],
        ["Le parentesi tonde in un calcolo dicono: fai prima quello che c'è dentro. In (2 + 3) * 4 Python calcola prima 2 + 3, cioè 5, poi 5 * 4.", "Round parentheses in a calculation say: do what is inside first. In (2 + 3) * 4 Python first calculates 2 + 3, which is 5, then 5 * 4."]
      ],
      code: "prezzo = 10\nquantita = 3\ntotale = prezzo * quantita\nprint(totale)\nrisultato = (2 + 3) * 4\nprint(risultato)",
      sim: ["Guarda: le parentesi vengono prima. Python calcola 2 + 3, cioè 5, poi 5 * 4, cioè 20. Salva 20 con il nome risultato e lo mostra.", "Watch: the parentheses come first. Python calculates 2 + 3, which is 5, then 5 * 4, which is 20. It saves 20 with the name risultato and shows it."],
      simCode: "risultato = (2 + 3) * 4\nprint(risultato)",
      practice: {
        q: ["In 2 + 3 * 4, che cosa calcola prima Python?", "In 2 + 3 * 4, what does Python calculate first?"],
        options: [["2 + 3", "2 + 3"], ["3 * 4", "3 * 4"], ["Va sempre da sinistra a destra", "It always goes left to right"]],
        correct: 1,
        why: ["Le moltiplicazioni vengono prima delle somme: prima 3 * 4, poi si aggiunge 2.", "Multiplications come before additions: first 3 * 4, then 2 is added."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "print((2 + 3) * 4)",
        options: [
          { t: ["20", "20"], right: true, why: ["Prima le parentesi: 2 + 3 fa 5. Poi 5 * 4 fa 20.", "Parentheses first: 2 + 3 makes 5. Then 5 * 4 makes 20."] },
          { t: ["14", "14"], right: false, why: ["14 verrebbe senza parentesi: prima 3 * 4, poi + 2. Le parentesi cambiano l'ordine.", "14 would come without parentheses: first 3 * 4, then + 2. The parentheses change the order."] },
          { t: ["24", "24"], right: false, why: ["24 è 2 * 3 * 4. Qui dentro le parentesi c'è una somma: 2 + 3 fa 5, poi 5 * 4 fa 20.", "24 is 2 * 3 * 4. Inside the parentheses there is an addition: 2 + 3 makes 5, then 5 * 4 makes 20."] }
        ],
        hint: ["Fai prima il calcolo dentro le parentesi.", "Do the calculation inside the parentheses first."]
      },
      compose: {
        q: ["Componi la riga che salva in totale il prezzo moltiplicato per la quantita.", "Build the line that saves the prezzo multiplied by the quantita in totale."],
        pieces: ["totale", "=", "prezzo", "*", "quantita", "+"],
        correct: ["totale", "=", "prezzo", "*", "quantita"],
        why: ["Python cerca i valori di prezzo e quantita nella memoria e li moltiplica.", "Python looks up the values of prezzo and quantita in memory and multiplies them."],
        solution: "totale = prezzo * quantita"
      },
      write: {
        q: ["Scrivi il codice che salva prezzo = 6 e quantita = 4, poi salva in totale il prezzo moltiplicato per la quantita usando i due nomi, e mostra totale.", "Write the code that saves prezzo = 6 and quantita = 4, then saves in totale the prezzo multiplied by the quantita using the two names, and shows totale."],
        hint: ["Tre righe con =: prezzo, quantita, poi totale = prezzo * quantita. Alla fine print(totale).", "Three lines with =: prezzo, quantita, then totale = prezzo * quantita. At the end print(totale)."],
        solution: "prezzo = 6\nquantita = 4\ntotale = prezzo * quantita\nprint(totale)",
        examples: ["prezzo = 5\nquantita = 2\ntotale = prezzo * quantita\nprint(totale)", "punti = 10\npunti = punti + 5\nprint(punti)"],
        check: { env: { prezzo: 6, quantita: 4, totale: 24 }, output: ["24"], contains: "prezzo\\s*\\*\\s*quantita|quantita\\s*\\*\\s*prezzo" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: salva mele = 4 e prezzo = 3. Poi salva in totale le mele moltiplicate per il prezzo, usando i due nomi, e mostra totale.", "Mini-project: save mele = 4 and prezzo = 3. Then save in totale the mele multiplied by the prezzo, using the two names, and show totale."],
    hint: ["Come nell'ultimo argomento: due valori in memoria, poi totale = mele * prezzo, poi print(totale).", "As in the last topic: two values in memory, then totale = mele * prezzo, then print(totale)."],
    solution: "mele = 4\nprezzo = 3\ntotale = mele * prezzo\nprint(totale)",
    examples: ["libri = 2\nprezzo = 5\ntotale = libri * prezzo\nprint(totale)", "punti = 7\npunti = punti + 3\nprint(punti)"],
    check: { env: { mele: 4, prezzo: 3, totale: 12 }, output: ["12"], contains: "mele\\s*\\*\\s*prezzo|prezzo\\s*\\*\\s*mele" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "print(7 * 2)",
      options: [
        { t: ["14", "14"], right: true, why: ["Il segno * moltiplica: 7 * 2 fa 14.", "The * sign multiplies: 7 * 2 makes 14."] },
        { t: ["9", "9"], right: false, why: ["9 sarebbe 7 + 2. Qui c'è *, che moltiplica.", "9 would be 7 + 2. Here there is *, which multiplies."] },
        { t: ["72", "72"], right: false, why: ["Python calcola, non mette le cifre una accanto all'altra: 7 * 2 fa 14.", "Python calculates, it does not put the digits side by side: 7 * 2 makes 14."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva in resto il risultato di 15 - 6 e poi mostra resto.", "Write the code that saves the result of 15 - 6 in resto and then shows resto."],
      solution: "resto = 15 - 6\nprint(resto)",
      check: { env: { resto: 9 }, output: ["9"], contains: "-" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "print(7 / 2)",
      options: [
        { t: ["3.5", "3.5"], right: true, why: ["7 diviso 2 fa 3.5, con il punto per i decimali.", "7 divided by 2 makes 3.5, with a dot for decimals."] },
        { t: ["3", "3"], right: false, why: ["La divisione con / dà il risultato completo, anche la parte decimale: 3.5.", "Division with / gives the full result, including the decimal part: 3.5."] },
        { t: ["3,5", "3,5"], right: false, why: ["Python usa il punto per i decimali, non la virgola: 3.5.", "Python uses a dot for decimals, not a comma: 3.5."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva in risultato il calcolo (3 + 2) * 4, con le parentesi, e poi mostra risultato.", "Write the code that saves the calculation (3 + 2) * 4 in risultato, with the parentheses, and then shows risultato."],
      solution: "risultato = (3 + 2) * 4\nprint(risultato)",
      check: { env: { risultato: 20 }, output: ["20"], contains: "\\(" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "punti = 10\npunti = punti + 5\nprint(punti)",
      options: [
        { t: ["10", "10"], right: false, why: ["La seconda riga cambia il valore: punti diventa 10 + 5, cioè 15.", "The second line changes the value: punti becomes 10 + 5, which is 15."] },
        { t: ["15", "15"], right: true, why: ["Python legge il vecchio valore 10, aggiunge 5 e salva 15 con lo stesso nome.", "Python reads the old value 10, adds 5 and saves 15 with the same name."] },
        { t: ["5", "5"], right: false, why: ["5 è solo quello che viene aggiunto. Il nuovo valore è 10 + 5, cioè 15.", "5 is only what is added. The new value is 10 + 5, which is 15."] }
      ]
    }
  ]
},
{
  n: 3,
  title: ["Testo e f-string", "Text and f-strings"],
  objective: ["Imparare a unire testi e a mostrare frasi con dentro i valori salvati nella memoria.", "Learn to join texts and to show sentences with the values saved in memory inside them."],
  guide: [
    ["Il segno + tra due testi li unisce: si chiama concatenazione.", "The + sign between two texts joins them: this is called concatenation."],
    ["Python non aggiunge spazi da solo: lo spazio va scritto nel testo.", "Python does not add spaces by itself: the space must be written in the text."],
    ["Una f-string è un testo con la lettera f subito prima delle virgolette: la f viene dall'inglese formatted, cioè «con i valori dentro». Dentro, le parentesi graffe { } mettono un valore nella frase.", "An f-string is a text with the letter f right before the quotes: the f comes from formatted, that is, with the values inside. Inside it, curly braces { } put a value into the sentence."],
    ["Il segno + non può unire un testo e un numero: per quello si usa una f-string.", "The + sign cannot join a text and a number: for that you use an f-string."]
  ],
  topics: [
    {
      name: ["Unire due testi con +", "Join two texts with +"],
      explain: [
        ["Sai già che un testo si scrive tra virgolette. Il segno + tra due testi li unisce in un testo solo. Unire due testi si chiama concatenazione.", "You already know that text is written in quotes. The + sign between two texts joins them into one text. Joining two texts is called concatenation."],
        ["Python unisce i testi così come sono, senza aggiungere niente. Se vuoi uno spazio tra due parole, lo spazio deve stare dentro le virgolette.", "Python joins texts exactly as they are, adding nothing. If you want a space between two words, the space must be inside the quotes."],
        ["Il segno + fa due lavori diversi: tra numeri somma, tra testi unisce. Puoi unire anche un testo con un nome che vale un testo.", "The + sign does two different jobs: between numbers it adds, between texts it joins. You can also join a text with a name whose value is a text."]
      ],
      code: "nome = \"Marco\"\nsaluto = \"Ciao \" + nome\nprint(saluto)\nprint(\"Buona\" + \" giornata\")",
      sim: ["Guarda: nella memoria nome vale il testo Marco. Python unisce \"Ciao \" (con lo spazio alla fine) e Marco: nasce il testo Ciao Marco, salvato con il nome saluto e poi mostrato.", "Watch: in memory nome is the text Marco. Python joins \"Ciao \" (with the space at the end) and Marco: the text Ciao Marco is born, saved with the name saluto and then shown."],
      simCode: "nome = \"Marco\"\nsaluto = \"Ciao \" + nome\nprint(saluto)",
      practice: {
        q: ["Che cosa mostra print(\"Ciao\" + \"Marco\")?", "What does print(\"Ciao\" + \"Marco\") show?"],
        options: [["Ciao Marco", "Ciao Marco"], ["CiaoMarco", "CiaoMarco"], ["Un errore", "An error"]],
        correct: 1,
        why: ["Python unisce i testi così come sono e non aggiunge spazi: viene CiaoMarco. Lo spazio andava scritto dentro le virgolette.", "Python joins texts exactly as they are and adds no spaces: you get CiaoMarco. The space had to be written inside the quotes."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "nome = \"Anna\"\nprint(\"Ciao \" + nome)",
        options: [
          { t: ["Ciao Anna", "Ciao Anna"], right: true, why: ["\"Ciao \" finisce con uno spazio, poi si unisce il valore di nome, cioè Anna.", "\"Ciao \" ends with a space, then the value of nome, Anna, is joined."] },
          { t: ["Ciao nome", "Ciao nome"], right: false, why: ["nome senza virgolette è un nome da cercare nella memoria: Python usa il suo valore, Anna.", "nome without quotes is a name to look up in memory: Python uses its value, Anna."] },
          { t: ["CiaoAnna", "CiaoAnna"], right: false, why: ["Qui lo spazio c'è: è alla fine di \"Ciao \", dentro le virgolette.", "Here the space is there: it is at the end of \"Ciao \", inside the quotes."] }
        ],
        hint: ["Guarda bene dentro le virgolette di \"Ciao \": c'è uno spazio alla fine.", "Look carefully inside the quotes of \"Ciao \": there is a space at the end."]
      },
      compose: {
        q: ["Componi la riga che salva in saluto il testo \"Ciao \" unito al nome.", "Build the line that saves the text \"Ciao \" joined to the name in saluto."],
        pieces: ["saluto", "=", "\"Ciao \"", "+", "nome", "*"],
        correct: ["saluto", "=", "\"Ciao \"", "+", "nome"],
        why: ["A sinistra dell'= il nome saluto, a destra i due testi uniti con +.", "On the left of the = the name saluto, on the right the two texts joined with +."]
        ,
        solution: "saluto = \"Ciao \" + nome"
      },
      write: {
        q: ["Scrivi il codice che salva nome = \"Luca\", poi salva in saluto il testo \"Ciao \" unito a nome, e mostra saluto.", "Write the code that saves nome = \"Luca\", then saves in saluto the text \"Ciao \" joined to nome, and shows saluto."],
        hint: ["Tre righe: nome, poi saluto = \"Ciao \" + nome, poi print(saluto). Ricorda lo spazio dopo Ciao, dentro le virgolette.", "Three lines: nome, then saluto = \"Ciao \" + nome, then print(saluto). Remember the space after Ciao, inside the quotes."],
        solution: "nome = \"Luca\"\nsaluto = \"Ciao \" + nome\nprint(saluto)",
        examples: ["saluto = \"Ciao \" + \"Anna\"\nprint(saluto)", "citta = \"Roma\"\nprint(\"Vivo a \" + citta)"],
        check: { env: { nome: "Luca", saluto: "Ciao Luca" }, output: ["Ciao Luca"], contains: "\\+" }
      }
    },
    {
      name: ["f-string: valori dentro una frase", "f-strings: values inside a sentence"],
      explain: [
        ["Spesso vuoi mostrare una frase con dentro un valore salvato nella memoria. Per questo esiste la f-string: è un testo con la lettera f subito prima delle virgolette, senza spazio in mezzo. La f viene dall'inglese formatted, cioè «con i valori dentro»: ti dice che dentro quel testo ci sono valori da mettere nella frase.", "Often you want to show a sentence with a value saved in memory inside it. For this there is the f-string: it is a text with the letter f right before the quotes, with no space in between. The f comes from formatted, that is, with the values inside: it tells you that inside that text there are values to put into the sentence."],
        ["Dentro una f-string, le parentesi graffe { } dicono: qui metti un valore. Tra le graffe scrivi un nome, e Python lo sostituisce con il valore di quel nome nella memoria.", "Inside an f-string, curly braces { } say: put a value here. Between the braces you write a name, and Python replaces it with the value of that name in memory."],
        ["Fuori dalle graffe il testo resta così com'è, spazi compresi. Puoi mettere più di un valore nella stessa frase.", "Outside the braces the text stays as it is, spaces included. You can put more than one value in the same sentence."]
      ],
      code: "nome = \"Marco\"\neta = 30\nprint(f\"Ciao {nome}, hai {eta} anni\")",
      sim: ["Guarda: la f prima delle virgolette dice a Python di guardare dentro le graffe. {nome} viene sostituito con Marco e {eta} con 30. Viene mostrato: Ciao Marco, hai 30 anni.", "Watch: the f before the quotes tells Python to look inside the braces. {nome} is replaced with Marco and {eta} with 30. What is shown is: Ciao Marco, hai 30 anni."],
      simCode: "nome = \"Marco\"\neta = 30\nprint(f\"Ciao {nome}, hai {eta} anni\")",
      practice: {
        q: ["Nella f-string f\"Ciao {nome}\", che cosa fa {nome}?", "In the f-string f\"Ciao {nome}\", what does {nome} do?"],
        options: [["Mostra la parola nome", "It shows the word nome"], ["Viene sostituito con il valore di nome", "It is replaced with the value of nome"], ["Dà un errore", "It gives an error"]],
        correct: 1,
        why: ["Le graffe dicono a Python: qui metti il valore del nome scritto dentro.", "The braces tell Python: put the value of the name written inside here."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "punti = 12\nprint(f\"Hai {punti} punti\")",
        options: [
          { t: ["Hai 12 punti", "Hai 12 punti"], right: true, why: ["{punti} viene sostituito con il valore di punti, cioè 12.", "{punti} is replaced with the value of punti, which is 12."] },
          { t: ["Hai {punti} punti", "Hai {punti} punti"], right: false, why: ["Con la f prima delle virgolette, Python sostituisce le graffe con il valore. Senza f resterebbero scritte così.", "With the f before the quotes, Python replaces the braces with the value. Without the f they would stay written as they are."] },
          { t: ["Hai punti punti", "Hai punti punti"], right: false, why: ["Tra le graffe c'è un nome: Python mostra il suo valore, 12, non la parola punti.", "Between the braces there is a name: Python shows its value, 12, not the word punti."] }
        ],
        hint: ["La f prima delle virgolette fa sostituire {punti} con il valore in memoria.", "The f before the quotes makes {punti} be replaced with the value in memory."]
      },
      compose: {
        q: ["Componi la riga che salva in frase la f-string con dentro i punti.", "Build the line that saves the f-string with the punti inside it in frase."],
        pieces: ["frase", "=", "f\"Hai {punti} punti\"", "punti"],
        correct: ["frase", "=", "f\"Hai {punti} punti\""],
        why: ["La f-string è un testo solo: la f sta subito prima delle virgolette e {punti} sta dentro.", "The f-string is a single text: the f is right before the quotes and {punti} is inside."],
        solution: "frase = f\"Hai {punti} punti\""
      },
      write: {
        q: ["Scrivi il codice che salva nome = \"Sara\" ed eta = 25, poi mostra con una f-string la frase: Sara ha 25 anni.", "Write the code that saves nome = \"Sara\" and eta = 25, then shows with an f-string the sentence: Sara ha 25 anni."],
        hint: ["Dopo le due righe con =, una riga print con f\"{nome} ha {eta} anni\".", "After the two lines with =, a print line with f\"{nome} ha {eta} anni\"."],
        solution: "nome = \"Sara\"\neta = 25\nprint(f\"{nome} ha {eta} anni\")",
        examples: ["nome = \"Anna\"\nprint(f\"Ciao {nome}\")", "punti = 8\nprint(f\"Hai {punti} punti\")"],
        check: { env: { nome: "Sara", eta: 25 }, output: ["Sara ha 25 anni"], contains: "f[\"'][^\"']*\\{nome\\}[^\"']*\\{eta\\}" }
      }
    },
    {
      name: ["Testo e numeri insieme", "Text and numbers together"],
      explain: [
        ["Il segno + unisce due testi oppure somma due numeri. Ma un testo e un numero sono due cose diverse: \"Punti: \" + 12 dà un errore, perché Python non sa se sommare o unire.", "The + sign joins two texts or adds two numbers. But a text and a number are two different things: \"Punti: \" + 12 gives an error, because Python does not know whether to add or to join."],
        ["La f-string risolve il problema: dentro le graffe puoi mettere anche un numero salvato nella memoria, e Python lo scrive nella frase.", "The f-string solves the problem: inside the braces you can also put a number saved in memory, and Python writes it into the sentence."],
        ["Dentro le graffe puoi anche fare un calcolo. Python prima calcola, poi mette il risultato nella frase.", "Inside the braces you can also do a calculation. Python first calculates, then puts the result into the sentence."]
      ],
      code: "punti = 12\nprint(f\"Punti: {punti}\")\nprezzo = 5\nquantita = 3\nprint(f\"Totale: {prezzo * quantita}\")",
      sim: ["Guarda: dentro le graffe c'è il calcolo prezzo * quantita. Python calcola 5 * 3, cioè 15, e mette 15 nella frase. Viene mostrato: Totale: 15.", "Watch: inside the braces there is the calculation prezzo * quantita. Python calculates 5 * 3, which is 15, and puts 15 into the sentence. What is shown is: Totale: 15."],
      simCode: "prezzo = 5\nquantita = 3\nprint(f\"Totale: {prezzo * quantita}\")",
      practice: {
        q: ["punti vale 12. Quale riga mostra Punti: 12 senza errore?", "punti is 12. Which line shows Punti: 12 without an error?"],
        options: [["print(\"Punti: \" + punti)", "print(\"Punti: \" + punti)"], ["print(f\"Punti: {punti}\")", "print(f\"Punti: {punti}\")"], ["print(\"Punti: \" punti)", "print(\"Punti: \" punti)"]],
        correct: 1,
        why: ["Con + non si può unire un testo e un numero. La f-string mette il numero nella frase senza errore.", "With + you cannot join a text and a number. The f-string puts the number into the sentence without an error."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "prezzo = 5\nquantita = 3\nprint(f\"Totale: {prezzo * quantita}\")",
        options: [
          { t: ["Totale: 15", "Totale: 15"], right: true, why: ["Dentro le graffe Python calcola 5 * 3, cioè 15, e lo mette nella frase.", "Inside the braces Python calculates 5 * 3, which is 15, and puts it into the sentence."] },
          { t: ["Totale: prezzo * quantita", "Totale: prezzo * quantita"], right: false, why: ["Con la f prima delle virgolette, le graffe vengono sostituite dal risultato del calcolo.", "With the f before the quotes, the braces are replaced by the result of the calculation."] },
          { t: ["Un errore", "An error"], right: false, why: ["Nessun errore: la f-string può mettere numeri e calcoli dentro una frase.", "No error: the f-string can put numbers and calculations inside a sentence."] }
        ],
        hint: ["Prima calcola prezzo * quantita, poi guarda la frase.", "First calculate prezzo * quantita, then look at the sentence."]
      },
      compose: {
        q: ["Componi la riga che mostra il totale con una f-string.", "Build the line that shows the total with an f-string."],
        pieces: ["print(", "f\"Totale: {prezzo * quantita}\"", ")", "+"],
        correct: ["print(", "f\"Totale: {prezzo * quantita}\"", ")"],
        why: ["print mostra la f-string, e dentro le graffe c'è il calcolo prezzo * quantita.", "print shows the f-string, and inside the braces there is the calculation prezzo * quantita."],
        solution: "print(f\"Totale: {prezzo * quantita}\")"
      },
      write: {
        q: ["Scrivi il codice che salva prezzo = 4 e quantita = 5, poi mostra con una f-string la frase Totale: 20, facendo il calcolo dentro le graffe.", "Write the code that saves prezzo = 4 and quantita = 5, then shows with an f-string the sentence Totale: 20, doing the calculation inside the braces."],
        hint: ["Ultima riga: print(f\"Totale: {prezzo * quantita}\").", "Last line: print(f\"Totale: {prezzo * quantita}\")."],
        solution: "prezzo = 4\nquantita = 5\nprint(f\"Totale: {prezzo * quantita}\")",
        examples: ["punti = 12\nprint(f\"Punti: {punti}\")", "prezzo = 2\nquantita = 6\nprint(f\"Totale: {prezzo * quantita}\")"],
        check: { env: { prezzo: 4, quantita: 5 }, output: ["Totale: 20"], contains: "f[\"'][^\"']*\\{[^}]*\\*[^}]*\\}" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: salva nome = \"Anna\" e punti = 18. Poi mostra con una f-string la frase: Anna ha 18 punti.", "Mini-project: save nome = \"Anna\" and punti = 18. Then show with an f-string the sentence: Anna ha 18 punti."],
    hint: ["Due righe con =, poi print(f\"{nome} ha {punti} punti\").", "Two lines with =, then print(f\"{nome} ha {punti} punti\")."],
    solution: "nome = \"Anna\"\npunti = 18\nprint(f\"{nome} ha {punti} punti\")",
    examples: ["nome = \"Marco\"\nprint(f\"Ciao {nome}\")", "punti = 5\nprint(f\"Hai {punti} punti\")"],
    check: { env: { nome: "Anna", punti: 18 }, output: ["Anna ha 18 punti"], contains: "f[\"'][^\"']*\\{nome\\}[^\"']*\\{punti\\}" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "print(\"Buona\" + \"giornata\")",
      options: [
        { t: ["Buona giornata", "Buona giornata"], right: false, why: ["Python non aggiunge spazi da solo: nessuno dei due testi ha uno spazio dentro le virgolette.", "Python does not add spaces by itself: neither text has a space inside the quotes."] },
        { t: ["Buonagiornata", "Buonagiornata"], right: true, why: ["Python unisce i testi così come sono, senza aggiungere spazi: viene Buonagiornata.", "Python joins texts exactly as they are, adding no spaces: you get Buonagiornata."] },
        { t: ["Un errore", "An error"], right: false, why: ["Nessun errore: + tra due testi li unisce.", "No error: + between two texts joins them."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva nome = \"Paolo\", poi salva in saluto il testo \"Ciao \" unito a nome, e mostra saluto.", "Write the code that saves nome = \"Paolo\", then saves in saluto the text \"Ciao \" joined to nome, and shows saluto."],
      solution: "nome = \"Paolo\"\nsaluto = \"Ciao \" + nome\nprint(saluto)",
      check: { env: { nome: "Paolo", saluto: "Ciao Paolo" }, output: ["Ciao Paolo"], contains: "\\+" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "eta = 41\nprint(f\"Hai {eta} anni\")",
      options: [
        { t: ["Hai 41 anni", "Hai 41 anni"], right: true, why: ["{eta} viene sostituito con il valore di eta, cioè 41.", "{eta} is replaced with the value of eta, which is 41."] },
        { t: ["Hai {eta} anni", "Hai {eta} anni"], right: false, why: ["Con la f prima delle virgolette, Python sostituisce le graffe con il valore.", "With the f before the quotes, Python replaces the braces with the value."] },
        { t: ["Un errore", "An error"], right: false, why: ["Nessun errore: la f-string mette il numero nella frase.", "No error: the f-string puts the number into the sentence."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva nome = \"Luca\" e punti = 9, poi mostra con una f-string la frase: Luca ha 9 punti.", "Write the code that saves nome = \"Luca\" and punti = 9, then shows with an f-string the sentence: Luca ha 9 punti."],
      solution: "nome = \"Luca\"\npunti = 9\nprint(f\"{nome} ha {punti} punti\")",
      check: { env: { nome: "Luca", punti: 9 }, output: ["Luca ha 9 punti"], contains: "f[\"'][^\"']*\\{nome\\}[^\"']*\\{punti\\}" }
    },
    {
      type: "choice",
      q: ["Che cosa succede con questo codice?", "What happens with this code?"],
      code: "print(\"Punti: \" + 12)",
      options: [
        { t: ["Mostra Punti: 12", "It shows Punti: 12"], right: false, why: ["Con + non si può unire un testo e un numero: per questo serve una f-string.", "With + you cannot join a text and a number: for that you need an f-string."] },
        { t: ["Dà un errore", "It gives an error"], right: true, why: ["Un testo e un numero sono due cose diverse: + non può unirli. Con una f-string invece funziona.", "A text and a number are two different things: + cannot join them. With an f-string it works instead."] },
        { t: ["Mostra Punti: 1212", "It shows Punti: 1212"], right: false, why: ["Python non ripete niente: un testo più un numero dà un errore.", "Python repeats nothing: a text plus a number gives an error."] }
      ]
    }
  ]
},
{
  n: 4,
  title: ["Input e conversioni", "Input and conversions"],
  objective: ["Imparare a chiedere un valore a chi usa il programma e a trasformarlo in numero quando serve.", "Learn to ask the person using the program for a value and to turn it into a number when needed."],
  guide: [
    ["input() mostra una domanda e riceve la risposta di chi usa il programma.", "input() shows a question and receives the answer from the person using the program."],
    ["Negli esercizi dell'app la risposta è simulata: il testo dell'esercizio dice che cosa risponde l'app, come se lo avessi scritto tu.", "In the app's exercises the answer is simulated: the exercise text says what the app answers, as if you had typed it."],
    ["La risposta di input() è sempre un testo, anche se sono cifre: \"30\" è un testo, 30 è un numero.", "The answer from input() is always text, even if it is digits: \"30\" is text, 30 is a number."],
    ["Un numero intero è un numero senza parte decimale, come 30. int() trasforma un testo in numero intero, float() in numero decimale, str() trasforma un numero in testo.", "A whole number is a number with no decimal part, like 30. int() turns text into a whole number, float() into a decimal number, str() turns a number into text."]
  ],
  topics: [
    {
      name: ["Chiedere un valore con input()", "Ask for a value with input()"],
      explain: [
        ["Finora i valori li scrivevi tu nel codice. Con input() il programma chiede un valore a chi lo usa: input è una parola inglese che significa «ciò che entra», cioè la risposta che entra nel programma.", "Until now you wrote the values in the code yourself. With input() the program asks the person using it for a value: input is an English word meaning what comes in, that is, the answer that enters the program."],
        ["Tra le parentesi di input() si scrive la domanda, tra virgolette. Il programma mostra la domanda, aspetta la risposta e poi la salva nella memoria con il nome a sinistra dell'=.", "Inside the parentheses of input() you write the question, in quotes. The program shows the question, waits for the answer and then saves it in memory with the name on the left of the =."],
        ["Negli esercizi di questa app non scrivi tu la risposta: l'app la simula, cioè risponde lei al posto tuo. Il testo dell'esercizio dice sempre che cosa risponde l'app, così sai che valore arriva nel programma.", "In this app's exercises you do not type the answer: the app simulates it, that is, it answers in your place. The exercise text always says what the app answers, so you know what value arrives in the program."]
      ],
      code: "nome = input(\"Come ti chiami? \")\nprint(f\"Ciao {nome}\")",
      sim: ["Simulazione: l'app risponde Marco, come se lo avessi scritto tu. Python salva il testo Marco con il nome nome, poi la f-string mostra: Ciao Marco.", "Simulation: the app answers Marco, as if you had typed it. Python saves the text Marco with the name nome, then the f-string shows: Ciao Marco."],
      simCode: "nome = input(\"Come ti chiami? \")\nprint(f\"Ciao {nome}\")",
      practice: {
        q: ["Che cosa fa input(\"Come ti chiami? \")?", "What does input(\"Come ti chiami? \") do?"],
        options: [["Mostra la domanda e riceve la risposta", "It shows the question and receives the answer"], ["Salva la domanda nella memoria", "It saves the question in memory"], ["Fa un calcolo", "It does a calculation"]],
        correct: 0,
        why: ["input() mostra la domanda tra virgolette e riceve la risposta, che poi viene salvata con il nome a sinistra dell'=.", "input() shows the question in quotes and receives the answer, which is then saved with the name on the left of the =."]
      },
      choice: {
        q: ["L'app simula la risposta e risponde Marco. Che cosa mostra questo codice?", "The app simulates the answer and answers Marco. What does this code show?"],
        code: "nome = input(\"Come ti chiami? \")\nprint(f\"Ciao {nome}\")",
        options: [
          { t: ["Ciao Marco", "Ciao Marco"], right: true, why: ["La risposta simulata Marco viene salvata con il nome nome, e la f-string la mette nella frase.", "The simulated answer Marco is saved with the name nome, and the f-string puts it into the sentence."] },
          { t: ["Ciao nome", "Ciao nome"], right: false, why: ["{nome} viene sostituito con il valore salvato, cioè la risposta Marco.", "{nome} is replaced with the saved value, that is, the answer Marco."] },
          { t: ["Come ti chiami?", "Come ti chiami?"], right: false, why: ["La domanda viene mostrata da input() per chiedere, ma print mostra il saluto con la risposta.", "The question is shown by input() to ask, but print shows the greeting with the answer."] }
        ],
        hint: ["La risposta simulata è Marco: viene salvata in nome e messa nella frase.", "The simulated answer is Marco: it is saved in nome and put into the sentence."]
      },
      compose: {
        q: ["Componi la riga che chiede il nome e salva la risposta in nome.", "Build the line that asks for the name and saves the answer in nome."],
        pieces: ["nome", "=", "input(\"Come ti chiami? \")", "print"],
        correct: ["nome", "=", "input(\"Come ti chiami? \")"],
        why: ["A sinistra dell'= il nome nome, a destra input() con la domanda tra virgolette.", "On the left of the = the name nome, on the right input() with the question in quotes."],
        solution: "nome = input(\"Come ti chiami? \")"
      },
      write: {
        q: ["L'app simula la risposta e risponde Luca. Scrivi il codice che chiede il nome con input(), salva la risposta in nome e mostra con una f-string: Ciao Luca.", "The app simulates the answer and answers Luca. Write the code that asks for the name with input(), saves the answer in nome and shows with an f-string: Ciao Luca."],
        hint: ["Prima nome = input(\"Come ti chiami? \"), poi print(f\"Ciao {nome}\").", "First nome = input(\"Come ti chiami? \"), then print(f\"Ciao {nome}\")."],
        solution: "nome = input(\"Come ti chiami? \")\nprint(f\"Ciao {nome}\")",
        examples: ["citta = input(\"Dove vivi? \")\nprint(f\"Vivi a {citta}\")", "nome = input(\"Come ti chiami? \")\nprint(\"Ciao \" + nome)"],
        check: { env: { nome: "Luca" }, output: ["Ciao Luca"], contains: "input\\s*\\(", inputs: ["Luca"] }
      }
    },
    {
      name: ["Da testo a numero intero con int()", "From text to whole number with int()"],
      explain: [
        ["La risposta di input() è sempre un testo, anche quando sono cifre. Se l'app risponde 30, nel programma arriva il testo \"30\", non il numero 30. Con un testo non puoi fare calcoli: \"30\" + 1 dà un errore.", "The answer from input() is always text, even when it is digits. If the app answers 30, what arrives in the program is the text \"30\", not the number 30. You cannot do calculations with text: \"30\" + 1 gives an error."],
        ["Trasformare un valore da una forma a un'altra si chiama conversione. int() è l'istruzione che trasforma un testo di cifre in un numero intero, cioè un numero senza parte decimale: int(\"30\") dà il numero 30.", "Turning a value from one form into another is called conversion. int() is the instruction that turns a text of digits into a whole number, that is, a number with no decimal part: int(\"30\") gives the number 30."],
        ["Si possono mettere int() e input() insieme: int(input(\"Quanti anni hai? \")). Python fa prima quello più interno, input(), poi trasforma la risposta con int().", "You can put int() and input() together: int(input(\"Quanti anni hai? \")). Python first does the innermost one, input(), then turns the answer with int()."]
      ],
      code: "eta_testo = input(\"Quanti anni hai? \")\neta = int(eta_testo)\nprint(eta + 1)",
      sim: ["Simulazione: l'app risponde 30, e arriva il testo \"30\". int() lo trasforma nel numero 30, salvato con il nome eta. Poi eta + 1 fa 31 e viene mostrato 31.", "Simulation: the app answers 30, and the text \"30\" arrives. int() turns it into the number 30, saved with the name eta. Then eta + 1 makes 31 and 31 is shown."],
      simCode: "eta = int(input(\"Quanti anni hai? \"))\nprint(eta + 1)",
      practice: {
        q: ["L'app risponde 30 a input(). Che cosa arriva nel programma?", "The app answers 30 to input(). What arrives in the program?"],
        options: [["Il numero intero 30", "The whole number 30"], ["Il testo \"30\"", "The text \"30\""], ["Il numero decimale 30.0", "The decimal number 30.0"]],
        correct: 1,
        why: ["input() dà sempre un testo, anche se sono cifre. Per farne un numero serve int().", "input() always gives text, even if it is digits. To make it a number you need int()."]
      },
      choice: {
        q: ["L'app simula la risposta e risponde 20. Che cosa mostra questo codice?", "The app simulates the answer and answers 20. What does this code show?"],
        code: "eta = int(input(\"Quanti anni hai? \"))\nprint(eta + 5)",
        options: [
          { t: ["25", "25"], right: true, why: ["int() trasforma il testo \"20\" nel numero 20. Poi 20 + 5 fa 25.", "int() turns the text \"20\" into the number 20. Then 20 + 5 makes 25."] },
          { t: ["205", "205"], right: false, why: ["205 verrebbe unendo testi. Qui int() ha già trasformato la risposta in numero, quindi si somma: 25.", "205 would come from joining texts. Here int() has already turned the answer into a number, so it adds: 25."] },
          { t: ["Un errore", "An error"], right: false, why: ["Nessun errore: dopo int() eta è un numero, e con i numeri si possono fare calcoli.", "No error: after int() eta is a number, and you can do calculations with numbers."] }
        ],
        hint: ["Prima int() trasforma la risposta in numero, poi si aggiunge 5.", "First int() turns the answer into a number, then 5 is added."]
      },
      compose: {
        q: ["Componi la riga che chiede l'età, la trasforma in numero intero e la salva in eta.", "Build the line that asks for the age, turns it into a whole number and saves it in eta."],
        pieces: ["eta", "=", "int(", "input(\"Quanti anni hai? \")", ")", "print"],
        correct: ["eta", "=", "int(", "input(\"Quanti anni hai? \")", ")"],
        why: ["input() sta dentro int(): prima arriva la risposta come testo, poi int() la trasforma in numero.", "input() is inside int(): first the answer arrives as text, then int() turns it into a number."],
        solution: "eta = int(input(\"Quanti anni hai? \"))"
      },
      write: {
        q: ["L'app simula la risposta e risponde 41. Scrivi il codice che chiede l'età con input(), la trasforma in numero intero con int(), la salva in eta e mostra eta + 1.", "The app simulates the answer and answers 41. Write the code that asks for the age with input(), turns it into a whole number with int(), saves it in eta and shows eta + 1."],
        hint: ["Prima eta = int(input(\"Quanti anni hai? \")), poi print(eta + 1).", "First eta = int(input(\"Quanti anni hai? \")), then print(eta + 1)."],
        solution: "eta = int(input(\"Quanti anni hai? \"))\nprint(eta + 1)",
        examples: ["punti = int(input(\"Quanti punti? \"))\nprint(punti + 10)", "eta_testo = input(\"Quanti anni hai? \")\neta = int(eta_testo)\nprint(eta)"],
        check: { env: { eta: 41 }, output: ["42"], contains: "(?=[\\s\\S]*input\\s*\\()(?=[\\s\\S]*int\\s*\\()", inputs: ["41"] }
      }
    },
    {
      name: ["Decimali con float(), testo con str()", "Decimals with float(), text with str()"],
      explain: [
        ["int() funziona solo con testi di numeri interi. Se la risposta è un numero decimale, come 3.5, serve float(): float() trasforma un testo in numero decimale. Ricorda il punto, non la virgola.", "int() works only with texts of whole numbers. If the answer is a decimal number, like 3.5, you need float(): float() turns text into a decimal number. Remember the dot, not the comma."],
        ["Si può fare anche il contrario: str() trasforma un numero in testo. Per esempio str(12) dà il testo \"12\".", "You can also do the opposite: str() turns a number into text. For example str(12) gives the text \"12\"."],
        ["Con str() un numero diventa testo e si può unire a un altro testo con +. Senza str(), testo più numero dà un errore, come hai visto nella lezione sul testo.", "With str() a number becomes text and can be joined to another text with +. Without str(), text plus number gives an error, as you saw in the lesson on text."]
      ],
      code: "prezzo = float(input(\"Prezzo? \"))\nprint(prezzo * 2)\npunti = 12\nprint(\"Punti: \" + str(punti))",
      sim: ["Simulazione: l'app risponde 2.5, e arriva il testo \"2.5\". float() lo trasforma nel numero decimale 2.5, salvato in prezzo. Poi prezzo + 1 fa 3.5 e viene mostrato 3.5.", "Simulation: the app answers 2.5, and the text \"2.5\" arrives. float() turns it into the decimal number 2.5, saved in prezzo. Then prezzo + 1 makes 3.5 and 3.5 is shown."],
      simCode: "prezzo = float(input(\"Prezzo? \"))\nprint(prezzo + 1)",
      practice: {
        q: ["L'app risponde 2.5. Con che cosa trasformi la risposta in numero decimale?", "The app answers 2.5. What do you turn the answer into a decimal number with?"],
        options: [["int()", "int()"], ["float()", "float()"], ["str()", "str()"]],
        correct: 1,
        why: ["float() trasforma un testo in numero decimale. int() è per i numeri interi, str() trasforma in testo.", "float() turns text into a decimal number. int() is for whole numbers, str() turns into text."]
      },
      choice: {
        q: ["L'app simula la risposta e risponde 4.5. Che cosa mostra questo codice?", "The app simulates the answer and answers 4.5. What does this code show?"],
        code: "prezzo = float(input(\"Prezzo? \"))\nprint(prezzo + 0.5)",
        options: [
          { t: ["5.0", "5.0"], right: true, why: ["float() trasforma \"4.5\" nel numero 4.5. Poi 4.5 + 0.5 fa 5.0: resta un numero decimale, quindi Python mostra 5.0.", "float() turns \"4.5\" into the number 4.5. Then 4.5 + 0.5 makes 5.0: it stays a decimal number, so Python shows 5.0."] },
          { t: ["5", "5"], right: false, why: ["Il risultato è un numero decimale, quindi Python lo mostra con il punto: 5.0.", "The result is a decimal number, so Python shows it with a dot: 5.0."] },
          { t: ["4.55", "4.55"], right: false, why: ["4.55 verrebbe unendo testi. Qui float() ha trasformato la risposta in numero, quindi si somma: 5.0.", "4.55 would come from joining texts. Here float() has turned the answer into a number, so it adds: 5.0."] }
        ],
        hint: ["Prima float() trasforma la risposta in numero decimale, poi si aggiunge 0.5.", "First float() turns the answer into a decimal number, then 0.5 is added."]
      },
      compose: {
        q: ["Componi la riga che chiede il prezzo, lo trasforma in numero decimale e lo salva in prezzo.", "Build the line that asks for the price, turns it into a decimal number and saves it in prezzo."],
        pieces: ["prezzo", "=", "float(", "input(\"Prezzo? \")", ")", "int("],
        correct: ["prezzo", "=", "float(", "input(\"Prezzo? \")", ")"],
        why: ["input() sta dentro float(): prima arriva la risposta come testo, poi float() la trasforma in numero decimale.", "input() is inside float(): first the answer arrives as text, then float() turns it into a decimal number."],
        solution: "prezzo = float(input(\"Prezzo? \"))"
      },
      write: {
        q: ["L'app simula la risposta e risponde 3.5. Scrivi il codice che chiede il prezzo con input(), lo trasforma in numero decimale con float(), lo salva in prezzo, mostra prezzo * 2 e poi mostra \"Prezzo: \" unito a str(prezzo).", "The app simulates the answer and answers 3.5. Write the code that asks for the price with input(), turns it into a decimal number with float(), saves it in prezzo, shows prezzo * 2 and then shows \"Prezzo: \" joined to str(prezzo)."],
        hint: ["Tre righe: prezzo = float(input(\"Prezzo? \")), poi print(prezzo * 2), poi print(\"Prezzo: \" + str(prezzo)).", "Three lines: prezzo = float(input(\"Prezzo? \")), then print(prezzo * 2), then print(\"Prezzo: \" + str(prezzo))."],
        solution: "prezzo = float(input(\"Prezzo? \"))\nprint(prezzo * 2)\nprint(\"Prezzo: \" + str(prezzo))",
        examples: ["prezzo = float(input(\"Prezzo? \"))\nprint(prezzo + 1)", "punti = 7\nprint(\"Punti: \" + str(punti))"],
        check: { env: { prezzo: 3.5 }, output: ["7.0", "Prezzo: 3.5"], contains: "(?=[\\s\\S]*float\\s*\\()(?=[\\s\\S]*str\\s*\\()", inputs: ["3.5"] }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: l'app simula le risposte e risponde prima Sara e poi 20. Scrivi il codice che chiede il nome con input() e lo salva in nome, chiede l'età con input(), la trasforma in numero intero con int() e la salva in eta, poi mostra con una f-string: Sara ha 20 anni.", "Mini-project: the app simulates the answers and answers first Sara and then 20. Write the code that asks for the name with input() and saves it in nome, asks for the age with input(), turns it into a whole number with int() and saves it in eta, then shows with an f-string: Sara ha 20 anni."],
    hint: ["Tre righe: nome con input(), eta con int(input(...)), poi print(f\"{nome} ha {eta} anni\").", "Three lines: nome with input(), eta with int(input(...)), then print(f\"{nome} ha {eta} anni\")."],
    solution: "nome = input(\"Come ti chiami? \")\neta = int(input(\"Quanti anni hai? \"))\nprint(f\"{nome} ha {eta} anni\")",
    examples: ["nome = input(\"Come ti chiami? \")\nprint(f\"Ciao {nome}\")", "eta = int(input(\"Quanti anni hai? \"))\nprint(eta + 1)"],
    check: { env: { nome: "Sara", eta: 20 }, output: ["Sara ha 20 anni"], contains: "(?=[\\s\\S]*input\\s*\\()(?=[\\s\\S]*int\\s*\\()", inputs: ["Sara", "20"] }
  },
  test: [
    {
      type: "choice",
      q: ["L'app simula la risposta e risponde Anna. Che cosa mostra questo codice?", "The app simulates the answer and answers Anna. What does this code show?"],
      code: "nome = input(\"Come ti chiami? \")\nprint(\"Ciao \" + nome)",
      options: [
        { t: ["Ciao Anna", "Ciao Anna"], right: true, why: ["La risposta simulata Anna viene salvata in nome e unita al testo \"Ciao \".", "The simulated answer Anna is saved in nome and joined to the text \"Ciao \"."] },
        { t: ["Ciao nome", "Ciao nome"], right: false, why: ["nome senza virgolette è il nome in memoria: Python usa il suo valore, Anna.", "nome without quotes is the name in memory: Python uses its value, Anna."] },
        { t: ["Un errore", "An error"], right: false, why: ["Nessun errore: la risposta di input() è un testo e si può unire a un altro testo.", "No error: the answer from input() is text and can be joined to another text."] }
      ]
    },
    {
      type: "write",
      q: ["L'app simula la risposta e risponde Paolo. Scrivi il codice che chiede il nome con input(), salva la risposta in nome e mostra con una f-string: Ciao Paolo.", "The app simulates the answer and answers Paolo. Write the code that asks for the name with input(), saves the answer in nome and shows with an f-string: Ciao Paolo."],
      solution: "nome = input(\"Come ti chiami? \")\nprint(f\"Ciao {nome}\")",
      check: { env: { nome: "Paolo" }, output: ["Ciao Paolo"], contains: "input\\s*\\(", inputs: ["Paolo"] }
    },
    {
      type: "choice",
      q: ["L'app simula la risposta e risponde 30. Che cosa mostra questo codice?", "The app simulates the answer and answers 30. What does this code show?"],
      code: "eta = int(input(\"Quanti anni hai? \"))\nprint(eta + 2)",
      options: [
        { t: ["32", "32"], right: true, why: ["int() trasforma il testo \"30\" nel numero 30. Poi 30 + 2 fa 32.", "int() turns the text \"30\" into the number 30. Then 30 + 2 makes 32."] },
        { t: ["302", "302"], right: false, why: ["302 verrebbe unendo testi. Con int() la risposta diventa un numero e si somma: 32.", "302 would come from joining texts. With int() the answer becomes a number and it adds: 32."] },
        { t: ["Un errore", "An error"], right: false, why: ["Nessun errore: dopo int() eta è un numero intero.", "No error: after int() eta is a whole number."] }
      ]
    },
    {
      type: "write",
      q: ["L'app simula la risposta e risponde 2.5. Scrivi il codice che chiede il prezzo con input(), lo trasforma in numero decimale con float(), lo salva in prezzo e mostra prezzo * 2.", "The app simulates the answer and answers 2.5. Write the code that asks for the price with input(), turns it into a decimal number with float(), saves it in prezzo and shows prezzo * 2."],
      solution: "prezzo = float(input(\"Prezzo? \"))\nprint(prezzo * 2)",
      check: { env: { prezzo: 2.5 }, output: ["5.0"], contains: "(?=[\\s\\S]*input\\s*\\()(?=[\\s\\S]*float\\s*\\()", inputs: ["2.5"] }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "punti = 7\nprint(\"Punti: \" + str(punti))",
      options: [
        { t: ["Punti: 7", "Punti: 7"], right: true, why: ["str() trasforma il numero 7 nel testo \"7\", che si può unire al testo \"Punti: \".", "str() turns the number 7 into the text \"7\", which can be joined to the text \"Punti: \"."] },
        { t: ["Un errore", "An error"], right: false, why: ["Nessun errore: str() ha trasformato il numero in testo prima dell'unione.", "No error: str() turned the number into text before the joining."] },
        { t: ["Punti: punti", "Punti: punti"], right: false, why: ["punti senza virgolette è il nome in memoria: Python usa il suo valore, 7.", "punti without quotes is the name in memory: Python uses its value, 7."] }
      ]
    }
  ]
},
{
  n: 5,
  title: ["Decisioni con if ed else", "Decisions with if and else"],
  objective: ["Imparare a far scegliere al programma che cosa fare, in base a un confronto.", "Learn to make the program choose what to do, based on a comparison."],
  guide: [
    ["Un confronto è una domanda con risposta vero o falso: in Python True significa vero e False significa falso.", "A comparison is a question answered true or false: in Python True means true and False means false."],
    ["== chiede «è uguale?». Un solo = invece salva un valore nella memoria.", "== asks \"is it equal?\". A single = instead saves a value in memory."],
    ["if significa «se»: le righe indentate sotto if vengono eseguite solo se il confronto è vero.", "if means \"if\": the indented lines under if run only if the comparison is true."],
    ["else significa «altrimenti»: le sue righe indentate vengono eseguite solo se il confronto è falso.", "else means \"otherwise\": its indented lines run only if the comparison is false."]
  ],
  topics: [
    {
      name: ["Confronti: vero o falso", "Comparisons: true or false"],
      explain: [
        ["Un confronto è una domanda che il programma si fa su due valori. La risposta può essere solo vero o falso. In Python vero si scrive True e falso si scrive False, parole inglesi con la prima lettera maiuscola.", "A comparison is a question the program asks itself about two values. The answer can only be true or false. In Python true is written True and false is written False, English words with a capital first letter."],
        ["Per chiedere se due valori sono uguali si usa il doppio uguale, ==. Attenzione: un solo = salva un valore nella memoria, il doppio == fa una domanda.", "To ask whether two values are equal you use the double equals, ==. Careful: a single = saves a value in memory, the double == asks a question."],
        ["Per chiedere se un valore è più grande di un altro si usa >. Per chiedere se è più piccolo si usa <. Per esempio eta > 18 chiede: l'età è più grande di 18?", "To ask whether a value is bigger than another you use >. To ask whether it is smaller you use <. For example eta > 18 asks: is the age bigger than 18?"]
      ],
      code: "eta = 30\nprint(eta == 30)\nprint(eta > 18)\nprint(eta < 18)",
      sim: ["Guarda: punti vale 10. Il confronto punti == 10 chiede: 10 è uguale a 10? La risposta è vera, quindi print mostra True.", "Watch: punti is 10. The comparison punti == 10 asks: is 10 equal to 10? The answer is true, so print shows True."],
      simCode: "punti = 10\nprint(punti == 10)",
      practice: {
        q: ["Che differenza c'è tra = e ==?", "What is the difference between = and ==?"],
        options: [["Sono la stessa cosa", "They are the same thing"], ["= salva un valore, == fa una domanda", "= saves a value, == asks a question"], ["== salva un valore, = fa una domanda", "== saves a value, = asks a question"]],
        correct: 1,
        why: ["Un solo = collega un nome a un valore nella memoria. Il doppio == chiede se due valori sono uguali, con risposta True o False.", "A single = connects a name to a value in memory. The double == asks whether two values are equal, answered True or False."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "eta = 20\nprint(eta > 18)",
        options: [
          { t: ["True", "True"], right: true, why: ["20 è più grande di 18, quindi la risposta al confronto è vera: True.", "20 is bigger than 18, so the answer to the comparison is true: True."] },
          { t: ["False", "False"], right: false, why: ["False significa falso. Qui 20 è più grande di 18, quindi il confronto è vero: True.", "False means false. Here 20 is bigger than 18, so the comparison is true: True."] },
          { t: ["20", "20"], right: false, why: ["print mostra la risposta al confronto, non il valore di eta. La risposta è True.", "print shows the answer to the comparison, not the value of eta. The answer is True."] }
        ],
        hint: ["Il confronto chiede: 20 è più grande di 18? La risposta è vero o falso.", "The comparison asks: is 20 bigger than 18? The answer is true or false."]
      },
      compose: {
        q: ["Componi la riga che mostra la risposta al confronto: eta è uguale a 30?", "Build the line that shows the answer to the comparison: is eta equal to 30?"],
        pieces: ["print(", "eta", "==", "30", ")", "="],
        correct: ["print(", "eta", "==", "30", ")"],
        why: ["Per fare la domanda «è uguale?» serve il doppio uguale ==, non il singolo = che salva.", "To ask \"is it equal?\" you need the double equals ==, not the single = that saves."],
        solution: "print(eta == 30)"
      },
      write: {
        q: ["Scrivi il codice che salva eta = 25 e mostra la risposta al confronto eta > 18.", "Write the code that saves eta = 25 and shows the answer to the comparison eta > 18."],
        hint: ["Due righe: eta = 25, poi print(eta > 18).", "Two lines: eta = 25, then print(eta > 18)."],
        solution: "eta = 25\nprint(eta > 18)",
        examples: ["punti = 10\nprint(punti == 10)", "eta = 15\nprint(eta < 18)"],
        check: { env: { eta: 25 }, output: ["True"], contains: "eta\\s*>\\s*18|18\\s*<\\s*eta|eta\\s*>=\\s*19|19\\s*<=\\s*eta" }
      }
    },
    {
      name: ["if: solo se è vero", "if: only if it is true"],
      explain: [
        ["Ora il programma può decidere. La parola if è inglese e significa «se». Dopo if si scrive un confronto e poi i due punti, così: if eta > 17:", "Now the program can decide. The word if means \"if\". After if you write a comparison and then a colon, like this: if eta > 17:"],
        ["Le righe sotto if devono iniziare con degli spazi: si chiama indentazione, e di solito si usano 4 spazi. L'indentazione dice a Python: questa riga appartiene all'if. Le righe indentate sotto if si chiamano il suo blocco.", "The lines under if must start with spaces: this is called indentation, and usually 4 spaces are used. Indentation tells Python: this line belongs to the if. The indented lines under if are called its block."],
        ["Se il confronto è vero, Python esegue le righe indentate. Se è falso, le salta. Le righe senza indentazione dopo il blocco vengono eseguite sempre.", "If the comparison is true, Python runs the indented lines. If it is false, it skips them. Lines without indentation after the block always run."]
      ],
      code: "eta = 20\nif eta > 17:\n    print(\"Puoi entrare\")\nprint(\"Fine\")",
      sim: ["Guarda: eta vale 15, quindi eta > 17 è falso. Python salta la riga indentata e va avanti: mostra solo Fine, perché quella riga non è indentata e viene eseguita sempre.", "Watch: eta is 15, so eta > 17 is false. Python skips the indented line and moves on: it shows only Fine, because that line is not indented and always runs."],
      simCode: "eta = 15\nif eta > 17:\n    print(\"Puoi entrare\")\nprint(\"Fine\")",
      practice: {
        q: ["A che cosa servono i 4 spazi a inizio riga sotto if?", "What are the 4 spaces at the start of the line under if for?"],
        options: [["Sono solo decorazione", "They are just decoration"], ["Dicono che la riga appartiene all'if", "They say the line belongs to the if"], ["Rendono la riga un testo", "They turn the line into text"]],
        correct: 1,
        why: ["L'indentazione dice a Python quali righe appartengono all'if: vengono eseguite solo se il confronto è vero.", "Indentation tells Python which lines belong to the if: they run only if the comparison is true."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "punti = 8\nif punti > 10:\n    print(\"Bravo\")\nprint(\"Fine\")",
        options: [
          { t: ["Solo Fine", "Only Fine"], right: true, why: ["8 non è più grande di 10: il confronto è falso, la riga indentata viene saltata. Fine non è indentata e viene mostrata sempre.", "8 is not bigger than 10: the comparison is false, the indented line is skipped. Fine is not indented and is always shown."] },
          { t: ["Bravo e poi Fine", "Bravo and then Fine"], right: false, why: ["Bravo è indentata sotto if: viene mostrata solo se punti > 10 è vero, ma 8 non è più grande di 10.", "Bravo is indented under if: it is shown only if punti > 10 is true, but 8 is not bigger than 10."] },
          { t: ["Solo Bravo", "Only Bravo"], right: false, why: ["Fine non è indentata, quindi viene mostrata sempre. Bravo invece viene saltata perché il confronto è falso.", "Fine is not indented, so it is always shown. Bravo instead is skipped because the comparison is false."] }
        ],
        hint: ["punti vale 8: il confronto punti > 10 è vero o falso?", "punti is 8: is the comparison punti > 10 true or false?"]
      },
      compose: {
        q: ["Componi la riga dell'if che chiede: eta è più grande di 17?", "Build the if line that asks: is eta bigger than 17?"],
        pieces: ["if", "eta", ">", "17", ":", "else"],
        correct: ["if", "eta", ">", "17", ":"],
        why: ["Dopo if va il confronto eta > 17 e alla fine i due punti.", "After if comes the comparison eta > 17 and at the end the colon."],
        solution: "if eta > 17:"
      },
      write: {
        q: ["Scrivi il codice che salva eta = 20 e, se eta > 17, mostra: Puoi entrare. Ricorda i due punti e l'indentazione di 4 spazi.", "Write the code that saves eta = 20 and, if eta > 17, shows: Puoi entrare. Remember the colon and the 4-space indentation."],
        hint: ["Tre righe: eta = 20, poi if eta > 17:, poi la riga print indentata con 4 spazi.", "Three lines: eta = 20, then if eta > 17:, then the print line indented with 4 spaces."],
        solution: "eta = 20\nif eta > 17:\n    print(\"Puoi entrare\")",
        examples: ["punti = 12\nif punti > 10:\n    print(\"Bravo\")", "eta = 15\nif eta < 18:\n    print(\"Sei giovane\")"],
        check: { env: { eta: 20 }, output: ["Puoi entrare"], contains: "if\\s+(eta\\s*>\\s*17|17\\s*<\\s*eta|eta\\s*>=\\s*18|18\\s*<=\\s*eta)\\s*:[\\s\\S]*\\n[ \\t]+print" }
      }
    },
    {
      name: ["else: altrimenti", "else: otherwise"],
      explain: [
        ["La parola else è inglese e significa «altrimenti». Va dopo il blocco dell'if, con i due punti alla fine: else:", "The word else means \"otherwise\". It goes after the if block, with a colon at the end: else:"],
        ["Anche le righe sotto else vanno indentate con 4 spazi: appartengono all'else, come quelle sotto if appartengono all'if.", "The lines under else must also be indented with 4 spaces: they belong to the else, just as the ones under if belong to the if."],
        ["Se il confronto è vero, Python esegue il blocco dell'if e salta quello dell'else. Se è falso, salta l'if ed esegue l'else. Viene eseguito sempre uno solo dei due blocchi.", "If the comparison is true, Python runs the if block and skips the else block. If it is false, it skips the if and runs the else. Only one of the two blocks ever runs."]
      ],
      code: "eta = 15\nif eta > 17:\n    print(\"Puoi entrare\")\nelse:\n    print(\"Non puoi entrare\")",
      sim: ["Guarda: eta vale 20, quindi eta > 17 è vero. Python esegue il blocco dell'if e mostra Puoi entrare. Il blocco dell'else viene saltato.", "Watch: eta is 20, so eta > 17 is true. Python runs the if block and shows Puoi entrare. The else block is skipped."],
      simCode: "eta = 20\nif eta > 17:\n    print(\"Puoi entrare\")\nelse:\n    print(\"Non puoi entrare\")",
      practice: {
        q: ["Quando vengono eseguite le righe indentate sotto else?", "When do the indented lines under else run?"],
        options: [["Sempre", "Always"], ["Quando il confronto è vero", "When the comparison is true"], ["Quando il confronto è falso", "When the comparison is false"]],
        correct: 2,
        why: ["else significa altrimenti: le sue righe vengono eseguite solo quando il confronto dell'if è falso.", "else means otherwise: its lines run only when the if comparison is false."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "punti = 12\nif punti > 10:\n    print(\"Bravo\")\nelse:\n    print(\"Riprova\")",
        options: [
          { t: ["Bravo", "Bravo"], right: true, why: ["12 è più grande di 10: il confronto è vero, viene eseguito il blocco dell'if e l'else viene saltato.", "12 is bigger than 10: the comparison is true, the if block runs and the else is skipped."] },
          { t: ["Riprova", "Riprova"], right: false, why: ["Riprova è nel blocco dell'else: viene eseguita solo se il confronto è falso, ma qui è vero.", "Riprova is in the else block: it runs only if the comparison is false, but here it is true."] },
          { t: ["Bravo e poi Riprova", "Bravo and then Riprova"], right: false, why: ["Viene eseguito sempre uno solo dei due blocchi: qui quello dell'if.", "Only one of the two blocks ever runs: here the if one."] }
        ],
        hint: ["punti vale 12: il confronto punti > 10 è vero o falso?", "punti is 12: is the comparison punti > 10 true or false?"]
      },
      compose: {
        q: ["Componi la riga dell'else.", "Build the else line."],
        pieces: ["else", ":", "if"],
        correct: ["else", ":"],
        why: ["La riga dell'else è la parola else con i due punti alla fine. Le righe indentate vanno sotto.", "The else line is the word else with a colon at the end. The indented lines go underneath."],
        solution: "else:"
      },
      write: {
        q: ["Scrivi il codice che salva eta = 15 e: se eta > 17 mostra Puoi entrare, altrimenti mostra Non puoi entrare. Ricorda due punti e indentazione.", "Write the code that saves eta = 15 and: if eta > 17 shows Puoi entrare, otherwise shows Non puoi entrare. Remember colons and indentation."],
        hint: ["Cinque righe: eta = 15, if eta > 17:, print indentata, else:, print indentata.", "Five lines: eta = 15, if eta > 17:, indented print, else:, indented print."],
        solution: "eta = 15\nif eta > 17:\n    print(\"Puoi entrare\")\nelse:\n    print(\"Non puoi entrare\")",
        examples: ["punti = 12\nif punti > 10:\n    print(\"Bravo\")\nelse:\n    print(\"Riprova\")", "eta = 20\nif eta > 17:\n    print(\"Puoi entrare\")\nelse:\n    print(\"Non puoi entrare\")"],
        check: { env: { eta: 15 }, output: ["Non puoi entrare"], contains: "(?=[\\s\\S]*if\\s+(eta\\s*>\\s*17|17\\s*<\\s*eta|eta\\s*>=\\s*18|18\\s*<=\\s*eta)\\s*:)(?=[\\s\\S]*else\\s*:)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: salva punti = 9. Se punti > 10 mostra Ottimo, altrimenti mostra Continua a provare.", "Mini-project: save punti = 9. If punti > 10 show Ottimo, otherwise show Continua a provare."],
    hint: ["Cinque righe: punti = 9, if punti > 10:, print indentata, else:, print indentata.", "Five lines: punti = 9, if punti > 10:, indented print, else:, indented print."],
    solution: "punti = 9\nif punti > 10:\n    print(\"Ottimo\")\nelse:\n    print(\"Continua a provare\")",
    examples: ["eta = 20\nif eta > 17:\n    print(\"Puoi entrare\")\nelse:\n    print(\"Non puoi entrare\")", "punti = 12\nif punti > 10:\n    print(\"Bravo\")\nelse:\n    print(\"Riprova\")"],
    check: { env: { punti: 9 }, output: ["Continua a provare"], contains: "(?=[\\s\\S]*if\\s+(punti\\s*>\\s*10|10\\s*<\\s*punti|punti\\s*>=\\s*11|11\\s*<=\\s*punti)\\s*:)(?=[\\s\\S]*else\\s*:)" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "punti = 10\nprint(punti == 10)",
      options: [
        { t: ["True", "True"], right: true, why: ["Il confronto chiede se punti è uguale a 10: è vero, quindi True.", "The comparison asks whether punti is equal to 10: it is true, so True."] },
        { t: ["False", "False"], right: false, why: ["False significa falso. Qui punti vale proprio 10, quindi il confronto è vero: True.", "False means false. Here punti is exactly 10, so the comparison is true: True."] },
        { t: ["10", "10"], right: false, why: ["print mostra la risposta al confronto, True, non il valore di punti.", "print shows the answer to the comparison, True, not the value of punti."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva eta = 30 e, se eta > 17, mostra: Puoi entrare.", "Write the code that saves eta = 30 and, if eta > 17, shows: Puoi entrare."],
      solution: "eta = 30\nif eta > 17:\n    print(\"Puoi entrare\")",
      check: { env: { eta: 30 }, output: ["Puoi entrare"], contains: "if\\s+(eta\\s*>\\s*17|17\\s*<\\s*eta|eta\\s*>=\\s*18|18\\s*<=\\s*eta)\\s*:[\\s\\S]*\\n[ \\t]+print" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "eta = 15\nif eta > 17:\n    print(\"Puoi entrare\")\nprint(\"Fine\")",
      options: [
        { t: ["Solo Fine", "Only Fine"], right: true, why: ["15 non è più grande di 17: la riga indentata viene saltata. Fine non è indentata e viene mostrata sempre.", "15 is not bigger than 17: the indented line is skipped. Fine is not indented and is always shown."] },
        { t: ["Puoi entrare e poi Fine", "Puoi entrare and then Fine"], right: false, why: ["Puoi entrare è indentata sotto if: viene mostrata solo se eta > 17 è vero, ma eta vale 15.", "Puoi entrare is indented under if: it is shown only if eta > 17 is true, but eta is 15."] },
        { t: ["Niente", "Nothing"], right: false, why: ["Fine non è indentata, quindi viene mostrata sempre, anche quando il confronto è falso.", "Fine is not indented, so it is always shown, even when the comparison is false."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva punti = 14 e: se punti > 10 mostra Bravo, altrimenti mostra Riprova.", "Write the code that saves punti = 14 and: if punti > 10 shows Bravo, otherwise shows Riprova."],
      solution: "punti = 14\nif punti > 10:\n    print(\"Bravo\")\nelse:\n    print(\"Riprova\")",
      check: { env: { punti: 14 }, output: ["Bravo"], contains: "(?=[\\s\\S]*if\\s+(punti\\s*>\\s*10|10\\s*<\\s*punti|punti\\s*>=\\s*11|11\\s*<=\\s*punti)\\s*:)(?=[\\s\\S]*else\\s*:)" }
    },
    {
      type: "choice",
      q: ["Che cosa succede con questo codice?", "What happens with this code?"],
      code: "eta = 20\nif eta > 17:\nprint(\"Puoi entrare\")",
      options: [
        { t: ["Mostra Puoi entrare", "It shows Puoi entrare"], right: false, why: ["Manca l'indentazione: la riga sotto if deve iniziare con 4 spazi.", "The indentation is missing: the line under if must start with 4 spaces."] },
        { t: ["Dà un errore", "It gives an error"], right: true, why: ["La riga sotto if non è indentata: Python non capisce che appartiene all'if e dà un errore.", "The line under if is not indented: Python does not understand that it belongs to the if and gives an error."] },
        { t: ["Non mostra niente", "It shows nothing"], right: false, why: ["Non è che salta la riga: senza indentazione sotto if, Python dà proprio un errore.", "It does not just skip the line: without indentation under if, Python gives an actual error."] }
      ]
    }
  ]
}
];

// Gli esempi già scritti toccabili devono essere programmi corretti per
// quella consegna: se Gianmarco li tocca e preme Verifica, devono passare.
LESSON_DEFS_2_5.forEach(function (def) {
  def.topics.forEach(function (t) { t.write.examples = [t.write.solution]; });
  def.mini.examples = [def.mini.solution];
});
