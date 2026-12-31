// Livello 3, lezioni extra (seq tra le lezioni esistenti). Ogni testo visibile e' una coppia [italiano, inglese].
// Il codice Python resta uguale nelle due lingue, senza import. Le simulazioni sono didattiche e semplificate:
// dove i numeri sono preparati in anticipo, il testo lo dichiara.
var LESSON_DEFS_XL3 = [
{
  n: 301, seq: 20.5, level: 3,
  title: ["Bias e funzioni di attivazione", "Bias and activation functions"],
  objective: ["Capire che il neurone aggiunge un bias alla somma pesata e poi applica una funzione di attivazione, come ReLU, per produrre l'uscita.", "Understand that the neuron adds a bias to the weighted sum and then applies an activation function, such as ReLU, to produce the output."],
  guide: [
    ["Il bias è un numero in più, sempre aggiunto alla somma pesata.", "The bias is an extra number, always added to the weighted sum."],
    ["Un bias positivo spinge la somma in su, uno negativo la spinge in giù.", "A positive bias pushes the sum up, a negative one pushes it down."],
    ["La funzione di attivazione è la regola che trasforma la somma in uscita.", "The activation function is the rule that turns the sum into the output."],
    ["ReLU: se la somma è negativa l'uscita è 0, se è positiva resta com'è.", "ReLU: if the sum is negative the output is 0, if it is positive it stays as it is."]
  ],
  topics: [
    {
      name: ["Il bias: un numero in più sempre aggiunto", "The bias: an extra number always added"],
      explain: [
        ["Nella lezione sui pesi hai calcolato la somma pesata: ogni ingresso moltiplicato per il suo peso, poi tutto sommato. Ora aggiungiamo un pezzo che i neuroni veri hanno sempre.", "In the weights lesson you calculated the weighted sum: each input multiplied by its weight, then everything added up. Now we add a piece that real neurons always have."],
        ["Questo pezzo si chiama bias. È un numero in più che viene sempre aggiunto alla somma pesata, anche se gli ingressi valgono zero. Non è legato a nessun ingresso: è del neurone stesso.", "This piece is called the bias. It is an extra number that is always added to the weighted sum, even if the inputs are zero. It is not tied to any input: it belongs to the neuron itself."],
        ["Se il bias è positivo, spinge la somma in su e il neurone si accende più facilmente. Se è negativo, la spinge in giù e serve un segnale più forte. Come i pesi, anche il bias viene corretto durante l'addestramento.", "If the bias is positive, it pushes the sum up and the neuron switches on more easily. If it is negative, it pushes the sum down and a stronger signal is needed. Like the weights, the bias is also adjusted during training."]
      ],
      code: "ingresso1 = 3\npeso1 = 2\ningresso2 = 5\npeso2 = 1\nbias = -2\nsomma = ingresso1 * peso1 + ingresso2 * peso2 + bias\nprint(somma)",
      sim: ["Guarda: la somma pesata è 3 * 2 + 5 * 1 = 11. Poi si aggiunge il bias, che vale -2: 11 + (-2) = 9. Il bias negativo ha spinto la somma in giù.", "Watch: the weighted sum is 3 * 2 + 5 * 1 = 11. Then the bias, which is -2, is added: 11 + (-2) = 9. The negative bias pushed the sum down."],
      simCode: "ingresso1 = 3\npeso1 = 2\ningresso2 = 5\npeso2 = 1\nbias = -2\nsomma = ingresso1 * peso1 + ingresso2 * peso2 + bias\nprint(somma)",
      practice: {
        q: ["La somma pesata vale 10 e il bias vale 3. Quanto vale la somma finale?", "The weighted sum is 10 and the bias is 3. What is the final sum?"],
        options: [["7", "7"], ["13", "13"], ["30", "30"]],
        correct: 1,
        why: ["Il bias si aggiunge: 10 + 3 = 13. Non si sottrae e non si moltiplica.", "The bias is added: 10 + 3 = 13. It is not subtracted and not multiplied."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingresso1 = 4\npeso1 = 2\nbias = -5\nsomma = ingresso1 * peso1 + bias\nprint(somma)",
        options: [
          { t: ["8", "8"], right: false, why: ["8 è solo 4 * 2: manca il bias, che va aggiunto alla fine.", "8 is only 4 * 2: the bias is missing, and it must be added at the end."] },
          { t: ["3", "3"], right: true, why: ["4 * 2 fa 8, poi 8 + (-5) fa 3: il bias negativo abbassa la somma.", "4 * 2 makes 8, then 8 + (-5) makes 3: the negative bias lowers the sum."] },
          { t: ["13", "13"], right: false, why: ["13 verrebbe sommando 5, ma il bias vale -5, quindi la somma scende.", "13 would come from adding 5, but the bias is -5, so the sum goes down."] }
        ],
        hint: ["Prima moltiplica ingresso e peso, poi aggiungi il bias con il suo segno.", "First multiply input and weight, then add the bias with its sign."]
      },
      compose: {
        q: ["Componi la riga che salva in somma la somma pesata più il bias.", "Build the line that saves the weighted sum plus the bias in somma."],
        pieces: ["somma", "=", "somma_pesata", "+", "bias", "*"],
        correct: ["somma", "=", "somma_pesata", "+", "bias"],
        why: ["Il bias si aggiunge con il segno +: somma = somma_pesata + bias.", "The bias is added with the + sign: somma = somma_pesata + bias."],
        solution: "somma = somma_pesata + bias"
      },
      write: {
        q: ["Scrivi il codice che salva ingresso1 = 2, peso1 = 3, ingresso2 = 4, peso2 = 1 e bias = 4, poi salva in somma la somma pesata più il bias e mostra somma.", "Write the code that saves ingresso1 = 2, peso1 = 3, ingresso2 = 4, peso2 = 1 and bias = 4, then saves the weighted sum plus the bias in somma and shows somma."],
        hint: ["Ultima riga di calcolo: somma = ingresso1 * peso1 + ingresso2 * peso2 + bias. Poi print(somma).", "Last calculation line: somma = ingresso1 * peso1 + ingresso2 * peso2 + bias. Then print(somma)."],
        solution: "ingresso1 = 2\npeso1 = 3\ningresso2 = 4\npeso2 = 1\nbias = 4\nsomma = ingresso1 * peso1 + ingresso2 * peso2 + bias\nprint(somma)",
        examples: ["ingresso1 = 1\npeso1 = 5\nbias = 2\nsomma = ingresso1 * peso1 + bias\nprint(somma)", "somma_pesata = 10\nbias = -3\nsomma = somma_pesata + bias\nprint(somma)"],
        check: { env: { ingresso1: 2, peso1: 3, ingresso2: 4, peso2: 1, bias: 4, somma: 14 }, output: ["14"], contains: "\\+\\s*bias|bias\\s*\\+" }
      }
    },
    {
      name: ["La funzione di attivazione e ReLU", "The activation function and ReLU"],
      explain: [
        ["Dopo la somma con il bias, il neurone non consegna subito quel numero. Prima applica una regola che lo trasforma nell'uscita. Questa regola si chiama funzione di attivazione.", "After the sum with the bias, the neuron does not hand over that number right away. First it applies a rule that turns it into the output. This rule is called the activation function."],
        ["La soglia secca che hai visto nella lezione sul neurone è una attivazione semplice: dà solo 0 oppure 1, e perde il quanto. Una attivazione molto usata si chiama ReLU: se la somma è negativa, l'uscita è 0; se è positiva, l'uscita resta uguale alla somma.", "The hard threshold you saw in the neuron lesson is a simple activation: it gives only 0 or 1, and loses the how-much. A widely used activation is called ReLU: if the sum is negative, the output is 0; if it is positive, the output stays equal to the sum."],
        ["Così un segnale forte resta forte e uno debole resta debole, mentre i segnali negativi vengono spenti. Esistono altre attivazioni, per esempio la sigmoide, che schiaccia il risultato tra 0 e 1: la vedrai più avanti.", "So a strong signal stays strong and a weak one stays weak, while negative signals are switched off. There are other activations, for example the sigmoid, which squeezes the result between 0 and 1: you will see it later."]
      ],
      code: "somma = -4\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)",
      sim: ["Guarda: la somma è -4, quindi è negativa. ReLU la spegne e l'uscita è 0. Se la somma fosse stata 4, l'uscita sarebbe rimasta 4.", "Watch: the sum is -4, so it is negative. ReLU switches it off and the output is 0. If the sum had been 4, the output would have stayed 4."],
      simCode: "somma = -4\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)",
      practice: {
        q: ["La somma vale 7. Quanto vale l'uscita con ReLU?", "The sum is 7. What is the output with ReLU?"],
        options: [["0", "0"], ["1", "1"], ["7", "7"]],
        correct: 2,
        why: ["La somma è positiva, quindi ReLU la lascia com'è: uscita 7. Lo 0 viene solo con somme negative, l'1 sarebbe la soglia secca.", "The sum is positive, so ReLU leaves it as it is: output 7. Zero comes only with negative sums, and 1 would be the hard threshold."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "somma = -2\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)",
        options: [
          { t: ["-2", "-2"], right: false, why: ["-2 è la somma, ma è negativa: ReLU la spegne e dà 0.", "-2 is the sum, but it is negative: ReLU switches it off and gives 0."] },
          { t: ["2", "2"], right: false, why: ["ReLU non toglie il segno meno: con somma negativa l'uscita è proprio 0.", "ReLU does not remove the minus sign: with a negative sum the output is exactly 0."] },
          { t: ["0", "0"], right: true, why: ["La somma -2 non è maggiore di 0, quindi si esegue else e uscita vale 0.", "The sum -2 is not greater than 0, so the else runs and uscita is 0."] }
        ],
        hint: ["Chiediti: la somma è maggiore di 0? Se no, vale il ramo else.", "Ask yourself: is the sum greater than 0? If not, the else branch applies."]
      },
      compose: {
        q: ["Componi la riga di condizione ReLU: se la somma è maggiore di 0.", "Build the ReLU condition line: if the sum is greater than 0."],
        pieces: ["if", "somma", ">", "0", ":", "<"],
        correct: ["if", "somma", ">", "0", ":"],
        why: ["La riga inizia con if, poi il confronto somma > 0, e finisce con i due punti.", "The line starts with if, then the comparison somma > 0, and ends with the colon."],
        solution: "if somma > 0:"
      },
      write: {
        q: ["Scrivi il codice che salva somma = 6, poi con if ed else applica ReLU: uscita = somma se la somma è maggiore di 0, altrimenti uscita = 0. Mostra uscita.", "Write the code that saves somma = 6, then with if and else applies ReLU: uscita = somma if the sum is greater than 0, otherwise uscita = 0. Show uscita."],
        hint: ["Usa if somma > 0: con la riga rientrata uscita = somma, poi else: con uscita = 0. Alla fine print(uscita).", "Use if somma > 0: with the indented line uscita = somma, then else: with uscita = 0. At the end print(uscita)."],
        solution: "somma = 6\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)",
        examples: ["somma = -3\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)", "eta = 20\nif eta >= 18:\n    print(\"maggiorenne\")\nelse:\n    print(\"minorenne\")"],
        check: { env: { somma: 6, uscita: 6 }, output: ["6"], contains: "if\\s+somma\\s*(>=?|<=?)\\s*0|if\\s+0\\s*(>=?|<=?)\\s*somma|max\\s*\\(" }
      }
    },
    {
      name: ["Il neurone completo: somma, bias, attivazione", "The complete neuron: sum, bias, activation"],
      explain: [
        ["Ora mettiamo insieme i pezzi, nell'ordine giusto. Primo: ogni ingresso viene moltiplicato per il suo peso e i risultati si sommano. Secondo: si aggiunge il bias. Terzo: la funzione di attivazione trasforma la somma nell'uscita.", "Now we put the pieces together, in the right order. First: each input is multiplied by its weight and the results are added. Second: the bias is added. Third: the activation function turns the sum into the output."],
        ["Il bias decide quanto è facile accendere il neurone: con un bias molto negativo serve un segnale forte per superare lo zero, con un bias positivo il neurone è acceso anche con ingressi deboli.", "The bias decides how easy it is to switch the neuron on: with a very negative bias a strong signal is needed to pass zero, with a positive bias the neuron is on even with weak inputs."],
        ["Questo è il neurone completo che ritroverai in tutte le reti: ingressi, pesi, bias e attivazione. Cambiano solo i numeri, la struttura resta questa.", "This is the complete neuron you will find again in every network: inputs, weights, bias and activation. Only the numbers change, the structure stays this one."]
      ],
      code: "ingresso1 = 2\npeso1 = 1\ningresso2 = 3\npeso2 = 1\nbias = -8\nsomma = ingresso1 * peso1 + ingresso2 * peso2 + bias\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)",
      sim: ["Guarda: la somma pesata è 2 + 3 = 5, ma il bias vale -8, quindi la somma finale è -3. È negativa, quindi ReLU dà uscita 0: il neurone resta spento.", "Watch: the weighted sum is 2 + 3 = 5, but the bias is -8, so the final sum is -3. It is negative, so ReLU gives output 0: the neuron stays off."],
      simCode: "ingresso1 = 2\npeso1 = 1\ningresso2 = 3\npeso2 = 1\nbias = -8\nsomma = ingresso1 * peso1 + ingresso2 * peso2 + bias\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)",
      practice: {
        q: ["In che ordine lavora il neurone completo?", "In what order does the complete neuron work?"],
        options: [["Attivazione, poi pesi, poi bias", "Activation, then weights, then bias"], ["Somma pesata, poi bias, poi attivazione", "Weighted sum, then bias, then activation"], ["Bias, poi attivazione, poi pesi", "Bias, then activation, then weights"]],
        correct: 1,
        why: ["Prima si sommano ingressi per pesi, poi si aggiunge il bias, e solo alla fine l'attivazione trasforma la somma in uscita.", "First inputs times weights are added, then the bias is added, and only at the end the activation turns the sum into the output."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ingresso1 = 5\npeso1 = 2\nbias = -3\nsomma = ingresso1 * peso1 + bias\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)",
        options: [
          { t: ["10", "10"], right: false, why: ["10 è solo 5 * 2: manca il bias -3, che abbassa la somma a 7.", "10 is only 5 * 2: the bias -3 is missing, and it lowers the sum to 7."] },
          { t: ["7", "7"], right: true, why: ["La somma è 5 * 2 + (-3) = 7, è positiva, quindi ReLU la lascia com'è: uscita 7.", "The sum is 5 * 2 + (-3) = 7, it is positive, so ReLU leaves it as it is: output 7."] },
          { t: ["0", "0"], right: false, why: ["0 verrebbe solo con somma negativa. Qui la somma è 7, positiva.", "0 would come only with a negative sum. Here the sum is 7, positive."] }
        ],
        hint: ["Calcola prima la somma con il bias, poi chiediti se è maggiore di 0.", "First calculate the sum with the bias, then ask yourself if it is greater than 0."]
      },
      compose: {
        q: ["Componi la riga che, dentro ReLU, salva la somma come uscita.", "Build the line that, inside ReLU, saves the sum as the output."],
        pieces: ["uscita", "=", "somma", "0", "bias"],
        correct: ["uscita", "=", "somma"],
        why: ["Se la somma è positiva, ReLU la lascia passare com'è: uscita = somma.", "If the sum is positive, ReLU lets it pass as it is: uscita = somma."],
        solution: "uscita = somma"
      },
      write: {
        q: ["Scrivi il neurone completo: ingresso1 = 4, peso1 = 2, ingresso2 = 1, peso2 = 3 e bias = -4. Salva in somma la somma pesata più il bias, poi applica ReLU con if ed else e mostra somma e poi uscita.", "Write the complete neuron: ingresso1 = 4, peso1 = 2, ingresso2 = 1, peso2 = 3 and bias = -4. Save the weighted sum plus the bias in somma, then apply ReLU with if and else and show somma and then uscita."],
        hint: ["Somma: ingresso1 * peso1 + ingresso2 * peso2 + bias. Poi if somma > 0: uscita = somma, else: uscita = 0.", "Sum: ingresso1 * peso1 + ingresso2 * peso2 + bias. Then if somma > 0: uscita = somma, else: uscita = 0."],
        solution: "ingresso1 = 4\npeso1 = 2\ningresso2 = 1\npeso2 = 3\nbias = -4\nsomma = ingresso1 * peso1 + ingresso2 * peso2 + bias\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)",
        examples: ["ingresso1 = 1\npeso1 = 2\nbias = 1\nsomma = ingresso1 * peso1 + bias\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)", "somma = -1\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)"],
        check: { env: { ingresso1: 4, peso1: 2, ingresso2: 1, peso2: 3, bias: -4, somma: 7, uscita: 7 }, output: ["7", "7"], contains: "(?=[\\s\\S]*(?:\\+\\s*bias|bias\\s*\\+))(?=[\\s\\S]*(?:if\\s+somma\\s*(?:>=?|<=?)\\s*0|if\\s+0\\s*(?:>=?|<=?)\\s*somma|max\\s*\\())" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: un neurone completo. ingresso1 = 3 con peso1 = 2, ingresso2 = 2 con peso2 = 2 e bias = -12. Salva in somma la somma pesata più il bias, poi applica ReLU con if ed else. Mostra somma e poi uscita.", "Mini-project: a complete neuron. ingresso1 = 3 with peso1 = 2, ingresso2 = 2 with peso2 = 2 and bias = -12. Save the weighted sum plus the bias in somma, then apply ReLU with if and else. Show somma and then uscita."],
    hint: ["La somma pesata è 3 * 2 + 2 * 2 = 10, poi aggiungi il bias -12. Controlla il segno della somma prima di ReLU.", "The weighted sum is 3 * 2 + 2 * 2 = 10, then add the bias -12. Check the sign of the sum before ReLU."],
    solution: "ingresso1 = 3\npeso1 = 2\ningresso2 = 2\npeso2 = 2\nbias = -12\nsomma = ingresso1 * peso1 + ingresso2 * peso2 + bias\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)",
    examples: ["ingresso1 = 2\npeso1 = 3\nbias = -10\nsomma = ingresso1 * peso1 + bias\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(somma)\nprint(uscita)", "somma_pesata = 9\nbias = 1\nsomma = somma_pesata + bias\nprint(somma)"],
    check: { env: { ingresso1: 3, peso1: 2, ingresso2: 2, peso2: 2, bias: -12, somma: -2, uscita: 0 }, output: ["-2", "0"], contains: "(?=[\\s\\S]*(?:\\+\\s*bias|bias\\s*\\+))(?=[\\s\\S]*(?:if\\s+somma\\s*(?:>=?|<=?)\\s*0|if\\s+0\\s*(?:>=?|<=?)\\s*somma|max\\s*\\())" }
  },
  test: [
    {
      type: "choice",
      q: ["La somma pesata vale 6 e il bias vale -10. Quanto vale la somma finale?", "The weighted sum is 6 and the bias is -10. What is the final sum?"],
      options: [
        { t: ["16", "16"], right: false, why: ["16 verrebbe sommando 10, ma il bias è -10: la somma scende sotto zero.", "16 would come from adding 10, but the bias is -10: the sum goes below zero."] },
        { t: ["-4", "-4"], right: true, why: ["6 + (-10) = -4: il bias negativo spinge la somma in giù.", "6 + (-10) = -4: the negative bias pushes the sum down."] },
        { t: ["-60", "-60"], right: false, why: ["-60 sarebbe il prodotto. Il bias si aggiunge, non si moltiplica.", "-60 would be the product. The bias is added, not multiplied."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva ingresso1 = 5, peso1 = 1, ingresso2 = 2, peso2 = 2 e bias = 3, poi salva in somma la somma pesata più il bias e mostra somma.", "Write the code that saves ingresso1 = 5, peso1 = 1, ingresso2 = 2, peso2 = 2 and bias = 3, then saves the weighted sum plus the bias in somma and shows somma."],
      solution: "ingresso1 = 5\npeso1 = 1\ningresso2 = 2\npeso2 = 2\nbias = 3\nsomma = ingresso1 * peso1 + ingresso2 * peso2 + bias\nprint(somma)",
      check: { env: { ingresso1: 5, peso1: 1, ingresso2: 2, peso2: 2, bias: 3, somma: 12 }, output: ["12"], contains: "\\+\\s*bias|bias\\s*\\+" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "somma = 9\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)",
      options: [
        { t: ["1", "1"], right: false, why: ["1 sarebbe la soglia secca. ReLU lascia passare la somma positiva com'è.", "1 would be the hard threshold. ReLU lets the positive sum pass as it is."] },
        { t: ["0", "0"], right: false, why: ["0 viene solo se la somma è negativa. Qui la somma è 9.", "0 comes only if the sum is negative. Here the sum is 9."] },
        { t: ["9", "9"], right: true, why: ["La somma 9 è positiva, quindi ReLU dà uscita 9: conserva quanto il segnale è forte.", "The sum 9 is positive, so ReLU gives output 9: it keeps how strong the signal is."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva somma = -5, poi con if ed else applica ReLU: uscita = somma se la somma è maggiore di 0, altrimenti uscita = 0. Mostra uscita.", "Write the code that saves somma = -5, then with if and else applies ReLU: uscita = somma if the sum is greater than 0, otherwise uscita = 0. Show uscita."],
      solution: "somma = -5\nif somma > 0:\n    uscita = somma\nelse:\n    uscita = 0\nprint(uscita)",
      check: { env: { somma: -5, uscita: 0 }, output: ["0"], contains: "if\\s+somma\\s*(>=?|<=?)\\s*0|if\\s+0\\s*(>=?|<=?)\\s*somma|max\\s*\\(" }
    },
    {
      type: "choice",
      q: ["Perché ReLU è spesso preferita alla soglia secca che dà solo 0 oppure 1?", "Why is ReLU often preferred to the hard threshold that gives only 0 or 1?"],
      options: [
        { t: ["Perché conserva quanto il segnale è forte, non solo sì o no", "Because it keeps how strong the signal is, not just yes or no"], right: true, why: ["Con ReLU una somma di 9 dà 9 e una di 2 dà 2: il quanto resta, e serve agli strati successivi.", "With ReLU a sum of 9 gives 9 and a sum of 2 gives 2: the how-much stays, and later layers need it."] },
        { t: ["Perché usa meno numeri in memoria", "Because it uses fewer numbers in memory"], right: false, why: ["I numeri salvati sono gli stessi. Il vantaggio è conservare la forza del segnale.", "The saved numbers are the same. The advantage is keeping the strength of the signal."] },
        { t: ["Perché il neurone diventa una cellula vera", "Because the neuron becomes a real cell"], right: false, why: ["Il neurone resta un piccolo calcolo in codice, con qualsiasi attivazione.", "The neuron stays a small calculation in code, with any activation."] }
      ]
    }
  ]
},
{
  n: 302, seq: 22.5, level: 3,
  title: ["Loss: misurare quanto sbaglia la rete", "Loss: measuring how wrong the network is"],
  objective: ["Capire che la loss è un solo numero che misura quanto la previsione è lontana dalla risposta giusta, calcolata con l'errore quadratico e la sua media sugli esempi.", "Understand that the loss is a single number measuring how far the prediction is from the right answer, calculated with the squared error and its mean over the examples."],
  guide: [
    ["La differenza è il valore desiderato meno la previsione: ha anche un segno.", "The difference is the desired value minus the prediction: it also has a sign."],
    ["La loss è il numero che misura quanto la rete sbaglia: più è piccola, meglio è.", "The loss is the number that measures how wrong the network is: the smaller, the better."],
    ["Con l'errore quadratico la loss di un esempio è il quadrato della differenza.", "With the squared error, one example's loss is the square of the difference."],
    ["Su tanti esempi si fa la media delle loss: è la loss media.", "Over many examples you take the mean of the losses: that is the mean loss."]
  ],
  topics: [
    {
      name: ["La differenza: quanto e in che direzione", "The difference: how much and in which direction"],
      explain: [
        ["La rete produce una previsione, cioè la sua risposta per un esempio. Ma durante l'addestramento conosciamo anche la risposta giusta, che qui chiamiamo valore desiderato.", "The network produces a prediction, that is its answer for an example. But during training we also know the right answer, which here we call the desired value."],
        ["Per sapere quanto la previsione è lontana dal desiderato, calcoliamo la differenza: desiderato meno previsione. Se la differenza è positiva, la previsione è troppo bassa; se è negativa, è troppo alta.", "To know how far the prediction is from the desired value, we calculate the difference: desired minus prediction. If the difference is positive, the prediction is too low; if it is negative, it is too high."],
        ["Il segno dice la direzione dell'errore, ma per misurare solo quanto la rete sbaglia serve un numero sempre positivo. Questo numero si chiama loss, parola inglese che vuol dire perdita: nel prossimo argomento vedrai come si calcola.", "The sign tells the direction of the error, but to measure only how wrong the network is we need a number that is always positive. This number is called the loss: in the next topic you will see how it is calculated."]
      ],
      code: "previsione = 3\ndesiderato = 8\ndifferenza = desiderato - previsione\nprint(differenza)",
      sim: ["Guarda: la previsione è 3, il desiderato è 8. La differenza è 8 - 3 = 5, positiva: la previsione è troppo bassa, mancano 5.", "Watch: the prediction is 3, the desired value is 8. The difference is 8 - 3 = 5, positive: the prediction is too low, 5 are missing."],
      simCode: "previsione = 3\ndesiderato = 8\ndifferenza = desiderato - previsione\nprint(differenza)",
      practice: {
        q: ["La previsione è 12 e il desiderato è 10. Quanto vale la differenza, desiderato meno previsione?", "The prediction is 12 and the desired value is 10. What is the difference, desired minus prediction?"],
        options: [["2", "2"], ["-2", "-2"], ["22", "22"]],
        correct: 1,
        why: ["10 - 12 = -2. Il segno meno dice che la previsione è troppo alta.", "10 - 12 = -2. The minus sign says the prediction is too high."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "previsione = 9\ndesiderato = 9\ndifferenza = desiderato - previsione\nprint(differenza)",
        options: [
          { t: ["9", "9"], right: false, why: ["9 è la previsione. La differenza tra due numeri uguali è 0.", "9 is the prediction. The difference between two equal numbers is 0."] },
          { t: ["18", "18"], right: false, why: ["18 sarebbe la somma. Qui si calcola desiderato meno previsione.", "18 would be the sum. Here we calculate desired minus prediction."] },
          { t: ["0", "0"], right: true, why: ["Previsione uguale al desiderato: differenza 0, previsione perfetta.", "Prediction equal to the desired value: difference 0, a perfect prediction."] }
        ],
        hint: ["Calcola desiderato - previsione con i valori salvati in memoria.", "Calculate desiderato - previsione with the values saved in memory."]
      },
      compose: {
        q: ["Componi la riga che salva in differenza il desiderato meno la previsione.", "Build the line that saves the desired value minus the prediction in differenza."],
        pieces: ["differenza", "=", "desiderato", "-", "previsione", "+"],
        correct: ["differenza", "=", "desiderato", "-", "previsione"],
        why: ["La differenza è desiderato - previsione: prima il valore giusto, poi quello previsto.", "The difference is desiderato - previsione: first the right value, then the predicted one."],
        solution: "differenza = desiderato - previsione"
      },
      write: {
        q: ["Scrivi il codice che salva previsione = 6 e desiderato = 4, poi salva in differenza il desiderato meno la previsione e mostra differenza.", "Write the code that saves previsione = 6 and desiderato = 4, then saves the desired value minus the prediction in differenza and shows differenza."],
        hint: ["Terza riga: differenza = desiderato - previsione. Poi print(differenza).", "Third line: differenza = desiderato - previsione. Then print(differenza)."],
        solution: "previsione = 6\ndesiderato = 4\ndifferenza = desiderato - previsione\nprint(differenza)",
        examples: ["previsione = 2\ndesiderato = 7\ndifferenza = desiderato - previsione\nprint(differenza)", "punti = 10\nobiettivo = 15\nmancano = obiettivo - punti\nprint(mancano)"],
        check: { env: { previsione: 6, desiderato: 4, differenza: -2 }, output: ["-2"], contains: "desiderato\\s*-\\s*previsione|previsione\\s*-\\s*desiderato" }
      }
    },
    {
      name: ["L'errore quadratico: il quadrato della differenza", "The squared error: the square of the difference"],
      explain: [
        ["Ora calcoliamo la loss di un esempio. Il metodo più semplice si chiama errore quadratico. Prima però un termine: il quadrato di un numero è quel numero moltiplicato per se stesso. Il quadrato di 3 è 3 * 3 = 9.", "Now we calculate the loss of one example. The simplest method is called squared error. But first a term: the square of a number is that number multiplied by itself. The square of 3 is 3 * 3 = 9."],
        ["Con l'errore quadratico, la loss è il quadrato della differenza. Il quadrato toglie il segno: anche una differenza di -2 diventa loss 4, perché -2 * -2 fa 4. La loss è quindi sempre positiva, oppure zero se la previsione è perfetta.", "With the squared error, the loss is the square of the difference. The square removes the sign: even a difference of -2 becomes loss 4, because -2 * -2 makes 4. The loss is therefore always positive, or zero if the prediction is perfect."],
        ["Il quadrato punisce gli errori grandi più di quelli piccoli: differenza 2 dà loss 4, ma differenza 4, il doppio, dà loss 16, quattro volte tanto. Così la rete impara soprattutto a evitare gli errori grossi.", "The square punishes big errors more than small ones: a difference of 2 gives loss 4, but a difference of 4, double, gives loss 16, four times as much. So the network mainly learns to avoid big mistakes."]
      ],
      code: "previsione = 12\ndesiderato = 10\ndifferenza = desiderato - previsione\nloss = differenza * differenza\nprint(loss)",
      sim: ["Guarda: la differenza è 10 - 12 = -2. La loss è il suo quadrato: -2 * -2 = 4. Il segno sparisce e resta quanto la rete ha sbagliato.", "Watch: the difference is 10 - 12 = -2. The loss is its square: -2 * -2 = 4. The sign disappears and how wrong the network was remains."],
      simCode: "previsione = 12\ndesiderato = 10\ndifferenza = desiderato - previsione\nloss = differenza * differenza\nprint(loss)",
      practice: {
        q: ["La differenza vale -3. Quanto vale la loss con l'errore quadratico?", "The difference is -3. What is the loss with the squared error?"],
        options: [["-9", "-9"], ["6", "6"], ["9", "9"]],
        correct: 2,
        why: ["-3 * -3 = 9: la loss è positiva. Il 6 sarebbe il doppio, non il quadrato.", "-3 * -3 = 9: the loss is positive. Six would be the double, not the square."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "previsione = 5\ndesiderato = 9\ndifferenza = desiderato - previsione\nloss = differenza * differenza\nprint(loss)",
        options: [
          { t: ["4", "4"], right: false, why: ["4 è la differenza. La loss è il suo quadrato: 4 * 4.", "4 is the difference. The loss is its square: 4 * 4."] },
          { t: ["16", "16"], right: true, why: ["La differenza è 9 - 5 = 4 e il suo quadrato è 16: questa è la loss.", "The difference is 9 - 5 = 4 and its square is 16: this is the loss."] },
          { t: ["81", "81"], right: false, why: ["81 sarebbe 9 * 9. Ma si fa il quadrato della differenza, non del desiderato.", "81 would be 9 * 9. But the square is of the difference, not of the desired value."] }
        ],
        hint: ["Prima la differenza, poi moltiplicala per se stessa.", "First the difference, then multiply it by itself."]
      },
      compose: {
        q: ["Componi la riga che salva in loss il quadrato della differenza.", "Build the line that saves the square of the difference in loss."],
        pieces: ["loss", "=", "differenza", "*", "differenza", "+"],
        correct: ["loss", "=", "differenza", "*", "differenza"],
        why: ["Il quadrato è il numero moltiplicato per se stesso: differenza * differenza.", "The square is the number multiplied by itself: differenza * differenza."],
        solution: "loss = differenza * differenza"
      },
      write: {
        q: ["Scrivi il codice che salva previsione = 14 e desiderato = 10, poi salva in differenza il desiderato meno la previsione, in loss il quadrato della differenza, e mostra loss.", "Write the code that saves previsione = 14 and desiderato = 10, then saves the desired value minus the prediction in differenza, the square of the difference in loss, and shows loss."],
        hint: ["differenza = desiderato - previsione, poi loss = differenza * differenza. Alla fine print(loss).", "differenza = desiderato - previsione, then loss = differenza * differenza. At the end print(loss)."],
        solution: "previsione = 14\ndesiderato = 10\ndifferenza = desiderato - previsione\nloss = differenza * differenza\nprint(loss)",
        examples: ["previsione = 1\ndesiderato = 4\ndifferenza = desiderato - previsione\nloss = differenza * differenza\nprint(loss)", "lato = 5\narea = lato * lato\nprint(area)"],
        check: { env: { previsione: 14, desiderato: 10, differenza: -4, loss: 16 }, output: ["16"], contains: "differenza\\s*\\*\\s*differenza|differenza\\s*\\*\\*\\s*2|\\(\\s*(desiderato\\s*-\\s*previsione|previsione\\s*-\\s*desiderato)\\s*\\)\\s*(\\*\\*\\s*2|\\*)" }
      }
    },
    {
      name: ["La loss media su più esempi", "The mean loss over several examples"],
      explain: [
        ["Un solo esempio non basta per giudicare la rete: potrebbe andare bene su quello e male su tutti gli altri. Per questo la loss si calcola su tanti esempi.", "One example is not enough to judge the network: it might do well on that one and badly on all the others. That is why the loss is calculated over many examples."],
        ["Si calcola la loss di ogni esempio, poi si fa la media, come hai imparato nel Livello 2: si sommano tutte le loss e si divide per il numero di esempi. Il risultato si chiama loss media.", "You calculate each example's loss, then take the mean, as you learned in Level 2: add up all the losses and divide by the number of examples. The result is called the mean loss."],
        ["La loss media è il numero che l'addestramento cerca di far scendere: più è piccola, più le previsioni sono vicine alle risposte giuste. Se fosse zero, la rete azzeccherebbe tutti gli esempi.", "The mean loss is the number that training tries to bring down: the smaller it is, the closer the predictions are to the right answers. If it were zero, the network would get every example right."]
      ],
      code: "loss1 = 4\nloss2 = 16\nloss3 = 4\nloss_media = (loss1 + loss2 + loss3) / 3\nprint(loss_media)",
      sim: ["Simulazione didattica semplificata: le tre loss sono numeri già preparati, come se venissero da tre esempi. La loro somma è 24 e la media è 24 / 3 = 8.", "Simplified teaching simulation: the three losses are ready-made numbers, as if they came from three examples. Their sum is 24 and the mean is 24 / 3 = 8."],
      simCode: "loss1 = 4\nloss2 = 16\nloss3 = 4\nloss_media = (loss1 + loss2 + loss3) / 3\nprint(loss_media)",
      practice: {
        q: ["Due esempi hanno loss 9 e loss 1. Quanto vale la loss media?", "Two examples have loss 9 and loss 1. What is the mean loss?"],
        options: [["10", "10"], ["5", "5"], ["4", "4"]],
        correct: 1,
        why: ["La media è (9 + 1) / 2 = 5. Il 10 è solo la somma, senza dividere per il numero di esempi.", "The mean is (9 + 1) / 2 = 5. Ten is only the sum, without dividing by the number of examples."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "loss1 = 25\nloss2 = 9\nloss_media = (loss1 + loss2) / 2\nprint(loss_media)",
        options: [
          { t: ["34", "34"], right: false, why: ["34 è la somma delle due loss. Per la media bisogna anche dividere per 2.", "34 is the sum of the two losses. For the mean you must also divide by 2."] },
          { t: ["17", "17"], right: true, why: ["(25 + 9) / 2 = 34 / 2 = 17: è la loss media dei due esempi.", "(25 + 9) / 2 = 34 / 2 = 17: it is the mean loss of the two examples."] },
          { t: ["16", "16"], right: false, why: ["16 sarebbe la differenza tra le due loss. La media è somma diviso numero di esempi.", "16 would be the difference between the two losses. The mean is the sum divided by the number of examples."] }
        ],
        hint: ["Somma le loss tra parentesi, poi dividi per il numero di esempi.", "Add the losses in brackets, then divide by the number of examples."]
      },
      compose: {
        q: ["Componi la riga che salva in loss_media la media di loss1 e loss2.", "Build the line that saves the mean of loss1 and loss2 in loss_media."],
        pieces: ["loss_media", "=", "(", "loss1", "+", "loss2", ")", "/", "2", "*"],
        correct: ["loss_media", "=", "(", "loss1", "+", "loss2", ")", "/", "2"],
        why: ["Prima la somma tra parentesi, poi la divisione per 2, il numero di esempi.", "First the sum in brackets, then the division by 2, the number of examples."],
        solution: "loss_media = (loss1 + loss2) / 2"
      },
      write: {
        q: ["Scrivi il codice che salva loss1 = 16, loss2 = 4 e loss3 = 16, poi salva in loss_media la loro media e mostra loss_media.", "Write the code that saves loss1 = 16, loss2 = 4 and loss3 = 16, then saves their mean in loss_media and shows loss_media."],
        hint: ["loss_media = (loss1 + loss2 + loss3) / 3. Poi print(loss_media).", "loss_media = (loss1 + loss2 + loss3) / 3. Then print(loss_media)."],
        solution: "loss1 = 16\nloss2 = 4\nloss3 = 16\nloss_media = (loss1 + loss2 + loss3) / 3\nprint(loss_media)",
        examples: ["loss1 = 9\nloss2 = 9\nloss_media = (loss1 + loss2) / 2\nprint(loss_media)", "voto1 = 6\nvoto2 = 8\nmedia = (voto1 + voto2) / 2\nprint(media)"],
        check: { env: { loss1: 16, loss2: 4, loss3: 16, loss_media: 12 }, output: ["12"], contains: "/\\s*3|/\\s*len\\s*\\(" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: tre esempi. previsione1 = 3 con desiderato1 = 5, previsione2 = 10 con desiderato2 = 8, previsione3 = 7 con desiderato3 = 11. Per ogni esempio calcola differenza e loss con l'errore quadratico, poi salva in loss_media la media delle tre loss. Mostra loss1, loss2, loss3 e loss_media.", "Mini-project: three examples. previsione1 = 3 with desiderato1 = 5, previsione2 = 10 with desiderato2 = 8, previsione3 = 7 with desiderato3 = 11. For each example calculate the difference and the loss with the squared error, then save the mean of the three losses in loss_media. Show loss1, loss2, loss3 and loss_media."],
    hint: ["Ripeti tre volte lo stesso giro: differenza = desiderato - previsione, loss = differenza * differenza. Alla fine loss_media = (loss1 + loss2 + loss3) / 3.", "Repeat the same steps three times: differenza = desiderato - previsione, loss = differenza * differenza. At the end loss_media = (loss1 + loss2 + loss3) / 3."],
    solution: "previsione1 = 3\ndesiderato1 = 5\ndifferenza1 = desiderato1 - previsione1\nloss1 = differenza1 * differenza1\nprevisione2 = 10\ndesiderato2 = 8\ndifferenza2 = desiderato2 - previsione2\nloss2 = differenza2 * differenza2\nprevisione3 = 7\ndesiderato3 = 11\ndifferenza3 = desiderato3 - previsione3\nloss3 = differenza3 * differenza3\nloss_media = (loss1 + loss2 + loss3) / 3\nprint(loss1)\nprint(loss2)\nprint(loss3)\nprint(loss_media)",
    examples: ["previsione1 = 2\ndesiderato1 = 4\ndifferenza1 = desiderato1 - previsione1\nloss1 = differenza1 * differenza1\nprevisione2 = 6\ndesiderato2 = 6\ndifferenza2 = desiderato2 - previsione2\nloss2 = differenza2 * differenza2\nloss_media = (loss1 + loss2) / 2\nprint(loss_media)", "loss1 = 1\nloss2 = 9\nloss_media = (loss1 + loss2) / 2\nprint(loss_media)"],
    check: { env: { previsione1: 3, desiderato1: 5, differenza1: 2, loss1: 4, previsione2: 10, desiderato2: 8, differenza2: -2, loss2: 4, previsione3: 7, desiderato3: 11, differenza3: 4, loss3: 16, loss_media: 8 }, output: ["4", "4", "16", "8"], contains: "(?=[\\s\\S]*(?:differenza\\d?\\s*\\*\\s*differenza\\d?|differenza\\d?\\s*\\*\\*\\s*2))(?=[\\s\\S]*(?:/\\s*3|/\\s*len\\s*\\())" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa misura la loss?", "What does the loss measure?"],
      options: [
        { t: ["Quanto la previsione è lontana dalla risposta giusta", "How far the prediction is from the right answer"], right: true, why: ["La loss è un solo numero, sempre positivo o zero, che dice quanto la rete è lontana dalla risposta giusta.", "The loss is a single number, always positive or zero, saying how far the network is from the right answer."] },
        { t: ["Quanti neuroni ha la rete", "How many neurons the network has"], right: false, why: ["Il numero di neuroni è la struttura della rete. La loss misura l'errore delle previsioni.", "The number of neurons is the network's structure. The loss measures the predictions' error."] },
        { t: ["Quanto tempo impiega il computer", "How long the computer takes"], right: false, why: ["Il tempo di calcolo è un'altra cosa. La loss riguarda solo quanto la previsione sbaglia.", "Computing time is something else. The loss is only about how wrong the prediction is."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva previsione = 8 e desiderato = 5, poi salva in differenza il desiderato meno la previsione, in loss il quadrato della differenza, e mostra loss.", "Write the code that saves previsione = 8 and desiderato = 5, then saves the desired value minus the prediction in differenza, the square of the difference in loss, and shows loss."],
      solution: "previsione = 8\ndesiderato = 5\ndifferenza = desiderato - previsione\nloss = differenza * differenza\nprint(loss)",
      check: { env: { previsione: 8, desiderato: 5, differenza: -3, loss: 9 }, output: ["9"], contains: "differenza\\s*\\*\\s*differenza|differenza\\s*\\*\\*\\s*2|\\(\\s*(desiderato\\s*-\\s*previsione|previsione\\s*-\\s*desiderato)\\s*\\)\\s*(\\*\\*\\s*2|\\*)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "previsione = 7\ndesiderato = 7\ndifferenza = desiderato - previsione\nloss = differenza * differenza\nprint(loss)",
      options: [
        { t: ["7", "7"], right: false, why: ["7 è la previsione. La differenza è 0, quindi anche la loss è 0.", "7 is the prediction. The difference is 0, so the loss is 0 too."] },
        { t: ["0", "0"], right: true, why: ["Previsione uguale al desiderato: differenza 0 e loss 0, previsione perfetta.", "Prediction equal to the desired value: difference 0 and loss 0, a perfect prediction."] },
        { t: ["49", "49"], right: false, why: ["49 sarebbe 7 * 7. Ma si fa il quadrato della differenza, che è 0.", "49 would be 7 * 7. But the square is of the difference, which is 0."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva loss1 = 36, loss2 = 9 e loss3 = 9, poi salva in loss_media la loro media e mostra loss_media.", "Write the code that saves loss1 = 36, loss2 = 9 and loss3 = 9, then saves their mean in loss_media and shows loss_media."],
      solution: "loss1 = 36\nloss2 = 9\nloss3 = 9\nloss_media = (loss1 + loss2 + loss3) / 3\nprint(loss_media)",
      check: { env: { loss1: 36, loss2: 9, loss3: 9, loss_media: 18 }, output: ["18"], contains: "/\\s*3|/\\s*len\\s*\\(" }
    },
    {
      type: "choice",
      q: ["Perché il quadrato punisce gli errori grandi più di quelli piccoli?", "Why does the square punish big errors more than small ones?"],
      options: [
        { t: ["Perché una differenza doppia dà una loss quattro volte tanto", "Because a double difference gives four times the loss"], right: true, why: ["Differenza 2 dà loss 4, differenza 4 dà loss 16: sbagliare di tanto pesa molto di più.", "A difference of 2 gives loss 4, a difference of 4 gives loss 16: being very wrong weighs much more."] },
        { t: ["Perché la loss diventa negativa", "Because the loss becomes negative"], right: false, why: ["La loss con il quadrato è sempre positiva o zero, mai negativa.", "The loss with the square is always positive or zero, never negative."] },
        { t: ["Perché cancella la previsione", "Because it deletes the prediction"], right: false, why: ["La previsione resta in memoria. Il quadrato cambia solo quanto pesa l'errore.", "The prediction stays in memory. The square only changes how much the error weighs."] }
      ]
    }
  ]
},
{
  n: 303, seq: 23.5, level: 3,
  title: ["Epoche, batch e learning rate", "Epochs, batches and learning rate"],
  objective: ["Capire come si organizza l'addestramento: le epoche sono i giri completi sui dati, i batch sono i gruppi di esempi tra una correzione e l'altra, e il learning rate decide quanto è grande ogni passo di correzione.", "Understand how training is organised: epochs are the complete passes over the data, batches are the groups of examples between one correction and the next, and the learning rate decides how big each correction step is."],
  guide: [
    ["Un'epoca è un giro completo su tutti gli esempi di addestramento.", "An epoch is one complete pass over all the training examples."],
    ["Un batch è un gruppo di esempi: la correzione avviene dopo ogni gruppo.", "A batch is a group of examples: the correction happens after each group."],
    ["Il learning rate decide quanto è grande il passo di correzione.", "The learning rate decides how big the correction step is."],
    ["Passo troppo piccolo: lento. Passo troppo grande: si salta oltre la risposta giusta.", "Step too small: slow. Step too big: you jump past the right answer."]
  ],
  topics: [
    {
      name: ["L'epoca: un giro completo sui dati", "The epoch: one complete pass over the data"],
      explain: [
        ["Nella lezione sul gradiente hai visto il giro dell'apprendimento: la rete prevede, si misura l'errore, si correggono un po' i pesi e si riprova. Ora vediamo come questo giro si organizza su tanti esempi.", "In the gradient lesson you saw the learning loop: the network predicts, the error is measured, the weights are adjusted a little, and it tries again. Now we see how this loop is organised over many examples."],
        ["Un giro completo su tutti gli esempi di addestramento si chiama epoca. Se hai 100 esempi e fai 3 epoche, la rete vede ogni esempio 3 volte: i dati sono gli stessi, cambia solo quante volte li ripassa.", "One complete pass over all the training examples is called an epoch. If you have 100 examples and you do 3 epochs, the network sees each example 3 times: the data is the same, only how many times it goes over them changes."],
        ["Nel codice usiamo due cicli, uno dentro l'altro: il ciclo esterno conta le epoche, quello interno passa sugli esempi. La riga del ciclo interno è rientrata di più, perché sta dentro il primo ciclo.", "In code we use two loops, one inside the other: the outer loop counts the epochs, the inner one goes over the examples. The inner loop's line is indented more, because it sits inside the first loop."]
      ],
      code: "esempi = [10, 20, 30, 40]\npassaggi = 0\nfor epoca in range(2):\n    for esempio in esempi:\n        passaggi = passaggi + 1\nprint(passaggi)",
      sim: ["Simulazione didattica semplificata: la lista contiene 4 numeri di esempio già preparati e contiamo solo i passaggi, senza correggere pesi. Due epoche su 4 esempi fanno 2 * 4 = 8 passaggi.", "Simplified teaching simulation: the list holds 4 ready-made example numbers and we only count the passes, without adjusting weights. Two epochs over 4 examples make 2 * 4 = 8 passes."],
      simCode: "esempi = [10, 20, 30, 40]\npassaggi = 0\nfor epoca in range(2):\n    for esempio in esempi:\n        passaggi = passaggi + 1\nprint(passaggi)",
      practice: {
        q: ["Hai 5 esempi e fai 3 epoche. Quanti passaggi sugli esempi fa la rete in tutto?", "You have 5 examples and you do 3 epochs. How many passes over examples does the network make in total?"],
        options: [["8", "8"], ["15", "15"], ["5", "5"]],
        correct: 1,
        why: ["Ogni epoca passa su tutti e 5 gli esempi: 3 * 5 = 15 passaggi. L'8 sarebbe la somma, non il prodotto.", "Each epoch goes over all 5 examples: 3 * 5 = 15 passes. Eight would be the sum, not the product."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "esempi = [1, 2, 3]\npassaggi = 0\nfor epoca in range(2):\n    for esempio in esempi:\n        passaggi = passaggi + 1\nprint(passaggi)",
        options: [
          { t: ["3", "3"], right: false, why: ["3 è il numero di esempi di una sola epoca. Le epoche sono 2, quindi i passaggi raddoppiano.", "3 is the number of examples in a single epoch. There are 2 epochs, so the passes double."] },
          { t: ["5", "5"], right: false, why: ["5 sarebbe 3 + 2. I passaggi sono esempi per epoche: 3 * 2.", "5 would be 3 + 2. The passes are examples times epochs: 3 * 2."] },
          { t: ["6", "6"], right: true, why: ["Due epoche su 3 esempi: il ciclo interno gira 3 volte per ogni epoca, in tutto 6 passaggi.", "Two epochs over 3 examples: the inner loop runs 3 times per epoch, 6 passes in total."] }
        ],
        hint: ["Il ciclo esterno gira 2 volte e a ogni giro quello interno passa su 3 esempi.", "The outer loop runs 2 times and each time the inner one goes over 3 examples."]
      },
      compose: {
        q: ["Componi la riga del ciclo esterno che conta 3 epoche.", "Build the outer loop line that counts 3 epochs."],
        pieces: ["for", "epoca", "in", "range(3)", ":", "esempi"],
        correct: ["for", "epoca", "in", "range(3)", ":"],
        why: ["Il ciclo esterno conta le epoche con range(3) e finisce con i due punti.", "The outer loop counts the epochs with range(3) and ends with the colon."],
        solution: "for epoca in range(3):"
      },
      write: {
        q: ["Scrivi la simulazione didattica: esempi = [5, 6, 7] e passaggi = 0. Con un ciclo esterno di 2 epoche e un ciclo interno sugli esempi, aggiungi 1 a passaggi a ogni esempio. Alla fine mostra passaggi.", "Write the teaching simulation: esempi = [5, 6, 7] and passaggi = 0. With an outer loop of 2 epochs and an inner loop over the examples, add 1 to passaggi for each example. At the end show passaggi."],
        hint: ["for epoca in range(2): poi, rientrato, for esempio in esempi: e ancora più rientrato passaggi = passaggi + 1.", "for epoca in range(2): then, indented, for esempio in esempi: and indented even more passaggi = passaggi + 1."],
        solution: "esempi = [5, 6, 7]\npassaggi = 0\nfor epoca in range(2):\n    for esempio in esempi:\n        passaggi = passaggi + 1\nprint(passaggi)",
        examples: ["esempi = [1, 2]\npassaggi = 0\nfor epoca in range(3):\n    for esempio in esempi:\n        passaggi = passaggi + 1\nprint(passaggi)", "numeri = [4, 5, 6]\nfor numero in numeri:\n    print(numero)"],
        check: { env: { esempi: [5, 6, 7], passaggi: 6 }, output: ["6"], contains: "for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*2\\s*\\)[\\s\\S]*for\\s+\\w+\\s+in\\s+esempi" }
      }
    },
    {
      name: ["Il batch: gruppi di esempi prima di correggere", "The batch: groups of examples before correcting"],
      explain: [
        ["Correggere i pesi dopo ogni singolo esempio sarebbe lento e ballerino: un esempio dice una cosa, il successivo il contrario. Per questo gli esempi si dividono in gruppi.", "Adjusting the weights after every single example would be slow and shaky: one example says one thing, the next says the opposite. That is why the examples are split into groups."],
        ["Ogni gruppo si chiama batch, parola inglese che vuol dire lotto o gruppo. La rete guarda tutti gli esempi di un batch, misura la loss media del gruppo e solo allora corregge i pesi, una volta per batch.", "Each group is called a batch. The network looks at all the examples in a batch, measures the group's mean loss, and only then adjusts the weights, once per batch."],
        ["Se hai 12 esempi e batch da 4, in ogni epoca ci sono 12 / 4 = 3 batch, quindi 3 correzioni per epoca. Batch piccoli: correzioni frequenti ma più ballerine. Batch grandi: correzioni più stabili ma meno frequenti.", "If you have 12 examples and batches of 4, each epoch has 12 / 4 = 3 batches, so 3 corrections per epoch. Small batches: frequent but shakier corrections. Large batches: steadier but less frequent corrections."]
      ],
      code: "esempi_totali = 12\ndimensione_batch = 4\nbatch_per_epoca = esempi_totali / dimensione_batch\nprint(batch_per_epoca)",
      sim: ["Simulazione didattica semplificata: contiamo solo i gruppi, senza addestrare davvero. Dodici esempi divisi in batch da 4 fanno 3 batch per epoca, quindi 3 correzioni a ogni giro completo.", "Simplified teaching simulation: we only count the groups, without really training. Twelve examples split into batches of 4 make 3 batches per epoch, so 3 corrections on each complete pass."],
      simCode: "esempi_totali = 12\ndimensione_batch = 4\nbatch_per_epoca = esempi_totali / dimensione_batch\nprint(batch_per_epoca)",
      practice: {
        q: ["Hai 20 esempi e batch da 5. Quanti batch ci sono in un'epoca?", "You have 20 examples and batches of 5. How many batches are there in one epoch?"],
        options: [["4", "4"], ["15", "15"], ["100", "100"]],
        correct: 0,
        why: ["20 / 5 = 4 batch per epoca. Il 15 è la differenza e il 100 il prodotto: qui serve la divisione.", "20 / 5 = 4 batches per epoch. Fifteen is the difference and 100 the product: here division is needed."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "esempi_totali = 10\ndimensione_batch = 2\nbatch_per_epoca = esempi_totali / dimensione_batch\nprint(batch_per_epoca)",
        options: [
          { t: ["20", "20"], right: false, why: ["20 sarebbe il prodotto. I batch per epoca sono esempi diviso dimensione del batch.", "20 would be the product. Batches per epoch are examples divided by batch size."] },
          { t: ["5", "5"], right: true, why: ["10 / 2 = 5: in ogni epoca ci sono 5 batch, quindi 5 correzioni.", "10 / 2 = 5: each epoch has 5 batches, so 5 corrections."] },
          { t: ["8", "8"], right: false, why: ["8 sarebbe 10 - 2. Per contare i gruppi si divide, non si sottrae.", "8 would be 10 - 2. To count the groups you divide, you do not subtract."] }
        ],
        hint: ["Dividi il numero totale di esempi per la dimensione di un batch.", "Divide the total number of examples by the size of one batch."]
      },
      compose: {
        q: ["Componi la riga che salva in batch_per_epoca gli esempi totali divisi per la dimensione del batch.", "Build the line that saves the total examples divided by the batch size in batch_per_epoca."],
        pieces: ["batch_per_epoca", "=", "esempi_totali", "/", "dimensione_batch", "*"],
        correct: ["batch_per_epoca", "=", "esempi_totali", "/", "dimensione_batch"],
        why: ["I batch per epoca sono esempi_totali / dimensione_batch: una divisione, non una moltiplicazione.", "Batches per epoch are esempi_totali / dimensione_batch: a division, not a multiplication."],
        solution: "batch_per_epoca = esempi_totali / dimensione_batch"
      },
      write: {
        q: ["Scrivi il codice che salva esempi_totali = 18 e dimensione_batch = 3, poi salva in batch_per_epoca il numero di batch per epoca e mostra batch_per_epoca.", "Write the code that saves esempi_totali = 18 and dimensione_batch = 3, then saves the number of batches per epoch in batch_per_epoca and shows batch_per_epoca."],
        hint: ["batch_per_epoca = esempi_totali / dimensione_batch. Poi print(batch_per_epoca).", "batch_per_epoca = esempi_totali / dimensione_batch. Then print(batch_per_epoca)."],
        solution: "esempi_totali = 18\ndimensione_batch = 3\nbatch_per_epoca = esempi_totali / dimensione_batch\nprint(batch_per_epoca)",
        examples: ["esempi_totali = 8\ndimensione_batch = 4\nbatch_per_epoca = esempi_totali / dimensione_batch\nprint(batch_per_epoca)", "caramelle = 20\nbambini = 5\nper_bambino = caramelle / bambini\nprint(per_bambino)"],
        check: { env: { esempi_totali: 18, dimensione_batch: 3, batch_per_epoca: 6 }, output: ["6"], contains: "esempi_totali\\s*//?\\s*dimensione_batch" }
      }
    },
    {
      name: ["Il learning rate: quanto è grande il passo", "The learning rate: how big the step is"],
      explain: [
        ["Resta da decidere quanto correggere i pesi a ogni passo. Questo numero si chiama learning rate, in inglese velocità di apprendimento: è il numero per cui si moltiplica la correzione.", "It remains to decide how much to adjust the weights at each step. This number is called the learning rate: it is the number the correction is multiplied by."],
        ["Nella lezione sul gradiente hai scritto peso = peso + errore * 0.5: quel 0.5 era già un learning rate, solo senza nome. Con learning rate piccolo il passo è corto e servono tante epoche; con learning rate grande il passo è lungo.", "In the gradient lesson you wrote peso = peso + errore * 0.5: that 0.5 was already a learning rate, just without a name. With a small learning rate the step is short and many epochs are needed; with a large learning rate the step is long."],
        ["Ma un passo troppo grande salta oltre la risposta giusta e la loss può perfino crescere, invece di scendere. Nella simulazione semplificata qui sotto l'errore è già preparato: nelle reti vere la direzione e la grandezza della correzione vengono dal gradiente, come hai visto in modo intuitivo.", "But a step that is too big jumps past the right answer and the loss can even grow instead of going down. In the simplified simulation below the error is ready-made: in real networks the direction and size of the correction come from the gradient, as you saw in an intuitive way."]
      ],
      code: "peso = 0\ndesiderato = 8\nerrore = 8\nlearning_rate = 0.25\npeso = peso + errore * learning_rate\nprint(peso)",
      sim: ["Simulazione didattica semplificata: l'errore è già preparato e vale 8. La correzione è 8 * 0.25 = 2, quindi il peso passa da 0 a 2: un passo corto verso il desiderato 8, senza saltarlo.", "Simplified teaching simulation: the error is ready-made and is 8. The correction is 8 * 0.25 = 2, so the weight goes from 0 to 2: a short step towards the desired 8, without jumping past it."],
      simCode: "peso = 0\ndesiderato = 8\nerrore = 8\nlearning_rate = 0.25\npeso = peso + errore * learning_rate\nprint(peso)",
      practice: {
        q: ["L'errore vale 10 e il learning rate vale 0.5. Quanto vale la correzione da aggiungere al peso?", "The error is 10 and the learning rate is 0.5. What is the correction to add to the weight?"],
        options: [["20", "20"], ["10.5", "10.5"], ["5", "5"]],
        correct: 2,
        why: ["La correzione è errore * learning_rate = 10 * 0.5 = 5, cioè metà dell'errore.", "The correction is errore * learning_rate = 10 * 0.5 = 5, that is half the error."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "peso = 0\ndesiderato = 8\nerrore = 8\nlearning_rate = 2\npeso = peso + errore * learning_rate\nprint(peso)",
        options: [
          { t: ["8", "8"], right: false, why: ["8 sarebbe il desiderato, ma il passo è troppo grande: la correzione è 8 * 2 = 16.", "8 would be the desired value, but the step is too big: the correction is 8 * 2 = 16."] },
          { t: ["16", "16"], right: true, why: ["Il peso diventa 0 + 8 * 2 = 16: ha saltato oltre il desiderato 8. Learning rate troppo grande.", "The weight becomes 0 + 8 * 2 = 16: it jumped past the desired 8. The learning rate is too big."] },
          { t: ["4", "4"], right: false, why: ["4 verrebbe dividendo per 2. Qui l'errore si moltiplica per il learning rate.", "4 would come from dividing by 2. Here the error is multiplied by the learning rate."] }
        ],
        hint: ["Calcola la correzione errore * learning_rate e aggiungila al peso.", "Calculate the correction errore * learning_rate and add it to the weight."]
      },
      compose: {
        q: ["Componi la riga che corregge il peso aggiungendo l'errore per il learning rate.", "Build the line that adjusts the weight by adding the error times the learning rate."],
        pieces: ["peso", "=", "peso", "+", "errore", "*", "learning_rate", "/"],
        correct: ["peso", "=", "peso", "+", "errore", "*", "learning_rate"],
        why: ["Il nuovo peso è il vecchio più la correzione: peso + errore * learning_rate.", "The new weight is the old one plus the correction: peso + errore * learning_rate."],
        solution: "peso = peso + errore * learning_rate"
      },
      write: {
        q: ["Scrivi il codice che salva peso = 2, errore = 8 e learning_rate = 0.5, poi correggi il peso aggiungendo errore * learning_rate e mostra peso.", "Write the code that saves peso = 2, errore = 8 and learning_rate = 0.5, then adjust the weight by adding errore * learning_rate and show peso."],
        hint: ["peso = peso + errore * learning_rate. Poi print(peso).", "peso = peso + errore * learning_rate. Then print(peso)."],
        solution: "peso = 2\nerrore = 8\nlearning_rate = 0.5\npeso = peso + errore * learning_rate\nprint(peso)",
        examples: ["peso = 0\nerrore = 4\nlearning_rate = 0.25\npeso = peso + errore * learning_rate\nprint(peso)", "punti = 10\npunti = punti + 5\nprint(punti)"],
        check: { env: { peso: 6, errore: 8, learning_rate: 0.5 }, output: ["6"], contains: "errore\\s*\\*\\s*learning_rate|learning_rate\\s*\\*\\s*errore" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto, simulazione didattica semplificata in due parti. Parte uno, contare le correzioni: esempi_totali = 12, dimensione_batch = 4 ed epoche = 3; salva in batch_per_epoca i batch di un'epoca e in aggiornamenti i batch di tutte le epoche. Parte due, un passo di correzione: peso = 0, errore = 8 e learning_rate = 0.5; correggi il peso. Mostra batch_per_epoca, aggiornamenti e peso.", "Mini-project, simplified teaching simulation in two parts. Part one, counting the corrections: esempi_totali = 12, dimensione_batch = 4 and epoche = 3; save the batches of one epoch in batch_per_epoca and the batches of all the epochs in aggiornamenti. Part two, one correction step: peso = 0, errore = 8 and learning_rate = 0.5; adjust the weight. Show batch_per_epoca, aggiornamenti and peso."],
    hint: ["batch_per_epoca = esempi_totali / dimensione_batch, aggiornamenti = batch_per_epoca * epoche, poi peso = peso + errore * learning_rate.", "batch_per_epoca = esempi_totali / dimensione_batch, aggiornamenti = batch_per_epoca * epoche, then peso = peso + errore * learning_rate."],
    solution: "esempi_totali = 12\ndimensione_batch = 4\nepoche = 3\nbatch_per_epoca = esempi_totali / dimensione_batch\naggiornamenti = batch_per_epoca * epoche\npeso = 0\nerrore = 8\nlearning_rate = 0.5\npeso = peso + errore * learning_rate\nprint(batch_per_epoca)\nprint(aggiornamenti)\nprint(peso)",
    examples: ["esempi_totali = 10\ndimensione_batch = 5\nepoche = 2\nbatch_per_epoca = esempi_totali / dimensione_batch\naggiornamenti = batch_per_epoca * epoche\nprint(aggiornamenti)", "peso = 1\nerrore = 6\nlearning_rate = 0.5\npeso = peso + errore * learning_rate\nprint(peso)"],
    check: { env: { esempi_totali: 12, dimensione_batch: 4, epoche: 3, batch_per_epoca: 3, aggiornamenti: 9, peso: 4, errore: 8, learning_rate: 0.5 }, output: ["3", "9", "4"], contains: "(?=[\\s\\S]*esempi_totali\\s*//?\\s*dimensione_batch)(?=[\\s\\S]*(?:errore\\s*\\*\\s*learning_rate|learning_rate\\s*\\*\\s*errore))" }
  },
  test: [
    {
      type: "choice",
      q: ["Hai 10 esempi e fai 4 epoche. Quanti passaggi sugli esempi fa la rete in tutto?", "You have 10 examples and you do 4 epochs. How many passes over examples does the network make in total?"],
      options: [
        { t: ["14", "14"], right: false, why: ["14 è la somma. I passaggi sono esempi per epoche: 10 * 4.", "14 is the sum. The passes are examples times epochs: 10 * 4."] },
        { t: ["40", "40"], right: true, why: ["Ogni epoca passa su tutti e 10 gli esempi: 4 * 10 = 40 passaggi.", "Each epoch goes over all 10 examples: 4 * 10 = 40 passes."] },
        { t: ["10", "10"], right: false, why: ["10 è una sola epoca. Con 4 epoche ogni esempio viene visto 4 volte.", "10 is a single epoch. With 4 epochs each example is seen 4 times."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva esempi_totali = 24 e dimensione_batch = 6, poi salva in batch_per_epoca il numero di batch per epoca e mostra batch_per_epoca.", "Write the code that saves esempi_totali = 24 and dimensione_batch = 6, then saves the number of batches per epoch in batch_per_epoca and shows batch_per_epoca."],
      solution: "esempi_totali = 24\ndimensione_batch = 6\nbatch_per_epoca = esempi_totali / dimensione_batch\nprint(batch_per_epoca)",
      check: { env: { esempi_totali: 24, dimensione_batch: 6, batch_per_epoca: 4 }, output: ["4"], contains: "esempi_totali\\s*//?\\s*dimensione_batch" }
    },
    {
      type: "choice",
      q: ["Che cosa succede con un learning rate troppo grande?", "What happens with a learning rate that is too big?"],
      options: [
        { t: ["Il passo salta oltre la risposta giusta e la loss può crescere", "The step jumps past the right answer and the loss can grow"], right: true, why: ["Correzione troppo lunga: il peso supera il valore giusto e l'errore può aumentare invece di scendere.", "Correction too long: the weight passes the right value and the error can increase instead of going down."] },
        { t: ["La rete impara sempre più in fretta, senza rischi", "The network always learns faster, with no risks"], right: false, why: ["Oltre una certa grandezza il passo salta oltre la risposta giusta: più grande non è sempre meglio.", "Beyond a certain size the step jumps past the right answer: bigger is not always better."] },
        { t: ["Gli esempi diventano più numerosi", "The examples become more numerous"], right: false, why: ["Il learning rate cambia solo la grandezza del passo, non il numero di esempi.", "The learning rate only changes the size of the step, not the number of examples."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva peso = 1, errore = 12 e learning_rate = 0.25, poi correggi il peso aggiungendo errore * learning_rate e mostra peso.", "Write the code that saves peso = 1, errore = 12 and learning_rate = 0.25, then adjust the weight by adding errore * learning_rate and show peso."],
      solution: "peso = 1\nerrore = 12\nlearning_rate = 0.25\npeso = peso + errore * learning_rate\nprint(peso)",
      check: { env: { peso: 4, errore: 12, learning_rate: 0.25 }, output: ["4"], contains: "errore\\s*\\*\\s*learning_rate|learning_rate\\s*\\*\\s*errore" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "esempi = [7, 8]\npassaggi = 0\nfor epoca in range(3):\n    for esempio in esempi:\n        passaggi = passaggi + 1\nprint(passaggi)",
      options: [
        { t: ["2", "2"], right: false, why: ["2 è il numero di esempi di una epoca. Le epoche sono 3.", "2 is the number of examples in one epoch. There are 3 epochs."] },
        { t: ["5", "5"], right: false, why: ["5 sarebbe 2 + 3. I passaggi sono esempi per epoche: 2 * 3.", "5 would be 2 + 3. The passes are examples times epochs: 2 * 3."] },
        { t: ["6", "6"], right: true, why: ["Tre epoche su 2 esempi fanno 6 passaggi in tutto.", "Three epochs over 2 examples make 6 passes in total."] }
      ]
    }
  ]
}
];
