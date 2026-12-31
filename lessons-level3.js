// Livello 3: Deep learning. Ogni testo visibile e' una coppia [italiano, inglese].
// Il codice Python resta uguale nelle due lingue. Le simulazioni sono didattiche e semplificate.
var LESSON_DEFS_L3 = [
{
  n: 19, level: 3,
  title: ["Il neurone", "The neuron"],
  objective: ["Capire che un neurone artificiale riceve numeri in ingresso, li somma e produce un numero in uscita.", "Understand that an artificial neuron receives numbers as inputs, adds them up, and produces a number as output."],
  guide: [
    ["Un neurone artificiale è un piccolo calcolo, non una cellula vera.", "An artificial neuron is a small calculation, not a real cell."],
    ["I numeri che riceve si chiamano ingressi.", "The numbers it receives are called inputs."],
    ["La prima cosa che fa è sommare gli ingressi.", "The first thing it does is add up the inputs."],
    ["Con una soglia può trasformare la somma in una decisione: sì o no.", "With a threshold it can turn the sum into a decision: yes or no."]
  ],
  topics: [
    {
      name: ["Ingressi: i numeri che arrivano", "Inputs: the numbers that arrive"],
      explain: [
        ["Nel Livello 2 hai visto che un programma di intelligenza artificiale lavora con i numeri. Ora guardiamo il suo pezzo più piccolo.", "In Level 2 you saw that an artificial intelligence program works with numbers. Now we look at its smallest piece."],
        ["Questo pezzo si chiama neurone artificiale. È solo un piccolo calcolo scritto in codice: riceve alcuni numeri, fa un'operazione e restituisce un numero.", "This piece is called an artificial neuron. It is just a small calculation written in code: it receives some numbers, does an operation, and gives back a number."],
        ["I numeri che arrivano al neurone si chiamano ingressi. Nel codice li salviamo nella memoria con nomi come ingresso1 e ingresso2.", "The numbers that arrive at the neuron are called inputs. In code we save them in memory with names like ingresso1 and ingresso2."]
      ],
      code: "ingresso1 = 3\ningresso2 = 5\nprint(ingresso1)\nprint(ingresso2)",
      sim: ["Guarda: nella memoria ci sono due ingressi, 3 e 5. Sono i numeri che il neurone riceve. Nel prossimo argomento li sommeremo.", "Watch: in memory there are two inputs, 3 and 5. They are the numbers the neuron receives. In the next topic we will add them up."],
      simCode: "ingresso1 = 3\ningresso2 = 5\nprint(ingresso1)\nprint(ingresso2)",
      practice: {
        q: ["Che cosa sono gli ingressi di un neurone?", "What are a neuron's inputs?"],
        options: [["I numeri che riceve", "The numbers it receives"], ["Le parole che scrive", "The words it writes"], ["I tasti del computer", "The computer keys"]],
        correct: 0,
        why: ["Gli ingressi sono i numeri che arrivano al neurone e su cui lui calcola.", "Inputs are the numbers that arrive at the neuron and that it calculates with."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingresso1 = 4\ningresso2 = 7\nprint(ingresso2)",
        options: [
          { t: ["4", "4"], right: false, why: ["4 è il valore di ingresso1. Qui viene mostrato ingresso2.", "4 is the value of ingresso1. Here ingresso2 is shown."] },
          { t: ["7", "7"], right: true, why: ["ingresso2 vale 7, e print mostra proprio quel valore.", "ingresso2 is 7, and print shows exactly that value."] },
          { t: ["11", "11"], right: false, why: ["11 sarebbe la somma. Qui non c'è nessuna somma: viene mostrato solo ingresso2.", "11 would be the sum. There is no sum here: only ingresso2 is shown."] }
        ],
        hint: ["Cerca nella memoria il valore del nome scritto dentro print.", "Look in memory for the value of the name written inside print."]
      },
      compose: {
        q: ["Componi la riga che salva il numero 6 con il nome ingresso1.", "Build the line that saves the number 6 with the name ingresso1."],
        pieces: ["ingresso1", "=", "6", "print"],
        correct: ["ingresso1", "=", "6"],
        why: ["A sinistra dell'= va il nome, a destra il numero da salvare.", "The name goes on the left of the =, the number to save on the right."],
        solution: "ingresso1 = 6"
      },
      write: {
        q: ["Scrivi il codice che salva ingresso1 = 2 e ingresso2 = 9, poi mostra ingresso1 e poi ingresso2.", "Write the code that saves ingresso1 = 2 and ingresso2 = 9, then shows ingresso1 and then ingresso2."],
        hint: ["Quattro righe: due con =, poi due print, una per nome.", "Four lines: two with =, then two prints, one per name."],
        solution: "ingresso1 = 2\ningresso2 = 9\nprint(ingresso1)\nprint(ingresso2)",
        examples: ["ingresso1 = 1\ningresso2 = 4\nprint(ingresso1)\nprint(ingresso2)", "punti = 8\nprint(punti)"],
        check: { env: { ingresso1: 2, ingresso2: 9 }, output: ["2", "9"] }
      }
    },
    {
      name: ["La somma degli ingressi", "The sum of the inputs"],
      explain: [
        ["Ora il neurone fa il suo primo lavoro: somma tutti gli ingressi. Se gli ingressi sono 3 e 5, la somma è 8.", "Now the neuron does its first job: it adds up all the inputs. If the inputs are 3 and 5, the sum is 8."],
        ["Il risultato della somma si chiama uscita, perché è il numero che esce dal neurone. Nel codice lo salviamo con il nome uscita.", "The result of the sum is called the output, because it is the number that comes out of the neuron. In code we save it with the name uscita."],
        ["Un neurone può ricevere anche tre o più ingressi: li somma tutti, uno dopo l'altro.", "A neuron can also receive three or more inputs: it adds them all, one after another."]
      ],
      code: "ingresso1 = 3\ningresso2 = 5\nuscita = ingresso1 + ingresso2\nprint(uscita)",
      sim: ["Guarda: Python cerca i valori 3 e 5 nella memoria, li somma e ottiene 8. Poi salva 8 con il nome uscita e lo mostra.", "Watch: Python looks up the values 3 and 5 in memory, adds them, and gets 8. Then it saves 8 with the name uscita and shows it."],
      simCode: "ingresso1 = 3\ningresso2 = 5\nuscita = ingresso1 + ingresso2\nprint(uscita)",
      practice: {
        q: ["Un neurone riceve gli ingressi 4 e 6. Qual è la sua uscita, se somma gli ingressi?", "A neuron receives inputs 4 and 6. What is its output, if it adds the inputs?"],
        options: [["24", "24"], ["2", "2"], ["10", "10"]],
        correct: 2,
        why: ["La somma di 4 e 6 è 10. 24 sarebbe il prodotto, 2 la differenza.", "The sum of 4 and 6 is 10. 24 would be the product, 2 the difference."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "a = 2\nb = 3\nc = 4\nuscita = a + b + c\nprint(uscita)",
        options: [
          { t: ["9", "9"], right: true, why: ["2 + 3 + 4 fa 9: il neurone somma tutti e tre gli ingressi.", "2 + 3 + 4 makes 9: the neuron adds all three inputs."] },
          { t: ["24", "24"], right: false, why: ["24 sarebbe 2 * 3 * 4. Qui c'è il segno +, che somma.", "24 would be 2 * 3 * 4. Here there is the + sign, which adds."] },
          { t: ["5", "5"], right: false, why: ["5 è solo 2 + 3. Bisogna aggiungere anche il terzo ingresso, 4.", "5 is only 2 + 3. The third input, 4, must be added too."] }
        ],
        hint: ["Somma tutti e tre i numeri, uno dopo l'altro.", "Add all three numbers, one after another."]
      },
      compose: {
        q: ["Componi la riga che salva in uscita la somma di ingresso1 e ingresso2.", "Build the line that saves the sum of ingresso1 and ingresso2 in uscita."],
        pieces: ["uscita", "=", "ingresso1", "+", "ingresso2", "*"],
        correct: ["uscita", "=", "ingresso1", "+", "ingresso2"],
        why: ["A sinistra dell'= il nome uscita, a destra i due ingressi uniti dal segno +.", "On the left of the = the name uscita, on the right the two inputs joined by the + sign."],
        solution: "uscita = ingresso1 + ingresso2"
      },
      write: {
        q: ["Scrivi il codice che salva ingresso1 = 6 e ingresso2 = 4, poi salva in uscita la loro somma usando i due nomi, e mostra uscita.", "Write the code that saves ingresso1 = 6 and ingresso2 = 4, then saves their sum in uscita using the two names, and shows uscita."],
        hint: ["Terza riga: uscita = ingresso1 + ingresso2. Poi print(uscita).", "Third line: uscita = ingresso1 + ingresso2. Then print(uscita)."],
        solution: "ingresso1 = 6\ningresso2 = 4\nuscita = ingresso1 + ingresso2\nprint(uscita)",
        examples: ["ingresso1 = 1\ningresso2 = 2\nuscita = ingresso1 + ingresso2\nprint(uscita)", "a = 5\nb = 5\nprint(a + b)"],
        check: { env: { ingresso1: 6, ingresso2: 4, uscita: 10 }, output: ["10"], contains: "ingresso1\\s*\\+\\s*ingresso2|ingresso2\\s*\\+\\s*ingresso1" }
      }
    },
    {
      name: ["La soglia: da numero a decisione", "The threshold: from number to decision"],
      explain: [
        ["Spesso non ci serve la somma così com'è, ma una decisione: sì oppure no. Per esempio: la somma è abbastanza grande?", "Often we do not need the sum as it is, but a decision: yes or no. For example: is the sum big enough?"],
        ["Il valore limite si chiama soglia. Se la somma raggiunge la soglia, il neurone risponde 1, che vuol dire sì. Se resta sotto, risponde 0, che vuol dire no.", "The limit value is called the threshold. If the sum reaches the threshold, the neuron answers 1, which means yes. If it stays below, it answers 0, which means no."],
        ["Nel codice questa scelta si scrive con if ed else, che conosci già: se la somma è maggiore o uguale alla soglia, uscita vale 1, altrimenti vale 0.", "In code this choice is written with if and else, which you already know: if the sum is greater than or equal to the threshold, uscita is 1, otherwise it is 0."]
      ],
      code: "somma = 8\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)",
      sim: ["Guarda: la somma è 8 e la soglia è 10. 8 è sotto 10, quindi Python entra nell'else e salva uscita = 0. Viene mostrato 0: la risposta è no.", "Watch: the sum is 8 and the threshold is 10. 8 is below 10, so Python goes into the else and saves uscita = 0. It shows 0: the answer is no."],
      simCode: "somma = 8\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)",
      practice: {
        q: ["La somma è 12 e la soglia è 10. Che cosa risponde il neurone?", "The sum is 12 and the threshold is 10. What does the neuron answer?"],
        options: [["0", "0"], ["1", "1"], ["12", "12"]],
        correct: 1,
        why: ["12 raggiunge e supera la soglia 10, quindi la risposta è 1, cioè sì.", "12 reaches and passes the threshold 10, so the answer is 1, meaning yes."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "somma = 10\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)",
        options: [
          { t: ["0", "0"], right: false, why: ["Il segno >= comprende anche l'uguale: 10 raggiunge la soglia 10, quindi la risposta è 1.", "The >= sign includes equality too: 10 reaches the threshold 10, so the answer is 1."] },
          { t: ["1", "1"], right: true, why: ["La somma è uguale alla soglia, e >= vuol dire maggiore o uguale: la risposta è 1.", "The sum equals the threshold, and >= means greater than or equal: the answer is 1."] },
          { t: ["10", "10"], right: false, why: ["10 è la somma. L'uscita dopo la soglia è solo 1 oppure 0.", "10 is the sum. The output after the threshold is only 1 or 0."] }
        ],
        hint: ["Il segno >= vuol dire maggiore o uguale. La somma è uguale alla soglia.", "The >= sign means greater than or equal. The sum equals the threshold."]
      },
      compose: {
        q: ["Componi la riga di condizione: se la somma è maggiore o uguale alla soglia.", "Build the condition line: if the sum is greater than or equal to the threshold."],
        pieces: ["if", "somma", ">=", "soglia", ":", "<"],
        correct: ["if", "somma", ">=", "soglia", ":"],
        why: ["La riga inizia con if, poi il confronto somma >= soglia, e finisce con i due punti.", "The line starts with if, then the comparison somma >= soglia, and ends with the colon."],
        solution: "if somma >= soglia:"
      },
      write: {
        q: ["Scrivi il codice che salva somma = 14 e soglia = 10, poi con if ed else salva uscita = 1 se la somma raggiunge la soglia, altrimenti uscita = 0, e mostra uscita.", "Write the code that saves somma = 14 and soglia = 10, then with if and else saves uscita = 1 if the sum reaches the threshold, otherwise uscita = 0, and shows uscita."],
        hint: ["Usa if somma >= soglia: con le righe rientrate, poi else:. Alla fine print(uscita).", "Use if somma >= soglia: with indented lines, then else:. At the end print(uscita)."],
        solution: "somma = 14\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)",
        examples: ["somma = 3\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)", "eta = 20\nif eta >= 18:\n    print(\"maggiorenne\")\nelse:\n    print(\"minorenne\")"],
        check: { env: { somma: 14, soglia: 10, uscita: 1 }, output: ["1"], contains: "if\\s+somma\\s*>=\\s*soglia" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: un neurone riceve ingresso1 = 7 e ingresso2 = 5. Salva in somma la loro somma, poi con soglia = 10 e if ed else salva uscita = 1 se la somma raggiunge la soglia, altrimenti 0. Mostra somma e poi uscita.", "Mini-project: a neuron receives ingresso1 = 7 and ingresso2 = 5. Save their sum in somma, then with soglia = 10 and if and else save uscita = 1 if the sum reaches the threshold, otherwise 0. Show somma and then uscita."],
    hint: ["Prima i due ingressi e la somma, poi la soglia e la scelta con if ed else, infine due print.", "First the two inputs and the sum, then the threshold and the if/else choice, finally two prints."],
    solution: "ingresso1 = 7\ningresso2 = 5\nsomma = ingresso1 + ingresso2\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)",
    examples: ["ingresso1 = 2\ningresso2 = 3\nsomma = ingresso1 + ingresso2\nprint(somma)", "somma = 9\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)"],
    check: { env: { ingresso1: 7, ingresso2: 5, somma: 12, soglia: 10, uscita: 1 }, output: ["12", "1"], contains: "ingresso1\\s*\\+\\s*ingresso2|ingresso2\\s*\\+\\s*ingresso1" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "ingresso1 = 5\ningresso2 = 6\nuscita = ingresso1 + ingresso2\nprint(uscita)",
      options: [
        { t: ["30", "30"], right: false, why: ["30 sarebbe 5 * 6. Qui il neurone somma: 5 + 6 fa 11.", "30 would be 5 * 6. Here the neuron adds: 5 + 6 makes 11."] },
        { t: ["11", "11"], right: true, why: ["Il neurone somma gli ingressi: 5 + 6 fa 11.", "The neuron adds the inputs: 5 + 6 makes 11."] },
        { t: ["56", "56"], right: false, why: ["Python calcola la somma, non mette le cifre una accanto all'altra: 5 + 6 fa 11.", "Python calculates the sum, it does not put the digits side by side: 5 + 6 makes 11."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva ingresso1 = 8 e ingresso2 = 1, poi salva in uscita la loro somma usando i due nomi, e mostra uscita.", "Write the code that saves ingresso1 = 8 and ingresso2 = 1, then saves their sum in uscita using the two names, and shows uscita."],
      solution: "ingresso1 = 8\ningresso2 = 1\nuscita = ingresso1 + ingresso2\nprint(uscita)",
      check: { env: { ingresso1: 8, ingresso2: 1, uscita: 9 }, output: ["9"], contains: "ingresso1\\s*\\+\\s*ingresso2|ingresso2\\s*\\+\\s*ingresso1" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "somma = 6\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)",
      options: [
        { t: ["1", "1"], right: false, why: ["6 è sotto la soglia 10, quindi Python entra nell'else: uscita vale 0.", "6 is below the threshold 10, so Python goes into the else: uscita is 0."] },
        { t: ["6", "6"], right: false, why: ["6 è la somma. Dopo la soglia l'uscita è solo 1 oppure 0.", "6 is the sum. After the threshold the output is only 1 or 0."] },
        { t: ["0", "0"], right: true, why: ["La somma 6 non raggiunge la soglia 10: la risposta è 0, cioè no.", "The sum 6 does not reach the threshold 10: the answer is 0, meaning no."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva somma = 20 e soglia = 15, poi con if ed else salva uscita = 1 se la somma raggiunge la soglia, altrimenti uscita = 0, e mostra uscita.", "Write the code that saves somma = 20 and soglia = 15, then with if and else saves uscita = 1 if the sum reaches the threshold, otherwise uscita = 0, and shows uscita."],
      solution: "somma = 20\nsoglia = 15\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)",
      check: { env: { somma: 20, soglia: 15, uscita: 1 }, output: ["1"], contains: "if\\s+somma\\s*>=\\s*soglia" }
    },
    {
      type: "choice",
      q: ["Un neurone riceve tre ingressi: 1, 2 e 3. Se li somma, qual è l'uscita?", "A neuron receives three inputs: 1, 2, and 3. If it adds them, what is the output?"],
      options: [
        { t: ["6", "6"], right: true, why: ["1 + 2 + 3 fa 6: il neurone somma tutti gli ingressi.", "1 + 2 + 3 makes 6: the neuron adds all the inputs."] },
        { t: ["123", "123"], right: false, why: ["I numeri vengono sommati, non scritti uno accanto all'altro: 1 + 2 + 3 fa 6.", "The numbers are added, not written side by side: 1 + 2 + 3 makes 6."] },
        { t: ["3", "3"], right: false, why: ["3 è solo l'ultimo ingresso. Vanno sommati tutti: 1 + 2 + 3 fa 6.", "3 is only the last input. They must all be added: 1 + 2 + 3 makes 6."] }
      ]
    }
  ]
},
{
  n: 20, level: 3,
  title: ["I pesi", "The weights"],
  objective: ["Capire che ogni ingresso ha un peso che dice quanto conta, e calcolare la somma pesata.", "Understand that each input has a weight that says how much it counts, and calculate the weighted sum."],
  guide: [
    ["Non tutti gli ingressi contano allo stesso modo.", "Not all inputs count in the same way."],
    ["Il peso è un numero che dice quanto conta un ingresso.", "The weight is a number that says how much an input counts."],
    ["Ogni ingresso viene moltiplicato per il suo peso.", "Each input is multiplied by its weight."],
    ["Poi i risultati si sommano: è la somma pesata.", "Then the results are added: this is the weighted sum."]
  ],
  topics: [
    {
      name: ["Il peso: quanto conta un ingresso", "The weight: how much an input counts"],
      explain: [
        ["Nella lezione scorsa il neurone sommava gli ingressi così com'erano: ogni ingresso contava uguale. Ma spesso un ingresso è più importante di un altro.", "In the last lesson the neuron added the inputs as they were: every input counted the same. But often one input is more important than another."],
        ["Per dire quanto conta un ingresso si usa un numero chiamato peso. Un peso grande vuol dire: questo ingresso conta molto. Un peso piccolo vuol dire: conta poco.", "To say how much an input counts, you use a number called a weight. A big weight means: this input counts a lot. A small weight means: it counts little."],
        ["Nel codice salviamo il peso nella memoria con un nome come peso1, accanto al suo ingresso. Per ora li guardiamo soltanto: nel prossimo argomento li useremo.", "In code we save the weight in memory with a name like peso1, next to its input. For now we only look at them: in the next topic we will use them."]
      ],
      code: "ingresso1 = 3\npeso1 = 2\ningresso2 = 5\npeso2 = 1\nprint(peso1)\nprint(peso2)",
      sim: ["Guarda: ingresso1 vale 3 e il suo peso vale 2. ingresso2 vale 5 e il suo peso vale 1. Il primo ingresso conta di più, perché il suo peso è più grande.", "Watch: ingresso1 is 3 and its weight is 2. ingresso2 is 5 and its weight is 1. The first input counts more, because its weight is bigger."],
      simCode: "ingresso1 = 3\npeso1 = 2\ningresso2 = 5\npeso2 = 1\nprint(peso1)\nprint(peso2)",
      practice: {
        q: ["Che cosa dice il peso di un ingresso?", "What does an input's weight say?"],
        options: [["Quanto conta quell'ingresso", "How much that input counts"], ["Quante lettere ha il suo nome", "How many letters its name has"], ["In che ordine arriva", "In what order it arrives"]],
        correct: 0,
        why: ["Il peso dice quanto conta un ingresso: peso grande, conta molto; peso piccolo, conta poco.", "The weight says how much an input counts: big weight, it counts a lot; small weight, it counts little."]
      },
      choice: {
        q: ["ingresso1 ha peso 3 e ingresso2 ha peso 1. Quale ingresso conta di più?", "ingresso1 has weight 3 and ingresso2 has weight 1. Which input counts more?"],
        code: "peso1 = 3\npeso2 = 1",
        options: [
          { t: ["ingresso1", "ingresso1"], right: true, why: ["Il suo peso, 3, è più grande del peso 1 dell'altro: conta di più.", "Its weight, 3, is bigger than the other one's weight 1: it counts more."] },
          { t: ["ingresso2", "ingresso2"], right: false, why: ["ingresso2 ha peso 1, più piccolo di 3: conta di meno.", "ingresso2 has weight 1, smaller than 3: it counts less."] },
          { t: ["Contano uguale", "They count the same"], right: false, why: ["I pesi sono diversi, 3 contro 1: non contano uguale.", "The weights are different, 3 against 1: they do not count the same."] }
        ],
        hint: ["Confronta i due pesi: il più grande fa contare di più il suo ingresso.", "Compare the two weights: the bigger one makes its input count more."]
      },
      compose: {
        q: ["Componi la riga che salva il numero 2 con il nome peso1.", "Build the line that saves the number 2 with the name peso1."],
        pieces: ["peso1", "=", "2", "ingresso1"],
        correct: ["peso1", "=", "2"],
        why: ["A sinistra dell'= va il nome peso1, a destra il numero 2.", "The name peso1 goes on the left of the =, the number 2 on the right."],
        solution: "peso1 = 2"
      },
      write: {
        q: ["Scrivi il codice che salva ingresso1 = 4 e peso1 = 3, poi mostra peso1.", "Write the code that saves ingresso1 = 4 and peso1 = 3, then shows peso1."],
        hint: ["Due righe con =, poi print(peso1).", "Two lines with =, then print(peso1)."],
        solution: "ingresso1 = 4\npeso1 = 3\nprint(peso1)",
        examples: ["ingresso1 = 2\npeso1 = 5\nprint(peso1)", "peso2 = 1\nprint(peso2)"],
        check: { env: { ingresso1: 4, peso1: 3 }, output: ["3"] }
      }
    },
    {
      name: ["Moltiplicare e sommare", "Multiply and add"],
      explain: [
        ["Ora usiamo i pesi. Ogni ingresso viene moltiplicato per il suo peso: ingresso1 per peso1, ingresso2 per peso2.", "Now we use the weights. Each input is multiplied by its weight: ingresso1 by peso1, ingresso2 by peso2."],
        ["Poi i due risultati si sommano. Questa somma si chiama somma pesata, perché ogni ingresso è stato pesato, cioè moltiplicato per il suo peso.", "Then the two results are added. This sum is called the weighted sum, because each input has been weighted, that is, multiplied by its weight."],
        ["Ricorda l'ordine dei calcoli: Python fa prima le moltiplicazioni e poi la somma, proprio come serve qui.", "Remember the order of calculations: Python does the multiplications first and then the sum, exactly as needed here."]
      ],
      code: "ingresso1 = 3\npeso1 = 2\ningresso2 = 5\npeso2 = 1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
      sim: ["Guarda: prima le moltiplicazioni. 3 * 2 fa 6 e 5 * 1 fa 5. Poi la somma: 6 + 5 fa 11. La somma pesata è 11, e viene mostrata.", "Watch: multiplications first. 3 * 2 makes 6 and 5 * 1 makes 5. Then the sum: 6 + 5 makes 11. The weighted sum is 11, and it is shown."],
      simCode: "ingresso1 = 3\npeso1 = 2\ningresso2 = 5\npeso2 = 1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
      practice: {
        q: ["ingresso1 vale 4 e peso1 vale 2. Quanto vale ingresso1 * peso1?", "ingresso1 is 4 and peso1 is 2. How much is ingresso1 * peso1?"],
        options: [["6", "6"], ["8", "8"], ["2", "2"]],
        correct: 1,
        why: ["4 * 2 fa 8. 6 sarebbe 4 + 2, ma qui si moltiplica.", "4 * 2 makes 8. 6 would be 4 + 2, but here we multiply."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingresso1 = 2\npeso1 = 3\ningresso2 = 4\npeso2 = 1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
        options: [
          { t: ["10", "10"], right: true, why: ["Prima le moltiplicazioni: 2 * 3 fa 6 e 4 * 1 fa 4. Poi 6 + 4 fa 10.", "Multiplications first: 2 * 3 makes 6 and 4 * 1 makes 4. Then 6 + 4 makes 10."] },
          { t: ["6", "6"], right: false, why: ["6 è la somma senza pesi, 2 + 4. Con i pesi bisogna moltiplicare prima: 6 + 4 fa 10.", "6 is the sum without weights, 2 + 4. With weights you multiply first: 6 + 4 makes 10."] },
          { t: ["24", "24"], right: false, why: ["24 è 2 * 3 * 4 * 1. Qui i due prodotti si sommano, non si moltiplicano tra loro.", "24 is 2 * 3 * 4 * 1. Here the two products are added, not multiplied together."] }
        ],
        hint: ["Fai prima le due moltiplicazioni, poi somma i risultati.", "Do the two multiplications first, then add the results."]
      },
      compose: {
        q: ["Componi la riga che salva in somma la somma pesata dei due ingressi.", "Build the line that saves the weighted sum of the two inputs in somma."],
        pieces: ["somma", "=", "ingresso1", "*", "peso1", "+", "ingresso2", "*", "peso2", "/"],
        correct: ["somma", "=", "ingresso1", "*", "peso1", "+", "ingresso2", "*", "peso2"],
        why: ["Ogni ingresso è moltiplicato per il suo peso, e i due prodotti sono sommati con +.", "Each input is multiplied by its weight, and the two products are added with +."],
        solution: "somma = ingresso1 * peso1 + ingresso2 * peso2"
      },
      write: {
        q: ["Scrivi il codice che salva ingresso1 = 5, peso1 = 2, ingresso2 = 3 e peso2 = 4, poi salva in somma la somma pesata e la mostra.", "Write the code that saves ingresso1 = 5, peso1 = 2, ingresso2 = 3, and peso2 = 4, then saves the weighted sum in somma and shows it."],
        hint: ["Quattro righe con =, poi somma = ingresso1 * peso1 + ingresso2 * peso2, poi print(somma).", "Four lines with =, then somma = ingresso1 * peso1 + ingresso2 * peso2, then print(somma)."],
        solution: "ingresso1 = 5\npeso1 = 2\ningresso2 = 3\npeso2 = 4\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
        examples: ["ingresso1 = 1\npeso1 = 2\ningresso2 = 2\npeso2 = 2\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)", "a = 3\nb = 4\nprint(a * b)"],
        check: { env: { ingresso1: 5, peso1: 2, ingresso2: 3, peso2: 4, somma: 22 }, output: ["22"], contains: "ingresso1\\s*\\*\\s*peso1|peso1\\s*\\*\\s*ingresso1" }
      }
    },
    {
      name: ["Peso zero e peso negativo", "Zero weight and negative weight"],
      explain: [
        ["Un peso può anche valere 0. Moltiplicare per 0 dà sempre 0: quell'ingresso non conta niente, come se non ci fosse.", "A weight can also be 0. Multiplying by 0 always gives 0: that input counts for nothing, as if it were not there."],
        ["Un peso può anche essere negativo, per esempio -1. Moltiplicare per un numero negativo cambia il segno del risultato: 5 * -1 fa -5.", "A weight can also be negative, for example -1. Multiplying by a negative number changes the sign of the result: 5 * -1 makes -5."],
        ["Un peso negativo vuol dire: più questo ingresso è grande, più la somma scende. Serve quando un ingresso è un segnale contrario.", "A negative weight means: the bigger this input is, the more the sum goes down. It is useful when an input is a contrary signal."]
      ],
      code: "ingresso1 = 4\npeso1 = 2\ningresso2 = 5\npeso2 = -1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
      sim: ["Guarda: 4 * 2 fa 8. Poi 5 * -1 fa -5. La somma è 8 + -5, cioè 3. Il secondo ingresso, con il peso negativo, ha fatto scendere la somma.", "Watch: 4 * 2 makes 8. Then 5 * -1 makes -5. The sum is 8 + -5, which is 3. The second input, with its negative weight, pulled the sum down."],
      simCode: "ingresso1 = 4\npeso1 = 2\ningresso2 = 5\npeso2 = -1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
      practice: {
        q: ["ingresso2 vale 9 e peso2 vale 0. Quanto aggiunge ingresso2 alla somma pesata?", "ingresso2 is 9 and peso2 is 0. How much does ingresso2 add to the weighted sum?"],
        options: [["9", "9"], ["0", "0"], ["90", "90"]],
        correct: 1,
        why: ["9 * 0 fa 0: con peso zero l'ingresso non conta niente.", "9 * 0 makes 0: with a zero weight the input counts for nothing."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingresso1 = 6\npeso1 = 1\ningresso2 = 2\npeso2 = -1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
        options: [
          { t: ["8", "8"], right: false, why: ["8 sarebbe con peso2 positivo. Qui peso2 è -1: 2 * -1 fa -2, e 6 + -2 fa 4.", "8 would be with a positive peso2. Here peso2 is -1: 2 * -1 makes -2, and 6 + -2 makes 4."] },
          { t: ["4", "4"], right: true, why: ["6 * 1 fa 6 e 2 * -1 fa -2. La somma è 6 + -2, cioè 4.", "6 * 1 makes 6 and 2 * -1 makes -2. The sum is 6 + -2, which is 4."] },
          { t: ["-4", "-4"], right: false, why: ["Solo il secondo prodotto è negativo. 6 + -2 fa 4, un numero positivo.", "Only the second product is negative. 6 + -2 makes 4, a positive number."] }
        ],
        hint: ["Calcola i due prodotti: uno è negativo. Poi sommali.", "Calculate the two products: one is negative. Then add them."]
      },
      compose: {
        q: ["Componi la riga che salva il numero -1 con il nome peso2.", "Build the line that saves the number -1 with the name peso2."],
        pieces: ["peso2", "=", "-1", "+"],
        correct: ["peso2", "=", "-1"],
        why: ["Il numero negativo si scrive con il segno - subito davanti alla cifra: -1.", "A negative number is written with the - sign right before the digit: -1."],
        solution: "peso2 = -1"
      },
      write: {
        q: ["Scrivi il codice che salva ingresso1 = 5, peso1 = 2, ingresso2 = 3 e peso2 = 0, poi salva in somma la somma pesata e la mostra.", "Write the code that saves ingresso1 = 5, peso1 = 2, ingresso2 = 3, and peso2 = 0, then saves the weighted sum in somma and shows it."],
        hint: ["Come prima: somma = ingresso1 * peso1 + ingresso2 * peso2. Il secondo prodotto vale 0.", "As before: somma = ingresso1 * peso1 + ingresso2 * peso2. The second product is 0."],
        solution: "ingresso1 = 5\npeso1 = 2\ningresso2 = 3\npeso2 = 0\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
        examples: ["ingresso1 = 2\npeso1 = 1\ningresso2 = 7\npeso2 = 0\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)", "print(5 * -1)"],
        check: { env: { ingresso1: 5, peso1: 2, ingresso2: 3, peso2: 0, somma: 10 }, output: ["10"], contains: "ingresso2\\s*\\*\\s*peso2|peso2\\s*\\*\\s*ingresso2" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: un neurone riceve ingresso1 = 4 con peso1 = 3 e ingresso2 = 2 con peso2 = 1. Salva in somma la somma pesata, poi con soglia = 10 e if ed else salva uscita = 1 se la somma raggiunge la soglia, altrimenti 0. Mostra somma e poi uscita.", "Mini-project: a neuron receives ingresso1 = 4 with peso1 = 3 and ingresso2 = 2 with peso2 = 1. Save the weighted sum in somma, then with soglia = 10 and if and else save uscita = 1 if the sum reaches the threshold, otherwise 0. Show somma and then uscita."],
    hint: ["Prima ingressi e pesi, poi la somma pesata, poi la soglia con if ed else, infine due print.", "First inputs and weights, then the weighted sum, then the threshold with if and else, finally two prints."],
    solution: "ingresso1 = 4\npeso1 = 3\ningresso2 = 2\npeso2 = 1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)",
    examples: ["ingresso1 = 1\npeso1 = 1\ningresso2 = 1\npeso2 = 1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)", "somma = 12\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)"],
    check: { env: { ingresso1: 4, peso1: 3, ingresso2: 2, peso2: 1, somma: 14, soglia: 10, uscita: 1 }, output: ["14", "1"], contains: "ingresso1\\s*\\*\\s*peso1|peso1\\s*\\*\\s*ingresso1" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "ingresso1 = 3\npeso1 = 3\ningresso2 = 2\npeso2 = 2\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
      options: [
        { t: ["13", "13"], right: true, why: ["3 * 3 fa 9 e 2 * 2 fa 4. La somma pesata è 9 + 4, cioè 13.", "3 * 3 makes 9 and 2 * 2 makes 4. The weighted sum is 9 + 4, which is 13."] },
        { t: ["5", "5"], right: false, why: ["5 è la somma senza pesi. Con i pesi si moltiplica prima di sommare.", "5 is the sum without weights. With weights you multiply before adding."] },
        { t: ["36", "36"], right: false, why: ["36 è 9 * 4. I due prodotti si sommano, non si moltiplicano.", "36 is 9 * 4. The two products are added, not multiplied."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva ingresso1 = 6, peso1 = 1, ingresso2 = 2 e peso2 = 5, poi salva in somma la somma pesata e la mostra.", "Write the code that saves ingresso1 = 6, peso1 = 1, ingresso2 = 2, and peso2 = 5, then saves the weighted sum in somma and shows it."],
      solution: "ingresso1 = 6\npeso1 = 1\ningresso2 = 2\npeso2 = 5\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
      check: { env: { ingresso1: 6, peso1: 1, ingresso2: 2, peso2: 5, somma: 16 }, output: ["16"], contains: "ingresso1\\s*\\*\\s*peso1|peso1\\s*\\*\\s*ingresso1" }
    },
    {
      type: "choice",
      q: ["Un ingresso vale 10 e il suo peso vale 0. Quanto conta nella somma pesata?", "An input is 10 and its weight is 0. How much does it count in the weighted sum?"],
      options: [
        { t: ["Conta 10", "It counts 10"], right: false, why: ["Conta 10 solo se il peso è 1. Con peso 0 il prodotto è 0.", "It counts 10 only if the weight is 1. With weight 0 the product is 0."] },
        { t: ["Conta 0, cioè niente", "It counts 0, that is, nothing"], right: true, why: ["10 * 0 fa 0: con peso zero l'ingresso non conta niente.", "10 * 0 makes 0: with a zero weight the input counts for nothing."] },
        { t: ["Conta -10", "It counts -10"], right: false, why: ["-10 verrebbe con peso -1. Con peso 0 il prodotto è 0.", "-10 would come with weight -1. With weight 0 the product is 0."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva ingresso1 = 8, peso1 = 1, ingresso2 = 3 e peso2 = -1, poi salva in somma la somma pesata e la mostra.", "Write the code that saves ingresso1 = 8, peso1 = 1, ingresso2 = 3, and peso2 = -1, then saves the weighted sum in somma and shows it."],
      solution: "ingresso1 = 8\npeso1 = 1\ningresso2 = 3\npeso2 = -1\nsomma = ingresso1 * peso1 + ingresso2 * peso2\nprint(somma)",
      check: { env: { ingresso1: 8, peso1: 1, ingresso2: 3, peso2: -1, somma: 5 }, output: ["5"], contains: "ingresso2\\s*\\*\\s*peso2|peso2\\s*\\*\\s*ingresso2" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "ingresso1 = 2\npeso1 = 10\nsomma = ingresso1 * peso1\nprint(somma)",
      options: [
        { t: ["12", "12"], right: false, why: ["12 sarebbe 2 + 10. Qui l'ingresso viene moltiplicato per il peso: 2 * 10 fa 20.", "12 would be 2 + 10. Here the input is multiplied by the weight: 2 * 10 makes 20."] },
        { t: ["20", "20"], right: true, why: ["2 * 10 fa 20: con un peso grande anche un ingresso piccolo conta molto.", "2 * 10 makes 20: with a big weight even a small input counts a lot."] },
        { t: ["2", "2"], right: false, why: ["2 è solo l'ingresso, senza il peso. Il prodotto è 2 * 10, cioè 20.", "2 is only the input, without the weight. The product is 2 * 10, which is 20."] }
      ]
    }
  ]
},
{
  n: 21, level: 3,
  title: ["La rete a strati", "The layered network"],
  objective: ["Capire che tanti neuroni collegati in strati formano una rete, e che molti strati vuol dire deep, cioè profonda.", "Understand that many neurons connected in layers form a network, and that many layers means deep."],
  guide: [
    ["Un gruppo di neuroni uno accanto all'altro si chiama strato.", "A group of neurons side by side is called a layer."],
    ["L'uscita di uno strato diventa l'ingresso dello strato dopo.", "The output of one layer becomes the input of the next layer."],
    ["Tanti strati uno dopo l'altro formano una rete profonda: in inglese deep.", "Many layers one after another form a deep network: deep in English."],
    ["Ogni neurone fa lo stesso piccolo calcolo: moltiplica, somma, decide.", "Every neuron does the same small calculation: multiply, add, decide."]
  ],
  topics: [
    {
      name: ["Uno strato: neuroni uno accanto all'altro", "A layer: neurons side by side"],
      explain: [
        ["Un solo neurone fa un calcolo molto semplice. Per problemi veri ne servono tanti, che lavorano insieme.", "A single neuron does a very simple calculation. For real problems you need many of them, working together."],
        ["Un gruppo di neuroni uno accanto all'altro si chiama strato. Tutti i neuroni di uno strato ricevono gli stessi ingressi, ma ognuno ha i suoi pesi.", "A group of neurons side by side is called a layer. All the neurons in a layer receive the same inputs, but each one has its own weights."],
        ["Nel codice, due neuroni dello stesso strato sono due calcoli separati: neurone1 con i suoi pesi e neurone2 con i suoi pesi diversi.", "In code, two neurons in the same layer are two separate calculations: neurone1 with its weights and neurone2 with its different weights."]
      ],
      code: "ingresso1 = 2\ningresso2 = 3\nneurone1 = ingresso1 * 1 + ingresso2 * 1\nneurone2 = ingresso1 * 2 + ingresso2 * 0\nprint(neurone1)\nprint(neurone2)",
      sim: ["Guarda: i due neuroni ricevono gli stessi ingressi, 2 e 3. neurone1 calcola 2 * 1 + 3 * 1, cioè 5. neurone2 calcola 2 * 2 + 3 * 0, cioè 4. Stessi ingressi, pesi diversi, uscite diverse.", "Watch: the two neurons receive the same inputs, 2 and 3. neurone1 calculates 2 * 1 + 3 * 1, which is 5. neurone2 calculates 2 * 2 + 3 * 0, which is 4. Same inputs, different weights, different outputs."],
      simCode: "ingresso1 = 2\ningresso2 = 3\nneurone1 = ingresso1 * 1 + ingresso2 * 1\nneurone2 = ingresso1 * 2 + ingresso2 * 0\nprint(neurone1)\nprint(neurone2)",
      practice: {
        q: ["Che cosa è uno strato?", "What is a layer?"],
        options: [["Un gruppo di neuroni uno accanto all'altro", "A group of neurons side by side"], ["Un solo neurone molto grande", "One very big neuron"], ["Un numero salvato nella memoria", "A number saved in memory"]],
        correct: 0,
        why: ["Uno strato è un gruppo di neuroni che lavorano uno accanto all'altro sugli stessi ingressi.", "A layer is a group of neurons working side by side on the same inputs."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingresso1 = 1\ningresso2 = 4\nneurone1 = ingresso1 * 2 + ingresso2 * 1\nneurone2 = ingresso1 * 0 + ingresso2 * 2\nprint(neurone1)\nprint(neurone2)",
        options: [
          { t: ["6 e poi 8", "6 and then 8"], right: true, why: ["neurone1: 1 * 2 + 4 * 1 fa 6. neurone2: 1 * 0 + 4 * 2 fa 8.", "neurone1: 1 * 2 + 4 * 1 makes 6. neurone2: 1 * 0 + 4 * 2 makes 8."] },
          { t: ["5 e poi 5", "5 and then 5"], right: false, why: ["5 sarebbe la somma senza pesi. Ogni neurone ha i suoi pesi: le uscite sono 6 e 8.", "5 would be the sum without weights. Each neuron has its own weights: the outputs are 6 and 8."] },
          { t: ["8 e poi 6", "8 and then 6"], right: false, why: ["L'ordine è rovesciato: viene mostrato prima neurone1, che vale 6, poi neurone2, che vale 8.", "The order is swapped: neurone1 is shown first, which is 6, then neurone2, which is 8."] }
        ],
        hint: ["Calcola un neurone alla volta, con i suoi pesi.", "Calculate one neuron at a time, with its own weights."]
      },
      compose: {
        q: ["Componi la riga che calcola neurone1: ingresso1 per 1 più ingresso2 per 2.", "Build the line that calculates neurone1: ingresso1 times 1 plus ingresso2 times 2."],
        pieces: ["neurone1", "=", "ingresso1", "*", "1", "+", "ingresso2", "*", "2", "/"],
        correct: ["neurone1", "=", "ingresso1", "*", "1", "+", "ingresso2", "*", "2"],
        why: ["Ogni ingresso è moltiplicato per il peso di questo neurone, e i prodotti sono sommati.", "Each input is multiplied by this neuron's weight, and the products are added."],
        solution: "neurone1 = ingresso1 * 1 + ingresso2 * 2"
      },
      write: {
        q: ["Scrivi il codice che salva ingresso1 = 3 e ingresso2 = 2, poi calcola neurone1 = ingresso1 * 2 + ingresso2 * 1 e neurone2 = ingresso1 * 1 + ingresso2 * 3, e mostra neurone1 e poi neurone2.", "Write the code that saves ingresso1 = 3 and ingresso2 = 2, then calculates neurone1 = ingresso1 * 2 + ingresso2 * 1 and neurone2 = ingresso1 * 1 + ingresso2 * 3, and shows neurone1 and then neurone2."],
        hint: ["Due righe per gli ingressi, due righe per i neuroni, due print.", "Two lines for the inputs, two lines for the neurons, two prints."],
        solution: "ingresso1 = 3\ningresso2 = 2\nneurone1 = ingresso1 * 2 + ingresso2 * 1\nneurone2 = ingresso1 * 1 + ingresso2 * 3\nprint(neurone1)\nprint(neurone2)",
        examples: ["ingresso1 = 1\ningresso2 = 1\nneurone1 = ingresso1 * 1 + ingresso2 * 1\nprint(neurone1)", "ingresso1 = 5\ningresso2 = 5\nneurone2 = ingresso1 * 0 + ingresso2 * 2\nprint(neurone2)"],
        check: { env: { ingresso1: 3, ingresso2: 2, neurone1: 8, neurone2: 9 }, output: ["8", "9"], contains: "neurone1\\s*=.*ingresso1" }
      }
    },
    {
      name: ["L'uscita di uno strato è l'ingresso del prossimo", "One layer's output is the next layer's input"],
      explain: [
        ["Ora colleghiamo due strati. Le uscite del primo strato non sono la risposta finale: diventano gli ingressi del secondo strato.", "Now we connect two layers. The outputs of the first layer are not the final answer: they become the inputs of the second layer."],
        ["Il secondo strato fa lo stesso calcolo di sempre: moltiplica ogni ingresso per un peso e somma. Solo che i suoi ingressi sono i numeri usciti dal primo strato.", "The second layer does the same calculation as always: it multiplies each input by a weight and adds. Only its inputs are the numbers that came out of the first layer."],
        ["Nel codice si vede bene: prima calcoliamo neurone1 e neurone2, poi li usiamo dentro il calcolo di uscita.", "In code you can see it clearly: first we calculate neurone1 and neurone2, then we use them inside the calculation of uscita."]
      ],
      code: "ingresso1 = 2\ningresso2 = 3\nneurone1 = ingresso1 * 1 + ingresso2 * 1\nneurone2 = ingresso1 * 2 + ingresso2 * 0\nuscita = neurone1 * 1 + neurone2 * 2\nprint(uscita)",
      sim: ["Guarda: il primo strato dà neurone1 = 5 e neurone2 = 4. Poi il secondo strato li usa come ingressi: 5 * 1 + 4 * 2 fa 13. L'uscita finale è 13.", "Watch: the first layer gives neurone1 = 5 and neurone2 = 4. Then the second layer uses them as inputs: 5 * 1 + 4 * 2 makes 13. The final output is 13."],
      simCode: "ingresso1 = 2\ningresso2 = 3\nneurone1 = ingresso1 * 1 + ingresso2 * 1\nneurone2 = ingresso1 * 2 + ingresso2 * 0\nuscita = neurone1 * 1 + neurone2 * 2\nprint(uscita)",
      practice: {
        q: ["Che cosa succede alle uscite del primo strato?", "What happens to the first layer's outputs?"],
        options: [["Vengono cancellate", "They are deleted"], ["Diventano gli ingressi dello strato dopo", "They become the next layer's inputs"], ["Vengono mostrate subito all'utente", "They are shown to the user right away"]],
        correct: 1,
        why: ["Le uscite di uno strato diventano gli ingressi dello strato successivo: così gli strati sono collegati.", "One layer's outputs become the next layer's inputs: that is how the layers are connected."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "neurone1 = 3\nneurone2 = 5\nuscita = neurone1 * 2 + neurone2 * 1\nprint(uscita)",
        options: [
          { t: ["11", "11"], right: true, why: ["3 * 2 fa 6 e 5 * 1 fa 5. La somma è 6 + 5, cioè 11.", "3 * 2 makes 6 and 5 * 1 makes 5. The sum is 6 + 5, which is 11."] },
          { t: ["8", "8"], right: false, why: ["8 è 3 + 5 senza pesi. Qui neurone1 è moltiplicato per 2: 6 + 5 fa 11.", "8 is 3 + 5 without weights. Here neurone1 is multiplied by 2: 6 + 5 makes 11."] },
          { t: ["30", "30"], right: false, why: ["30 è 6 * 5. I due prodotti si sommano: 6 + 5 fa 11.", "30 is 6 * 5. The two products are added: 6 + 5 makes 11."] }
        ],
        hint: ["neurone1 e neurone2 sono gli ingressi di questo strato: moltiplica e somma.", "neurone1 and neurone2 are this layer's inputs: multiply and add."]
      },
      compose: {
        q: ["Componi la riga che calcola uscita da neurone1 per 1 più neurone2 per 2.", "Build the line that calculates uscita from neurone1 times 1 plus neurone2 times 2."],
        pieces: ["uscita", "=", "neurone1", "*", "1", "+", "neurone2", "*", "2", "-"],
        correct: ["uscita", "=", "neurone1", "*", "1", "+", "neurone2", "*", "2"],
        why: ["Le uscite del primo strato sono gli ingressi del secondo: ognuna è moltiplicata per il suo peso e poi sommate.", "The first layer's outputs are the second layer's inputs: each is multiplied by its weight and then added."],
        solution: "uscita = neurone1 * 1 + neurone2 * 2"
      },
      write: {
        q: ["Scrivi il codice che salva neurone1 = 4 e neurone2 = 6, poi calcola uscita = neurone1 * 2 + neurone2 * 1 e mostra uscita.", "Write the code that saves neurone1 = 4 and neurone2 = 6, then calculates uscita = neurone1 * 2 + neurone2 * 1 and shows uscita."],
        hint: ["Due righe con =, poi la riga di uscita, poi print(uscita).", "Two lines with =, then the uscita line, then print(uscita)."],
        solution: "neurone1 = 4\nneurone2 = 6\nuscita = neurone1 * 2 + neurone2 * 1\nprint(uscita)",
        examples: ["neurone1 = 1\nneurone2 = 2\nuscita = neurone1 * 1 + neurone2 * 1\nprint(uscita)", "a = 3\nb = 3\nprint(a * 2 + b)"],
        check: { env: { neurone1: 4, neurone2: 6, uscita: 14 }, output: ["14"], contains: "neurone1\\s*\\*|\\*\\s*neurone1" }
      }
    },
    {
      name: ["Tanti strati: la rete profonda", "Many layers: the deep network"],
      explain: [
        ["Possiamo aggiungere un terzo strato, un quarto, e così via. Ogni strato riceve i numeri dello strato prima e ne produce di nuovi.", "We can add a third layer, a fourth, and so on. Each layer receives the numbers from the layer before and produces new ones."],
        ["Una rete con molti strati si chiama rete profonda. In inglese profondo si dice deep: è da qui che viene il nome deep learning, cioè apprendimento profondo.", "A network with many layers is called a deep network. In English, profondo is deep: that is where the name deep learning comes from."],
        ["I primi strati lavorano su segnali semplici. Gli strati dopo combinano quei segnali in segnali più complessi. Ma il calcolo di ogni neurone resta lo stesso: moltiplica, somma, decide.", "The first layers work on simple signals. Later layers combine those signals into more complex ones. But every neuron's calculation stays the same: multiply, add, decide."]
      ],
      code: "ingresso = 2\nstrato1 = ingresso * 3\nstrato2 = strato1 * 2\nstrato3 = strato2 + 1\nprint(strato3)",
      sim: ["Guarda: l'ingresso è 2. Il primo strato calcola 2 * 3, cioè 6. Il secondo usa quel 6: 6 * 2 fa 12. Il terzo aggiunge 1: 13. Ogni strato passa il suo numero al successivo.", "Watch: the input is 2. The first layer calculates 2 * 3, which is 6. The second uses that 6: 6 * 2 makes 12. The third adds 1: 13. Each layer passes its number to the next."],
      simCode: "ingresso = 2\nstrato1 = ingresso * 3\nstrato2 = strato1 * 2\nstrato3 = strato2 + 1\nprint(strato3)",
      practice: {
        q: ["Perché si chiama deep learning?", "Why is it called deep learning?"],
        options: [["Perché la rete ha molti strati, cioè è profonda", "Because the network has many layers, that is, it is deep"], ["Perché il computer è sotto terra", "Because the computer is underground"], ["Perché i numeri sono molto grandi", "Because the numbers are very big"]],
        correct: 0,
        why: ["Deep vuol dire profondo: la rete ha molti strati uno dopo l'altro.", "Deep means profondo: the network has many layers one after another."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingresso = 3\nstrato1 = ingresso + 2\nstrato2 = strato1 * 2\nprint(strato2)",
        options: [
          { t: ["10", "10"], right: true, why: ["Il primo strato: 3 + 2 fa 5. Il secondo usa quel 5: 5 * 2 fa 10.", "First layer: 3 + 2 makes 5. The second uses that 5: 5 * 2 makes 10."] },
          { t: ["8", "8"], right: false, why: ["8 sarebbe 3 * 2 + 2, con l'ordine rovesciato. Qui prima si aggiunge 2, poi si moltiplica per 2.", "8 would be 3 * 2 + 2, with the order swapped. Here first 2 is added, then it is multiplied by 2."] },
          { t: ["5", "5"], right: false, why: ["5 è solo il primo strato. Il secondo strato lo moltiplica per 2: viene 10.", "5 is only the first layer. The second layer multiplies it by 2: you get 10."] }
        ],
        hint: ["Segui i numeri strato per strato, dall'alto in basso.", "Follow the numbers layer by layer, from top to bottom."]
      },
      compose: {
        q: ["Componi la riga che calcola strato2 moltiplicando strato1 per 2.", "Build the line that calculates strato2 by multiplying strato1 by 2."],
        pieces: ["strato2", "=", "strato1", "*", "2", "ingresso"],
        correct: ["strato2", "=", "strato1", "*", "2"],
        why: ["Il secondo strato usa il numero uscito dal primo, strato1, non l'ingresso iniziale.", "The second layer uses the number that came out of the first, strato1, not the starting input."],
        solution: "strato2 = strato1 * 2"
      },
      write: {
        q: ["Scrivi il codice che salva ingresso = 4, poi calcola strato1 = ingresso * 2, strato2 = strato1 + 3 e strato3 = strato2 * 2, e mostra strato3.", "Write the code that saves ingresso = 4, then calculates strato1 = ingresso * 2, strato2 = strato1 + 3, and strato3 = strato2 * 2, and shows strato3."],
        hint: ["Ogni strato usa il nome dello strato prima. Alla fine print(strato3).", "Each layer uses the name of the layer before. At the end print(strato3)."],
        solution: "ingresso = 4\nstrato1 = ingresso * 2\nstrato2 = strato1 + 3\nstrato3 = strato2 * 2\nprint(strato3)",
        examples: ["ingresso = 1\nstrato1 = ingresso * 3\nstrato2 = strato1 + 1\nprint(strato2)", "a = 2\nb = a * 4\nprint(b)"],
        check: { env: { ingresso: 4, strato1: 8, strato2: 11, strato3: 22 }, output: ["22"], contains: "strato2\\s*=.*strato1" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: una piccola rete a due strati. Ingressi: ingresso1 = 3 e ingresso2 = 1. Primo strato: neurone1 = ingresso1 * 2 + ingresso2 * 1 e neurone2 = ingresso1 * 1 + ingresso2 * 2. Secondo strato: uscita = neurone1 * 1 + neurone2 * 1. Mostra neurone1, neurone2 e uscita, uno per riga.", "Mini-project: a small two-layer network. Inputs: ingresso1 = 3 and ingresso2 = 1. First layer: neurone1 = ingresso1 * 2 + ingresso2 * 1 and neurone2 = ingresso1 * 1 + ingresso2 * 2. Second layer: uscita = neurone1 * 1 + neurone2 * 1. Show neurone1, neurone2, and uscita, one per line."],
    hint: ["Prima gli ingressi, poi i due neuroni, poi uscita, infine tre print.", "First the inputs, then the two neurons, then uscita, finally three prints."],
    solution: "ingresso1 = 3\ningresso2 = 1\nneurone1 = ingresso1 * 2 + ingresso2 * 1\nneurone2 = ingresso1 * 1 + ingresso2 * 2\nuscita = neurone1 * 1 + neurone2 * 1\nprint(neurone1)\nprint(neurone2)\nprint(uscita)",
    examples: ["ingresso1 = 1\ningresso2 = 2\nneurone1 = ingresso1 * 1 + ingresso2 * 1\nprint(neurone1)", "neurone1 = 2\nneurone2 = 3\nuscita = neurone1 + neurone2\nprint(uscita)"],
    check: { env: { ingresso1: 3, ingresso2: 1, neurone1: 7, neurone2: 5, uscita: 12 }, output: ["7", "5", "12"], contains: "uscita\\s*=.*neurone1" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "ingresso1 = 2\ningresso2 = 2\nneurone1 = ingresso1 * 3 + ingresso2 * 0\nneurone2 = ingresso1 * 0 + ingresso2 * 3\nprint(neurone1)\nprint(neurone2)",
      options: [
        { t: ["6 e poi 6", "6 and then 6"], right: true, why: ["neurone1: 2 * 3 + 2 * 0 fa 6. neurone2: 2 * 0 + 2 * 3 fa 6. Pesi diversi, qui stessa uscita.", "neurone1: 2 * 3 + 2 * 0 makes 6. neurone2: 2 * 0 + 2 * 3 makes 6. Different weights, same output here."] },
        { t: ["4 e poi 4", "4 and then 4"], right: false, why: ["4 è la somma senza pesi. Con i pesi ogni neurone dà 6.", "4 is the sum without weights. With the weights each neuron gives 6."] },
        { t: ["12 e poi 12", "12 and then 12"], right: false, why: ["12 sarebbe il doppio. Ogni neurone calcola 6 + 0, cioè 6.", "12 would be double. Each neuron calculates 6 + 0, which is 6."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva neurone1 = 5 e neurone2 = 3, poi calcola uscita = neurone1 * 1 + neurone2 * 2 e mostra uscita.", "Write the code that saves neurone1 = 5 and neurone2 = 3, then calculates uscita = neurone1 * 1 + neurone2 * 2 and shows uscita."],
      solution: "neurone1 = 5\nneurone2 = 3\nuscita = neurone1 * 1 + neurone2 * 2\nprint(uscita)",
      check: { env: { neurone1: 5, neurone2: 3, uscita: 11 }, output: ["11"], contains: "neurone2\\s*\\*|\\*\\s*neurone2" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "ingresso = 5\nstrato1 = ingresso * 2\nstrato2 = strato1 - 3\nprint(strato2)",
      options: [
        { t: ["7", "7"], right: true, why: ["Primo strato: 5 * 2 fa 10. Secondo strato: 10 - 3 fa 7.", "First layer: 5 * 2 makes 10. Second layer: 10 - 3 makes 7."] },
        { t: ["4", "4"], right: false, why: ["4 sarebbe (5 - 3) * 2, con l'ordine rovesciato. Qui prima si moltiplica, poi si sottrae.", "4 would be (5 - 3) * 2, with the order swapped. Here first it multiplies, then it subtracts."] },
        { t: ["10", "10"], right: false, why: ["10 è solo il primo strato. Il secondo gli toglie 3: viene 7.", "10 is only the first layer. The second takes 3 away: you get 7."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva ingresso = 6, poi calcola strato1 = ingresso + 4 e strato2 = strato1 * 2, e mostra strato2.", "Write the code that saves ingresso = 6, then calculates strato1 = ingresso + 4 and strato2 = strato1 * 2, and shows strato2."],
      solution: "ingresso = 6\nstrato1 = ingresso + 4\nstrato2 = strato1 * 2\nprint(strato2)",
      check: { env: { ingresso: 6, strato1: 10, strato2: 20 }, output: ["20"], contains: "strato2\\s*=.*strato1" }
    },
    {
      type: "choice",
      q: ["Una rete ha 20 strati uno dopo l'altro. Come si chiama una rete così?", "A network has 20 layers one after another. What is such a network called?"],
      options: [
        { t: ["Rete profonda, cioè deep", "A deep network"], right: true, why: ["Molti strati vuol dire rete profonda: deep in inglese. Da qui viene deep learning.", "Many layers means a deep network. That is where deep learning comes from."] },
        { t: ["Rete larga", "A wide network"], right: false, why: ["Larga vorrebbe dire tanti neuroni in uno strato solo. Qui gli strati sono tanti uno dopo l'altro: è profonda.", "Wide would mean many neurons in a single layer. Here there are many layers one after another: it is deep."] },
        { t: ["Singolo neurone", "A single neuron"], right: false, why: ["Un singolo neurone è un calcolo solo. Qui ci sono 20 strati di neuroni collegati.", "A single neuron is just one calculation. Here there are 20 layers of connected neurons."] }
      ]
    }
  ]
},
{
  n: 22, level: 3,
  title: ["Vettori: liste di numeri", "Vectors: lists of numbers"],
  objective: ["Usare le liste come vettori di ingressi e di pesi, e calcolare la somma pesata con un ciclo.", "Use lists as vectors of inputs and weights, and calculate the weighted sum with a loop."],
  guide: [
    ["Un vettore è una lista di numeri in un ordine preciso.", "A vector is a list of numbers in a precise order."],
    ["La posizione nella lista si chiama indice e parte da 0.", "The position in the list is called the index and starts at 0."],
    ["Ingressi e pesi stanno in due vettori, posizione per posizione.", "Inputs and weights sit in two vectors, position by position."],
    ["Con un ciclo moltiplichi e sommi tutte le posizioni.", "With a loop you multiply and add all the positions."]
  ],
  topics: [
    {
      name: ["Un vettore è una lista di numeri", "A vector is a list of numbers"],
      explain: [
        ["Finora ogni ingresso aveva il suo nome: ingresso1, ingresso2. Con tanti ingressi servono tanti nomi: è scomodo.", "So far each input had its own name: ingresso1, ingresso2. With many inputs you need many names: that is awkward."],
        ["La soluzione è mettere tutti i numeri in una lista, che conosci già dal Livello 1. Una lista di numeri in un ordine preciso, usata così, si chiama vettore.", "The solution is to put all the numbers in a list, which you already know from Level 1. A list of numbers in a precise order, used this way, is called a vector."],
        ["L'ordine conta: il primo numero è il primo ingresso, il secondo è il secondo ingresso, e così via. Cambiare l'ordine cambia il significato.", "The order matters: the first number is the first input, the second is the second input, and so on. Changing the order changes the meaning."]
      ],
      code: "ingressi = [3, 5, 2]\nprint(ingressi)\nprint(ingressi[0])\nprint(ingressi[1])",
      sim: ["Guarda: ingressi è una lista con tre numeri. ingressi[0] è il primo numero, 3, perché le posizioni partono da 0. ingressi[1] è il secondo, 5.", "Watch: ingressi is a list with three numbers. ingressi[0] is the first number, 3, because positions start at 0. ingressi[1] is the second, 5."],
      simCode: "ingressi = [3, 5, 2]\nprint(ingressi[0])\nprint(ingressi[1])",
      practice: {
        q: ["ingressi vale [7, 1, 4]. Quanto vale ingressi[1]?", "ingressi is [7, 1, 4]. How much is ingressi[1]?"],
        options: [["7", "7"], ["1", "1"], ["4", "4"]],
        correct: 1,
        why: ["Le posizioni partono da 0: posizione 0 è 7, posizione 1 è 1, posizione 2 è 4.", "Positions start at 0: position 0 is 7, position 1 is 1, position 2 is 4."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "pesi = [2, 0, 3]\nprint(pesi[2])",
        options: [
          { t: ["0", "0"], right: false, why: ["0 è il numero in posizione 1. Qui chiediamo la posizione 2, cioè il terzo numero.", "0 is the number at position 1. Here we ask for position 2, the third number."] },
          { t: ["3", "3"], right: true, why: ["Posizione 0: 2, posizione 1: 0, posizione 2: 3. Viene mostrato 3.", "Position 0: 2, position 1: 0, position 2: 3. It shows 3."] },
          { t: ["2", "2"], right: false, why: ["2 è il primo numero, in posizione 0. La posizione 2 è il terzo numero, 3.", "2 is the first number, at position 0. Position 2 is the third number, 3."] }
        ],
        hint: ["Conta le posizioni partendo da 0.", "Count the positions starting from 0."]
      },
      compose: {
        q: ["Componi la riga che salva in ingressi la lista con i numeri 4 e 6.", "Build the line that saves the list with the numbers 4 and 6 in ingressi."],
        pieces: ["ingressi", "=", "[4, 6]", "print"],
        correct: ["ingressi", "=", "[4, 6]"],
        why: ["La lista si scrive tra parentesi quadre, con i numeri separati da una virgola.", "The list is written in square brackets, with the numbers separated by a comma."],
        solution: "ingressi = [4, 6]"
      },
      write: {
        q: ["Scrivi il codice che salva ingressi = [8, 2, 5] e mostra il primo numero della lista usando la sua posizione.", "Write the code that saves ingressi = [8, 2, 5] and shows the first number in the list using its position."],
        hint: ["Il primo numero sta in posizione 0: print(ingressi[0]).", "The first number is at position 0: print(ingressi[0])."],
        solution: "ingressi = [8, 2, 5]\nprint(ingressi[0])",
        examples: ["ingressi = [1, 9]\nprint(ingressi[1])", "numeri = [4, 4, 4]\nprint(numeri[2])"],
        check: { env: { ingressi: [8, 2, 5] }, output: ["8"], contains: "ingressi\\[0\\]" }
      }
    },
    {
      name: ["Due vettori, posizione per posizione", "Two vectors, position by position"],
      explain: [
        ["Ora mettiamo anche i pesi in un vettore. Il peso in posizione 0 appartiene all'ingresso in posizione 0, il peso in posizione 1 all'ingresso in posizione 1, e così via.", "Now we put the weights in a vector too. The weight at position 0 belongs to the input at position 0, the weight at position 1 to the input at position 1, and so on."],
        ["Per questo i due vettori devono avere lo stesso numero di elementi: ogni ingresso deve avere il suo peso.", "That is why the two vectors must have the same number of elements: every input must have its weight."],
        ["Il prodotto di una posizione si calcola come prima: ingresso per peso, prendendo i due numeri dalla stessa posizione.", "The product for one position is calculated as before: input times weight, taking the two numbers from the same position."]
      ],
      code: "ingressi = [3, 5]\npesi = [2, 1]\nprodotto1 = ingressi[0] * pesi[0]\nprodotto2 = ingressi[1] * pesi[1]\nprint(prodotto1)\nprint(prodotto2)",
      sim: ["Guarda: posizione 0: ingresso 3 e peso 2, prodotto 6. Posizione 1: ingresso 5 e peso 1, prodotto 5. Ogni ingresso è moltiplicato per il peso nella sua stessa posizione.", "Watch: position 0: input 3 and weight 2, product 6. Position 1: input 5 and weight 1, product 5. Each input is multiplied by the weight in its same position."],
      simCode: "ingressi = [3, 5]\npesi = [2, 1]\nprint(ingressi[0] * pesi[0])\nprint(ingressi[1] * pesi[1])",
      practice: {
        q: ["ingressi vale [4, 6] e pesi vale [1, 2]. Quale peso appartiene all'ingresso 6?", "ingressi is [4, 6] and pesi is [1, 2]. Which weight belongs to the input 6?"],
        options: [["1", "1"], ["2", "2"], ["6", "6"]],
        correct: 1,
        why: ["L'ingresso 6 sta in posizione 1, quindi il suo peso è quello in posizione 1: 2.", "The input 6 is at position 1, so its weight is the one at position 1: 2."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingressi = [2, 7]\npesi = [3, 1]\nprint(ingressi[1] * pesi[1])",
        options: [
          { t: ["6", "6"], right: false, why: ["6 è il prodotto della posizione 0: 2 * 3. Qui calcoliamo la posizione 1: 7 * 1.", "6 is the product at position 0: 2 * 3. Here we calculate position 1: 7 * 1."] },
          { t: ["7", "7"], right: true, why: ["Posizione 1: ingresso 7 e peso 1. Il prodotto è 7 * 1, cioè 7.", "Position 1: input 7 and weight 1. The product is 7 * 1, which is 7."] },
          { t: ["21", "21"], right: false, why: ["21 sarebbe 7 * 3, mescolando le posizioni. Ogni ingresso usa il peso della sua posizione: 7 * 1 fa 7.", "21 would be 7 * 3, mixing the positions. Each input uses the weight at its position: 7 * 1 makes 7."] }
        ],
        hint: ["Prendi ingresso e peso dalla stessa posizione, la posizione 1.", "Take the input and the weight from the same position, position 1."]
      },
      compose: {
        q: ["Componi il calcolo del prodotto in posizione 0: ingressi[0] per pesi[0].", "Build the product calculation at position 0: ingressi[0] times pesi[0]."],
        pieces: ["ingressi[0]", "*", "pesi[0]", "+", "pesi[1]"],
        correct: ["ingressi[0]", "*", "pesi[0]"],
        why: ["Ingresso e peso devono stare nella stessa posizione: qui la posizione 0 per entrambi.", "Input and weight must be at the same position: here position 0 for both."],
        solution: "ingressi[0] * pesi[0]"
      },
      write: {
        q: ["Scrivi il codice che salva ingressi = [4, 3] e pesi = [2, 5], poi salva in prodotto il prodotto della posizione 1 e lo mostra.", "Write the code that saves ingressi = [4, 3] and pesi = [2, 5], then saves the product at position 1 in prodotto and shows it."],
        hint: ["prodotto = ingressi[1] * pesi[1], poi print(prodotto).", "prodotto = ingressi[1] * pesi[1], then print(prodotto)."],
        solution: "ingressi = [4, 3]\npesi = [2, 5]\nprodotto = ingressi[1] * pesi[1]\nprint(prodotto)",
        examples: ["ingressi = [2, 2]\npesi = [3, 3]\nprodotto = ingressi[0] * pesi[0]\nprint(prodotto)", "numeri = [5, 6]\nprint(numeri[0] * 2)"],
        check: { env: { ingressi: [4, 3], pesi: [2, 5], prodotto: 15 }, output: ["15"], contains: "ingressi\\[1\\]\\s*\\*\\s*pesi\\[1\\]|pesi\\[1\\]\\s*\\*\\s*ingressi\\[1\\]" }
      }
    },
    {
      name: ["La somma pesata con un ciclo", "The weighted sum with a loop"],
      explain: [
        ["Con tanti ingressi non possiamo scrivere una riga per ogni posizione. Usiamo un ciclo for, che conosci già: ripete lo stesso calcolo per ogni posizione.", "With many inputs we cannot write a line for every position. We use a for loop, which you already know: it repeats the same calculation for every position."],
        ["Partiamo con somma = 0. A ogni giro del ciclo aggiungiamo a somma il prodotto della posizione corrente: ingresso per peso.", "We start with somma = 0. On each round of the loop we add to somma the product of the current position: input times weight."],
        ["La parola len dice quanti elementi ha una lista: len(ingressi) vale 3 se la lista ha tre numeri. Con range(len(ingressi)) il ciclo passa per le posizioni 0, 1, 2.", "The word len says how many elements a list has: len(ingressi) is 3 if the list has three numbers. With range(len(ingressi)) the loop goes through positions 0, 1, 2."]
      ],
      code: "ingressi = [3, 5, 2]\npesi = [2, 1, 3]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)",
      sim: ["Guarda i giri: posizione 0, somma diventa 0 + 3 * 2, cioè 6. Posizione 1, somma diventa 6 + 5 * 1, cioè 11. Posizione 2, somma diventa 11 + 2 * 3, cioè 17. La somma pesata è 17.", "Watch the rounds: position 0, somma becomes 0 + 3 * 2, which is 6. Position 1, somma becomes 6 + 5 * 1, which is 11. Position 2, somma becomes 11 + 2 * 3, which is 17. The weighted sum is 17."],
      simCode: "ingressi = [3, 5, 2]\npesi = [2, 1, 3]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)",
      practice: {
        q: ["ingressi vale [1, 2, 3, 4]. Quanto vale len(ingressi)?", "ingressi is [1, 2, 3, 4]. How much is len(ingressi)?"],
        options: [["3", "3"], ["4", "4"], ["10", "10"]],
        correct: 1,
        why: ["len conta gli elementi della lista: qui sono 4. 10 sarebbe la loro somma.", "len counts the elements in the list: here there are 4. 10 would be their sum."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingressi = [2, 4]\npesi = [1, 2]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)",
        options: [
          { t: ["10", "10"], right: true, why: ["Posizione 0: 2 * 1 fa 2. Posizione 1: 4 * 2 fa 8. La somma è 2 + 8, cioè 10.", "Position 0: 2 * 1 makes 2. Position 1: 4 * 2 makes 8. The sum is 2 + 8, which is 10."] },
          { t: ["6", "6"], right: false, why: ["6 è la somma degli ingressi senza pesi. Con i pesi i prodotti sono 2 e 8: totale 10.", "6 is the sum of the inputs without weights. With the weights the products are 2 and 8: total 10."] },
          { t: ["16", "16"], right: false, why: ["16 è 2 * 8, il prodotto dei prodotti. Qui i prodotti si sommano: 2 + 8 fa 10.", "16 is 2 * 8, the product of the products. Here the products are added: 2 + 8 makes 10."] }
        ],
        hint: ["Segui il ciclo giro per giro e aggiorna somma.", "Follow the loop round by round and update somma."]
      },
      compose: {
        q: ["Componi la riga del ciclo che aggiunge a somma il prodotto della posizione i.", "Build the loop line that adds the product at position i to somma."],
        pieces: ["somma", "=", "somma", "+", "ingressi[i]", "*", "pesi[i]", "-"],
        correct: ["somma", "=", "somma", "+", "ingressi[i]", "*", "pesi[i]"],
        why: ["La nuova somma è la vecchia somma più il prodotto ingresso per peso della posizione i.", "The new somma is the old somma plus the input-times-weight product at position i."],
        solution: "somma = somma + ingressi[i] * pesi[i]"
      },
      write: {
        q: ["Scrivi il codice che salva ingressi = [1, 2, 3] e pesi = [3, 2, 1], poi con un ciclo for calcola la somma pesata in somma e la mostra.", "Write the code that saves ingressi = [1, 2, 3] and pesi = [3, 2, 1], then with a for loop calculates the weighted sum in somma and shows it."],
        hint: ["somma = 0, poi for i in range(len(ingressi)): con la riga rientrata somma = somma + ingressi[i] * pesi[i].", "somma = 0, then for i in range(len(ingressi)): with the indented line somma = somma + ingressi[i] * pesi[i]."],
        solution: "ingressi = [1, 2, 3]\npesi = [3, 2, 1]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)",
        examples: ["ingressi = [2, 2]\npesi = [1, 1]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)", "numeri = [1, 2, 3]\ntotale = 0\nfor n in numeri:\n    totale = totale + n\nprint(totale)"],
        check: { env: { ingressi: [1, 2, 3], pesi: [3, 2, 1], somma: 10 }, output: ["10"], contains: "for\\s+\\w+\\s+in\\s+range" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: un neurone con vettori. ingressi = [4, 1, 2] e pesi = [1, 3, 2]. Con un ciclo for calcola la somma pesata in somma. Poi con soglia = 10 e if ed else salva uscita = 1 se la somma raggiunge la soglia, altrimenti 0. Mostra somma e poi uscita.", "Mini-project: a neuron with vectors. ingressi = [4, 1, 2] and pesi = [1, 3, 2]. With a for loop calculate the weighted sum in somma. Then with soglia = 10 and if and else save uscita = 1 if the sum reaches the threshold, otherwise 0. Show somma and then uscita."],
    hint: ["Prima i due vettori e il ciclo per la somma, poi la soglia con if ed else, infine due print.", "First the two vectors and the loop for the sum, then the threshold with if and else, finally two prints."],
    solution: "ingressi = [4, 1, 2]\npesi = [1, 3, 2]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)",
    examples: ["ingressi = [1, 1]\npesi = [2, 2]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)", "somma = 8\nsoglia = 10\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(uscita)"],
    check: { env: { ingressi: [4, 1, 2], pesi: [1, 3, 2], somma: 11, soglia: 10, uscita: 1 }, output: ["11", "1"], contains: "for\\s+\\w+\\s+in\\s+range" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "ingressi = [9, 3, 6]\nprint(ingressi[2])",
      options: [
        { t: ["3", "3"], right: false, why: ["3 è il numero in posizione 1. La posizione 2 è il terzo numero: 6.", "3 is the number at position 1. Position 2 is the third number: 6."] },
        { t: ["6", "6"], right: true, why: ["Posizione 0: 9, posizione 1: 3, posizione 2: 6.", "Position 0: 9, position 1: 3, position 2: 6."] },
        { t: ["9", "9"], right: false, why: ["9 è il primo numero, in posizione 0. Qui chiediamo la posizione 2.", "9 is the first number, at position 0. Here we ask for position 2."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva pesi = [5, 2, 7] e mostra il secondo numero della lista usando la sua posizione.", "Write the code that saves pesi = [5, 2, 7] and shows the second number in the list using its position."],
      solution: "pesi = [5, 2, 7]\nprint(pesi[1])",
      check: { env: { pesi: [5, 2, 7] }, output: ["2"], contains: "pesi\\[1\\]" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "ingressi = [3, 3]\npesi = [2, 2]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)",
      options: [
        { t: ["12", "12"], right: true, why: ["Ogni posizione dà 3 * 2, cioè 6. Due posizioni: 6 + 6 fa 12.", "Each position gives 3 * 2, which is 6. Two positions: 6 + 6 makes 12."] },
        { t: ["6", "6"], right: false, why: ["6 è il prodotto di una posizione sola. Il ciclo passa per tutte e due: 6 + 6 fa 12.", "6 is the product of just one position. The loop goes through both: 6 + 6 makes 12."] },
        { t: ["36", "36"], right: false, why: ["36 è 6 * 6. I prodotti delle posizioni si sommano: 6 + 6 fa 12.", "36 is 6 * 6. The position products are added: 6 + 6 makes 12."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva ingressi = [2, 5] e pesi = [4, 1], poi con un ciclo for calcola la somma pesata in somma e la mostra.", "Write the code that saves ingressi = [2, 5] and pesi = [4, 1], then with a for loop calculates the weighted sum in somma and shows it."],
      solution: "ingressi = [2, 5]\npesi = [4, 1]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)",
      check: { env: { ingressi: [2, 5], pesi: [4, 1], somma: 13 }, output: ["13"], contains: "for\\s+\\w+\\s+in\\s+range" }
    },
    {
      type: "choice",
      q: ["Perché ingressi e pesi devono avere lo stesso numero di elementi?", "Why must ingressi and pesi have the same number of elements?"],
      options: [
        { t: ["Perché ogni ingresso deve avere il suo peso, posizione per posizione", "Because every input must have its weight, position by position"], right: true, why: ["Ogni ingresso è moltiplicato per il peso nella sua posizione: se manca un peso, quella posizione non si può calcolare.", "Each input is multiplied by the weight at its position: if a weight is missing, that position cannot be calculated."] },
        { t: ["Perché Python non accetta liste di lunghezze diverse", "Because Python does not accept lists of different lengths"], right: false, why: ["Python accetta liste di qualsiasi lunghezza. Il problema è il calcolo: ogni ingresso ha bisogno del suo peso.", "Python accepts lists of any length. The problem is the calculation: every input needs its weight."] },
        { t: ["Perché così la somma viene sempre 0", "Because that way the sum is always 0"], right: false, why: ["La somma dipende dai numeri, non dalle lunghezze. Serve un peso per ogni ingresso.", "The sum depends on the numbers, not on the lengths. You need one weight for each input."] }
      ]
    }
  ]
},
{
  n: 23, level: 3,
  title: ["Addestramento e gradiente intuitivo", "Training and the intuitive gradient"],
  objective: ["Capire il giro dell'apprendimento: la rete sbaglia, misuriamo l'errore, correggiamo un po' i pesi e riproviamo.", "Understand the learning loop: the network makes a mistake, we measure the error, adjust the weights a little, and try again."],
  guide: [
    ["All'inizio i pesi sono quasi a caso: la rete sbaglia.", "At the start the weights are almost random: the network makes mistakes."],
    ["L'errore dice di quanto la risposta è lontana da quella giusta.", "The error says how far the answer is from the right one."],
    ["Si corregge il peso un po' alla volta, nella direzione giusta.", "You adjust the weight a little at a time, in the right direction."],
    ["Ripetendo tante volte, l'errore diventa sempre più piccolo.", "By repeating many times, the error gets smaller and smaller."]
  ],
  topics: [
    {
      name: ["Misurare l'errore", "Measuring the error"],
      explain: [
        ["Finora abbiamo scelto noi i pesi. Ma una rete vera li impara da sola, provando. Questo imparare si chiama addestramento.", "So far we chose the weights ourselves. But a real network learns them on its own, by trying. This learning is called training."],
        ["Per imparare serve sapere quanto si è sbagliato. La risposta che la rete dà si chiama previsione. La risposta giusta si chiama valore desiderato.", "To learn, you need to know how wrong you were. The answer the network gives is called the prediction. The right answer is called the desired value."],
        ["La differenza tra valore desiderato e previsione si chiama errore: errore = desiderato - previsione. Se l'errore è positivo, la previsione è troppo bassa. Se è negativo, è troppo alta. Se è 0, è giusta.", "The difference between the desired value and the prediction is called the error: errore = desiderato - previsione. If the error is positive, the prediction is too low. If it is negative, it is too high. If it is 0, it is right."]
      ],
      code: "previsione = 3\ndesiderato = 8\nerrore = desiderato - previsione\nprint(errore)",
      sim: ["Guarda: la rete prevede 3, ma la risposta giusta è 8. L'errore è 8 - 3, cioè 5. È positivo: la previsione è troppo bassa, mancano 5.", "Watch: the network predicts 3, but the right answer is 8. The error is 8 - 3, which is 5. It is positive: the prediction is too low, 5 are missing."],
      simCode: "previsione = 3\ndesiderato = 8\nerrore = desiderato - previsione\nprint(errore)",
      practice: {
        q: ["La previsione è 10 e il valore desiderato è 6. Quanto vale l'errore?", "The prediction is 10 and the desired value is 6. How much is the error?"],
        options: [["4", "4"], ["-4", "-4"], ["16", "16"]],
        correct: 1,
        why: ["Errore = desiderato - previsione = 6 - 10 = -4. È negativo: la previsione è troppo alta.", "Error = desired - prediction = 6 - 10 = -4. It is negative: the prediction is too high."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "previsione = 7\ndesiderato = 7\nerrore = desiderato - previsione\nprint(errore)",
        options: [
          { t: ["0", "0"], right: true, why: ["7 - 7 fa 0: la previsione è uguale al valore desiderato, nessun errore.", "7 - 7 makes 0: the prediction equals the desired value, no error."] },
          { t: ["7", "7"], right: false, why: ["7 è la previsione. L'errore è la differenza: 7 - 7 fa 0.", "7 is the prediction. The error is the difference: 7 - 7 makes 0."] },
          { t: ["14", "14"], right: false, why: ["14 sarebbe la somma. L'errore è una differenza: desiderato meno previsione.", "14 would be the sum. The error is a difference: desired minus prediction."] }
        ],
        hint: ["Sottrai la previsione dal valore desiderato.", "Subtract the prediction from the desired value."]
      },
      compose: {
        q: ["Componi la riga che calcola l'errore: desiderato meno previsione.", "Build the line that calculates the error: desired minus prediction."],
        pieces: ["errore", "=", "desiderato", "-", "previsione", "+"],
        correct: ["errore", "=", "desiderato", "-", "previsione"],
        why: ["L'errore è il valore desiderato meno la previsione: il segno dice se manca o se avanza.", "The error is the desired value minus the prediction: the sign says whether something is missing or extra."],
        solution: "errore = desiderato - previsione"
      },
      write: {
        q: ["Scrivi il codice che salva previsione = 2 e desiderato = 9, poi calcola errore = desiderato - previsione e mostra errore.", "Write the code that saves previsione = 2 and desiderato = 9, then calculates errore = desiderato - previsione and shows errore."],
        hint: ["Due righe con =, poi la riga dell'errore, poi print(errore).", "Two lines with =, then the error line, then print(errore)."],
        solution: "previsione = 2\ndesiderato = 9\nerrore = desiderato - previsione\nprint(errore)",
        examples: ["previsione = 5\ndesiderato = 5\nerrore = desiderato - previsione\nprint(errore)", "a = 10\nb = 4\nprint(a - b)"],
        check: { env: { previsione: 2, desiderato: 9, errore: 7 }, output: ["7"], contains: "desiderato\\s*-\\s*previsione" }
      }
    },
    {
      name: ["Correggere un po' il peso", "Adjusting the weight a little"],
      explain: [
        ["Ora correggiamo. Prendiamo il neurone più semplice: un ingresso che vale 1 e un solo peso. La previsione è ingresso per peso, cioè il peso stesso.", "Now we adjust. Take the simplest neuron: one input that is 1 and a single weight. The prediction is input times weight, that is, the weight itself."],
        ["Se l'errore è positivo, la previsione è troppo bassa: il peso va aumentato. Se l'errore è negativo, il peso va diminuito. L'errore dice sia la direzione sia quanto siamo lontani.", "If the error is positive, the prediction is too low: the weight must go up. If the error is negative, the weight must go down. The error says both the direction and how far away we are."],
        ["Non correggiamo tutto in una volta: aggiungiamo al peso solo metà dell'errore. Questa è una simulazione didattica semplificata: nelle reti vere la regola, chiamata gradiente, è più precisa, ma l'idea è la stessa: correggere un po', nella direzione che riduce l'errore.", "We do not fix everything at once: we add only half of the error to the weight. This is a simplified teaching simulation: in real networks the rule, called the gradient, is more precise, but the idea is the same: adjust a little, in the direction that reduces the error."]
      ],
      code: "ingresso = 1\npeso = 0\ndesiderato = 8\nprevisione = ingresso * peso\nerrore = desiderato - previsione\npeso = peso + errore * 0.5\nprint(peso)",
      sim: ["Guarda: il peso parte da 0, quindi la previsione è 0 e l'errore è 8. Aggiungiamo metà dell'errore, cioè 4: il peso diventa 4. È una simulazione didattica: la prossima previsione sarà 4, più vicina a 8.", "Watch: the weight starts at 0, so the prediction is 0 and the error is 8. We add half of the error, which is 4: the weight becomes 4. This is a teaching simulation: the next prediction will be 4, closer to 8."],
      simCode: "ingresso = 1\npeso = 0\ndesiderato = 8\nprevisione = ingresso * peso\nerrore = desiderato - previsione\npeso = peso + errore * 0.5\nprint(peso)",
      practice: {
        q: ["L'errore è positivo. Che cosa bisogna fare al peso, in questo esempio?", "The error is positive. What must be done to the weight, in this example?"],
        options: [["Aumentarlo", "Increase it"], ["Diminuirlo", "Decrease it"], ["Lasciarlo uguale", "Leave it the same"]],
        correct: 0,
        why: ["Errore positivo vuol dire previsione troppo bassa: il peso va aumentato per farla salire.", "A positive error means the prediction is too low: the weight must increase to raise it."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "peso = 10\nerrore = -4\npeso = peso + errore * 0.5\nprint(peso)",
        options: [
          { t: ["8.0", "8.0"], right: true, why: ["Metà dell'errore -4 è -2. Il peso diventa 10 + -2, cioè 8.0: scende, perché la previsione era troppo alta.", "Half of the error -4 is -2. The weight becomes 10 + -2, which is 8.0: it goes down, because the prediction was too high."] },
          { t: ["12.0", "12.0"], right: false, why: ["12 verrebbe aggiungendo 2. Ma l'errore è negativo, quindi la correzione è negativa: il peso scende a 8.0.", "12 would come from adding 2. But the error is negative, so the adjustment is negative: the weight goes down to 8.0."] },
          { t: ["6.0", "6.0"], right: false, why: ["6 verrebbe correggendo tutto l'errore. Qui correggiamo solo metà: 10 - 2 fa 8.0.", "6 would come from fixing the whole error. Here we fix only half: 10 - 2 makes 8.0."] }
        ],
        hint: ["Calcola metà dell'errore, con il suo segno, e aggiungila al peso.", "Calculate half of the error, with its sign, and add it to the weight."]
      },
      compose: {
        q: ["Componi la riga che corregge il peso aggiungendo metà dell'errore.", "Build the line that adjusts the weight by adding half of the error."],
        pieces: ["peso", "=", "peso", "+", "errore", "*", "0.5", "-"],
        correct: ["peso", "=", "peso", "+", "errore", "*", "0.5"],
        why: ["Il nuovo peso è il vecchio peso più metà dell'errore: errore * 0.5.", "The new weight is the old weight plus half of the error: errore * 0.5."],
        solution: "peso = peso + errore * 0.5"
      },
      write: {
        q: ["Scrivi il codice che salva peso = 2 e errore = 6, poi corregge il peso aggiungendo metà dell'errore e mostra peso.", "Write the code that saves peso = 2 and errore = 6, then adjusts the weight by adding half of the error and shows peso."],
        hint: ["Terza riga: peso = peso + errore * 0.5. Poi print(peso).", "Third line: peso = peso + errore * 0.5. Then print(peso)."],
        solution: "peso = 2\nerrore = 6\npeso = peso + errore * 0.5\nprint(peso)",
        examples: ["peso = 0\nerrore = 4\npeso = peso + errore * 0.5\nprint(peso)", "punti = 10\npunti = punti + 2\nprint(punti)"],
        check: { env: { peso: 5, errore: 6 }, output: ["5"], contains: "peso\\s*=\\s*peso\\s*\\+\\s*errore" }
      }
    },
    {
      name: ["Sbaglia, correggi, riprova", "Mistake, adjust, try again"],
      explain: [
        ["Ora mettiamo tutto insieme in un ciclo: prevedi, misura l'errore, correggi un po' il peso, e riprova. Ogni giro completo si chiama passo di addestramento.", "Now we put it all together in a loop: predict, measure the error, adjust the weight a little, and try again. Each complete round is called a training step."],
        ["A ogni giro l'errore diventa più piccolo, perché la previsione si avvicina al valore desiderato. È come scendere un gradino alla volta verso l'errore zero: per questo la regola vera si chiama discesa del gradiente.", "On each round the error gets smaller, because the prediction gets closer to the desired value. It is like going down one step at a time toward zero error: that is why the real rule is called gradient descent."],
        ["Attenzione: questa è una simulazione didattica con un solo peso e una regola semplificata. Una rete vera ha milioni di pesi e usa la formula precisa del gradiente, ma il giro è lo stesso: sbaglia, correggi un po', riprova.", "Careful: this is a teaching simulation with a single weight and a simplified rule. A real network has millions of weights and uses the precise gradient formula, but the loop is the same: mistake, adjust a little, try again."]
      ],
      code: "ingresso = 1\npeso = 0\ndesiderato = 8\nfor giro in range(3):\n    previsione = ingresso * peso\n    print(previsione)\n    errore = desiderato - previsione\n    peso = peso + errore * 0.5\nprint(peso)",
      sim: ["Guarda i giri di questa simulazione didattica: previsione 0, errore 8, peso sale a 4. Previsione 4, errore 4, peso sale a 6. Previsione 6, errore 2, peso sale a 7. L'errore si dimezza a ogni giro e la previsione si avvicina a 8.", "Watch the rounds of this teaching simulation: prediction 0, error 8, weight rises to 4. Prediction 4, error 4, weight rises to 6. Prediction 6, error 2, weight rises to 7. The error halves each round and the prediction gets closer to 8."],
      simCode: "ingresso = 1\npeso = 0\ndesiderato = 8\nfor giro in range(3):\n    previsione = ingresso * peso\n    print(previsione)\n    errore = desiderato - previsione\n    peso = peso + errore * 0.5\nprint(peso)",
      practice: {
        q: ["Che cosa succede all'errore a ogni giro di addestramento, se la correzione è nella direzione giusta?", "What happens to the error on each training round, if the adjustment is in the right direction?"],
        options: [["Diventa più grande", "It gets bigger"], ["Resta sempre uguale", "It always stays the same"], ["Diventa più piccolo", "It gets smaller"]],
        correct: 2,
        why: ["Ogni correzione avvicina la previsione al valore desiderato, quindi l'errore si riduce giro dopo giro.", "Each adjustment brings the prediction closer to the desired value, so the error shrinks round after round."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "peso = 0\ndesiderato = 4\nfor giro in range(2):\n    previsione = peso\n    print(previsione)\n    errore = desiderato - previsione\n    peso = peso + errore * 0.5",
        options: [
          { t: ["0 e poi 2.0", "0 and then 2.0"], right: true, why: ["Primo giro: previsione 0, errore 4, peso sale a 2.0. Secondo giro: previsione 2.0.", "First round: prediction 0, error 4, weight rises to 2.0. Second round: prediction 2.0."] },
          { t: ["0 e poi 4.0", "0 and then 4.0"], right: false, why: ["4.0 verrebbe correggendo tutto l'errore in una volta. Qui correggiamo metà: il peso sale a 2.0.", "4.0 would come from fixing the whole error at once. Here we fix half: the weight rises to 2.0."] },
          { t: ["2.0 e poi 3.0", "2.0 and then 3.0"], right: false, why: ["La prima previsione è il peso iniziale, 0. Solo dopo la correzione il peso diventa 2.0.", "The first prediction is the starting weight, 0. Only after the adjustment does the weight become 2.0."] }
        ],
        hint: ["Segui il ciclo: prima la previsione viene mostrata, poi il peso viene corretto.", "Follow the loop: first the prediction is shown, then the weight is adjusted."]
      },
      compose: {
        q: ["Componi la riga che apre il ciclo di 3 giri di addestramento.", "Build the line that opens the loop of 3 training rounds."],
        pieces: ["for", "giro", "in", "range(3)", ":", "while"],
        correct: ["for", "giro", "in", "range(3)", ":"],
        why: ["for giro in range(3): ripete le righe rientrate 3 volte, una per giro.", "for giro in range(3): repeats the indented lines 3 times, once per round."],
        solution: "for giro in range(3):"
      },
      write: {
        q: ["Scrivi la simulazione didattica: ingresso = 1, peso = 0, desiderato = 16. Con un ciclo di 2 giri: calcola previsione = ingresso * peso, mostra previsione, calcola errore = desiderato - previsione e correggi peso = peso + errore * 0.5.", "Write the teaching simulation: ingresso = 1, peso = 0, desiderato = 16. With a loop of 2 rounds: calculate previsione = ingresso * peso, show previsione, calculate errore = desiderato - previsione, and adjust peso = peso + errore * 0.5."],
        hint: ["Le quattro righe del giro vanno rientrate dentro il for. L'ordine è: previsione, print, errore, correzione.", "The four lines of the round go indented inside the for. The order is: prediction, print, error, adjustment."],
        solution: "ingresso = 1\npeso = 0\ndesiderato = 16\nfor giro in range(2):\n    previsione = ingresso * peso\n    print(previsione)\n    errore = desiderato - previsione\n    peso = peso + errore * 0.5",
        examples: ["peso = 0\ndesiderato = 4\nfor giro in range(2):\n    previsione = peso\n    print(previsione)\n    errore = desiderato - previsione\n    peso = peso + errore * 0.5", "for giro in range(3):\n    print(giro)"],
        check: { env: { ingresso: 1, peso: 12, desiderato: 16, previsione: 8, errore: 8 }, output: ["0", "8"], contains: "for\\s+\\w+\\s+in\\s+range\\(2\\)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto, simulazione didattica: addestra un peso. ingresso = 1, peso = 0, desiderato = 10. Con un ciclo di 3 giri: calcola previsione = ingresso * peso, mostra previsione, calcola errore = desiderato - previsione e correggi peso = peso + errore * 0.5. Alla fine mostra anche peso.", "Mini-project, teaching simulation: train a weight. ingresso = 1, peso = 0, desiderato = 10. With a loop of 3 rounds: calculate previsione = ingresso * peso, show previsione, calculate errore = desiderato - previsione, and adjust peso = peso + errore * 0.5. At the end also show peso."],
    hint: ["Come nell'ultimo argomento, ma con 3 giri e un print(peso) finale fuori dal ciclo, senza rientro.", "As in the last topic, but with 3 rounds and a final print(peso) outside the loop, without indentation."],
    solution: "ingresso = 1\npeso = 0\ndesiderato = 10\nfor giro in range(3):\n    previsione = ingresso * peso\n    print(previsione)\n    errore = desiderato - previsione\n    peso = peso + errore * 0.5\nprint(peso)",
    examples: ["peso = 0\ndesiderato = 6\nfor giro in range(2):\n    previsione = peso\n    print(previsione)\n    errore = desiderato - previsione\n    peso = peso + errore * 0.5", "for giro in range(4):\n    print(giro)"],
    check: { env: { ingresso: 1, peso: 8.75, desiderato: 10, previsione: 7.5, errore: 2.5 }, output: ["0", "5", "7.5", "8.75"], contains: "for\\s+\\w+\\s+in\\s+range\\(3\\)" }
  },
  test: [
    {
      type: "choice",
      q: ["La previsione è 4 e il valore desiderato è 9. Quanto vale l'errore?", "The prediction is 4 and the desired value is 9. How much is the error?"],
      options: [
        { t: ["5", "5"], right: true, why: ["Errore = desiderato - previsione = 9 - 4 = 5. Positivo: la previsione è troppo bassa.", "Error = desired - prediction = 9 - 4 = 5. Positive: the prediction is too low."] },
        { t: ["-5", "-5"], right: false, why: ["-5 sarebbe previsione meno desiderato. L'errore è desiderato meno previsione: 9 - 4 fa 5.", "-5 would be prediction minus desired. The error is desired minus prediction: 9 - 4 makes 5."] },
        { t: ["13", "13"], right: false, why: ["13 è la somma. L'errore è una differenza: 9 - 4 fa 5.", "13 is the sum. The error is a difference: 9 - 4 makes 5."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva previsione = 12 e desiderato = 10, poi calcola errore = desiderato - previsione e mostra errore.", "Write the code that saves previsione = 12 and desiderato = 10, then calculates errore = desiderato - previsione and shows errore."],
      solution: "previsione = 12\ndesiderato = 10\nerrore = desiderato - previsione\nprint(errore)",
      check: { env: { previsione: 12, desiderato: 10, errore: -2 }, output: ["-2"], contains: "desiderato\\s*-\\s*previsione" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "peso = 6\nerrore = 4\npeso = peso + errore * 0.5\nprint(peso)",
      options: [
        { t: ["10.0", "10.0"], right: false, why: ["10 verrebbe aggiungendo tutto l'errore. Qui aggiungiamo metà: 6 + 2 fa 8.0.", "10 would come from adding the whole error. Here we add half: 6 + 2 makes 8.0."] },
        { t: ["8.0", "8.0"], right: true, why: ["Metà dell'errore 4 è 2. Il peso diventa 6 + 2, cioè 8.0.", "Half of the error 4 is 2. The weight becomes 6 + 2, which is 8.0."] },
        { t: ["4.0", "4.0"], right: false, why: ["4 verrebbe sottraendo. L'errore è positivo, quindi il peso sale: 6 + 2 fa 8.0.", "4 would come from subtracting. The error is positive, so the weight rises: 6 + 2 makes 8.0."] }
      ]
    },
    {
      type: "write",
      q: ["Simulazione didattica: scrivi il codice con peso = 0 e desiderato = 8. Con un ciclo di 2 giri: previsione = peso, mostra previsione, errore = desiderato - previsione, peso = peso + errore * 0.5.", "Teaching simulation: write the code with peso = 0 and desiderato = 8. With a loop of 2 rounds: previsione = peso, show previsione, errore = desiderato - previsione, peso = peso + errore * 0.5."],
      solution: "peso = 0\ndesiderato = 8\nfor giro in range(2):\n    previsione = peso\n    print(previsione)\n    errore = desiderato - previsione\n    peso = peso + errore * 0.5",
      check: { env: { peso: 6, desiderato: 8, previsione: 4, errore: 4 }, output: ["0", "4"], contains: "for\\s+\\w+\\s+in\\s+range\\(2\\)" }
    },
    {
      type: "choice",
      q: ["Perché si corregge il peso solo un po' alla volta, invece di tutto in una volta?", "Why is the weight adjusted only a little at a time, instead of all at once?"],
      options: [
        { t: ["Perché correggendo troppo si rischia di andare oltre e sbagliare dall'altra parte", "Because adjusting too much risks going too far and being wrong on the other side"], right: true, why: ["Passi piccoli e ripetuti avvicinano all'errore zero senza saltare oltre il valore giusto.", "Small repeated steps approach zero error without jumping past the right value."] },
        { t: ["Perché Python non sa fare correzioni grandi", "Because Python cannot do big adjustments"], right: false, why: ["Python fa qualsiasi calcolo. I passi piccoli servono a non andare oltre il valore giusto.", "Python does any calculation. Small steps are to avoid going past the right value."] },
        { t: ["Perché l'errore deve restare grande", "Because the error must stay big"], right: false, why: ["Al contrario: vogliamo che l'errore diventi piccolo. I passi piccoli lo riducono senza esagerare.", "On the contrary: we want the error to become small. Small steps reduce it without overdoing it."] }
      ]
    }
  ]
},
{
  n: 24, level: 3,
  title: ["Immagini e testo come numeri", "Images and text as numbers"],
  objective: ["Capire che una rete riceve solo numeri: i pixel di un'immagine e le parole di un testo diventano numeri.", "Understand that a network receives only numbers: the pixels of an image and the words of a text become numbers."],
  guide: [
    ["Una rete riceve solo numeri, niente altro.", "A network receives only numbers, nothing else."],
    ["Un'immagine è una griglia di puntini chiamati pixel.", "An image is a grid of little dots called pixels."],
    ["Ogni pixel diventa un numero: la sua luminosità.", "Each pixel becomes a number: its brightness."],
    ["Anche lettere e parole possono diventare numeri.", "Letters and words can become numbers too."]
  ],
  topics: [
    {
      name: ["Il pixel: un puntino, un numero", "The pixel: one dot, one number"],
      explain: [
        ["Una rete riceve solo numeri. Ma allora come fa a guardare un'immagine? Prima l'immagine viene trasformata in numeri.", "A network receives only numbers. But then how does it look at an image? First the image is turned into numbers."],
        ["Un'immagine sullo schermo è fatta di tanti puntini uno accanto all'altro. Ogni puntino si chiama pixel.", "An image on a screen is made of many little dots side by side. Each dot is called a pixel."],
        ["In questa lezione usiamo una versione semplificata e didattica: immagini in bianco e nero, dove ogni pixel è un numero da 0 a 255. 0 vuol dire nero, 255 vuol dire bianco, e i numeri in mezzo sono grigi.", "In this lesson we use a simplified teaching version: black-and-white images, where each pixel is a number from 0 to 255. 0 means black, 255 means white, and the numbers in between are grays."]
      ],
      code: "pixel1 = 0\npixel2 = 255\npixel3 = 128\nprint(pixel1)\nprint(pixel2)\nprint(pixel3)",
      sim: ["Guarda: pixel1 vale 0, cioè nero. pixel2 vale 255, cioè bianco. pixel3 vale 128, circa a metà: un grigio. Tre puntini sono diventati tre numeri.", "Watch: pixel1 is 0, that is, black. pixel2 is 255, that is, white. pixel3 is 128, about halfway: a gray. Three dots have become three numbers."],
      simCode: "pixel1 = 0\npixel2 = 255\npixel3 = 128\nprint(pixel1)\nprint(pixel2)\nprint(pixel3)",
      practice: {
        q: ["Nella nostra versione semplificata, che cosa vuol dire un pixel che vale 255?", "In our simplified version, what does a pixel worth 255 mean?"],
        options: [["Nero", "Black"], ["Bianco", "White"], ["Rosso", "Red"]],
        correct: 1,
        why: ["255 è il valore massimo: bianco. 0 è nero, i valori in mezzo sono grigi.", "255 is the maximum value: white. 0 is black, the values in between are grays."]
      },
      choice: {
        q: ["Una riga di pixel vale [0, 0, 255]. Come appare questa riga?", "A row of pixels is [0, 0, 255]. How does this row look?"],
        code: "riga = [0, 0, 255]",
        options: [
          { t: ["Due puntini neri e uno bianco", "Two black dots and one white"], right: true, why: ["0 vuol dire nero e 255 vuol dire bianco: nero, nero, bianco.", "0 means black and 255 means white: black, black, white."] },
          { t: ["Tre puntini bianchi", "Three white dots"], right: false, why: ["Solo il terzo pixel vale 255. I primi due valgono 0, cioè nero.", "Only the third pixel is 255. The first two are 0, that is, black."] },
          { t: ["Tre puntini neri", "Three black dots"], right: false, why: ["I primi due sono neri, ma il terzo vale 255: è bianco.", "The first two are black, but the third is 255: it is white."] }
        ],
        hint: ["Traduci ogni numero: 0 nero, 255 bianco.", "Translate each number: 0 black, 255 white."]
      },
      compose: {
        q: ["Componi la riga che salva in riga la lista di pixel 0, 128 e 255.", "Build the line that saves the pixel list 0, 128, and 255 in riga."],
        pieces: ["riga", "=", "[0, 128, 255]", "pixel"],
        correct: ["riga", "=", "[0, 128, 255]"],
        why: ["La riga di pixel è una lista di numeri tra parentesi quadre.", "The row of pixels is a list of numbers in square brackets."],
        solution: "riga = [0, 128, 255]"
      },
      write: {
        q: ["Scrivi il codice che salva riga = [255, 0, 255] e mostra il pixel in mezzo usando la sua posizione.", "Write the code that saves riga = [255, 0, 255] and shows the middle pixel using its position."],
        hint: ["Il pixel in mezzo sta in posizione 1: print(riga[1]).", "The middle pixel is at position 1: print(riga[1])."],
        solution: "riga = [255, 0, 255]\nprint(riga[1])",
        examples: ["riga = [0, 255]\nprint(riga[0])", "pixel = 200\nprint(pixel)"],
        check: { env: { riga: [255, 0, 255] }, output: ["0"], contains: "riga\\[1\\]" }
      }
    },
    {
      name: ["L'immagine è una lista di liste", "The image is a list of lists"],
      explain: [
        ["Un'immagine ha più righe di pixel, una sotto l'altra. Nel codice la scriviamo come una lista di liste: ogni elemento della lista grande è una riga.", "An image has several rows of pixels, one below another. In code we write it as a list of lists: each element of the big list is a row."],
        ["Per prendere un pixel servono due posizioni: prima la riga, poi la posizione dentro la riga. immagine[0][1] vuol dire: prima riga, secondo pixel.", "To take a pixel you need two positions: first the row, then the position inside the row. immagine[0][1] means: first row, second pixel."],
        ["Così un'intera immagine diventa numeri ordinati: è il vettore di ingressi che la rete riceve, solo molto più lungo.", "This way a whole image becomes ordered numbers: it is the input vector the network receives, only much longer."]
      ],
      code: "immagine = [[0, 255], [255, 0]]\nprint(immagine[0])\nprint(immagine[0][1])\nprint(immagine[1][0])",
      sim: ["Guarda: immagine[0] è la prima riga, [0, 255]. immagine[0][1] è il secondo pixel di quella riga: 255, bianco. immagine[1][0] è il primo pixel della seconda riga: 255.", "Watch: immagine[0] is the first row, [0, 255]. immagine[0][1] is the second pixel of that row: 255, white. immagine[1][0] is the first pixel of the second row: 255."],
      simCode: "immagine = [[0, 255], [255, 0]]\nprint(immagine[0][1])",
      practice: {
        q: ["immagine vale [[10, 20], [30, 40]]. Quanto vale immagine[1][0]?", "immagine is [[10, 20], [30, 40]]. How much is immagine[1][0]?"],
        options: [["20", "20"], ["30", "30"], ["40", "40"]],
        correct: 1,
        why: ["Prima posizione 1: la seconda riga, [30, 40]. Poi posizione 0 dentro la riga: 30.", "First position 1: the second row, [30, 40]. Then position 0 inside the row: 30."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "immagine = [[0, 0], [0, 255]]\nprint(immagine[1][1])",
        options: [
          { t: ["0", "0"], right: false, why: ["Tre pixel valgono 0, ma quello chiesto è in seconda riga, seconda posizione: vale 255.", "Three pixels are 0, but the one asked for is in the second row, second position: it is 255."] },
          { t: ["255", "255"], right: true, why: ["Seconda riga: [0, 255]. Seconda posizione dentro la riga: 255, il pixel bianco.", "Second row: [0, 255]. Second position inside the row: 255, the white pixel."] },
          { t: ["[0, 255]", "[0, 255]"], right: false, why: ["[0, 255] è tutta la seconda riga. Con la seconda posizione prendiamo un pixel solo: 255.", "[0, 255] is the whole second row. With the second position we take a single pixel: 255."] }
        ],
        hint: ["Prima scegli la riga con la prima posizione, poi il pixel con la seconda.", "First choose the row with the first position, then the pixel with the second."]
      },
      compose: {
        q: ["Componi il modo per prendere il pixel in prima riga, seconda posizione.", "Build the way to take the pixel in the first row, second position."],
        pieces: ["immagine", "[0]", "[1]", "[2]"],
        correct: ["immagine", "[0]", "[1]"],
        why: ["Prima la riga, posizione 0, poi il pixel dentro la riga, posizione 1.", "First the row, position 0, then the pixel inside the row, position 1."],
        solution: "immagine[0][1]"
      },
      write: {
        q: ["Scrivi il codice che salva immagine = [[100, 200], [50, 0]] e mostra il pixel in seconda riga, prima posizione.", "Write the code that saves immagine = [[100, 200], [50, 0]] and shows the pixel in the second row, first position."],
        hint: ["Seconda riga vuol dire posizione 1, prima posizione dentro la riga vuol dire 0: print(immagine[1][0]).", "Second row means position 1, first position inside the row means 0: print(immagine[1][0])."],
        solution: "immagine = [[100, 200], [50, 0]]\nprint(immagine[1][0])",
        examples: ["immagine = [[1, 2], [3, 4]]\nprint(immagine[0][0])", "riga = [9, 8]\nprint(riga[1])"],
        check: { env: { immagine: [[100, 200], [50, 0]] }, output: ["50"], contains: "immagine\\[1\\]\\[0\\]" }
      }
    },
    {
      name: ["Anche il testo diventa numeri", "Text becomes numbers too"],
      explain: [
        ["Anche un testo deve diventare numeri, perché la rete riceve solo numeri. L'idea più semplice: dare un numero a ogni lettera o a ogni parola.", "Text must become numbers too, because the network receives only numbers. The simplest idea: give a number to each letter or each word."],
        ["Nel codice usiamo un dizionario, che conosci già: a ogni lettera corrisponde un numero. Poi una parola diventa una lista di numeri, lettera per lettera.", "In code we use a dictionary, which you already know: each letter corresponds to a number. Then a word becomes a list of numbers, letter by letter."],
        ["Questa è una versione didattica semplificata: i sistemi veri usano modi più intelligenti, ma il principio è lo stesso: prima il testo diventa numeri, poi la rete calcola.", "This is a simplified teaching version: real systems use smarter ways, but the principle is the same: first the text becomes numbers, then the network calculates."]
      ],
      code: "codici = {\"a\": 1, \"b\": 2, \"c\": 3}\nparola = [codici[\"c\"], codici[\"a\"], codici[\"b\"]]\nprint(parola)",
      sim: ["Guarda: nel dizionario a vale 1, b vale 2, c vale 3. La parola cab diventa la lista [3, 1, 2]: tre numeri, pronti per la rete.", "Watch: in the dictionary a is 1, b is 2, c is 3. The word cab becomes the list [3, 1, 2]: three numbers, ready for the network."],
      simCode: "codici = {\"a\": 1, \"b\": 2, \"c\": 3}\nprint(codici[\"b\"])",
      practice: {
        q: ["Perché il testo deve diventare numeri prima di entrare nella rete?", "Why must text become numbers before entering the network?"],
        options: [["Perché la rete riceve e calcola solo numeri", "Because the network receives and calculates only numbers"], ["Perché le lettere occupano troppa memoria", "Because letters take up too much memory"], ["Perché Python non conosce le lettere", "Because Python does not know letters"]],
        correct: 0,
        why: ["I neuroni moltiplicano e sommano numeri: senza numeri non possono calcolare.", "Neurons multiply and add numbers: without numbers they cannot calculate."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "codici = {\"a\": 1, \"b\": 2}\nparola = [codici[\"b\"], codici[\"a\"]]\nprint(parola)",
        options: [
          { t: ["[1, 2]", "[1, 2]"], right: false, why: ["L'ordine è b poi a, quindi i numeri sono 2 poi 1: [2, 1].", "The order is b then a, so the numbers are 2 then 1: [2, 1]."] },
          { t: ["[2, 1]", "[2, 1]"], right: true, why: ["b vale 2 e a vale 1: la parola ba diventa [2, 1].", "b is 2 and a is 1: the word ba becomes [2, 1]."] },
          { t: ["ba", "ba"], right: false, why: ["La lista contiene i numeri del dizionario, non le lettere: viene mostrato [2, 1].", "The list contains the dictionary numbers, not the letters: it shows [2, 1]."] }
        ],
        hint: ["Cerca nel dizionario il numero di ogni lettera, in ordine.", "Look up each letter's number in the dictionary, in order."]
      },
      compose: {
        q: ["Componi il modo per prendere dal dizionario codici il numero della lettera a.", "Build the way to take the number of the letter a from the codici dictionary."],
        pieces: ["codici", "[\"a\"]", "[\"b\"]"],
        correct: ["codici", "[\"a\"]"],
        why: ["Dal dizionario si prende un valore con la sua chiave tra parentesi quadre: codici[\"a\"].", "From a dictionary you take a value with its key in square brackets: codici[\"a\"]."],
        solution: "codici[\"a\"]"
      },
      write: {
        q: ["Scrivi il codice che salva codici = {\"x\": 5, \"y\": 6}, poi salva in parola la lista con il numero di y e poi il numero di x, e mostra parola.", "Write the code that saves codici = {\"x\": 5, \"y\": 6}, then saves in parola the list with the number of y and then the number of x, and shows parola."],
        hint: ["parola = [codici[\"y\"], codici[\"x\"]], poi print(parola).", "parola = [codici[\"y\"], codici[\"x\"]], then print(parola)."],
        solution: "codici = {\"x\": 5, \"y\": 6}\nparola = [codici[\"y\"], codici[\"x\"]]\nprint(parola)",
        examples: ["codici = {\"a\": 1, \"b\": 2}\nparola = [codici[\"a\"], codici[\"b\"]]\nprint(parola)", "eta = {\"Marco\": 30}\nprint(eta[\"Marco\"])"],
        check: { env: { codici: { x: 5, y: 6 }, parola: [6, 5] }, output: ["[6, 5]"], contains: "codici\\[\"y\"\\]" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: un neurone guarda una riga di pixel. riga = [10, 200, 30] e pesi = [0, 1, 0], così conta solo il pixel in mezzo. Con un ciclo for calcola la somma pesata in somma. Poi con soglia = 100 e if ed else salva uscita = 1 se la somma raggiunge la soglia, altrimenti 0. Mostra somma e poi uscita.", "Mini-project: a neuron looks at a row of pixels. riga = [10, 200, 30] and pesi = [0, 1, 0], so only the middle pixel counts. With a for loop calculate the weighted sum in somma. Then with soglia = 100 and if and else save uscita = 1 if the sum reaches the threshold, otherwise 0. Show somma and then uscita."],
    hint: ["Come nel mini-progetto dei vettori: ciclo per la somma, poi soglia con if ed else, infine due print.", "As in the vectors mini-project: loop for the sum, then threshold with if and else, finally two prints."],
    solution: "riga = [10, 200, 30]\npesi = [0, 1, 0]\nsomma = 0\nfor i in range(len(riga)):\n    somma = somma + riga[i] * pesi[i]\nsoglia = 100\nif somma >= soglia:\n    uscita = 1\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)",
    examples: ["riga = [0, 50, 0]\npesi = [0, 1, 0]\nsomma = 0\nfor i in range(len(riga)):\n    somma = somma + riga[i] * pesi[i]\nprint(somma)", "codici = {\"a\": 1}\nprint(codici[\"a\"])"],
    check: { env: { riga: [10, 200, 30], pesi: [0, 1, 0], somma: 200, soglia: 100, uscita: 1 }, output: ["200", "1"], contains: "for\\s+\\w+\\s+in\\s+range" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "immagine = [[255, 0], [0, 0]]\nprint(immagine[0][0])",
      options: [
        { t: ["255", "255"], right: true, why: ["Prima riga, prima posizione: il pixel in alto a sinistra vale 255, bianco.", "First row, first position: the top-left pixel is 255, white."] },
        { t: ["0", "0"], right: false, why: ["Gli altri tre pixel valgono 0, ma quello chiesto è il primo della prima riga: 255.", "The other three pixels are 0, but the one asked for is the first of the first row: 255."] },
        { t: ["[255, 0]", "[255, 0]"], right: false, why: ["[255, 0] è tutta la prima riga. Con la seconda posizione prendiamo un pixel solo: 255.", "[255, 0] is the whole first row. With the second position we take a single pixel: 255."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva riga = [0, 90, 180] e mostra il terzo pixel usando la sua posizione.", "Write the code that saves riga = [0, 90, 180] and shows the third pixel using its position."],
      solution: "riga = [0, 90, 180]\nprint(riga[2])",
      check: { env: { riga: [0, 90, 180] }, output: ["180"], contains: "riga\\[2\\]" }
    },
    {
      type: "choice",
      q: ["Un pixel vale 30, un altro vale 220. Quale dei due è più luminoso, cioè più vicino al bianco?", "One pixel is 30, another is 220. Which of the two is brighter, that is, closer to white?"],
      options: [
        { t: ["Quello che vale 30", "The one worth 30"], right: false, why: ["30 è vicino a 0, il nero: è un grigio scuro. 220 è vicino a 255, il bianco.", "30 is close to 0, black: it is a dark gray. 220 is close to 255, white."] },
        { t: ["Quello che vale 220", "The one worth 220"], right: true, why: ["Più il numero è grande, più il pixel è luminoso: 220 è vicino a 255, il bianco.", "The bigger the number, the brighter the pixel: 220 is close to 255, white."] },
        { t: ["Sono uguali", "They are the same"], right: false, why: ["I numeri sono diversi: 220 è molto più luminoso di 30.", "The numbers are different: 220 is much brighter than 30."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva codici = {\"a\": 1, \"b\": 2, \"c\": 3}, poi salva in parola la lista dei numeri della parola abc, lettera per lettera, e mostra parola.", "Write the code that saves codici = {\"a\": 1, \"b\": 2, \"c\": 3}, then saves in parola the list of numbers of the word abc, letter by letter, and shows parola."],
      solution: "codici = {\"a\": 1, \"b\": 2, \"c\": 3}\nparola = [codici[\"a\"], codici[\"b\"], codici[\"c\"]]\nprint(parola)",
      check: { env: { codici: { a: 1, b: 2, c: 3 }, parola: [1, 2, 3] }, output: ["[1, 2, 3]"], contains: "codici\\[\"a\"\\]" }
    },
    {
      type: "choice",
      q: ["Che cosa riceve una rete quando guarda una foto?", "What does a network receive when it looks at a photo?"],
      options: [
        { t: ["La foto così com'è", "The photo as it is"], right: false, why: ["La rete calcola solo con numeri: prima la foto diventa numeri, pixel per pixel.", "The network calculates only with numbers: first the photo becomes numbers, pixel by pixel."] },
        { t: ["I numeri dei pixel, in ordine", "The pixel numbers, in order"], right: true, why: ["Ogni pixel diventa un numero di luminosità, e la rete riceve quei numeri in ordine.", "Each pixel becomes a brightness number, and the network receives those numbers in order."] },
        { t: ["Solo il nome del file", "Only the file name"], right: false, why: ["Il nome del file non dice niente sui pixel. La rete riceve i numeri dei pixel.", "The file name says nothing about the pixels. The network receives the pixel numbers."] }
      ]
    }
  ]
},
{
  n: 25, level: 3,
  title: ["Mini-progetto: una piccola rete in Python", "Mini-project: a small network in Python"],
  objective: ["Mettere insieme tutto il livello: scrivere una funzione neurone, collegare due neuroni in una rete e farle prendere una decisione. Alla fine, il test finale del livello.", "Put the whole level together: write a neuron function, connect two neurons into a network, and let it make a decision. At the end, the final level test."],
  guide: [
    ["Una funzione può fare il lavoro di un neurone: riceve ingressi e pesi, restituisce la somma pesata.", "A function can do a neuron's job: it receives inputs and weights, and returns the weighted sum."],
    ["Con la stessa funzione crei tanti neuroni: cambiano solo i pesi.", "With the same function you create many neurons: only the weights change."],
    ["Le uscite dei neuroni entrano nel neurone finale, che decide con una soglia.", "The neurons' outputs enter the final neuron, which decides with a threshold."],
    ["Alla fine di questa lezione c'è il test finale di tutto il livello.", "At the end of this lesson there is the final test for the whole level."]
  ],
  topics: [
    {
      name: ["Una funzione che fa il neurone", "A function that acts as the neuron"],
      explain: [
        ["Nel Livello 1 hai imparato le funzioni: un gruppo di istruzioni con un nome, che riceve valori e può restituire un risultato con return.", "In Level 1 you learned functions: a group of instructions with a name, that receives values and can give back a result with return."],
        ["Ora scriviamo una funzione chiamata neurone. Riceve due vettori, ingressi e pesi, calcola la somma pesata con un ciclo e la restituisce.", "Now we write a function called neurone. It receives two vectors, ingressi and pesi, calculates the weighted sum with a loop, and returns it."],
        ["Così il calcolo del neurone si scrive una volta sola. Ogni volta che chiami la funzione con pesi diversi, ottieni un neurone diverso.", "This way the neuron calculation is written only once. Every time you call the function with different weights, you get a different neuron."]
      ],
      code: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nprint(neurone([3, 5], [2, 1]))",
      sim: ["Guarda: chiamiamo neurone con ingressi [3, 5] e pesi [2, 1]. Dentro la funzione il ciclo calcola 3 * 2 + 5 * 1, cioè 11. return restituisce 11, che viene mostrato.", "Watch: we call neurone with inputs [3, 5] and weights [2, 1]. Inside the function the loop calculates 3 * 2 + 5 * 1, which is 11. return gives back 11, which is shown."],
      simCode: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nprint(neurone([3, 5], [2, 1]))",
      practice: {
        q: ["Che cosa restituisce la funzione neurone?", "What does the neurone function return?"],
        options: [["La somma pesata degli ingressi", "The weighted sum of the inputs"], ["La lista dei pesi", "The list of weights"], ["Il numero di ingressi", "The number of inputs"]],
        correct: 0,
        why: ["La funzione moltiplica ogni ingresso per il suo peso, somma i prodotti e restituisce quella somma.", "The function multiplies each input by its weight, adds the products, and returns that sum."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nprint(neurone([2, 2], [3, 1]))",
        options: [
          { t: ["8", "8"], right: true, why: ["2 * 3 fa 6 e 2 * 1 fa 2. La somma pesata è 6 + 2, cioè 8.", "2 * 3 makes 6 and 2 * 1 makes 2. The weighted sum is 6 + 2, which is 8."] },
          { t: ["4", "4"], right: false, why: ["4 è la somma degli ingressi senza pesi. Con i pesi i prodotti sono 6 e 2: totale 8.", "4 is the sum of the inputs without weights. With the weights the products are 6 and 2: total 8."] },
          { t: ["12", "12"], right: false, why: ["12 è 6 * 2, il prodotto dei prodotti. Qui i prodotti si sommano: 6 + 2 fa 8.", "12 is 6 * 2, the product of the products. Here the products are added: 6 + 2 makes 8."] }
        ],
        hint: ["Fai il ciclo a mano: posizione 0, poi posizione 1.", "Do the loop by hand: position 0, then position 1."]
      },
      compose: {
        q: ["Componi la prima riga della funzione neurone, con i suoi due ingressi.", "Build the first line of the neurone function, with its two inputs."],
        pieces: ["def", "neurone(ingressi, pesi)", ":", "return"],
        correct: ["def", "neurone(ingressi, pesi)", ":"],
        why: ["Una funzione inizia con def, poi il nome con i valori che riceve tra parentesi, poi i due punti.", "A function starts with def, then the name with the values it receives in parentheses, then the colon."],
        solution: "def neurone(ingressi, pesi):"
      },
      write: {
        q: ["Scrivi la funzione neurone(ingressi, pesi) che calcola la somma pesata con un ciclo e la restituisce con return. Poi mostra neurone([4, 1], [1, 2]).", "Write the function neurone(ingressi, pesi) that calculates the weighted sum with a loop and returns it with return. Then show neurone([4, 1], [1, 2])."],
        hint: ["Dentro la funzione: somma = 0, ciclo for, riga somma = somma + ingressi[i] * pesi[i], poi return somma. Fuori, il print con la chiamata.", "Inside the function: somma = 0, for loop, line somma = somma + ingressi[i] * pesi[i], then return somma. Outside, the print with the call."],
        solution: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nprint(neurone([4, 1], [1, 2]))",
        examples: ["def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nprint(neurone([1, 1], [1, 1]))", "def doppio(n):\n    return n * 2\nprint(doppio(5))"],
        check: { output: ["6"], contains: "def\\s+neurone\\s*\\(\\s*ingressi\\s*,\\s*pesi\\s*\\)" }
      }
    },
    {
      name: ["Due neuroni, una rete", "Two neurons, one network"],
      explain: [
        ["Ora usiamo la funzione due volte, con pesi diversi: otteniamo due neuroni che guardano gli stessi ingressi in modo diverso. È il primo strato della rete.", "Now we use the function twice, with different weights: we get two neurons that look at the same inputs in different ways. This is the network's first layer."],
        ["Poi un terzo neurone riceve le due uscite come ingressi e le combina con i suoi pesi: è il secondo strato, che produce l'uscita finale.", "Then a third neuron receives the two outputs as inputs and combines them with its weights: this is the second layer, which produces the final output."],
        ["Ecco la rete completa: ingressi, primo strato, secondo strato, uscita. Piccola, ma con la stessa struttura delle reti vere.", "Here is the complete network: inputs, first layer, second layer, output. Small, but with the same structure as real networks."]
      ],
      code: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\ningressi = [3, 1]\nn1 = neurone(ingressi, [2, 1])\nn2 = neurone(ingressi, [1, 3])\nuscita = neurone([n1, n2], [1, 1])\nprint(n1)\nprint(n2)\nprint(uscita)",
      sim: ["Guarda: n1 calcola 3 * 2 + 1 * 1, cioè 7. n2 calcola 3 * 1 + 1 * 3, cioè 6. Poi il neurone finale riceve [7, 6] con pesi [1, 1]: uscita è 13.", "Watch: n1 calculates 3 * 2 + 1 * 1, which is 7. n2 calculates 3 * 1 + 1 * 3, which is 6. Then the final neuron receives [7, 6] with weights [1, 1]: the output is 13."],
      simCode: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\ningressi = [3, 1]\nn1 = neurone(ingressi, [2, 1])\nn2 = neurone(ingressi, [1, 3])\nuscita = neurone([n1, n2], [1, 1])\nprint(uscita)",
      practice: {
        q: ["Nella rete, che cosa riceve come ingressi il neurone finale?", "In the network, what does the final neuron receive as inputs?"],
        options: [["Gli ingressi iniziali", "The starting inputs"], ["Le uscite dei neuroni del primo strato", "The outputs of the first layer's neurons"], ["La soglia", "The threshold"]],
        correct: 1,
        why: ["L'uscita di uno strato è l'ingresso dello strato dopo: il neurone finale riceve n1 e n2.", "One layer's output is the next layer's input: the final neuron receives n1 and n2."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nn1 = neurone([2, 4], [1, 0])\nn2 = neurone([2, 4], [0, 1])\nprint(n1)\nprint(n2)",
        options: [
          { t: ["2 e poi 4", "2 and then 4"], right: true, why: ["n1: 2 * 1 + 4 * 0 fa 2, guarda solo il primo ingresso. n2: 2 * 0 + 4 * 1 fa 4, guarda solo il secondo.", "n1: 2 * 1 + 4 * 0 makes 2, it looks only at the first input. n2: 2 * 0 + 4 * 1 makes 4, it looks only at the second."] },
          { t: ["6 e poi 6", "6 and then 6"], right: false, why: ["6 è la somma senza pesi. Con questi pesi ogni neurone guarda un ingresso solo: 2 e 4.", "6 is the sum without weights. With these weights each neuron looks at one input only: 2 and 4."] },
          { t: ["4 e poi 2", "4 and then 2"], right: false, why: ["L'ordine è rovesciato: n1 vale 2 e viene mostrato per primo, poi n2 vale 4.", "The order is swapped: n1 is 2 and is shown first, then n2 is 4."] }
        ],
        hint: ["Un peso 0 spegne quell'ingresso: guarda quale ingresso resta acceso in ogni neurone.", "A weight of 0 switches that input off: look at which input stays on in each neuron."]
      },
      compose: {
        q: ["Componi la riga che calcola n2 chiamando neurone con ingressi e pesi [1, 3].", "Build the line that calculates n2 by calling neurone with ingressi and weights [1, 3]."],
        pieces: ["n2", "=", "neurone(ingressi, [1, 3])", "print"],
        correct: ["n2", "=", "neurone(ingressi, [1, 3])"],
        why: ["Si chiama la funzione con gli ingressi e i pesi di questo neurone, e il risultato si salva in n2.", "You call the function with the inputs and this neuron's weights, and save the result in n2."],
        solution: "n2 = neurone(ingressi, [1, 3])"
      },
      write: {
        q: ["Scrivi la funzione neurone(ingressi, pesi) con ciclo e return. Poi ingressi = [2, 3], n1 = neurone(ingressi, [1, 2]), n2 = neurone(ingressi, [2, 1]) e uscita = neurone([n1, n2], [1, 1]). Mostra n1, n2 e uscita, uno per riga.", "Write the neurone(ingressi, pesi) function with loop and return. Then ingressi = [2, 3], n1 = neurone(ingressi, [1, 2]), n2 = neurone(ingressi, [2, 1]), and uscita = neurone([n1, n2], [1, 1]). Show n1, n2, and uscita, one per line."],
        hint: ["Prima la funzione completa, poi le quattro righe della rete, infine tre print.", "First the complete function, then the four network lines, finally three prints."],
        solution: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\ningressi = [2, 3]\nn1 = neurone(ingressi, [1, 2])\nn2 = neurone(ingressi, [2, 1])\nuscita = neurone([n1, n2], [1, 1])\nprint(n1)\nprint(n2)\nprint(uscita)",
        examples: ["def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nprint(neurone([1, 2], [2, 2]))", "def somma_lista(numeri):\n    totale = 0\n    for n in numeri:\n        totale = totale + n\n    return totale\nprint(somma_lista([1, 2, 3]))"],
        check: { env: { ingressi: [2, 3], n1: 8, n2: 7, uscita: 15 }, output: ["8", "7", "15"], contains: "neurone\\(\\[n1,\\s*n2\\]" }
      }
    },
    {
      name: ["La decisione finale", "The final decision"],
      explain: [
        ["L'ultimo passo: trasformare l'uscita in una decisione. Come nella prima lezione del livello, usiamo una soglia con if ed else.", "The last step: turn the output into a decision. As in the first lesson of the level, we use a threshold with if and else."],
        ["Se l'uscita raggiunge la soglia, la rete risponde 1, cioè sì. Altrimenti risponde 0, cioè no. Possiamo anche mostrare una parola, per esempio \"sì\" oppure \"no\".", "If the output reaches the threshold, the network answers 1, meaning yes. Otherwise it answers 0, meaning no. We can also show a word, for example \"sì\" or \"no\"."],
        ["Ricorda però la parte più importante: in una rete vera nessuno sceglie i pesi a mano. I pesi vengono imparati con l'addestramento: sbaglia, correggi un po', riprova, milioni di volte.", "But remember the most important part: in a real network nobody chooses the weights by hand. The weights are learned through training: mistake, adjust a little, try again, millions of times."]
      ],
      code: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nuscita = neurone([7, 6], [1, 1])\nif uscita >= 10:\n    print(\"sì\")\nelse:\n    print(\"no\")",
      sim: ["Guarda: il neurone finale calcola 7 * 1 + 6 * 1, cioè 13. 13 raggiunge la soglia 10, quindi viene mostrato sì. La rete ha deciso.", "Watch: the final neuron calculates 7 * 1 + 6 * 1, which is 13. 13 reaches the threshold 10, so sì is shown. The network has decided."],
      simCode: "uscita = 13\nif uscita >= 10:\n    print(\"sì\")\nelse:\n    print(\"no\")",
      practice: {
        q: ["In una rete vera, da dove vengono i pesi?", "In a real network, where do the weights come from?"],
        options: [["Li sceglie una persona uno per uno", "A person chooses them one by one"], ["Vengono imparati con l'addestramento", "They are learned through training"], ["Sono sempre tutti uguali a 1", "They are always all equal to 1"]],
        correct: 1,
        why: ["I pesi si imparano provando: errore, piccola correzione, nuovo tentativo, tante volte.", "Weights are learned by trying: error, small adjustment, new attempt, many times."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "uscita = 9\nif uscita >= 10:\n    print(\"sì\")\nelse:\n    print(\"no\")",
        options: [
          { t: ["sì", "sì"], right: false, why: ["9 è sotto la soglia 10, quindi Python entra nell'else e mostra no.", "9 is below the threshold 10, so Python goes into the else and shows no."] },
          { t: ["no", "no"], right: true, why: ["L'uscita 9 non raggiunge la soglia 10: la decisione è no.", "The output 9 does not reach the threshold 10: the decision is no."] },
          { t: ["9", "9"], right: false, why: ["9 è l'uscita, ma qui viene mostrata la parola della decisione: no.", "9 is the output, but here the decision word is shown: no."] }
        ],
        hint: ["Confronta l'uscita con la soglia: 9 contro 10.", "Compare the output with the threshold: 9 against 10."]
      },
      compose: {
        q: ["Componi la riga di condizione: se l'uscita è maggiore o uguale a 10.", "Build the condition line: if the output is greater than or equal to 10."],
        pieces: ["if", "uscita", ">=", "10", ":", "<"],
        correct: ["if", "uscita", ">=", "10", ":"],
        why: ["if, poi il confronto uscita >= 10, poi i due punti.", "if, then the comparison uscita >= 10, then the colon."],
        solution: "if uscita >= 10:"
      },
      write: {
        q: ["Scrivi il codice che salva uscita = 15, poi con if ed else mostra \"sì\" se uscita è maggiore o uguale a 10, altrimenti mostra \"no\".", "Write the code that saves uscita = 15, then with if and else shows \"sì\" if uscita is greater than or equal to 10, otherwise shows \"no\"."],
        hint: ["if uscita >= 10: con print(\"sì\") rientrato, poi else: con print(\"no\") rientrato.", "if uscita >= 10: with indented print(\"sì\"), then else: with indented print(\"no\")."],
        solution: "uscita = 15\nif uscita >= 10:\n    print(\"sì\")\nelse:\n    print(\"no\")",
        examples: ["uscita = 4\nif uscita >= 10:\n    print(\"sì\")\nelse:\n    print(\"no\")", "eta = 20\nif eta >= 18:\n    print(\"maggiorenne\")\nelse:\n    print(\"minorenne\")"],
        check: { env: { uscita: 15 }, output: ["sì"], contains: "if\\s+uscita\\s*>=\\s*10" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto finale del livello: la tua piccola rete completa. Scrivi la funzione neurone(ingressi, pesi) con ciclo e return. Ingressi: ingressi = [4, 2]. Primo strato: n1 = neurone(ingressi, [2, 1]) e n2 = neurone(ingressi, [1, 2]). Secondo strato: uscita = neurone([n1, n2], [1, 1]). Mostra uscita, poi con if ed else mostra \"sì\" se uscita è maggiore o uguale a 15, altrimenti \"no\".", "Final mini-project of the level: your complete small network. Write the neurone(ingressi, pesi) function with loop and return. Inputs: ingressi = [4, 2]. First layer: n1 = neurone(ingressi, [2, 1]) and n2 = neurone(ingressi, [1, 2]). Second layer: uscita = neurone([n1, n2], [1, 1]). Show uscita, then with if and else show \"sì\" if uscita is greater than or equal to 15, otherwise \"no\"."],
    hint: ["Metti insieme i tre argomenti: funzione, due neuroni più uscita, decisione con la soglia.", "Put the three topics together: function, two neurons plus output, decision with the threshold."],
    solution: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\ningressi = [4, 2]\nn1 = neurone(ingressi, [2, 1])\nn2 = neurone(ingressi, [1, 2])\nuscita = neurone([n1, n2], [1, 1])\nprint(uscita)\nif uscita >= 15:\n    print(\"sì\")\nelse:\n    print(\"no\")",
    examples: ["def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nprint(neurone([1, 3], [2, 1]))", "uscita = 20\nif uscita >= 15:\n    print(\"sì\")\nelse:\n    print(\"no\")"],
    check: { env: { ingressi: [4, 2], n1: 10, n2: 8, uscita: 18 }, output: ["18", "sì"], contains: "def\\s+neurone" }
  },
  test: [
    {
      type: "choice",
      q: ["Test finale di livello. Che cosa mostra questo codice?", "Final level test. What does this code show?"],
      code: "ingressi = [5, 2]\npesi = [2, 3]\nsomma = 0\nfor i in range(len(ingressi)):\n    somma = somma + ingressi[i] * pesi[i]\nprint(somma)",
      options: [
        { t: ["16", "16"], right: true, why: ["5 * 2 fa 10 e 2 * 3 fa 6. La somma pesata è 10 + 6, cioè 16.", "5 * 2 makes 10 and 2 * 3 makes 6. The weighted sum is 10 + 6, which is 16."] },
        { t: ["7", "7"], right: false, why: ["7 è la somma degli ingressi senza pesi. Con i pesi i prodotti sono 10 e 6: totale 16.", "7 is the sum of the inputs without weights. With the weights the products are 10 and 6: total 16."] },
        { t: ["60", "60"], right: false, why: ["60 è 10 * 6, il prodotto dei prodotti. Qui i prodotti si sommano: 10 + 6 fa 16.", "60 is 10 * 6, the product of the products. Here the products are added: 10 + 6 makes 16."] }
      ]
    },
    {
      type: "write",
      q: ["Test finale di livello. Scrivi la funzione neurone(ingressi, pesi) che calcola la somma pesata con un ciclo e la restituisce con return. Poi mostra neurone([3, 3], [2, 2]).", "Final level test. Write the neurone(ingressi, pesi) function that calculates the weighted sum with a loop and returns it with return. Then show neurone([3, 3], [2, 2])."],
      solution: "def neurone(ingressi, pesi):\n    somma = 0\n    for i in range(len(ingressi)):\n        somma = somma + ingressi[i] * pesi[i]\n    return somma\nprint(neurone([3, 3], [2, 2]))",
      check: { output: ["12"], contains: "def\\s+neurone\\s*\\(\\s*ingressi\\s*,\\s*pesi\\s*\\)" }
    },
    {
      type: "choice",
      q: ["Test finale di livello. Simulazione didattica: peso = 0, desiderato = 12. Dopo un giro con previsione = peso, errore = desiderato - previsione e peso = peso + errore * 0.5, quanto vale il peso?", "Final level test. Teaching simulation: peso = 0, desiderato = 12. After one round with previsione = peso, errore = desiderato - previsione, and peso = peso + errore * 0.5, how much is the weight?"],
      options: [
        { t: ["12.0", "12.0"], right: false, why: ["12 verrebbe correggendo tutto l'errore. Qui correggiamo metà: 0 + 6 fa 6.0.", "12 would come from fixing the whole error. Here we fix half: 0 + 6 makes 6.0."] },
        { t: ["6.0", "6.0"], right: true, why: ["Previsione 0, errore 12, metà dell'errore è 6: il peso diventa 6.0.", "Prediction 0, error 12, half of the error is 6: the weight becomes 6.0."] },
        { t: ["0", "0"], right: false, why: ["Il peso cambia a ogni giro: con errore 12 sale di 6 e diventa 6.0.", "The weight changes each round: with error 12 it rises by 6 and becomes 6.0."] }
      ]
    },
    {
      type: "write",
      q: ["Test finale di livello. Scrivi il codice che salva immagine = [[0, 255], [128, 0]] e mostra il pixel in seconda riga, prima posizione.", "Final level test. Write the code that saves immagine = [[0, 255], [128, 0]] and shows the pixel in the second row, first position."],
      solution: "immagine = [[0, 255], [128, 0]]\nprint(immagine[1][0])",
      check: { env: { immagine: [[0, 255], [128, 0]] }, output: ["128"], contains: "immagine\\[1\\]\\[0\\]" }
    },
    {
      type: "choice",
      q: ["Test finale di livello. Perché una rete con molti strati si chiama profonda, cioè deep?", "Final level test. Why is a network with many layers called deep?"],
      options: [
        { t: ["Perché gli strati sono uno dopo l'altro e l'uscita di uno è l'ingresso del successivo", "Because the layers are one after another and one layer's output is the next layer's input"], right: true, why: ["Tanti strati collegati in fila fanno la profondità della rete: da qui deep learning.", "Many layers connected in a row make the network's depth: hence deep learning."] },
        { t: ["Perché i pesi sono numeri molto grandi", "Because the weights are very big numbers"], right: false, why: ["La profondità è il numero di strati, non la grandezza dei pesi.", "Depth is the number of layers, not the size of the weights."] },
        { t: ["Perché la rete guarda immagini scure", "Because the network looks at dark images"], right: false, why: ["Deep vuol dire profondo per gli strati, non per le immagini.", "Deep means deep because of the layers, not because of the images."] }
      ]
    }
  ]
}
];
