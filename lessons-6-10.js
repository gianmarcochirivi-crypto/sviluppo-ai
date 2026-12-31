// Lezioni 6-10 del Livello 1: cicli, liste, funzioni, dizionari, mini-progetto finale.
// Ogni testo visibile è una coppia [italiano, inglese]. Il codice Python resta uguale nelle due lingue.
var LESSON_DEFS_6_10 = [
{
  n: 6,
  title: ["Cicli: ripetere le istruzioni", "Loops: repeating instructions"],
  objective: ["Ripetere istruzioni senza riscriverle e decidere quando fermarsi.", "Repeat instructions without rewriting them and decide when to stop."],
  guide: [
    ["Un ciclo ripete le stesse istruzioni più volte.", "A loop repeats the same instructions several times."],
    ["Con for e range ripeti un numero deciso di volte.", "With for and range you repeat a chosen number of times."],
    ["Con while ripeti finché una condizione resta vera.", "With while you repeat while a condition stays true."],
    ["Dentro un ciclo puoi anche contare e sommare, un giro alla volta.", "Inside a loop you can also count and add up, one round at a time."]
  ],
  topics: [
    {
      name: ["Ripetere un numero deciso di volte: for e range", "Repeating a chosen number of times: for and range"],
      explain: [
        ["Un ciclo è un gruppo di istruzioni che il computer ripete. Serve per non riscrivere la stessa riga tante volte.", "A loop is a group of instructions that the computer repeats. It saves you from rewriting the same line many times."],
        ["La parola for significa «per ogni»: ripete le righe rientrate una volta per ogni valore ricevuto. La parola in significa «dentro» e collega la variabile alla serie dei valori: for i in range(3) si legge «per ogni i dentro la serie prodotta da range(3)». La parola range produce una serie di numeri: range(3) produce 0, 1, 2. Parte da 0 e si ferma prima del numero scritto.", "The word for means \"for each\": it repeats the indented lines once for each value received. The word in connects the variable to the series of values: for i in range(3) reads as \"for each i in the series produced by range(3)\". The word range produces a series of numbers: range(3) produces 0, 1, 2. It starts at 0 and stops before the written number."],
        ["Le righe con gli spazi all'inizio si dicono rientrate: il rientro dice a Python quali istruzioni stanno dentro il ciclo e vanno ripetute. A ogni giro, la variabile i riceve il valore successivo della serie.", "Lines with spaces at the start are called indented: the indentation tells Python which instructions are inside the loop and must be repeated. On each round, the variable i receives the next value in the series."]
      ],
      code: "for i in range(3):\n    print(i)",
      sim: ["Primo giro: i vale 0 e viene mostrato 0. Secondo giro: i vale 1 e viene mostrato 1. Terzo giro: i vale 2 e viene mostrato 2. Poi la serie è finita e il ciclo si ferma.", "First round: i is 0 and 0 is shown. Second round: i is 1 and 1 is shown. Third round: i is 2 and 2 is shown. Then the series is over and the loop stops."],
      simCode: "for i in range(3):\n    print(i)",
      practice: {
        q: ["Quali numeri produce range(4)?", "Which numbers does range(4) produce?"],
        options: [["0, 1, 2, 3", "0, 1, 2, 3"], ["1, 2, 3, 4", "1, 2, 3, 4"], ["0, 1, 2, 3, 4", "0, 1, 2, 3, 4"]],
        correct: 0,
        why: ["range parte da 0 e si ferma prima del 4, quindi l'ultimo numero è 3.", "range starts at 0 and stops before 4, so the last number is 3."]
      },
      choice: {
        q: ["Scegli la prima riga del ciclo che fa assumere a i i valori 1, 2, 3.", "Choose the first line of the loop that makes i take the values 1, 2, 3."],
        code: "# Valori voluti per i: 1, 2, 3",
        options: [
          { t: ["for i in range(1, 4):", "for i in range(1, 4):"], right: true, why: ["Con due numeri, range parte dal primo (1) e si ferma prima del secondo (4): 1, 2, 3.", "With two numbers, range starts at the first (1) and stops before the second (4): 1, 2, 3."] },
          { t: ["for i in range(3):", "for i in range(3):"], right: false, why: ["range(3) produce 0, 1, 2: parte da 0, non da 1.", "range(3) produces 0, 1, 2: it starts at 0, not at 1."] },
          { t: ["for i in range(1, 3):", "for i in range(1, 3):"], right: false, why: ["Si ferma prima del 3, quindi produce solo 1, 2.", "It stops before 3, so it produces only 1, 2."] }
        ],
        hint: ["Ricorda: range si ferma sempre prima dell'ultimo numero scritto.", "Remember: range always stops before the last written number."]
      },
      compose: {
        q: ["Componi la prima riga di un ciclo che ripete 3 volte, con i che vale 0, 1, 2.", "Build the first line of a loop that repeats 3 times, with i taking 0, 1, 2."],
        pieces: ["range(2):", "for", "i", "while", "in", "range(3):"],
        correct: ["for", "i", "in", "range(3):"],
        why: ["for i in range(3): significa: per ogni valore della serie 0, 1, 2, ripeti le righe rientrate.", "for i in range(3): means: for each value in the series 0, 1, 2, repeat the indented lines."],
        solution: "for i in range(3):"
      },
      write: {
        q: ["Scrivi un programma che usa for e range per mostrare i numeri 0, 1, 2, uno per riga.", "Write a program that uses for and range to show the numbers 0, 1, 2, one per line."],
        hint: ["Prima riga: for i in range(3): — seconda riga rientrata: print(i).", "First line: for i in range(3): — second line, indented: print(i)."],
        solution: "for i in range(3):\n    print(i)",
        examples: ["for numero in range(0, 3):\n    print(numero)", "for i in range(3):\n    print(i + 0)"],
        check: { output: ["0", "1", "2"], contains: "\\bfor\\b[^\\n]*\\brange\\s*\\(" }
      }
    },
    {
      name: ["Ripetere finché una condizione è vera: while", "Repeating while a condition is true: while"],
      explain: [
        ["La parola while significa «mentre». Un ciclo while ripete le righe rientrate finché la sua condizione resta vera. La condizione è una domanda con risposta vero o falso e viene controllata prima di ogni giro. Due segni nuovi: <= significa «minore o uguale» (n <= 3 è vero se n è minore di 3 oppure uguale a 3) e >= significa «maggiore o uguale» (n >= 3 è vero se n è maggiore di 3 oppure uguale a 3).", "The word while means \"while\". A while loop repeats the indented lines as long as its condition stays true. The condition is a true-or-false question and it is checked before every round. Two new signs: <= means \"less than or equal to\" (n <= 3 is true if n is less than 3 or equal to 3) and >= means \"greater than or equal to\" (n >= 3 is true if n is greater than 3 or equal to 3)."],
        ["Per far aumentare una variabile esiste anche una forma breve: n += 1 significa la stessa cosa di n = n + 1, cioè prendi il valore di n, aggiungi 1 e salva il risultato con lo stesso nome. Perché il ciclo si fermi, dentro deve cambiare qualcosa: di solito la variabile della condizione aumenta a ogni giro. Se non cambia mai, la condizione resta sempre vera e il ciclo non si ferma mai: si chiama ciclo infinito.", "To make a variable grow there is also a short form: n += 1 means the same as n = n + 1, that is, take the value of n, add 1 and save the result under the same name. For the loop to stop, something must change inside it: usually the condition variable grows on every round. If it never changes, the condition stays true forever and the loop never stops: that is called an infinite loop."]
      ],
      code: "n = 1\nwhile n <= 3:\n    print(n)\n    n = n + 1",
      sim: ["n vale 1: 1 <= 3 è vero, mostra 1, n diventa 2. n vale 2: vero, mostra 2, n diventa 3. n vale 3: vero, mostra 3, n diventa 4. n vale 4: 4 <= 3 è falso, il ciclo si ferma.", "n is 1: 1 <= 3 is true, shows 1, n becomes 2. n is 2: true, shows 2, n becomes 3. n is 3: true, shows 3, n becomes 4. n is 4: 4 <= 3 is false, the loop stops."],
      simCode: "n = 1\nwhile n <= 3:\n    print(n)\n    n = n + 1",
      practice: {
        q: ["In un ciclo while, cosa succede se la variabile della condizione non cambia mai?", "In a while loop, what happens if the condition variable never changes?"],
        options: [["Il ciclo non si ferma mai", "The loop never stops"], ["Il ciclo si ferma da solo dopo 10 giri", "The loop stops by itself after 10 rounds"], ["Python corregge la condizione da solo", "Python fixes the condition by itself"]],
        correct: 0,
        why: ["Se niente cambia, la condizione resta vera per sempre: è un ciclo infinito. Devi far cambiare la variabile dentro il ciclo.", "If nothing changes, the condition stays true forever: it is an infinite loop. You must change the variable inside the loop."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "n = 2\nwhile n < 5:\n    print(n)\n    n = n + 2",
        options: [
          { t: ["2 e poi 4", "2 and then 4"], right: true, why: ["n vale 2 (vero, mostra 2, diventa 4), poi 4 (vero, mostra 4, diventa 6), poi 6 < 5 è falso e si ferma.", "n is 2 (true, shows 2, becomes 4), then 4 (true, shows 4, becomes 6), then 6 < 5 is false and it stops."] },
          { t: ["2, 4 e poi 6", "2, 4 and then 6"], right: false, why: ["Quando n vale 6, la condizione 6 < 5 è falsa: il 6 non viene mostrato.", "When n is 6, the condition 6 < 5 is false: 6 is not shown."] },
          { t: ["2, 3, 4 e poi 5", "2, 3, 4 and then 5"], right: false, why: ["A ogni giro n aumenta di 2, non di 1: i valori sono 2 e 4.", "On each round n grows by 2, not by 1: the values are 2 and 4."] }
        ],
        hint: ["Segui n giro per giro e controlla la condizione prima di ogni giro.", "Follow n round by round and check the condition before each round."]
      },
      compose: {
        q: ["Componi la prima riga di un ciclo while che continua finché n è minore di 5.", "Build the first line of a while loop that continues while n is less than 5."],
        pieces: ["n", "for", "while", ">", "<", "5:"],
        correct: ["while", "n", "<", "5:"],
        why: ["while n < 5: significa: mentre n è minore di 5, ripeti le righe rientrate.", "while n < 5: means: while n is less than 5, repeat the indented lines."],
        solution: "while n < 5:"
      },
      write: {
        q: ["Scrivi un programma che usa while per mostrare i numeri 1, 2, 3, uno per riga. Parti da n = 1.", "Write a program that uses while to show the numbers 1, 2, 3, one per line. Start from n = 1."],
        hint: ["Tre parti: n = 1 prima del ciclo, while n <= 3: come prima riga, e dentro print(n) e n = n + 1.", "Three parts: n = 1 before the loop, while n <= 3: as the first line, and inside print(n) and n = n + 1."],
        solution: "n = 1\nwhile n <= 3:\n    print(n)\n    n = n + 1",
        examples: ["n = 1\nwhile n < 4:\n    print(n)\n    n += 1", "numero = 1\nwhile numero <= 3:\n    print(numero)\n    numero = numero + 1"],
        check: { output: ["1", "2", "3"], contains: "(?=[\\s\\S]*\\bwhile\\b)(?=[\\s\\S]*(\\+=|\\w+\\s*=\\s*\\w+\\s*\\+))" }
      }
    },
    {
      name: ["Contare e sommare dentro un ciclo", "Counting and adding up inside a loop"],
      explain: [
        ["Una variabile che raccoglie un totale giro dopo giro si può chiamare accumulatore: parte da 0 prima del ciclo e a ogni giro le aggiungi qualcosa. Alla fine contiene il totale di tutti i giri.", "A variable that collects a total round after round can be called an accumulator: it starts at 0 before the loop and on each round you add something to it. At the end it holds the total of all rounds."],
        ["Dentro un ciclo puoi anche mettere una condizione if: così conti o sommi solo i valori che ti interessano. Il print del totale va fuori dal ciclo, senza rientro, perché deve succedere una volta sola alla fine.", "Inside a loop you can also put an if condition: that way you count or add only the values you care about. The print of the total goes outside the loop, without indentation, because it must happen only once at the end."]
      ],
      code: "totale = 0\nfor i in range(1, 5):\n    totale = totale + i\nprint(totale)",
      sim: ["totale parte da 0. i vale 1: totale diventa 1. i vale 2: totale diventa 3. i vale 3: totale diventa 6. i vale 4: totale diventa 10. Ciclo finito: viene mostrato 10.", "totale starts at 0. i is 1: totale becomes 1. i is 2: totale becomes 3. i is 3: totale becomes 6. i is 4: totale becomes 10. Loop over: 10 is shown."],
      simCode: "totale = 0\nfor i in range(1, 5):\n    totale = totale + i\nprint(totale)",
      practice: {
        q: ["Perché l'accumulatore parte da 0 prima del ciclo?", "Why does the accumulator start at 0 before the loop?"],
        options: [["Perché all'inizio non hai ancora sommato niente", "Because at the start you have not added anything yet"], ["Perché Python lo richiede sempre", "Because Python always requires it"], ["Perché così il ciclo fa un giro in più", "Because that way the loop makes one extra round"]],
        correct: 0,
        why: ["Il totale iniziale è zero: ogni giro aggiunge il suo pezzo. Se partisse da un altro numero, il totale finale sarebbe sbagliato.", "The starting total is zero: each round adds its piece. If it started from another number, the final total would be wrong."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "conta = 0\nfor i in range(1, 6):\n    if i > 3:\n        conta = conta + 1\nprint(conta)",
        options: [
          { t: ["2", "2"], right: true, why: ["i vale 1, 2, 3, 4, 5. Solo 4 e 5 sono maggiori di 3, quindi conta aumenta due volte.", "i takes 1, 2, 3, 4, 5. Only 4 and 5 are greater than 3, so conta grows twice."] },
          { t: ["5", "5"], right: false, why: ["Il ciclo fa 5 giri, ma conta aumenta solo quando i > 3, cioè due volte.", "The loop makes 5 rounds, but conta grows only when i > 3, that is twice."] },
          { t: ["3", "3"], right: false, why: ["I valori maggiori di 3 sono 4 e 5: sono due, non tre.", "The values greater than 3 are 4 and 5: there are two, not three."] }
        ],
        hint: ["Conta solo i giri in cui la condizione i > 3 è vera.", "Count only the rounds where the condition i > 3 is true."]
      },
      compose: {
        q: ["Componi la riga che aggiunge i al totale dentro il ciclo.", "Build the line that adds i to the total inside the loop."],
        pieces: ["totale", "=", "i", "print(totale)", "+", "totale"],
        correct: ["totale", "=", "totale", "+", "i"],
        why: ["totale = totale + i significa: prendi il totale di adesso, aggiungi i e salva il nuovo totale con lo stesso nome.", "totale = totale + i means: take the current total, add i and save the new total under the same name."],
        solution: "totale = totale + i"
      },
      write: {
        q: ["Scrivi un programma che usa un ciclo per sommare i numeri da 1 a 5 e mostra il totale.", "Write a program that uses a loop to add the numbers from 1 to 5 and shows the total."],
        hint: ["totale = 0, poi for i in range(1, 6): con totale = totale + i dentro, e print(totale) fuori dal ciclo.", "totale = 0, then for i in range(1, 6): with totale = totale + i inside, and print(totale) outside the loop."],
        solution: "totale = 0\nfor i in range(1, 6):\n    totale = totale + i\nprint(totale)",
        examples: ["somma = 0\nn = 1\nwhile n <= 5:\n    somma += n\n    n += 1\nprint(somma)", "totale = 0\nfor i in range(5):\n    totale = totale + i + 1\nprint(totale)"],
        check: { output: ["15"], contains: "\\b(for|while)\\b" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: scrivi un programma che usa un ciclo per mostrare la tabellina del 2 fino a 10: 2, 4, 6, 8, 10, uno per riga.", "Mini-project: write a program that uses a loop to show the 2 times table up to 10: 2, 4, 6, 8, 10, one per line."],
    hint: ["Fai assumere a i i valori da 1 a 5 con range(1, 6) e dentro il ciclo mostra 2 * i.", "Make i take the values from 1 to 5 with range(1, 6) and inside the loop show 2 * i."],
    solution: "for i in range(1, 6):\n    print(2 * i)",
    examples: ["n = 2\nwhile n <= 10:\n    print(n)\n    n = n + 2", "for i in range(5):\n    print((i + 1) * 2)"],
    check: { output: ["2", "4", "6", "8", "10"], contains: "\\b(for|while)\\b" }
  },
  test: [
    {
      type: "choice",
      q: ["Quali numeri produce range(2, 5)?", "Which numbers does range(2, 5) produce?"],
      code: "for i in range(2, 5):\n    print(i)",
      options: [
        { t: ["2, 3, 4", "2, 3, 4"], right: true, why: ["Parte da 2 e si ferma prima del 5.", "It starts at 2 and stops before 5."] },
        { t: ["2, 3, 4, 5", "2, 3, 4, 5"], right: false, why: ["range si ferma prima dell'ultimo numero scritto: il 5 non c'è.", "range stops before the last written number: 5 is not included."] },
        { t: ["0, 1, 2, 3, 4", "0, 1, 2, 3, 4"], right: false, why: ["Con due numeri la serie parte dal primo, cioè da 2, non da 0.", "With two numbers the series starts at the first one, that is 2, not 0."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi un programma che usa un ciclo per mostrare i numeri 5, 4, 3, uno per riga.", "Write a program that uses a loop to show the numbers 5, 4, 3, one per line."],
      solution: "n = 5\nwhile n >= 3:\n    print(n)\n    n = n - 1",
      check: { output: ["5", "4", "3"], contains: "\\b(for|while)\\b" }
    },
    {
      type: "choice",
      q: ["Cosa mostra questo programma?", "What does this program show?"],
      code: "n = 1\nwhile n <= 4:\n    n = n + 1\n    print(n)",
      options: [
        { t: ["2, 3, 4, 5", "2, 3, 4, 5"], right: true, why: ["A ogni giro n aumenta prima di essere mostrato: da 1 diventa 2 e mostra 2, poi 3, 4, 5. Con n = 5 la condizione è falsa.", "On each round n grows before being shown: from 1 it becomes 2 and shows 2, then 3, 4, 5. With n = 5 the condition is false."] },
        { t: ["1, 2, 3, 4", "1, 2, 3, 4"], right: false, why: ["Il print sta dopo l'aumento, quindi il primo numero mostrato è 2, non 1.", "The print comes after the increase, so the first number shown is 2, not 1."] },
        { t: ["2, 3, 4", "2, 3, 4"], right: false, why: ["Quando n vale 4 la condizione 4 <= 4 è ancora vera: n diventa 5 e viene mostrato anche il 5.", "When n is 4 the condition 4 <= 4 is still true: n becomes 5 and 5 is shown too."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi un programma che usa un ciclo per sommare 2 + 4 + 6 e mostra il totale.", "Write a program that uses a loop to add 2 + 4 + 6 and shows the total."],
      solution: "totale = 0\nn = 2\nwhile n <= 6:\n    totale = totale + n\n    n = n + 2\nprint(totale)",
      check: { output: ["12"], contains: "(?=[\\s\\S]*\\b(for|while)\\b)(?=[\\s\\S]*(\\+|\\+=))" }
    },
    {
      type: "choice",
      q: ["Qual è il problema di questo programma?", "What is the problem with this program?"],
      code: "n = 1\nwhile n <= 3:\n    print(n)",
      options: [
        { t: ["n non cambia mai: il ciclo non si ferma", "n never changes: the loop never stops"], right: true, why: ["Manca una riga che faccia crescere n, quindi n <= 3 resta sempre vero: ciclo infinito.", "A line that makes n grow is missing, so n <= 3 stays true forever: infinite loop."] },
        { t: ["Manca range", "range is missing"], right: false, why: ["while non usa range: il problema è che n non cambia mai.", "while does not use range: the problem is that n never changes."] },
        { t: ["Il print deve stare fuori dal ciclo", "The print must be outside the loop"], right: false, why: ["Il print dentro va bene: manca solo la riga che aggiorna n.", "The print inside is fine: only the line that updates n is missing."] }
      ]
    }
  ]
},
{
  n: 7,
  title: ["Liste: più valori con un solo nome", "Lists: several values under one name"],
  objective: ["Tenere più valori in ordine con un solo nome, leggerli, cambiarli e aggiungerne.", "Keep several values in order under one name, read them, change them and add more."],
  guide: [
    ["Una lista tiene più valori in ordine, con un solo nome.", "A list keeps several values in order, under one name."],
    ["Ogni valore ha una posizione numerata, l'indice, che parte da 0.", "Each value has a numbered position, the index, which starts at 0."],
    ["Con append aggiungi un valore alla fine della lista.", "With append you add a value at the end of the list."],
    ["Con for puoi scorrere tutti i valori della lista, uno alla volta.", "With for you can go through all the values in the list, one at a time."]
  ],
  topics: [
    {
      name: ["Creare una lista e l'indice che parte da 0", "Creating a list and the index that starts at 0"],
      explain: [
        ["Una lista è un insieme ordinato di valori salvati nella memoria con un solo nome. Ogni valore dentro la lista si chiama elemento. Gli elementi si scrivono tra parentesi quadre, separati da virgole.", "A list is an ordered set of values saved in memory under one name. Each value inside the list is called an element. Elements are written between square brackets, separated by commas."],
        ["Ogni elemento ha una posizione numerata chiamata indice. L'indice parte da 0: il primo elemento ha indice 0, il secondo ha indice 1, il terzo ha indice 2. Per leggere un elemento scrivi il nome della lista e poi l'indice tra parentesi quadre.", "Each element has a numbered position called the index. The index starts at 0: the first element has index 0, the second has index 1, the third has index 2. To read an element you write the list name and then the index between square brackets."]
      ],
      code: "numeri = [10, 20, 30]\nprint(numeri[1])",
      sim: ["La lista numeri contiene 10 all'indice 0, 20 all'indice 1 e 30 all'indice 2. numeri[1] cerca l'elemento all'indice 1, cioè 20, e print lo mostra.", "The list numeri holds 10 at index 0, 20 at index 1 and 30 at index 2. numeri[1] looks up the element at index 1, that is 20, and print shows it."],
      simCode: "numeri = [10, 20, 30]\nprint(numeri[1])",
      practice: {
        q: ["Nella lista frutti = [\"mela\", \"pera\", \"uva\"], qual è l'indice di \"mela\"?", "In the list frutti = [\"mela\", \"pera\", \"uva\"], what is the index of \"mela\"?"],
        options: [["0", "0"], ["1", "1"], ["3", "3"]],
        correct: 0,
        why: ["L'indice parte da 0, quindi il primo elemento, \"mela\", ha indice 0.", "The index starts at 0, so the first element, \"mela\", has index 0."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "colori = [\"rosso\", \"verde\", \"blu\"]\nprint(colori[2])",
        options: [
          { t: ["blu", "blu"], right: true, why: ["Gli indici sono: rosso 0, verde 1, blu 2. colori[2] è \"blu\".", "The indexes are: rosso 0, verde 1, blu 2. colori[2] is \"blu\"."] },
          { t: ["verde", "verde"], right: false, why: ["\"verde\" è il secondo elemento, con indice 1. L'indice 2 è il terzo elemento.", "\"verde\" is the second element, with index 1. Index 2 is the third element."] },
          { t: ["rosso", "rosso"], right: false, why: ["\"rosso\" è il primo elemento, con indice 0, non 2.", "\"rosso\" is the first element, with index 0, not 2."] }
        ],
        hint: ["Numera gli elementi partendo da 0: 0, 1, 2.", "Number the elements starting from 0: 0, 1, 2."]
      },
      compose: {
        q: ["Componi la riga che crea la lista numeri con gli elementi 10, 20, 30.", "Build the line that creates the list numeri with the elements 10, 20, 30."],
        pieces: ["(10, 20, 30)", "numeri", "=", "{10, 20, 30}", "[10, 20, 30]"],
        correct: ["numeri", "=", "[10, 20, 30]"],
        why: ["Una lista si scrive con le parentesi quadre: numeri = [10, 20, 30] collega il nome numeri alla lista.", "A list is written with square brackets: numeri = [10, 20, 30] connects the name numeri to the list."],
        solution: "numeri = [10, 20, 30]"
      },
      write: {
        q: ["Crea una lista chiamata colori con tre colori a tua scelta, scritti come testo. Poi mostra la riga \"Primo:\" e sotto il primo colore usando l'indice 0.", "Create a list called colori with three colours of your choice, written as text. Then show the line \"Primo:\" and below it the first colour using index 0."],
        hint: ["colori = [\"...\", \"...\", \"...\"] poi print(\"Primo:\") e print(colori[0]). I colori li scegli tu.", "colori = [\"...\", \"...\", \"...\"] then print(\"Primo:\") and print(colori[0]). You choose the colours."],
        solution: "colori = [\"rosso\", \"verde\", \"blu\"]\nprint(\"Primo:\")\nprint(colori[0])",
        examples: ["colori = [\"giallo\", \"nero\", \"bianco\"]\nprint(\"Primo:\")\nprint(colori[0])", "colori = ['rosa', 'viola', 'grigio']\nprint(\"Primo:\")\nprint(colori[0])"],
        check: { outputContains: ["Primo:"], contains: "(?=[\\s\\S]*colori\\s*=\\s*\\[)(?=[\\s\\S]*colori\\s*\\[\\s*0\\s*\\])" }
      }
    },
    {
      name: ["Cambiare un elemento e contare con len", "Changing an element and counting with len"],
      explain: [
        ["Con l'indice puoi anche cambiare un elemento: numeri[0] = 99 sostituisce solo l'elemento all'indice 0, gli altri restano uguali. A sinistra dell'uguale metti la posizione da cambiare, a destra il nuovo valore.", "With the index you can also change an element: numeri[0] = 99 replaces only the element at index 0, the others stay the same. On the left of the equals sign you put the position to change, on the right the new value."],
        ["La parola len conta quanti elementi ci sono in una lista: len(numeri) dà il numero di elementi. Attenzione: se la lista ha 3 elementi, gli indici validi sono 0, 1, 2. L'ultimo indice è sempre uno in meno del numero di elementi, perché si parte da 0. Un indice che non esiste dà errore.", "The word len counts how many elements are in a list: len(numeri) gives the number of elements. Careful: if the list has 3 elements, the valid indexes are 0, 1, 2. The last index is always one less than the number of elements, because counting starts at 0. An index that does not exist gives an error."]
      ],
      code: "voti = [7, 8, 9]\nvoti[1] = 10\nprint(voti)\nprint(len(voti))",
      sim: ["voti parte come [7, 8, 9]. voti[1] = 10 sostituisce l'elemento all'indice 1: la lista diventa [7, 10, 9] e viene mostrata. len(voti) conta 3 elementi e viene mostrato 3.", "voti starts as [7, 8, 9]. voti[1] = 10 replaces the element at index 1: the list becomes [7, 10, 9] and is shown. len(voti) counts 3 elements and 3 is shown."],
      simCode: "voti = [7, 8, 9]\nvoti[1] = 10\nprint(voti)\nprint(len(voti))",
      practice: {
        q: ["Se nomi = [\"Anna\", \"Luca\"], quanto vale len(nomi)?", "If nomi = [\"Anna\", \"Luca\"], what is len(nomi)?"],
        options: [["2", "2"], ["1", "1"], ["0", "0"]],
        correct: 0,
        why: ["len conta gli elementi: nella lista ce ne sono due, \"Anna\" e \"Luca\".", "len counts the elements: there are two in the list, \"Anna\" and \"Luca\"."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "numeri = [4, 6, 8]\nnumeri[0] = 5\nprint(numeri)",
        options: [
          { t: ["[5, 6, 8]", "[5, 6, 8]"], right: true, why: ["numeri[0] = 5 sostituisce solo il primo elemento: 4 diventa 5, gli altri restano.", "numeri[0] = 5 replaces only the first element: 4 becomes 5, the others stay."] },
          { t: ["[4, 6, 8]", "[4, 6, 8]"], right: false, why: ["La riga numeri[0] = 5 cambia davvero il primo elemento: la lista non resta uguale.", "The line numeri[0] = 5 really changes the first element: the list does not stay the same."] },
          { t: ["[5]", "[5]"], right: false, why: ["Cambiare un elemento non cancella gli altri: la lista ha ancora tre elementi.", "Changing one element does not delete the others: the list still has three elements."] }
        ],
        hint: ["Solo la posizione indicata dall'indice viene sostituita.", "Only the position shown by the index is replaced."]
      },
      compose: {
        q: ["Componi la riga che cambia il primo elemento di voti in 9.", "Build the line that changes the first element of voti to 9."],
        pieces: ["voti(0)", "=", "voti.append(9)", "9", "voti[0]"],
        correct: ["voti[0]", "=", "9"],
        why: ["voti[0] = 9 significa: nella lista voti, alla posizione 0, metti il valore 9 al posto di quello vecchio.", "voti[0] = 9 means: in the list voti, at position 0, put the value 9 instead of the old one."],
        solution: "voti[0] = 9"
      },
      write: {
        q: ["Crea la lista numeri = [4, 6, 8]. Cambia il secondo elemento in 7 usando il suo indice, poi mostra tutta la lista.", "Create the list numeri = [4, 6, 8]. Change the second element to 7 using its index, then show the whole list."],
        hint: ["Il secondo elemento ha indice 1: numeri[1] = 7, poi print(numeri).", "The second element has index 1: numeri[1] = 7, then print(numeri)."],
        solution: "numeri = [4, 6, 8]\nnumeri[1] = 7\nprint(numeri)",
        examples: ["numeri = [4, 6, 8]\nnumeri[ 1 ] = 7\nprint(numeri)", "numeri = [4, 6, 8]\nnuovo = 7\nnumeri[1] = nuovo\nprint(numeri)"],
        check: { env: { numeri: [4, 7, 8] }, output: ["[4, 7, 8]"], contains: "numeri\\s*\\[\\s*1\\s*\\]\\s*=" }
      }
    },
    {
      name: ["Aggiungere con append e scorrere con for", "Adding with append and going through with for"],
      explain: [
        ["La parola append significa «aggiungi alla fine». Si scrive dopo il nome della lista, con un punto in mezzo: spesa.append(\"uova\") aggiunge \"uova\" come nuovo ultimo elemento. Il punto collega l'azione append alla lista su cui deve lavorare.", "The word append means \"add at the end\". It is written after the list name, with a dot in between: spesa.append(\"uova\") adds \"uova\" as the new last element. The dot connects the append action to the list it must work on."],
        ["Con for puoi scorrere una lista: for articolo in spesa ripete le righe rientrate una volta per ogni elemento, in ordine. A ogni giro la variabile articolo vale l'elemento di quel giro.", "With for you can go through a list: for articolo in spesa repeats the indented lines once for each element, in order. On each round the variable articolo holds that round's element."]
      ],
      code: "spesa = [\"pane\", \"latte\"]\nspesa.append(\"uova\")\nfor articolo in spesa:\n    print(articolo)",
      sim: ["spesa parte con \"pane\" e \"latte\". append aggiunge \"uova\" alla fine: ora gli elementi sono tre. Il ciclo for li scorre in ordine e mostra pane, latte, uova.", "spesa starts with \"pane\" and \"latte\". append adds \"uova\" at the end: now there are three elements. The for loop goes through them in order and shows pane, latte, uova."],
      simCode: "spesa = [\"pane\", \"latte\"]\nspesa.append(\"uova\")\nfor articolo in spesa:\n    print(articolo)",
      practice: {
        q: ["Dove mette il nuovo elemento append?", "Where does append put the new element?"],
        options: [["Alla fine della lista", "At the end of the list"], ["All'inizio della lista", "At the start of the list"], ["Al posto del primo elemento", "In place of the first element"]],
        correct: 0,
        why: ["append aggiunge sempre in fondo: il nuovo elemento diventa l'ultimo e la lista si allunga di uno.", "append always adds at the end: the new element becomes the last one and the list grows by one."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "nomi = [\"Anna\"]\nnomi.append(\"Luca\")\nprint(len(nomi))",
        options: [
          { t: ["2", "2"], right: true, why: ["La lista parte con un elemento, append ne aggiunge un secondo: len conta 2.", "The list starts with one element, append adds a second one: len counts 2."] },
          { t: ["1", "1"], right: false, why: ["append allunga la lista: dopo l'aggiunta gli elementi sono due, non uno.", "append makes the list longer: after adding, there are two elements, not one."] },
          { t: ["Anna", "Anna"], right: false, why: ["len dà un numero, il conteggio degli elementi, non un elemento della lista.", "len gives a number, the count of elements, not an element of the list."] }
        ],
        hint: ["Prima conta gli elementi dopo append, poi pensa a cosa dà len.", "First count the elements after append, then think about what len gives."]
      },
      compose: {
        q: ["Componi la riga che aggiunge \"uova\" alla fine della lista spesa.", "Build the line that adds \"uova\" at the end of the list spesa."],
        pieces: ["\"uova\"", "spesa[0] =", "spesa.append(", ")"],
        correct: ["spesa.append(", "\"uova\"", ")"],
        why: ["spesa.append(\"uova\") significa: alla lista spesa, aggiungi alla fine il valore \"uova\".", "spesa.append(\"uova\") means: to the list spesa, add the value \"uova\" at the end."],
        solution: "spesa.append(\"uova\")"
      },
      write: {
        q: ["Crea una lista vuota chiamata nomi. Aggiungi due nomi a tua scelta con append, uno alla volta, poi mostra tutta la lista.", "Create an empty list called nomi. Add two names of your choice with append, one at a time, then show the whole list."],
        hint: ["Una lista vuota si scrive con le quadre vuote: nomi = []. Poi nomi.append(\"...\") due volte e print(nomi).", "An empty list is written with empty brackets: nomi = []. Then nomi.append(\"...\") twice and print(nomi)."],
        solution: "nomi = []\nnomi.append(\"Anna\")\nnomi.append(\"Luca\")\nprint(nomi)",
        examples: ["nomi = []\nnomi.append(\"Sara\")\nnomi.append(\"Marco\")\nprint(nomi)", "nomi = []\nprimo = \"Elena\"\nnomi.append(primo)\nnomi.append(\"Paolo\")\nprint(nomi)"],
        check: { outputContains: ["["], contains: "(?=[\\s\\S]*nomi\\s*=\\s*\\[\\s*\\])(?=[\\s\\S]*nomi\\.append\\s*\\()" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea la lista voti = [6, 7, 8]. Aggiungi il voto 9 con append. Con un ciclo for mostra ogni voto, uno per riga. Alla fine mostra quanti voti ci sono usando len.", "Mini-project: create the list voti = [6, 7, 8]. Add the grade 9 with append. With a for loop show each grade, one per line. At the end show how many grades there are using len."],
    hint: ["Quattro passi: crea la lista, voti.append(9), for voto in voti: con print(voto) dentro, e print(len(voti)) fuori dal ciclo.", "Four steps: create the list, voti.append(9), for voto in voti: with print(voto) inside, and print(len(voti)) outside the loop."],
    solution: "voti = [6, 7, 8]\nvoti.append(9)\nfor voto in voti:\n    print(voto)\nprint(len(voti))",
    examples: ["voti = [6, 7, 8]\nvoti.append(9)\nfor v in voti:\n    print(v)\nquanti = len(voti)\nprint(quanti)", "voti = [6, 7, 8]\nnuovo = 9\nvoti.append(nuovo)\nfor voto in voti:\n    print(voto)\nprint(len(voti))"],
    check: { output: ["6", "7", "8", "9", "4"], contains: "(?=[\\s\\S]*\\.append\\s*\\()(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*\\blen\\s*\\()" }
  },
  test: [
    {
      type: "choice",
      q: ["Cosa mostra questo programma?", "What does this program show?"],
      code: "lettere = [\"a\", \"b\", \"c\"]\nprint(lettere[0])",
      options: [
        { t: ["a", "a"], right: true, why: ["L'indice 0 è il primo elemento: \"a\".", "Index 0 is the first element: \"a\"."] },
        { t: ["b", "b"], right: false, why: ["\"b\" è il secondo elemento, con indice 1.", "\"b\" is the second element, with index 1."] },
        { t: ["c", "c"], right: false, why: ["\"c\" è il terzo elemento, con indice 2.", "\"c\" is the third element, with index 2."] }
      ]
    },
    {
      type: "write",
      q: ["Crea la lista frutti = [\"mela\", \"pera\"]. Aggiungi \"uva\" con append, poi mostra il secondo elemento della lista.", "Create the list frutti = [\"mela\", \"pera\"]. Add \"uva\" with append, then show the second element of the list."],
      solution: "frutti = [\"mela\", \"pera\"]\nfrutti.append(\"uva\")\nprint(frutti[1])",
      check: { env: { frutti: ["mela", "pera", "uva"] }, output: ["pera"], contains: "frutti\\.append\\s*\\(" }
    },
    {
      type: "choice",
      q: ["Cosa mostra questo programma?", "What does this program show?"],
      code: "numeri = [1, 2]\nnumeri.append(3)\nnumeri.append(4)\nprint(len(numeri))",
      options: [
        { t: ["4", "4"], right: true, why: ["La lista parte con 2 elementi e append ne aggiunge due: in tutto 4.", "The list starts with 2 elements and append adds two more: 4 in all."] },
        { t: ["2", "2"], right: false, why: ["Ogni append allunga la lista di uno: da 2 si passa a 4 elementi.", "Each append makes the list one longer: from 2 it goes to 4 elements."] },
        { t: ["[1, 2, 3, 4]", "[1, 2, 3, 4]"], right: false, why: ["print(len(numeri)) mostra il conteggio, non la lista intera.", "print(len(numeri)) shows the count, not the whole list."] }
      ]
    },
    {
      type: "write",
      q: ["Crea la lista numeri = [3, 5, 7]. Con un ciclo for somma tutti gli elementi e mostra il totale.", "Create the list numeri = [3, 5, 7]. With a for loop add all the elements and show the total."],
      solution: "numeri = [3, 5, 7]\ntotale = 0\nfor numero in numeri:\n    totale = totale + numero\nprint(totale)",
      check: { output: ["15"], contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*numeri" }
    },
    {
      type: "choice",
      q: ["Qual è il problema di questo programma?", "What is the problem with this program?"],
      code: "colori = [\"rosso\", \"verde\", \"blu\"]\nprint(colori[3])",
      options: [
        { t: ["L'indice 3 non esiste: gli indici sono 0, 1, 2", "Index 3 does not exist: the indexes are 0, 1, 2"], right: true, why: ["Con 3 elementi gli indici validi sono 0, 1, 2. colori[3] chiede un quarto elemento che non c'è: errore.", "With 3 elements the valid indexes are 0, 1, 2. colori[3] asks for a fourth element that is not there: error."] },
        { t: ["Manca append", "append is missing"], right: false, why: ["append serve per aggiungere elementi: qui il problema è l'indice 3, che non esiste.", "append is for adding elements: here the problem is index 3, which does not exist."] },
        { t: ["Le virgolette sono sbagliate", "The quotes are wrong"], right: false, why: ["Le virgolette vanno bene: è l'indice 3 a non esistere in una lista di 3 elementi.", "The quotes are fine: it is index 3 that does not exist in a list of 3 elements."] }
      ]
    }
  ]
},
{
  n: 8,
  title: ["Funzioni: dare un nome a un gruppo di istruzioni", "Functions: giving a name to a group of instructions"],
  objective: ["Raggruppare istruzioni con un nome, richiamarle quando servono e farle lavorare su valori diversi.", "Group instructions under a name, call them when needed and make them work on different values."],
  guide: [
    ["Una funzione è un gruppo di istruzioni con un nome: la definisci una volta e la richiami quando serve.", "A function is a group of instructions with a name: you define it once and call it when needed."],
    ["Definire una funzione non la esegue: si esegue solo quando la chiami.", "Defining a function does not run it: it runs only when you call it."],
    ["Con un parametro la funzione riceve un valore e può lavorare su valori diversi.", "With a parameter the function receives a value and can work on different values."],
    ["Con return la funzione restituisce un risultato da salvare o usare in un calcolo.", "With return the function gives back a result to save or use in a calculation."]
  ],
  topics: [
    {
      name: ["Definire una funzione e chiamarla", "Defining a function and calling it"],
      explain: [
        ["Una funzione è un gruppo di istruzioni a cui dai un nome, per poterle eseguire quando vuoi senza riscriverle. La parola def significa «definisci»: dopo def scrivi il nome della funzione, le parentesi tonde e i due punti. Le righe rientrate sotto sono le istruzioni della funzione.", "A function is a group of instructions that you give a name to, so you can run them whenever you want without rewriting them. The word def means \"define\": after def you write the function name, the round brackets and the colon. The indented lines below are the function's instructions."],
        ["Definire la funzione non la esegue: il computer la registra e va avanti. La funzione si esegue solo quando la chiami, scrivendo il suo nome seguito dalle parentesi tonde. Puoi chiamarla quante volte vuoi.", "Defining the function does not run it: the computer registers it and moves on. The function runs only when you call it, by writing its name followed by round brackets. You can call it as many times as you want."]
      ],
      code: "def saluta():\n    print(\"Ciao\")\n\nsaluta()\nsaluta()",
      sim: ["La riga def registra la funzione saluta senza eseguirla. La prima chiamata saluta() esegue il print e mostra Ciao. La seconda chiamata lo esegue di nuovo: Ciao viene mostrato due volte.", "The def line registers the function saluta without running it. The first call saluta() runs the print and shows Ciao. The second call runs it again: Ciao is shown twice."],
      simCode: "def saluta():\n    print(\"Ciao\")\n\nsaluta()\nsaluta()",
      practice: {
        q: ["Quando viene eseguito il print dentro una funzione?", "When is the print inside a function run?"],
        options: [["Solo quando la funzione viene chiamata", "Only when the function is called"], ["Subito, alla riga def", "Right away, at the def line"], ["Mai: le funzioni non si eseguono", "Never: functions do not run"]],
        correct: 0,
        why: ["La riga def registra la funzione senza eseguirla. Le sue istruzioni partono solo alla chiamata, con nome e parentesi.", "The def line registers the function without running it. Its instructions start only at the call, with name and brackets."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "def saluta():\n    print(\"Ciao\")\n\nprint(\"Inizio\")",
        options: [
          { t: ["Solo Inizio", "Only Inizio"], right: true, why: ["La funzione saluta è definita ma mai chiamata, quindi il suo print non parte. Viene mostrato solo Inizio.", "The function saluta is defined but never called, so its print never runs. Only Inizio is shown."] },
          { t: ["Ciao e poi Inizio", "Ciao and then Inizio"], right: false, why: ["Definire non esegue: senza la chiamata saluta() il Ciao non viene mostrato.", "Defining does not run: without the call saluta() the Ciao is not shown."] },
          { t: ["Niente", "Nothing"], right: false, why: ["La riga print(\"Inizio\") sta fuori dalla funzione e viene eseguita normalmente.", "The line print(\"Inizio\") is outside the function and runs normally."] }
        ],
        hint: ["Cerca nel programma una chiamata saluta(): se non c'è, la funzione non parte.", "Look in the program for a call saluta(): if there is none, the function never runs."]
      },
      compose: {
        q: ["Componi la prima riga che definisce la funzione saluta.", "Build the first line that defines the function saluta."],
        pieces: ["saluta()", "def", "saluta():", "print"],
        correct: ["def", "saluta():"],
        why: ["def saluta(): significa: definisci una funzione chiamata saluta. Le sue istruzioni vanno nelle righe rientrate sotto.", "def saluta(): means: define a function called saluta. Its instructions go in the indented lines below."],
        solution: "def saluta():"
      },
      write: {
        q: ["Definisci una funzione chiamata saluta che mostra la riga \"Saluto:\" e sotto un saluto a tua scelta. Poi chiamala una volta.", "Define a function called saluta that shows the line \"Saluto:\" and below it a greeting of your choice. Then call it once."],
        hint: ["def saluta(): con due print rientrati dentro, poi saluta() fuori dalla funzione, senza rientro. Il saluto lo scegli tu.", "def saluta(): with two indented prints inside, then saluta() outside the function, without indentation. You choose the greeting."],
        solution: "def saluta():\n    print(\"Saluto:\")\n    print(\"Ciao a tutti\")\n\nsaluta()",
        examples: ["def saluta():\n    print(\"Saluto:\")\n    print(\"Buongiorno\")\n\nsaluta()", "def saluta():\n    print('Saluto:')\n    print('Ehi')\n\nsaluta()"],
        check: { outputContains: ["Saluto:"], contains: "(?=[\\s\\S]*\\bdef\\s+saluta\\s*\\(\\s*\\))(?=[\\s\\S]*\\nsaluta\\s*\\(\\s*\\))" }
      }
    },
    {
      name: ["Passare un valore alla funzione: il parametro", "Passing a value to the function: the parameter"],
      explain: [
        ["Un parametro è un nome scritto tra le parentesi nella riga def: è il nome con cui la funzione riceve un valore quando viene chiamata. Dentro la funzione, il parametro si usa come una normale variabile.", "A parameter is a name written between the brackets in the def line: it is the name with which the function receives a value when it is called. Inside the function, the parameter is used like a normal variable."],
        ["Il valore concreto che passi nella chiamata si chiama argomento. Con chiamate diverse puoi passare argomenti diversi alla stessa funzione: il parametro riceve ogni volta il valore di quella chiamata.", "The concrete value you pass in the call is called an argument. With different calls you can pass different arguments to the same function: each time the parameter receives that call's value."]
      ],
      code: "def saluta(nome):\n    print(\"Ciao\")\n    print(nome)\n\nsaluta(\"Anna\")\nsaluta(\"Luca\")",
      sim: ["Prima chiamata: il parametro nome riceve \"Anna\", la funzione mostra Ciao e Anna. Seconda chiamata: nome riceve \"Luca\", la funzione mostra Ciao e Luca. Stessa funzione, valori diversi.", "First call: the parameter nome receives \"Anna\", the function shows Ciao and Anna. Second call: nome receives \"Luca\", the function shows Ciao and Luca. Same function, different values."],
      simCode: "def saluta(nome):\n    print(\"Ciao\")\n    print(nome)\n\nsaluta(\"Anna\")\nsaluta(\"Luca\")",
      practice: {
        q: ["In def saluta(nome): e nella chiamata saluta(\"Anna\"), cos'è nome?", "In def saluta(nome): and in the call saluta(\"Anna\"), what is nome?"],
        options: [["Il parametro: il nome che riceve il valore", "The parameter: the name that receives the value"], ["L'argomento: il valore concreto passato", "The argument: the concrete value passed"], ["Una parola chiave di Python", "A Python keyword"]],
        correct: 0,
        why: ["nome è il parametro, scritto nella def. L'argomento è \"Anna\", il valore concreto passato nella chiamata.", "nome is the parameter, written in the def. The argument is \"Anna\", the concrete value passed in the call."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "def mostra(numero):\n    print(numero + 1)\n\nmostra(4)",
        options: [
          { t: ["5", "5"], right: true, why: ["Il parametro numero riceve 4, dentro la funzione numero + 1 vale 5 e viene mostrato 5.", "The parameter numero receives 4, inside the function numero + 1 is 5 and 5 is shown."] },
          { t: ["4", "4"], right: false, why: ["La funzione mostra numero + 1, non numero: con numero = 4 il risultato è 5.", "The function shows numero + 1, not numero: with numero = 4 the result is 5."] },
          { t: ["numero + 1", "numero + 1"], right: false, why: ["Senza virgolette, numero è un nome da cercare nella memoria: il computer calcola il risultato e mostra 5.", "Without quotes, numero is a name to look up in memory: the computer calculates the result and shows 5."] }
        ],
        hint: ["Sostituisci numero con il valore passato nella chiamata, poi calcola.", "Replace numero with the value passed in the call, then calculate."]
      },
      compose: {
        q: ["Componi la prima riga che definisce la funzione saluta con il parametro nome.", "Build the first line that defines the function saluta with the parameter nome."],
        pieces: ["saluta(\"Anna\"):", "def", "nome", "saluta(nome):"],
        correct: ["def", "saluta(nome):"],
        why: ["def saluta(nome): definisce la funzione saluta dichiarando che riceverà un valore, chiamato nome dentro la funzione.", "def saluta(nome): defines the function saluta declaring that it will receive a value, called nome inside the function."],
        solution: "def saluta(nome):"
      },
      write: {
        q: ["Definisci una funzione chiamata raddoppia con un parametro numero, che mostra il doppio del numero. Poi chiamala con l'argomento 6.", "Define a function called raddoppia with a parameter numero, that shows double the number. Then call it with the argument 6."],
        hint: ["def raddoppia(numero): con print(numero * 2) rientrato dentro, poi raddoppia(6) fuori.", "def raddoppia(numero): with print(numero * 2) indented inside, then raddoppia(6) outside."],
        solution: "def raddoppia(numero):\n    print(numero * 2)\n\nraddoppia(6)",
        examples: ["def raddoppia(numero):\n    print(numero + numero)\n\nraddoppia(6)", "def raddoppia(n):\n    doppio = n * 2\n    print(doppio)\n\nraddoppia(6)"],
        check: { output: ["12"], contains: "\\bdef\\s+raddoppia\\s*\\(\\s*\\w+\\s*\\)" }
      }
    },
    {
      name: ["Restituire un risultato: return", "Giving back a result: return"],
      explain: [
        ["La parola return significa «restituisci»: consegna un valore a chi ha chiamato la funzione e chiude subito la funzione. Il valore restituito si può salvare in una variabile o usare in un calcolo.", "The word return means \"give back\": it hands a value to whoever called the function and closes the function right away. The returned value can be saved in a variable or used in a calculation."],
        ["print e return fanno cose diverse: print mostra un valore sullo schermo e basta; return consegna il valore al programma, che può continuare a usarlo. Se vuoi riutilizzare il risultato di una funzione, serve return.", "print and return do different things: print shows a value on the screen and that is all; return hands the value to the program, which can keep using it. If you want to reuse a function's result, you need return."]
      ],
      code: "def somma(a, b):\n    return a + b\n\nrisultato = somma(3, 4)\nprint(risultato)",
      sim: ["La chiamata somma(3, 4) fa ricevere ad a il valore 3 e a b il valore 4. return a + b restituisce 7, che viene salvato in risultato. print(risultato) mostra 7.", "The call somma(3, 4) makes a receive 3 and b receive 4. return a + b gives back 7, which is saved in risultato. print(risultato) shows 7."],
      simCode: "def somma(a, b):\n    return a + b\n\nrisultato = somma(3, 4)\nprint(risultato)",
      practice: {
        q: ["Qual è la differenza tra print e return dentro una funzione?", "What is the difference between print and return inside a function?"],
        options: [["print mostra sullo schermo, return consegna il valore al programma", "print shows on the screen, return hands the value to the program"], ["Sono la stessa cosa con nomi diversi", "They are the same thing with different names"], ["return mostra sullo schermo, print consegna il valore", "return shows on the screen, print hands over the value"]],
        correct: 0,
        why: ["print fa vedere un valore e finisce lì. return consegna il valore a chi ha chiamato la funzione, così il programma può salvarlo o usarlo in un calcolo.", "print shows a value and ends there. return hands the value to whoever called the function, so the program can save it or use it in a calculation."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "def triplica(numero):\n    return numero * 3\n\nrisultato = triplica(2) + 1\nprint(risultato)",
        options: [
          { t: ["7", "7"], right: true, why: ["triplica(2) restituisce 6, poi 6 + 1 fa 7, salvato in risultato e mostrato.", "triplica(2) gives back 6, then 6 + 1 makes 7, saved in risultato and shown."] },
          { t: ["6", "6"], right: false, why: ["Al valore restituito, 6, viene aggiunto 1 prima di salvarlo: il totale è 7.", "1 is added to the returned value, 6, before saving it: the total is 7."] },
          { t: ["Niente: return non mostra niente", "Nothing: return shows nothing"], right: false, why: ["return da solo non mostra, ma qui il valore viene salvato e poi print(risultato) lo mostra: 7.", "return alone shows nothing, but here the value is saved and then print(risultato) shows it: 7."] }
        ],
        hint: ["Prima calcola cosa restituisce la chiamata, poi aggiungi 1.", "First calculate what the call gives back, then add 1."]
      },
      compose: {
        q: ["Componi la riga che restituisce la somma di a e b.", "Build the line that gives back the sum of a and b."],
        pieces: ["print", "a", "return", "+", "b"],
        correct: ["return", "a", "+", "b"],
        why: ["return a + b consegna il risultato della somma a chi ha chiamato la funzione, senza mostrarlo sullo schermo.", "return a + b hands the result of the sum to whoever called the function, without showing it on the screen."],
        solution: "return a + b"
      },
      write: {
        q: ["Definisci una funzione chiamata quadrato con un parametro numero, che restituisce numero moltiplicato per se stesso. Salva quadrato(5) in una variabile chiamata risultato e mostra risultato.", "Define a function called quadrato with a parameter numero, that gives back numero multiplied by itself. Save quadrato(5) in a variable called risultato and show risultato."],
        hint: ["Dentro la funzione: return numero * numero. Fuori: risultato = quadrato(5) e print(risultato).", "Inside the function: return numero * numero. Outside: risultato = quadrato(5) and print(risultato)."],
        solution: "def quadrato(numero):\n    return numero * numero\n\nrisultato = quadrato(5)\nprint(risultato)",
        examples: ["def quadrato(n):\n    return n * n\n\nrisultato = quadrato(5)\nprint(risultato)", "def quadrato(numero):\n    valore = numero * numero\n    return valore\n\nrisultato = quadrato(5)\nprint(risultato)"],
        check: { env: { risultato: 25 }, output: ["25"], contains: "(?=[\\s\\S]*\\bdef\\s+quadrato\\s*\\()(?=[\\s\\S]*\\breturn\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: definisci una funzione chiamata media con due parametri a e b, che restituisce la media dei due numeri, cioè la loro somma divisa per 2. Poi mostra il risultato di media(6, 8).", "Mini-project: define a function called media with two parameters a and b, that gives back the average of the two numbers, that is their sum divided by 2. Then show the result of media(6, 8)."],
    hint: ["Dentro: return (a + b) / 2. Le parentesi fanno calcolare prima la somma. Fuori: print(media(6, 8)).", "Inside: return (a + b) / 2. The brackets make the sum happen first. Outside: print(media(6, 8))."],
    solution: "def media(a, b):\n    return (a + b) / 2\n\nprint(media(6, 8))",
    examples: ["def media(a, b):\n    totale = a + b\n    return totale / 2\n\nrisultato = media(6, 8)\nprint(risultato)", "def media(primo, secondo):\n    return (primo + secondo) * 0.5\n\nprint(media(6, 8))"],
    check: { output: ["7.0"], contains: "(?=[\\s\\S]*\\bdef\\s+media\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\))(?=[\\s\\S]*\\breturn\\b[^\\n]*((?<![/])\\s*/\\s*2|\\*\\s*0\\.5))" }
  },
  test: [
    {
      type: "choice",
      q: ["In questo programma, cos'è \"Sara\"?", "In this program, what is \"Sara\"?"],
      code: "def saluta(nome):\n    print(nome)\n\nsaluta(\"Sara\")",
      options: [
        { t: ["L'argomento passato nella chiamata", "The argument passed in the call"], right: true, why: ["\"Sara\" è il valore concreto passato nella chiamata: è l'argomento, e il parametro nome lo riceve.", "\"Sara\" is the concrete value passed in the call: it is the argument, and the parameter nome receives it."] },
        { t: ["Il parametro della funzione", "The function's parameter"], right: false, why: ["Il parametro è nome, scritto nella riga def. \"Sara\" è il valore passato, cioè l'argomento.", "The parameter is nome, written in the def line. \"Sara\" is the value passed, that is the argument."] },
        { t: ["Il nome della funzione", "The function's name"], right: false, why: ["Il nome della funzione è saluta. \"Sara\" è il valore passato nella chiamata.", "The function's name is saluta. \"Sara\" is the value passed in the call."] }
      ]
    },
    {
      type: "write",
      q: ["Definisci una funzione chiamata triplica con un parametro numero, che restituisce il triplo del numero. Poi mostra il risultato di triplica(4).", "Define a function called triplica with a parameter numero, that gives back three times the number. Then show the result of triplica(4)."],
      solution: "def triplica(numero):\n    return numero * 3\n\nprint(triplica(4))",
      check: { output: ["12"], contains: "(?=[\\s\\S]*\\bdef\\s+triplica\\s*\\()(?=[\\s\\S]*\\breturn\\b)" }
    },
    {
      type: "choice",
      q: ["Cosa mostra questo programma?", "What does this program show?"],
      code: "def mostra(numero):\n    print(numero * 2)\n\nmostra(3)\nmostra(10)",
      options: [
        { t: ["6 e poi 20", "6 and then 20"], right: true, why: ["Prima chiamata: numero vale 3, mostra 6. Seconda chiamata: numero vale 10, mostra 20.", "First call: numero is 3, shows 6. Second call: numero is 10, shows 20."] },
        { t: ["Solo 6", "Only 6"], right: false, why: ["La funzione viene chiamata due volte, con argomenti diversi: mostra sia 6 sia 20.", "The function is called twice, with different arguments: it shows both 6 and 20."] },
        { t: ["3 e poi 10", "3 and then 10"], right: false, why: ["La funzione mostra numero * 2, non numero: i risultati sono 6 e 20.", "The function shows numero * 2, not numero: the results are 6 and 20."] }
      ]
    },
    {
      type: "write",
      q: ["Definisci una funzione chiamata saluta con un parametro nome, che mostra la riga \"Ciao\" e sotto il nome ricevuto. Poi chiamala con l'argomento \"Anna\".", "Define a function called saluta with a parameter nome, that shows the line \"Ciao\" and below it the received name. Then call it with the argument \"Anna\"."],
      solution: "def saluta(nome):\n    print(\"Ciao\")\n    print(nome)\n\nsaluta(\"Anna\")",
      check: { output: ["Ciao", "Anna"], contains: "\\bdef\\s+saluta\\s*\\(\\s*\\w+\\s*\\)" }
    },
    {
      type: "choice",
      q: ["Qual è il problema di questo programma?", "What is the problem with this program?"],
      code: "saluta()\n\ndef saluta():\n    print(\"Ciao\")",
      options: [
        { t: ["La funzione viene chiamata prima di essere definita", "The function is called before it is defined"], right: true, why: ["Python esegue le righe in ordine: alla chiamata saluta() il nome saluta non esiste ancora nella memoria, perché la def viene dopo. Errore.", "Python runs the lines in order: at the call saluta() the name saluta does not exist in memory yet, because the def comes later. Error."] },
        { t: ["Manca il parametro", "The parameter is missing"], right: false, why: ["Una funzione può anche non avere parametri: il problema è l'ordine, la chiamata sta prima della definizione.", "A function can also have no parameters: the problem is the order, the call comes before the definition."] },
        { t: ["Il print deve stare fuori dalla funzione", "The print must be outside the function"], right: false, why: ["Il print dentro va bene: il problema è che la chiamata arriva prima che la funzione sia definita.", "The print inside is fine: the problem is that the call comes before the function is defined."] }
      ]
    }
  ]
},
{
  n: 9,
  title: ["Dizionari: valori con un'etichetta", "Dictionaries: values with a label"],
  objective: ["Salvare valori con un'etichetta per ritrovarli, cambiarli e aggiungerne di nuovi.", "Save values with a label so you can find them again, change them and add new ones."],
  guide: [
    ["Un dizionario salva valori ognuno con la sua etichetta, la chiave.", "A dictionary saves values each with its own label, the key."],
    ["Per leggere un valore usi la sua chiave, non una posizione numerata.", "To read a value you use its key, not a numbered position."],
    ["Con la stessa scrittura cambi un valore esistente o ne aggiungi uno nuovo.", "With the same writing you change an existing value or add a new one."],
    ["Con in controlli se una chiave è presente, con for scorri tutte le chiavi.", "With in you check whether a key is present, with for you go through all the keys."]
  ],
  topics: [
    {
      name: ["Creare un dizionario: chiave e valore", "Creating a dictionary: key and value"],
      explain: [
        ["Un dizionario è un insieme di valori salvati nella memoria, ognuno con la sua etichetta. L'etichetta si chiama chiave, il dato collegato alla chiave si chiama valore. A differenza della lista, qui non cerchi per posizione numerata: cerchi per chiave.", "A dictionary is a set of values saved in memory, each with its own label. The label is called the key, the data connected to the key is called the value. Unlike a list, here you do not search by numbered position: you search by key."],
        ["Un dizionario si scrive con le parentesi graffe. Ogni coppia si scrive chiave, due punti, valore, e le coppie sono separate da virgole. Le chiavi di testo vanno tra virgolette. Per leggere un valore scrivi il nome del dizionario e poi la chiave tra parentesi quadre.", "A dictionary is written with curly brackets. Each pair is written key, colon, value, and the pairs are separated by commas. Text keys go between quotes. To read a value you write the dictionary name and then the key between square brackets."]
      ],
      code: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nprint(persona[\"nome\"])",
      sim: ["Il dizionario persona collega la chiave \"nome\" al valore \"Anna\" e la chiave \"eta\" al valore 30. persona[\"nome\"] cerca la chiave \"nome\" e dà \"Anna\", che viene mostrato.", "The dictionary persona connects the key \"nome\" to the value \"Anna\" and the key \"eta\" to the value 30. persona[\"nome\"] looks up the key \"nome\" and gives \"Anna\", which is shown."],
      simCode: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nprint(persona[\"nome\"])",
      practice: {
        q: ["Nel dizionario {\"eta\": 30}, cos'è \"eta\"?", "In the dictionary {\"eta\": 30}, what is \"eta\"?"],
        options: [["La chiave: l'etichetta per ritrovare il valore", "The key: the label to find the value again"], ["Il valore salvato", "The saved value"], ["Il nome del dizionario", "The dictionary's name"]],
        correct: 0,
        why: ["\"eta\" sta prima dei due punti: è la chiave. Il valore collegato, dopo i due punti, è 30.", "\"eta\" comes before the colon: it is the key. The connected value, after the colon, is 30."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nprint(persona[\"eta\"])",
        options: [
          { t: ["30", "30"], right: true, why: ["La chiave \"eta\" è collegata al valore 30: persona[\"eta\"] dà 30.", "The key \"eta\" is connected to the value 30: persona[\"eta\"] gives 30."] },
          { t: ["Anna", "Anna"], right: false, why: ["\"Anna\" è il valore della chiave \"nome\", non della chiave \"eta\".", "\"Anna\" is the value of the key \"nome\", not of the key \"eta\"."] },
          { t: ["eta", "eta"], right: false, why: ["persona[\"eta\"] non mostra la chiave: cerca il valore collegato alla chiave, cioè 30.", "persona[\"eta\"] does not show the key: it looks up the value connected to the key, that is 30."] }
        ],
        hint: ["Cerca la chiave \"eta\" nel dizionario e guarda il valore dopo i due punti.", "Find the key \"eta\" in the dictionary and look at the value after the colon."]
      },
      compose: {
        q: ["Componi la riga che crea il dizionario persona con la chiave \"nome\" collegata al valore \"Anna\".", "Build the line that creates the dictionary persona with the key \"nome\" connected to the value \"Anna\"."],
        pieces: ["[\"nome\": \"Anna\"]", "persona", "=", "{\"nome\": \"Anna\"}"],
        correct: ["persona", "=", "{\"nome\": \"Anna\"}"],
        why: ["Un dizionario si scrive con le parentesi graffe: persona = {\"nome\": \"Anna\"} collega la chiave \"nome\" al valore \"Anna\".", "A dictionary is written with curly brackets: persona = {\"nome\": \"Anna\"} connects the key \"nome\" to the value \"Anna\"."],
        solution: "persona = {\"nome\": \"Anna\"}"
      },
      write: {
        q: ["Crea un dizionario chiamato animale con due chiavi: \"nome\" e \"eta\", con valori a tua scelta. Poi mostra la riga \"Nome:\" e sotto il valore della chiave \"nome\".", "Create a dictionary called animale with two keys: \"nome\" and \"eta\", with values of your choice. Then show the line \"Nome:\" and below it the value of the key \"nome\"."],
        hint: ["animale = {\"nome\": \"...\", \"eta\": ...} poi print(\"Nome:\") e print(animale[\"nome\"]). I valori li scegli tu.", "animale = {\"nome\": \"...\", \"eta\": ...} then print(\"Nome:\") and print(animale[\"nome\"]). You choose the values."],
        solution: "animale = {\"nome\": \"Fido\", \"eta\": 4}\nprint(\"Nome:\")\nprint(animale[\"nome\"])",
        examples: ["animale = {\"nome\": \"Micio\", \"eta\": 2}\nprint(\"Nome:\")\nprint(animale[\"nome\"])", "animale = {'nome': 'Luna', 'eta': 7}\nprint(\"Nome:\")\nprint(animale['nome'])"],
        check: { outputContains: ["Nome:"], dictKeys: { animale: ["nome", "eta"] }, outputDictValue: ["animale", "nome"], contains: "(?=[\\s\\S]*animale\\s*=\\s*\\{)(?=[\\s\\S]*animale\\s*\\[\\s*[\"']nome[\"']\\s*\\])" }
      }
    },
    {
      name: ["Cambiare un valore e aggiungerne uno nuovo", "Changing a value and adding a new one"],
      explain: [
        ["Per cambiare o aggiungere si usa la stessa scrittura: nome del dizionario, chiave tra parentesi quadre, uguale, nuovo valore. Se la chiave esiste già, il suo valore viene sostituito. Se la chiave è nuova, la coppia chiave-valore viene aggiunta al dizionario.", "To change or add you use the same writing: dictionary name, key between square brackets, equals sign, new value. If the key already exists, its value is replaced. If the key is new, the key-value pair is added to the dictionary."],
        ["Attenzione a leggere: se cerchi una chiave che non esiste nel dizionario, Python dà errore, perché non c'è nessun valore collegato a quella chiave. Nel prossimo argomento vedrai come controllare prima se la chiave c'è.", "Careful when reading: if you look up a key that does not exist in the dictionary, Python gives an error, because there is no value connected to that key. In the next topic you will see how to check first whether the key is there."]
      ],
      code: "persona = {\"nome\": \"Anna\", \"eta\": 30}\npersona[\"eta\"] = 31\npersona[\"citta\"] = \"Roma\"\nprint(persona)",
      sim: ["persona parte con \"nome\" e \"eta\". persona[\"eta\"] = 31 sostituisce il valore di \"eta\": da 30 diventa 31. persona[\"citta\"] = \"Roma\" aggiunge una chiave nuova. Alla fine il dizionario ha tre coppie e viene mostrato tutto.", "persona starts with \"nome\" and \"eta\". persona[\"eta\"] = 31 replaces the value of \"eta\": from 30 it becomes 31. persona[\"citta\"] = \"Roma\" adds a new key. At the end the dictionary has three pairs and is shown in full."],
      simCode: "persona = {\"nome\": \"Anna\", \"eta\": 30}\npersona[\"eta\"] = 31\npersona[\"citta\"] = \"Roma\"\nprint(persona)",
      practice: {
        q: ["Se persona = {\"nome\": \"Anna\"} e scrivi persona[\"eta\"] = 30, cosa succede?", "If persona = {\"nome\": \"Anna\"} and you write persona[\"eta\"] = 30, what happens?"],
        options: [["La chiave \"eta\" viene aggiunta con il valore 30", "The key \"eta\" is added with the value 30"], ["Errore: la chiave \"eta\" non esiste", "Error: the key \"eta\" does not exist"], ["Il valore di \"nome\" diventa 30", "The value of \"nome\" becomes 30"]],
        correct: 0,
        why: ["Con l'uguale, una chiave nuova viene aggiunta al dizionario. L'errore succede solo quando leggi una chiave che non esiste.", "With the equals sign, a new key is added to the dictionary. The error happens only when you read a key that does not exist."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "persona = {\"nome\": \"Anna\", \"eta\": 30}\npersona[\"eta\"] = 31\nprint(persona[\"eta\"])",
        options: [
          { t: ["31", "31"], right: true, why: ["La chiave \"eta\" esisteva già: il suo valore viene sostituito, da 30 a 31.", "The key \"eta\" already existed: its value is replaced, from 30 to 31."] },
          { t: ["30", "30"], right: false, why: ["persona[\"eta\"] = 31 cambia davvero il valore collegato alla chiave \"eta\".", "persona[\"eta\"] = 31 really changes the value connected to the key \"eta\"."] },
          { t: ["Anna", "Anna"], right: false, why: ["\"Anna\" è il valore della chiave \"nome\": qui viene mostrato il valore di \"eta\", cioè 31.", "\"Anna\" is the value of the key \"nome\": here the value of \"eta\" is shown, that is 31."] }
        ],
        hint: ["La chiave \"eta\" esiste già: pensa a cosa fa l'uguale in quel caso.", "The key \"eta\" already exists: think about what the equals sign does in that case."]
      },
      compose: {
        q: ["Componi la riga che cambia il valore della chiave \"eta\" di persona in 31.", "Build the line that changes the value of the key \"eta\" in persona to 31."],
        pieces: ["31", "persona[\"eta\"]", "persona.append(31)", "="],
        correct: ["persona[\"eta\"]", "=", "31"],
        why: ["persona[\"eta\"] = 31 significa: nel dizionario persona, alla chiave \"eta\", metti il valore 31 al posto di quello vecchio.", "persona[\"eta\"] = 31 means: in the dictionary persona, at the key \"eta\", put the value 31 instead of the old one."],
        solution: "persona[\"eta\"] = 31"
      },
      write: {
        q: ["Crea il dizionario libro = {\"titolo\": \"Storie\", \"pagine\": 100}. Aggiungi la chiave \"autore\" con il valore \"Anna\". Poi mostra il valore di \"autore\" e sotto il valore di \"pagine\".", "Create the dictionary libro = {\"titolo\": \"Storie\", \"pagine\": 100}. Add the key \"autore\" with the value \"Anna\". Then show the value of \"autore\" and below it the value of \"pagine\"."],
        hint: ["libro[\"autore\"] = \"Anna\" aggiunge la chiave nuova. Poi print(libro[\"autore\"]) e print(libro[\"pagine\"]).", "libro[\"autore\"] = \"Anna\" adds the new key. Then print(libro[\"autore\"]) and print(libro[\"pagine\"])."],
        solution: "libro = {\"titolo\": \"Storie\", \"pagine\": 100}\nlibro[\"autore\"] = \"Anna\"\nprint(libro[\"autore\"])\nprint(libro[\"pagine\"])",
        examples: ["libro = {'titolo': 'Storie', 'pagine': 100}\nlibro['autore'] = 'Anna'\nprint(libro['autore'])\nprint(libro['pagine'])", "libro = {\"titolo\": \"Storie\", \"pagine\": 100}\nautore = \"Anna\"\nlibro[\"autore\"] = autore\nprint(libro[\"autore\"])\nprint(libro[\"pagine\"])"],
        check: { env: { libro: { titolo: "Storie", pagine: 100, autore: "Anna" } }, output: ["Anna", "100"], contains: "libro\\s*\\[\\s*[\"']autore[\"']\\s*\\]\\s*=" }
      }
    },
    {
      name: ["Controllare una chiave e scorrere le chiavi", "Checking a key and going through the keys"],
      explain: [
        ["La parola in, usata con un dizionario, chiede se una chiave è presente: \"eta\" in persona è vero se la chiave \"eta\" esiste nel dizionario, falso altrimenti. Con if puoi controllare prima di leggere, così eviti l'errore della chiave mancante.", "The word in, used with a dictionary, asks whether a key is present: \"eta\" in persona is true if the key \"eta\" exists in the dictionary, false otherwise. With if you can check before reading, so you avoid the missing-key error."],
        ["Con for puoi scorrere le chiavi di un dizionario: for chiave in persona ripete le righe rientrate una volta per ogni chiave. A ogni giro, persona[chiave] dà il valore collegato alla chiave di quel giro.", "With for you can go through the keys of a dictionary: for chiave in persona repeats the indented lines once for each key. On each round, persona[chiave] gives the value connected to that round's key."]
      ],
      code: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nif \"eta\" in persona:\n    print(persona[\"eta\"])\nfor chiave in persona:\n    print(chiave)",
      sim: ["La chiave \"eta\" esiste, quindi la condizione è vera e viene mostrato 30. Poi il ciclo for scorre le chiavi in ordine e mostra nome e poi eta.", "The key \"eta\" exists, so the condition is true and 30 is shown. Then the for loop goes through the keys in order and shows nome and then eta."],
      simCode: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nif \"eta\" in persona:\n    print(persona[\"eta\"])\nfor chiave in persona:\n    print(chiave)",
      practice: {
        q: ["Cosa controlla \"nome\" in persona, se persona è un dizionario?", "What does \"nome\" in persona check, if persona is a dictionary?"],
        options: [["Se la chiave \"nome\" esiste nel dizionario", "Whether the key \"nome\" exists in the dictionary"], ["Se il valore \"nome\" esiste tra i valori", "Whether the value \"nome\" exists among the values"], ["Quante chiavi ci sono nel dizionario", "How many keys there are in the dictionary"]],
        correct: 0,
        why: ["Con un dizionario, in controlla le chiavi, non i valori: \"nome\" in persona è vero solo se esiste la chiave \"nome\".", "With a dictionary, in checks the keys, not the values: \"nome\" in persona is true only if the key \"nome\" exists."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nfor chiave in persona:\n    print(chiave)",
        options: [
          { t: ["nome e poi eta", "nome and then eta"], right: true, why: ["Il ciclo for su un dizionario scorre le chiavi: prima \"nome\", poi \"eta\".", "The for loop over a dictionary goes through the keys: first \"nome\", then \"eta\"."] },
          { t: ["Anna e poi 30", "Anna and then 30"], right: false, why: ["Anna e 30 sono i valori. Il ciclo dà le chiavi: per i valori servirebbe persona[chiave].", "Anna and 30 are the values. The loop gives the keys: for the values you would need persona[chiave]."] },
          { t: ["Solo nome", "Only nome"], right: false, why: ["Il ciclo fa un giro per ogni chiave: le chiavi sono due, \"nome\" e \"eta\".", "The loop makes one round for each key: there are two keys, \"nome\" and \"eta\"."] }
        ],
        hint: ["Chiediti cosa riceve la variabile chiave a ogni giro: chiavi o valori?", "Ask yourself what the variable chiave receives on each round: keys or values?"]
      },
      compose: {
        q: ["Componi la riga che controlla se la chiave \"eta\" esiste nel dizionario persona.", "Build the line that checks whether the key \"eta\" exists in the dictionary persona."],
        pieces: ["persona[\"eta\"]:", "if", "\"eta\"", "in", "persona:"],
        correct: ["if", "\"eta\"", "in", "persona:"],
        why: ["if \"eta\" in persona: significa: se la chiave \"eta\" esiste nel dizionario persona, esegui le righe rientrate.", "if \"eta\" in persona: means: if the key \"eta\" exists in the dictionary persona, run the indented lines."],
        solution: "if \"eta\" in persona:"
      },
      write: {
        q: ["Crea il dizionario persona = {\"nome\": \"Anna\", \"eta\": 30}. Se la chiave \"eta\" esiste nel dizionario, mostra il suo valore; altrimenti mostra \"Manca\".", "Create the dictionary persona = {\"nome\": \"Anna\", \"eta\": 30}. If the key \"eta\" exists in the dictionary, show its value; otherwise show \"Manca\"."],
        hint: ["if \"eta\" in persona: con print(persona[\"eta\"]) rientrato, poi else: con print(\"Manca\") rientrato.", "if \"eta\" in persona: with print(persona[\"eta\"]) indented, then else: with print(\"Manca\") indented."],
        solution: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nif \"eta\" in persona:\n    print(persona[\"eta\"])\nelse:\n    print(\"Manca\")",
        examples: ["persona = {'nome': 'Anna', 'eta': 30}\nif 'eta' in persona:\n    print(persona['eta'])\nelse:\n    print(\"Manca\")", "persona = {\"nome\": \"Anna\", \"eta\": 30}\nif \"eta\" in persona:\n    eta = persona[\"eta\"]\n    print(eta)\nelse:\n    print(\"Manca\")"],
        check: { output: ["30"], contains: "(?=[\\s\\S]*\\bif\\b[^\\n]*\\bin\\b[^\\n]*persona)(?=[\\s\\S]*\\belse\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea il dizionario studente = {\"nome\": \"Luca\", \"voto\": 8}. Aggiungi la chiave \"materia\" con il valore \"Python\". Poi, con un ciclo for sulle chiavi, mostra ogni chiave e sotto il suo valore.", "Mini-project: create the dictionary studente = {\"nome\": \"Luca\", \"voto\": 8}. Add the key \"materia\" with the value \"Python\". Then, with a for loop over the keys, show each key and below it its value."],
    hint: ["studente[\"materia\"] = \"Python\" aggiunge la chiave. Poi for chiave in studente: con print(chiave) e print(studente[chiave]) rientrati dentro.", "studente[\"materia\"] = \"Python\" adds the key. Then for chiave in studente: with print(chiave) and print(studente[chiave]) indented inside."],
    solution: "studente = {\"nome\": \"Luca\", \"voto\": 8}\nstudente[\"materia\"] = \"Python\"\nfor chiave in studente:\n    print(chiave)\n    print(studente[chiave])",
    examples: ["studente = {'nome': 'Luca', 'voto': 8}\nstudente['materia'] = 'Python'\nfor k in studente:\n    print(k)\n    print(studente[k])", "studente = {\"nome\": \"Luca\", \"voto\": 8}\nmateria = \"Python\"\nstudente[\"materia\"] = materia\nfor chiave in studente:\n    valore = studente[chiave]\n    print(chiave)\n    print(valore)"],
    check: { output: ["nome", "Luca", "voto", "8", "materia", "Python"], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*\\bin\\b[^\\n]*studente)(?=[\\s\\S]*studente\\s*\\[\\s*[\"']materia[\"']\\s*\\]\\s*=)" }
  },
  test: [
    {
      type: "choice",
      q: ["Nel dizionario {\"citta\": \"Roma\"}, cos'è \"Roma\"?", "In the dictionary {\"citta\": \"Roma\"}, what is \"Roma\"?"],
      code: "persona = {\"citta\": \"Roma\"}",
      options: [
        { t: ["Il valore collegato alla chiave \"citta\"", "The value connected to the key \"citta\""], right: true, why: ["Dopo i due punti sta il valore: \"Roma\" è il valore della chiave \"citta\".", "After the colon is the value: \"Roma\" is the value of the key \"citta\"."] },
        { t: ["La chiave del dizionario", "The dictionary's key"], right: false, why: ["La chiave sta prima dei due punti: è \"citta\". \"Roma\" è il valore.", "The key comes before the colon: it is \"citta\". \"Roma\" is the value."] },
        { t: ["Il nome del dizionario", "The dictionary's name"], right: false, why: ["Il nome del dizionario è persona, a sinistra dell'uguale. \"Roma\" è un valore dentro il dizionario.", "The dictionary's name is persona, on the left of the equals sign. \"Roma\" is a value inside the dictionary."] }
      ]
    },
    {
      type: "write",
      q: ["Crea un dizionario chiamato auto con la chiave \"marca\" collegata a \"Fiat\" e la chiave \"anno\" collegata a 2020. Poi mostra il valore della chiave \"anno\".", "Create a dictionary called auto with the key \"marca\" connected to \"Fiat\" and the key \"anno\" connected to 2020. Then show the value of the key \"anno\"."],
      solution: "auto = {\"marca\": \"Fiat\", \"anno\": 2020}\nprint(auto[\"anno\"])",
      check: { env: { auto: { marca: "Fiat", anno: 2020 } }, output: ["2020"], contains: "auto\\s*=\\s*\\{" }
    },
    {
      type: "choice",
      q: ["Cosa mostra questo programma?", "What does this program show?"],
      code: "persona = {\"nome\": \"Anna\"}\npersona[\"eta\"] = 30\npersona[\"nome\"] = \"Sara\"\nprint(persona[\"nome\"])",
      options: [
        { t: ["Sara", "Sara"], right: true, why: ["La chiave \"nome\" esisteva già: il suo valore viene sostituito da \"Anna\" a \"Sara\".", "The key \"nome\" already existed: its value is replaced from \"Anna\" to \"Sara\"."] },
        { t: ["Anna", "Anna"], right: false, why: ["persona[\"nome\"] = \"Sara\" sostituisce il vecchio valore: alla fine \"nome\" vale \"Sara\".", "persona[\"nome\"] = \"Sara\" replaces the old value: in the end \"nome\" is \"Sara\"."] },
        { t: ["30", "30"], right: false, why: ["30 è il valore della chiave \"eta\": qui viene mostrato il valore di \"nome\".", "30 is the value of the key \"eta\": here the value of \"nome\" is shown."] }
      ]
    },
    {
      type: "write",
      q: ["Crea il dizionario persona = {\"nome\": \"Anna\", \"eta\": 30}. Con un ciclo for mostra tutte le chiavi del dizionario, una per riga.", "Create the dictionary persona = {\"nome\": \"Anna\", \"eta\": 30}. With a for loop show all the keys of the dictionary, one per line."],
      solution: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nfor chiave in persona:\n    print(chiave)",
      check: { output: ["nome", "eta"], contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*persona" }
    },
    {
      type: "choice",
      q: ["Qual è il problema di questo programma?", "What is the problem with this program?"],
      code: "persona = {\"nome\": \"Anna\"}\nprint(persona[\"eta\"])",
      options: [
        { t: ["La chiave \"eta\" non esiste nel dizionario: errore", "The key \"eta\" does not exist in the dictionary: error"], right: true, why: ["Leggere una chiave che non esiste dà errore. Prima andava controllata con if \"eta\" in persona.", "Reading a key that does not exist gives an error. It should have been checked first with if \"eta\" in persona."] },
        { t: ["Mancano le parentesi graffe", "The curly brackets are missing"], right: false, why: ["Le graffe ci sono: il problema è che la chiave \"eta\" non esiste nel dizionario.", "The curly brackets are there: the problem is that the key \"eta\" does not exist in the dictionary."] },
        { t: ["print non può mostrare un dizionario", "print cannot show a dictionary"], right: false, why: ["print può mostrare i valori di un dizionario: il problema è la chiave \"eta\" mancante.", "print can show a dictionary's values: the problem is the missing key \"eta\"."] }
      ]
    }
  ]
},
{
  n: 10,
  title: ["Mini-progetto finale: mettere insieme tutto", "Final mini-project: putting it all together"],
  objective: ["Combinare input, calcoli, condizioni, cicli e liste in un programma completo, poi affrontare il test finale del livello.", "Combine input, calculations, conditions, loops and lists in a complete program, then face the final level test."],
  guide: [
    ["Un programma completo segue dei passi: chiede i dati, calcola, decide, ripete e raccoglie.", "A complete program follows steps: it asks for data, calculates, decides, repeats and collects."],
    ["input chiede un dato all'utente e lo riceve sempre come testo: con int lo trasformi in numero per i calcoli.", "input asks the user for data and always receives it as text: with int you turn it into a number for calculations."],
    ["Con if ed else il programma sceglie cosa fare in base a una condizione.", "With if and else the program chooses what to do based on a condition."],
    ["Con un ciclo e una lista raccogli più dati e poi li elabori tutti insieme.", "With a loop and a list you collect several pieces of data and then process them all together."],
    ["Alla fine di questa lezione c'è il test finale di tutto il livello.", "At the end of this lesson there is the final test for the whole level."]
  ],
  topics: [
    {
      name: ["Chiedere dati e fare calcoli: input e int", "Asking for data and calculating: input and int"],
      explain: [
        ["Ripasso: la parola input chiede un dato all'utente e aspetta che lo scriva. Il dato ricevuto è sempre testo, anche se l'utente scrive delle cifre: per il computer è una parola fatta di caratteri, non un numero da usare nei calcoli.", "Review: the word input asks the user for data and waits for them to type it. The received data is always text, even if the user types digits: for the computer it is a word made of characters, not a number to use in calculations."],
        ["La parola int trasforma un testo fatto di cifre in un numero intero, pronto per i calcoli. L'ordine dei passi è: chiedi il dato con input, trasformalo con int, fai il calcolo, mostra il risultato. Scrivendo int(input(...)) fai i primi due passi in una riga sola.", "The word int turns a text made of digits into a whole number, ready for calculations. The order of steps is: ask for the data with input, turn it with int, do the calculation, show the result. By writing int(input(...)) you do the first two steps in one line."]
      ],
      code: "eta = int(input(\"Quanti anni hai? \"))\nprint(eta + 1)",
      sim: ["Il programma chiede l'età e aspetta. Se l'utente scrive 30, input riceve il testo \"30\" e int lo trasforma nel numero 30, salvato in eta. Poi eta + 1 vale 31 e viene mostrato 31.", "The program asks the age and waits. If the user types 30, input receives the text \"30\" and int turns it into the number 30, saved in eta. Then eta + 1 is 31 and 31 is shown."],
      simCode: "eta = int(input(\"Quanti anni hai? \"))\nprint(eta + 1)",
      practice: {
        q: ["Se l'utente scrive 30 alla domanda di input, cosa riceve il programma?", "If the user types 30 at the input question, what does the program receive?"],
        options: [["Il testo \"30\", da trasformare con int per i calcoli", "The text \"30\", to turn with int for calculations"], ["Il numero 30, già pronto per i calcoli", "The number 30, already ready for calculations"], ["Niente, finché non premi un tasto speciale", "Nothing, until you press a special key"]],
        correct: 0,
        why: ["input riceve sempre testo, anche quando l'utente scrive cifre. Per fare calcoli serve int, che trasforma il testo in numero.", "input always receives text, even when the user types digits. For calculations you need int, which turns the text into a number."]
      },
      choice: {
        q: ["L'utente scrive 4. Cosa mostra questo programma?", "The user types 4. What does this program show?"],
        code: "numero = int(input(\"Scrivi un numero: \"))\ndoppio = numero * 2\nprint(doppio)",
        options: [
          { t: ["8", "8"], right: true, why: ["input riceve il testo \"4\", int lo trasforma nel numero 4, il doppio è 8 e viene mostrato 8.", "input receives the text \"4\", int turns it into the number 4, double is 8 and 8 is shown."] },
          { t: ["44", "44"], right: false, why: ["44 sarebbe il testo \"4\" ripetuto due volte. Qui int trasforma prima in numero, quindi il calcolo è 4 * 2 = 8.", "44 would be the text \"4\" repeated twice. Here int turns it into a number first, so the calculation is 4 * 2 = 8."] },
          { t: ["Errore: non si può moltiplicare un testo", "Error: you cannot multiply a text"], right: false, why: ["Non c'è errore: int ha trasformato il testo in numero prima del calcolo.", "There is no error: int turned the text into a number before the calculation."] }
        ],
        hint: ["Segui i passi: input riceve testo, int lo trasforma, poi avviene il calcolo.", "Follow the steps: input receives text, int turns it, then the calculation happens."]
      },
      compose: {
        q: ["Componi la riga che chiede l'età all'utente e la salva già come numero in eta.", "Build the line that asks the user for the age and saves it already as a number in eta."],
        pieces: ["input(\"Eta: \")", "eta", "=", "print(eta)", "int(input(\"Eta: \"))"],
        correct: ["eta", "=", "int(input(\"Eta: \"))"],
        why: ["eta = int(input(\"Eta: \")) chiede il dato, lo trasforma in numero con int e lo salva in eta, pronto per i calcoli.", "eta = int(input(\"Eta: \")) asks for the data, turns it into a number with int and saves it in eta, ready for calculations."],
        solution: "eta = int(input(\"Eta: \"))"
      },
      write: {
        q: ["Scrivi un programma che chiede un numero all'utente con input, lo trasforma in numero intero, lo salva in una variabile chiamata numero, calcola il suo doppio in una variabile chiamata doppio e mostra il doppio.", "Write a program that asks the user for a number with input, turns it into a whole number, saves it in a variable called numero, calculates its double in a variable called doppio and shows the double."],
        hint: ["numero = int(input(\"Scrivi un numero: \")) poi doppio = numero * 2 e print(doppio).", "numero = int(input(\"Scrivi un numero: \")) then doppio = numero * 2 and print(doppio)."],
        solution: "numero = int(input(\"Scrivi un numero: \"))\ndoppio = numero * 2\nprint(doppio)",
        examples: ["testo = input(\"Scrivi un numero: \")\nnumero = int(testo)\ndoppio = numero + numero\nprint(doppio)", "numero = int(input(\"Numero: \"))\ndoppio = 2 * numero\nprint(doppio)"],
        check: { env: { numero: 5, doppio: 10 }, outputContains: ["10"], contains: "(?=[\\s\\S]*\\binput\\s*\\()(?=[\\s\\S]*\\bint\\s*\\()", inputs: ["5"] }
      }
    },
    {
      name: ["Decidere con le condizioni: if ed else", "Deciding with conditions: if and else"],
      explain: [
        ["Ripasso: una condizione è una domanda con risposta vero o falso, come voto >= 6. Il segno >= significa «maggiore o uguale»: con voto = 6 la condizione voto >= 6 è vera, perché 6 è uguale a 6.", "Review: a condition is a true-or-false question, such as voto >= 6. The sign >= means \"greater than or equal to\": with voto = 6 the condition voto >= 6 is true, because 6 is equal to 6."],
        ["Con if il programma esegue le righe rientrate solo se la condizione è vera. Con else, che significa «altrimenti», esegue le altre righe quando la condizione è falsa. Così il programma sceglie una delle due strade in base ai dati.", "With if the program runs the indented lines only if the condition is true. With else, which means \"otherwise\", it runs the other lines when the condition is false. That way the program chooses one of the two paths based on the data."]
      ],
      code: "voto = 7\nif voto >= 6:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")",
      sim: ["voto vale 7. La condizione 7 >= 6 è vera, quindi viene eseguita la riga sotto if e viene mostrato Promosso. La parte else viene saltata.", "voto is 7. The condition 7 >= 6 is true, so the line under if runs and Promosso is shown. The else part is skipped."],
      simCode: "voto = 7\nif voto >= 6:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")",
      practice: {
        q: ["Se voto vale 6, la condizione voto >= 6 è vera o falsa?", "If voto is 6, is the condition voto >= 6 true or false?"],
        options: [["Vera: >= comprende anche l'uguale", "True: >= also includes equal"], ["Falsa: serve un voto maggiore di 6", "False: you need a grade greater than 6"], ["Dipende dal programma", "It depends on the program"]],
        correct: 0,
        why: [">= significa maggiore o uguale: con voto = 6 la condizione è vera perché 6 è uguale a 6.", ">= means greater than or equal to: with voto = 6 the condition is true because 6 is equal to 6."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "voto = 5\nif voto >= 6:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")",
        options: [
          { t: ["Da riprovare", "Da riprovare"], right: true, why: ["5 >= 6 è falso, quindi viene eseguita la parte else: Da riprovare.", "5 >= 6 is false, so the else part runs: Da riprovare."] },
          { t: ["Promosso", "Promosso"], right: false, why: ["Promosso viene mostrato solo se voto >= 6 è vero: con voto = 5 è falso.", "Promosso is shown only if voto >= 6 is true: with voto = 5 it is false."] },
          { t: ["Promosso e Da riprovare", "Promosso and Da riprovare"], right: false, why: ["Il programma sceglie una sola strada: o la parte if o la parte else, mai entrambe.", "The program chooses only one path: either the if part or the else part, never both."] }
        ],
        hint: ["Controlla se 5 >= 6 è vero o falso, poi segui la strada giusta.", "Check whether 5 >= 6 is true or false, then follow the right path."]
      },
      compose: {
        q: ["Componi la riga che controlla se voto è maggiore o uguale a 6.", "Build the line that checks whether voto is greater than or equal to 6."],
        pieces: ["voto", "=", "if", "<", ">=", "6:"],
        correct: ["if", "voto", ">=", "6:"],
        why: ["if voto >= 6: significa: se voto è maggiore o uguale a 6, esegui le righe rientrate sotto.", "if voto >= 6: means: if voto is greater than or equal to 6, run the indented lines below."],
        solution: "if voto >= 6:"
      },
      write: {
        q: ["Scrivi un programma che chiede un voto all'utente con input, lo trasforma in numero intero e lo salva in voto. Se il voto è maggiore o uguale a 6 mostra \"Promosso\", altrimenti mostra \"Da riprovare\".", "Write a program that asks the user for a grade with input, turns it into a whole number and saves it in voto. If the grade is greater than or equal to 6 show \"Promosso\", otherwise show \"Da riprovare\"."],
        hint: ["voto = int(input(\"Voto: \")) poi if voto >= 6: con print(\"Promosso\") rientrato, else: con print(\"Da riprovare\") rientrato.", "voto = int(input(\"Voto: \")) then if voto >= 6: with print(\"Promosso\") indented, else: with print(\"Da riprovare\") indented."],
        solution: "voto = int(input(\"Voto: \"))\nif voto >= 6:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")",
        examples: ["testo = input(\"Voto: \")\nvoto = int(testo)\nif voto > 5:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")", "voto = int(input(\"Scrivi il voto: \"))\nif 6 <= voto:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")"],
        check: { env: { voto: 8 }, outputContains: ["Promosso"], contains: "(?=[\\s\\S]*\\binput\\s*\\()(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)", inputs: ["8"] }
      }
    },
    {
      name: ["Raccogliere ed elaborare con cicli e liste", "Collecting and processing with loops and lists"],
      explain: [
        ["Una lista vuota può raccogliere dati uno alla volta: parti da una lista senza elementi e con append aggiungi ogni nuovo dato alla fine, magari dentro un ciclo che ripete la richiesta. Alla fine la lista contiene tutti i dati raccolti, in ordine.", "An empty list can collect data one piece at a time: you start from a list with no elements and with append you add each new piece of data at the end, perhaps inside a loop that repeats the request. At the end the list holds all the collected data, in order."],
        ["Dopo la raccolta, un ciclo for scorre la lista per elaborare tutti gli elementi: per esempio li somma in un accumulatore. La media di un gruppo di numeri è la loro somma divisa per quanti sono: per contare quanti sono usi len.", "After collecting, a for loop goes through the list to process all the elements: for example it adds them into an accumulator. The average of a group of numbers is their sum divided by how many there are: to count how many there are you use len."]
      ],
      code: "voti = [6, 7, 8]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)",
      sim: ["totale parte da 0. Il ciclo aggiunge 6 (totale 6), poi 7 (totale 13), poi 8 (totale 21). len(voti) vale 3, la media è 21 / 3 = 7.0 e viene mostrato 7.0.", "totale starts at 0. The loop adds 6 (totale 6), then 7 (totale 13), then 8 (totale 21). len(voti) is 3, the average is 21 / 3 = 7.0 and 7.0 is shown."],
      simCode: "voti = [6, 7, 8]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)",
      practice: {
        q: ["Qual è la media dei numeri 6 e 8?", "What is the average of the numbers 6 and 8?"],
        options: [["7", "7"], ["14", "14"], ["2", "2"]],
        correct: 0,
        why: ["La media è la somma divisa per quanti sono i numeri: (6 + 8) / 2 = 14 / 2 = 7.", "The average is the sum divided by how many numbers there are: (6 + 8) / 2 = 14 / 2 = 7."]
      },
      choice: {
        q: ["Cosa mostra questo programma?", "What does this program show?"],
        code: "numeri = [10, 20, 30]\ntotale = 0\nfor numero in numeri:\n    totale = totale + numero\nprint(totale)",
        options: [
          { t: ["60", "60"], right: true, why: ["Il ciclo somma tutti gli elementi: 10 + 20 + 30 = 60.", "The loop adds all the elements: 10 + 20 + 30 = 60."] },
          { t: ["30", "30"], right: false, why: ["30 è solo l'ultimo elemento: l'accumulatore somma anche 10 e 20, arrivando a 60.", "30 is only the last element: the accumulator also adds 10 and 20, reaching 60."] },
          { t: ["3", "3"], right: false, why: ["3 sarebbe il conteggio degli elementi, dato da len. Qui viene mostrato il totale della somma: 60.", "3 would be the count of elements, given by len. Here the sum total is shown: 60."] }
        ],
        hint: ["Segui l'accumulatore giro per giro: parte da 0 e aggiunge ogni elemento.", "Follow the accumulator round by round: it starts at 0 and adds each element."]
      },
      compose: {
        q: ["Componi la riga che aggiunge voto al totale dentro il ciclo.", "Build the line that adds voto to the total inside the loop."],
        pieces: ["totale", "voto", "=", "print(totale)", "+", "totale"],
        correct: ["totale", "=", "totale", "+", "voto"],
        why: ["totale = totale + voto significa: prendi il totale di adesso, aggiungi il voto di questo giro e salva il nuovo totale.", "totale = totale + voto means: take the current total, add this round's grade and save the new total."],
        solution: "totale = totale + voto"
      },
      write: {
        q: ["Crea la lista prezzi = [10, 20, 30]. Con un ciclo for somma tutti i prezzi in una variabile chiamata totale e mostra il totale.", "Create the list prezzi = [10, 20, 30]. With a for loop add all the prices into a variable called totale and show the total."],
        hint: ["totale = 0 prima del ciclo, for prezzo in prezzi: con totale = totale + prezzo dentro, print(totale) fuori.", "totale = 0 before the loop, for prezzo in prezzi: with totale = totale + prezzo inside, print(totale) outside."],
        solution: "prezzi = [10, 20, 30]\ntotale = 0\nfor prezzo in prezzi:\n    totale = totale + prezzo\nprint(totale)",
        examples: ["prezzi = [10, 20, 30]\ntotale = 0\nfor p in prezzi:\n    totale += p\nprint(totale)", "prezzi = [10, 20, 30]\ntotale = 0\nindice = 0\nwhile indice < len(prezzi):\n    totale = totale + prezzi[indice]\n    indice = indice + 1\nprint(totale)"],
        check: { env: { totale: 60 }, output: ["60"], contains: "\\b(for|while)\\b" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto finale del livello: scrivi un programma completo. Chiedi 3 voti all'utente, uno alla volta con un ciclo, trasformali in numeri interi e mettili in una lista chiamata voti con append. Poi con un ciclo calcola il totale, calcola la media e mostrala. Alla fine, se la media è maggiore o uguale a 6 mostra \"Promosso\", altrimenti mostra \"Da riprovare\".", "Final mini-project of the level: write a complete program. Ask the user for 3 grades, one at a time with a loop, turn them into whole numbers and put them in a list called voti with append. Then with a loop calculate the total, calculate the average and show it. At the end, if the average is greater than or equal to 6 show \"Promosso\", otherwise show \"Da riprovare\"."],
    hint: ["Passi in ordine: voti = [] vuota; ciclo for i in range(3): che chiede il voto con int(input(...)) e fa voti.append(voto). Poi totale = 0 e un ciclo for che somma i voti. Poi media = totale / len(voti), print(media), e if media >= 6: ... else: ...", "Steps in order: voti = [] empty; a for i in range(3): loop that asks for the grade with int(input(...)) and does voti.append(voto). Then totale = 0 and a for loop that adds the grades. Then media = totale / len(voti), print(media), and if media >= 6: ... else: ..."],
    solution: "voti = []\nfor i in range(3):\n    voto = int(input(\"Scrivi un voto: \"))\n    voti.append(voto)\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)\nif media >= 6:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")",
    examples: ["voti = []\nconta = 0\nwhile conta < 3:\n    voto = int(input(\"Voto: \"))\n    voti.append(voto)\n    conta = conta + 1\ntotale = 0\nfor v in voti:\n    totale += v\nmedia = totale / 3\nprint(media)\nif media >= 6:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")", "voti = []\nfor i in range(3):\n    testo = input(\"Scrivi un voto: \")\n    voti.append(int(testo))\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)\nif 6 <= media:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")"],
    check: { env: { voti: [6, 7, 8], totale: 21, media: 7 }, outputContains: ["7.0", "Promosso"], contains: "(?=[\\s\\S]*\\b(for|while)\\b)(?=[\\s\\S]*\\binput\\s*\\()(?=[\\s\\S]*\\.append\\s*\\()(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)", inputs: ["6", "7", "8"] }
  },
  test: [
    {
      type: "choice",
      q: ["Cosa mostra questo programma?", "What does this program show?"],
      code: "numeri = []\nfor i in range(3):\n    numeri.append(i + 1)\nprint(numeri)",
      options: [
        { t: ["[1, 2, 3]", "[1, 2, 3]"], right: true, why: ["i vale 0, 1, 2: a ogni giro viene aggiunto i + 1, cioè 1, poi 2, poi 3. La lista finale è [1, 2, 3].", "i takes 0, 1, 2: on each round i + 1 is added, that is 1, then 2, then 3. The final list is [1, 2, 3]."] },
        { t: ["[0, 1, 2]", "[0, 1, 2]"], right: false, why: ["Viene aggiunto i + 1, non i: gli elementi sono 1, 2, 3.", "i + 1 is added, not i: the elements are 1, 2, 3."] },
        { t: ["[3]", "[3]"], right: false, why: ["append aggiunge un elemento a ogni giro: dopo tre giri la lista ha tre elementi.", "append adds one element on each round: after three rounds the list has three elements."] }
      ]
    },
    {
      type: "write",
      q: ["Definisci una funzione chiamata area con due parametri base e altezza, che restituisce base moltiplicata per altezza. Salva area(3, 4) in una variabile chiamata risultato e mostra risultato.", "Define a function called area with two parameters base and altezza, that gives back base multiplied by altezza. Save area(3, 4) in a variable called risultato and show risultato."],
      solution: "def area(base, altezza):\n    return base * altezza\n\nrisultato = area(3, 4)\nprint(risultato)",
      check: { env: { risultato: 12 }, output: ["12"], contains: "(?=[\\s\\S]*\\bdef\\s+area\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\))(?=[\\s\\S]*\\breturn\\b)" }
    },
    {
      type: "choice",
      q: ["Cosa mostra questo programma?", "What does this program show?"],
      code: "persona = {\"nome\": \"Anna\", \"eta\": 30}\nif \"citta\" in persona:\n    print(persona[\"citta\"])\nelse:\n    print(\"Manca\")",
      options: [
        { t: ["Manca", "Manca"], right: true, why: ["La chiave \"citta\" non esiste nel dizionario, la condizione è falsa e viene eseguita la parte else.", "The key \"citta\" does not exist in the dictionary, the condition is false and the else part runs."] },
        { t: ["Errore: chiave mancante", "Error: missing key"], right: false, why: ["Nessun errore: il controllo con in evita di leggere la chiave mancante, perché quella riga non viene eseguita.", "No error: the check with in avoids reading the missing key, because that line never runs."] },
        { t: ["Anna", "Anna"], right: false, why: ["\"Anna\" è il valore della chiave \"nome\": qui si controlla la chiave \"citta\", che manca.", "\"Anna\" is the value of the key \"nome\": here the key \"citta\" is checked, and it is missing."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi un programma che chiede un numero all'utente con input, lo trasforma in numero intero e lo salva in numero. Se il numero è maggiore o uguale a 10 mostra \"Grande\", altrimenti mostra \"Piccolo\".", "Write a program that asks the user for a number with input, turns it into a whole number and saves it in numero. If the number is greater than or equal to 10 show \"Grande\", otherwise show \"Piccolo\"."],
      solution: "numero = int(input(\"Scrivi un numero: \"))\nif numero >= 10:\n    print(\"Grande\")\nelse:\n    print(\"Piccolo\")",
      check: { env: { numero: 12 }, outputContains: ["Grande"], contains: "(?=[\\s\\S]*\\binput\\s*\\()(?=[\\s\\S]*\\bint\\s*\\()(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)", inputs: ["12"] }
    },
    {
      type: "write",
      q: ["Crea la lista voti = [5, 7, 9]. Con un ciclo for conta quanti voti sono maggiori o uguali a 6, salva il conteggio in una variabile chiamata conta e mostra conta.", "Create the list voti = [5, 7, 9]. With a for loop count how many grades are greater than or equal to 6, save the count in a variable called conta and show conta."],
      solution: "voti = [5, 7, 9]\nconta = 0\nfor voto in voti:\n    if voto >= 6:\n        conta = conta + 1\nprint(conta)",
      check: { env: { conta: 2 }, output: ["2"], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*\\bin\\b[^\\n]*voti)(?=[\\s\\S]*\\bif\\b)" }
    }
  ]
}
];
