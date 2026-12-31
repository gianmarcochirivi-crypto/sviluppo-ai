// Livello 2: Machine learning (lezioni 11-18). Ogni testo visibile e' una coppia [italiano, inglese].
// Il codice Python resta uguale nelle due lingue. Numeri preparati: simulazioni didattiche dichiarate in sim.
var LESSON_DEFS_L2 = [
{
  n: 11, level: 2,
  title: ["Dati ed esempi", "Data and examples"],
  objective: ["Capire che cosa sono un dato e un esempio, e salvarli in Python con liste e dizionari.", "Understand what a data point and an example are, and save them in Python with lists and dictionaries."],
  guide: [
    ["Un dato è un'informazione registrata: un numero o un testo.", "A data point is a recorded piece of information: a number or a text."],
    ["Tanti dati dello stesso tipo stanno bene in una lista.", "Many data points of the same kind fit well in a list."],
    ["Un esempio è un caso completo: più dati che descrivono la stessa cosa.", "An example is a complete case: several data points describing the same thing."],
    ["Il machine learning impara da tanti esempi. Prima bisogna saperli scrivere.", "Machine learning learns from many examples. First you must know how to write them down."]
  ],
  topics: [
    {
      name: ["Che cos'è un dato", "What a data point is"],
      explain: [
        ["Un dato è un'informazione registrata. Per esempio: oggi ci sono 24 gradi. Il numero 24 è un dato.", "A data point is a recorded piece of information. For example: today it is 24 degrees. The number 24 is a data point."],
        ["Anche un testo può essere un dato. Per esempio la parola \"sole\" descrive il tempo di oggi.", "A text can also be a data point. For example the word \"sole\" (sun) describes today's weather."],
        ["In Python salvi un dato nella memoria con un nome, come hai già fatto: a sinistra il nome, a destra il valore.", "In Python you save a data point in memory with a name, as you have already done: the name on the left, the value on the right."]
      ],
      code: "temperatura = 24\ntempo = \"sole\"\nprint(temperatura)\nprint(tempo)",
      sim: ["Simulazione didattica con numeri preparati: Python salva 24 nella memoria con il nome temperatura, poi print(temperatura) lo ritrova e mostra 24.", "Teaching simulation with prepared numbers: Python saves 24 in memory with the name temperatura, then print(temperatura) finds it again and shows 24."],
      simCode: "temperatura = 24\nprint(temperatura)",
      practice: {
        q: ["Quale di queste è un dato?", "Which of these is a data point?"],
        options: [["Il numero 24 registrato oggi", "The number 24 recorded today"], ["Un pensiero non scritto da nessuna parte", "A thought written down nowhere"], ["Una domanda senza risposta", "A question with no answer"]],
        correct: 0,
        why: ["Un dato è un'informazione registrata: il 24 è scritto e si può riusare.", "A data point is recorded information: the 24 is written down and can be reused."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "temperatura = 18\nprint(temperatura)",
        options: [
          { t: ["18", "18"], right: true, why: ["Il dato 18 è salvato con il nome temperatura e poi mostrato.", "The data point 18 is saved with the name temperatura and then shown."] },
          { t: ["temperatura", "temperatura"], right: false, why: ["Senza virgolette, temperatura è un nome da cercare nella memoria: Python mostra il suo valore, 18.", "Without quotes, temperatura is a name to look up in memory: Python shows its value, 18."] },
          { t: ["Un errore", "An error"], right: false, why: ["Nessun errore: salvare un numero e mostrarlo è la cosa più semplice in Python.", "No error: saving a number and showing it is the simplest thing in Python."] }
        ],
        hint: ["Cerca nella memoria il valore salvato con il nome temperatura.", "Look in memory for the value saved with the name temperatura."]
      },
      compose: {
        q: ["Componi la riga che salva il dato 24 con il nome temperatura.", "Build the line that saves the data point 24 with the name temperatura."],
        pieces: ["temperatura", "=", "24", "\"24\""],
        correct: ["temperatura", "=", "24"],
        why: ["Il dato è un numero, quindi 24 va senza virgolette. Con le virgolette sarebbe un testo.", "The data point is a number, so 24 goes without quotes. With quotes it would be a text."],
        solution: "temperatura = 24"
      },
      write: {
        q: ["Scrivi il codice che salva temperatura = 24 e poi mostra temperatura. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that saves temperatura = 24 and then shows temperatura. You can write it in any equivalent correct form."],
        hint: ["Prima la riga con temperatura, =, 24. Poi print(temperatura).", "First the line with temperatura, =, 24. Then print(temperatura)."],
        solution: "temperatura = 24\nprint(temperatura)",
        examples: ["temperatura = 20\nprint(temperatura)", "tempo = \"pioggia\"\nprint(tempo)"],
        check: { env: { temperatura: 24 }, output: ["24"], contains: "temperatura\\s*=" }
      }
    },
    {
      name: ["Tanti dati in una lista", "Many data points in a list"],
      explain: [
        ["Un dato solo dice poco. Le temperature di tre giorni dicono di più: 20, 22 e 24 gradi.", "One data point alone says little. The temperatures of three days say more: 20, 22 and 24 degrees."],
        ["In Python tanti dati dello stesso tipo si mettono in una lista, tra parentesi quadre e separati da virgole, come hai già visto.", "In Python many data points of the same kind go in a list, in square brackets separated by commas, as you have already seen."],
        ["La funzione len conta quanti dati ci sono nella lista. len è già pronta in Python: la chiami con il nome della lista tra parentesi.", "The len function counts how many data points are in the list. len is already built into Python: you call it with the list name in parentheses."]
      ],
      code: "temperature = [20, 22, 24]\nprint(temperature)\nprint(len(temperature))",
      sim: ["Simulazione didattica con numeri preparati: la lista temperature contiene tre dati. len(temperature) li conta e dà 3.", "Teaching simulation with prepared numbers: the temperature list contains three data points. len(temperature) counts them and gives 3."],
      simCode: "temperature = [20, 22, 24]\nprint(len(temperature))",
      practice: {
        q: ["Quanti dati ci sono nella lista [20, 22, 24]?", "How many data points are in the list [20, 22, 24]?"],
        options: [["2", "2"], ["3", "3"], ["66", "66"]],
        correct: 1,
        why: ["I dati sono tre: 20, 22 e 24. 66 sarebbe la loro somma, non il loro numero.", "There are three data points: 20, 22 and 24. 66 would be their sum, not their count."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "voti = [6, 7, 8, 9]\nprint(len(voti))",
        options: [
          { t: ["4", "4"], right: true, why: ["len conta i dati nella lista: 6, 7, 8 e 9 sono quattro dati.", "len counts the data points in the list: 6, 7, 8 and 9 are four data points."] },
          { t: ["30", "30"], right: false, why: ["30 è la somma dei voti. len non somma: conta quanti sono.", "30 is the sum of the grades. len does not add: it counts how many there are."] },
          { t: ["9", "9"], right: false, why: ["9 è l'ultimo dato della lista, non il numero dei dati.", "9 is the last data point in the list, not the number of data points."] }
        ],
        hint: ["len conta gli elementi, non li somma.", "len counts the elements, it does not add them."]
      },
      compose: {
        q: ["Componi la riga che salva in temperature la lista con 20, 22 e 24.", "Build the line that saves the list with 20, 22 and 24 in temperature."],
        pieces: ["temperature", "=", "[20, 22, 24]", "(20, 22, 24)"],
        correct: ["temperature", "=", "[20, 22, 24]"],
        why: ["Una lista si scrive con le parentesi quadre: [20, 22, 24].", "A list is written with square brackets: [20, 22, 24]."],
        solution: "temperature = [20, 22, 24]"
      },
      write: {
        q: ["Scrivi il codice che salva temperature = [20, 22, 24] e poi mostra quanti dati ci sono, usando len.", "Write the code that saves temperature = [20, 22, 24] and then shows how many data points there are, using len."],
        hint: ["Prima la lista tra parentesi quadre, poi print(len(temperature)).", "First the list in square brackets, then print(len(temperature))."],
        solution: "temperature = [20, 22, 24]\nprint(len(temperature))",
        examples: ["voti = [6, 7]\nprint(len(voti))", "nomi = [\"Anna\", \"Luca\", \"Sara\"]\nprint(len(nomi))"],
        check: { env: { temperature: [20, 22, 24] }, output: ["3"], contains: "len\\s*\\(\\s*temperature\\s*\\)" }
      }
    },
    {
      name: ["Un esempio è un caso completo", "An example is a complete case"],
      explain: [
        ["Un esempio è un caso completo descritto da più dati insieme. Per esempio un giorno: temperatura 24 e tempo \"sole\".", "An example is a complete case described by several data points together. For example one day: temperature 24 and weather \"sole\"."],
        ["In Python un esempio si scrive bene con un dizionario: ogni dato ha un nome e un valore, come hai già visto.", "In Python an example is written well with a dictionary: each data point has a name and a value, as you have already seen."],
        ["Tanti esempi insieme si mettono in una lista di dizionari. È così che il machine learning riceve i casi da cui imparare.", "Many examples together go in a list of dictionaries. This is how machine learning receives the cases to learn from."]
      ],
      code: "giorno = {\"temperatura\": 24, \"tempo\": \"sole\"}\nprint(giorno[\"temperatura\"])\nprint(giorno[\"tempo\"])",
      sim: ["Simulazione didattica con numeri preparati: il dizionario giorno è un esempio con due dati. giorno[\"temperatura\"] ritrova il dato 24.", "Teaching simulation with prepared numbers: the giorno dictionary is an example with two data points. giorno[\"temperatura\"] finds the data point 24 again."],
      simCode: "giorno = {\"temperatura\": 24, \"tempo\": \"sole\"}\nprint(giorno[\"temperatura\"])",
      practice: {
        q: ["Che cos'è un esempio?", "What is an example?"],
        options: [["Un caso completo descritto da più dati insieme", "A complete case described by several data points together"], ["Un singolo numero senza nome", "A single number with no name"], ["Una previsione sul futuro", "A prediction about the future"]],
        correct: 0,
        why: ["Un esempio è un caso intero: per esempio un giorno con la sua temperatura e il suo tempo.", "An example is a whole case: for example a day with its temperature and its weather."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "studente = {\"ore\": 6, \"voto\": 8}\nprint(studente[\"voto\"])",
        options: [
          { t: ["8", "8"], right: true, why: ["Nel dizionario, alla chiave \"voto\" corrisponde il valore 8.", "In the dictionary, the key \"voto\" matches the value 8."] },
          { t: ["6", "6"], right: false, why: ["6 è il valore di \"ore\". Qui si chiede \"voto\", che vale 8.", "6 is the value of \"ore\". Here \"voto\" is asked for, which is 8."] },
          { t: ["voto", "voto"], right: false, why: ["Python non mostra la chiave: mostra il valore collegato alla chiave, cioè 8.", "Python does not show the key: it shows the value linked to the key, which is 8."] }
        ],
        hint: ["Cerca nel dizionario la chiave \"voto\" e guarda il suo valore.", "Find the key \"voto\" in the dictionary and look at its value."]
      },
      compose: {
        q: ["Componi la riga che mostra la temperatura dell'esempio giorno.", "Build the line that shows the temperature of the giorno example."],
        pieces: ["print", "(", "giorno[\"temperatura\"]", ")", "giorno[\"tempo\"]"],
        correct: ["print", "(", "giorno[\"temperatura\"]", ")"],
        why: ["giorno[\"temperatura\"] ritrova il dato temperatura dentro l'esempio, print lo mostra.", "giorno[\"temperatura\"] finds the temperatura data point inside the example, print shows it."],
        solution: "print(giorno[\"temperatura\"])"
      },
      write: {
        q: ["Scrivi il codice che salva giorno = {\"temperatura\": 24, \"tempo\": \"sole\"} e poi mostra la temperatura dell'esempio.", "Write the code that saves giorno = {\"temperatura\": 24, \"tempo\": \"sole\"} and then shows the temperature of the example."],
        hint: ["Prima il dizionario tra parentesi graffe, poi print(giorno[\"temperatura\"]).", "First the dictionary in curly braces, then print(giorno[\"temperatura\"])."],
        solution: "giorno = {\"temperatura\": 24, \"tempo\": \"sole\"}\nprint(giorno[\"temperatura\"])",
        examples: ["giorno = {\"temperatura\": 18, \"tempo\": \"pioggia\"}\nprint(giorno[\"tempo\"])", "studente = {\"ore\": 4, \"voto\": 7}\nprint(studente[\"ore\"])"],
        check: { env: { giorno: { temperatura: 24, tempo: "sole" } }, output: ["24"], contains: "giorno\\s*\\[\\s*[\"']temperatura[\"']\\s*\\]" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: salva temperature = [20, 22, 24]. Poi mostra quanti dati ci sono con len e mostra il primo dato della lista.", "Mini-project: save temperature = [20, 22, 24]. Then show how many data points there are with len and show the first data point in the list."],
    hint: ["Il primo dato di una lista è in posizione 0: temperature[0].", "The first data point in a list is at position 0: temperature[0]."],
    solution: "temperature = [20, 22, 24]\nprint(len(temperature))\nprint(temperature[0])",
    examples: ["voti = [6, 7, 8]\nprint(len(voti))\nprint(voti[0])", "nomi = [\"Anna\", \"Luca\"]\nprint(nomi[1])"],
    check: { env: { temperature: [20, 22, 24] }, output: ["3", "20"], contains: "(?=[\\s\\S]*len\\s*\\(\\s*temperature\\s*\\))(?=[\\s\\S]*temperature\\s*\\[\\s*0\\s*\\])" }
  },
  test: [
    { type: "choice", q: ["Che cos'è un dato?", "What is a data point?"], code: "temperatura = 24",
      options: [
        { t: ["Un'informazione registrata, come il numero 24", "Recorded information, like the number 24"], right: true, why: ["Un dato è un'informazione registrata che si può salvare e riusare.", "A data point is recorded information that can be saved and reused."] },
        { t: ["Una previsione sul futuro", "A prediction about the future"], right: false, why: ["La previsione viene dopo: prima servono i dati registrati.", "The prediction comes later: first you need the recorded data."] },
        { t: ["Un programma intero", "A whole program"], right: false, why: ["Un dato è una singola informazione, non un programma.", "A data point is a single piece of information, not a program."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva voti = [6, 7, 8] e poi mostra quanti dati ci sono con len.", "Write the code that saves voti = [6, 7, 8] and then shows how many data points there are with len."],
      solution: "voti = [6, 7, 8]\nprint(len(voti))",
      check: { env: { voti: [6, 7, 8] }, output: ["3"], contains: "len\\s*\\(\\s*voti\\s*\\)" } },
    { type: "choice", q: ["Che cosa mostra questo codice?", "What does this code show?"], code: "giorni = [{\"temperatura\": 20}, {\"temperatura\": 22}]\nprint(len(giorni))",
      options: [
        { t: ["2", "2"], right: true, why: ["La lista contiene due esempi, uno per giorno: len dà 2.", "The list contains two examples, one per day: len gives 2."] },
        { t: ["42", "42"], right: false, why: ["42 è la somma delle temperature. len conta gli esempi, non somma.", "42 is the sum of the temperatures. len counts the examples, it does not add."] },
        { t: ["20", "20"], right: false, why: ["20 è la temperatura del primo esempio, non il numero degli esempi.", "20 is the temperature of the first example, not the number of examples."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva studente = {\"ore\": 5, \"voto\": 7} e poi mostra le ore dell'esempio.", "Write the code that saves studente = {\"ore\": 5, \"voto\": 7} and then shows the ore of the example."],
      solution: "studente = {\"ore\": 5, \"voto\": 7}\nprint(studente[\"ore\"])",
      check: { env: { studente: { ore: 5, voto: 7 } }, output: ["5"], contains: "studente\\s*\\[\\s*[\"']ore[\"']\\s*\\]" } },
    { type: "choice", q: ["Da che cosa impara il machine learning?", "What does machine learning learn from?"], code: "esempi = [{\"ore\": 2}, {\"ore\": 6}, {\"ore\": 7}]",
      options: [
        { t: ["Da tanti esempi registrati", "From many recorded examples"], right: true, why: ["Il machine learning impara guardando tanti casi già registrati.", "Machine learning learns by looking at many already recorded cases."] },
        { t: ["Da un solo dato", "From a single data point"], right: false, why: ["Un dato solo dice poco: servono tanti esempi.", "One data point alone says little: you need many examples."] },
        { t: ["Dal nulla, senza dati", "From nothing, with no data"], right: false, why: ["Senza esempi registrati non c'è niente da cui imparare.", "With no recorded examples there is nothing to learn from."] }
      ] }
  ]
},
{
  n: 12, level: 2,
  title: ["Etichette e previsione", "Labels and prediction"],
  objective: ["Capire che cosa sono l'etichetta di un esempio e la previsione su un caso nuovo.", "Understand what the label of an example is and what a prediction on a new case is."],
  guide: [
    ["L'etichetta è la risposta già nota di un esempio passato.", "The label is the already known answer of a past example."],
    ["La previsione è la risposta data per un caso nuovo, non ancora nota.", "The prediction is the answer given for a new case, not yet known."],
    ["I dati usati per decidere si chiamano caratteristiche.", "The data points used to decide are called features."],
    ["Si impara da esempi con etichetta, per prevedere casi senza etichetta.", "You learn from examples with a label, to predict cases without a label."]
  ],
  topics: [
    {
      name: ["L'etichetta: la risposta già nota", "The label: the already known answer"],
      explain: [
        ["Immagina gli esempi di studenti passati: ore di studio e risultato finale, \"promosso\" o \"bocciato\". Il risultato è già successo: lo conosciamo.", "Imagine examples of past students: study hours and final result, \"promosso\" (passed) or \"bocciato\" (failed). The result already happened: we know it."],
        ["Questa risposta già nota si chiama etichetta. Ogni esempio passato ha la sua etichetta attaccata.", "This already known answer is called the label. Each past example has its label attached."],
        ["In Python l'etichetta sta nel dizionario dell'esempio, con la chiave \"etichetta\", insieme agli altri dati.", "In Python the label sits in the example dictionary, with the key \"etichetta\", together with the other data points."]
      ],
      code: "esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}\nprint(esempio[\"ore\"])\nprint(esempio[\"etichetta\"])",
      sim: ["Simulazione didattica con numeri preparati: l'esempio ha 6 ore di studio e l'etichetta \"promosso\", perché quel caso è già successo e la risposta è nota.", "Teaching simulation with prepared numbers: the example has 6 study hours and the label \"promosso\", because that case already happened and the answer is known."],
      simCode: "esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}\nprint(esempio[\"etichetta\"])",
      practice: {
        q: ["Che cos'è l'etichetta di un esempio?", "What is the label of an example?"],
        options: [["La risposta già nota di quel caso passato", "The already known answer of that past case"], ["Il nome dello studente", "The student's name"], ["Una previsione sul futuro", "A prediction about the future"]],
        correct: 0,
        why: ["L'etichetta è la risposta che conosciamo già, perché il caso è passato.", "The label is the answer we already know, because the case is in the past."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "esempio = {\"ore\": 2, \"etichetta\": \"bocciato\"}\nprint(esempio[\"etichetta\"])",
        options: [
          { t: ["bocciato", "bocciato"], right: true, why: ["Alla chiave \"etichetta\" corrisponde il valore \"bocciato\".", "The key \"etichetta\" matches the value \"bocciato\"."] },
          { t: ["2", "2"], right: false, why: ["2 è il valore di \"ore\". Qui si chiede l'etichetta.", "2 is the value of \"ore\". Here the label is asked for."] },
          { t: ["etichetta", "etichetta"], right: false, why: ["Python mostra il valore collegato alla chiave, non la chiave.", "Python shows the value linked to the key, not the key."] }
        ],
        hint: ["Cerca la chiave \"etichetta\" nel dizionario.", "Find the key \"etichetta\" in the dictionary."]
      },
      compose: {
        q: ["Componi la riga che mostra l'etichetta dell'esempio.", "Build the line that shows the label of the example."],
        pieces: ["print", "(", "esempio[\"etichetta\"]", ")", "esempio[\"ore\"]"],
        correct: ["print", "(", "esempio[\"etichetta\"]", ")"],
        why: ["esempio[\"etichetta\"] ritrova la risposta nota dentro l'esempio.", "esempio[\"etichetta\"] finds the known answer inside the example."],
        solution: "print(esempio[\"etichetta\"])"
      },
      write: {
        q: ["Scrivi il codice che salva esempio = {\"ore\": 6, \"etichetta\": \"promosso\"} e poi mostra l'etichetta.", "Write the code that saves esempio = {\"ore\": 6, \"etichetta\": \"promosso\"} and then shows the label."],
        hint: ["Prima il dizionario, poi print(esempio[\"etichetta\"]).", "First the dictionary, then print(esempio[\"etichetta\"])."],
        solution: "esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}\nprint(esempio[\"etichetta\"])",
        examples: ["esempio = {\"ore\": 2, \"etichetta\": \"bocciato\"}\nprint(esempio[\"etichetta\"])", "giorno = {\"temperatura\": 24, \"etichetta\": \"sole\"}\nprint(giorno[\"etichetta\"])"],
        check: { env: { esempio: { ore: 6, etichetta: "promosso" } }, output: ["promosso"], contains: "esempio\\s*\\[\\s*[\"']etichetta[\"']\\s*\\]" }
      }
    },
    {
      name: ["La previsione: la risposta per un caso nuovo", "The prediction: the answer for a new case"],
      explain: [
        ["Ora arriva un caso nuovo: uno studente ha studiato 7 ore, ma l'esame non c'è ancora stato. La risposta non la conosciamo.", "Now a new case arrives: a student studied 7 hours, but the exam has not happened yet. We do not know the answer."],
        ["La risposta che diamo per un caso nuovo si chiama previsione. Può essere giusta o sbagliata: lo sapremo dopo.", "The answer we give for a new case is called a prediction. It can be right or wrong: we will know later."],
        ["Per prevedere si usa una regola con if ed else, come hai già visto: se le ore sono tante, prevedi \"promosso\", altrimenti \"bocciato\".", "To predict you use a rule with if and else, as you have already seen: if the hours are many, predict \"promosso\", otherwise \"bocciato\"."]
      ],
      code: "ore = 7\nif ore >= 5:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
      sim: ["Simulazione didattica con numeri preparati: ore vale 7, che è maggiore o uguale a 5, quindi la regola sceglie previsione = \"promosso\" e lo mostra.", "Teaching simulation with prepared numbers: ore is 7, which is greater than or equal to 5, so the rule chooses previsione = \"promosso\" and shows it."],
      simCode: "ore = 7\nif ore >= 5:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
      practice: {
        q: ["Che cos'è una previsione?", "What is a prediction?"],
        options: [["La risposta data per un caso nuovo, non ancora nota", "The answer given for a new case, not yet known"], ["La risposta già nota di un caso passato", "The already known answer of a past case"], ["Il numero degli esempi", "The number of examples"]],
        correct: 0,
        why: ["La previsione riguarda un caso nuovo: la risposta vera si saprà solo dopo.", "The prediction is about a new case: the true answer will only be known later."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ore = 3\nif ore >= 5:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
        options: [
          { t: ["bocciato", "bocciato"], right: true, why: ["3 è minore di 5, quindi la regola va nell'else: previsione = \"bocciato\".", "3 is less than 5, so the rule goes into the else: previsione = \"bocciato\"."] },
          { t: ["promosso", "promosso"], right: false, why: ["\"promosso\" richiederebbe ore maggiori o uguali a 5. Qui ore vale 3.", "\"promosso\" would need hours greater than or equal to 5. Here ore is 3."] },
          { t: ["3", "3"], right: false, why: ["Il codice mostra previsione, non ore. La previsione qui è \"bocciato\".", "The code shows previsione, not ore. The prediction here is \"bocciato\"."] }
        ],
        hint: ["Confronta ore, che vale 3, con il numero 5 nella condizione.", "Compare ore, which is 3, with the number 5 in the condition."]
      },
      compose: {
        q: ["Componi la riga di condizione: se ore è maggiore o uguale a 5.", "Build the condition line: if ore is greater than or equal to 5."],
        pieces: ["if", "ore", ">=", "5", ":", "<="],
        correct: ["if", "ore", ">=", "5", ":"],
        why: ["La condizione ore >= 5 è vera quando le ore sono 5 o più. I due punti chiudono la riga dell'if.", "The condition ore >= 5 is true when the hours are 5 or more. The colon closes the if line."],
        solution: "if ore >= 5:"
      },
      write: {
        q: ["Scrivi il codice che salva ore = 3, poi con if ed else salva in previsione \"promosso\" se ore >= 5, altrimenti \"bocciato\", e mostra previsione.", "Write the code that saves ore = 3, then with if and else saves \"promosso\" in previsione if ore >= 5, otherwise \"bocciato\", and shows previsione."],
        hint: ["Ricorda i due punti dopo la condizione e dopo else, e le righe rientrate sotto if ed else.", "Remember the colon after the condition and after else, and the indented lines under if and else."],
        solution: "ore = 3\nif ore >= 5:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
        examples: ["ore = 8\nif ore >= 5:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)", "temperatura = 30\nif temperatura >= 25:\n    previsione = \"caldo\"\nelse:\n    previsione = \"fresco\"\nprint(previsione)"],
        check: { env: { ore: 3, previsione: "bocciato" }, output: ["bocciato"], contains: "(?=[\\s\\S]*\\bif\\b[^\\n]*ore\\s*>=\\s*5)(?=[\\s\\S]*\\belse\\b)" }
      }
    },
    {
      name: ["Caratteristiche ed etichetta", "Features and label"],
      explain: [
        ["In un esempio ci sono due tipi di dati. I dati che usi per decidere si chiamano caratteristiche: per esempio le ore di studio.", "In an example there are two kinds of data points. The data points you use to decide are called features: for example the study hours."],
        ["L'etichetta invece è la risposta: \"promosso\" o \"bocciato\". Non la usi per decidere, perché nel caso nuovo non la conosci.", "The label instead is the answer: \"promosso\" or \"bocciato\". You do not use it to decide, because in the new case you do not know it."],
        ["Quindi: caratteristiche in ingresso, etichetta come risposta nota negli esempi passati, previsione come risposta per i casi nuovi.", "So: features as input, label as the known answer in past examples, prediction as the answer for new cases."]
      ],
      code: "esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}\nprint(\"Caratteristica:\", esempio[\"ore\"])\nprint(\"Etichetta:\", esempio[\"etichetta\"])",
      sim: ["Simulazione didattica con numeri preparati: le ore, 6, sono la caratteristica usata per decidere. \"promosso\" è l'etichetta, la risposta già nota.", "Teaching simulation with prepared numbers: the hours, 6, are the feature used to decide. \"promosso\" is the label, the already known answer."],
      simCode: "esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}\nprint(esempio[\"ore\"])",
      practice: {
        q: ["In un esempio con ore di studio ed etichetta \"promosso\", che cosa sono le ore?", "In an example with study hours and label \"promosso\", what are the hours?"],
        options: [["Una caratteristica: un dato usato per decidere", "A feature: a data point used to decide"], ["L'etichetta", "The label"], ["La previsione", "The prediction"]],
        correct: 0,
        why: ["Le ore sono il dato che guardi per decidere: una caratteristica. L'etichetta è \"promosso\".", "The hours are the data point you look at to decide: a feature. The label is \"promosso\"."]
      },
      choice: {
        q: ["Un nuovo studente ha studiato 7 ore e l'esame è domani. La risposta \"promosso\" che dai oggi è...", "A new student studied 7 hours and the exam is tomorrow. The answer \"promosso\" you give today is..."],
        code: "ore = 7\nprevisione = \"promosso\"",
        options: [
          { t: ["Una previsione, perché la risposta vera non è ancora nota", "A prediction, because the true answer is not yet known"], right: true, why: ["Il caso è nuovo e l'esame non c'è stato: la risposta data è una previsione.", "The case is new and the exam has not happened: the answer given is a prediction."] },
          { t: ["Un'etichetta, perché la risposta è già nota", "A label, because the answer is already known"], right: false, why: ["L'etichetta è per i casi passati con risposta nota. Qui l'esame è domani.", "The label is for past cases with a known answer. Here the exam is tomorrow."] },
          { t: ["Una caratteristica", "A feature"], right: false, why: ["La caratteristica è il dato usato per decidere, cioè le 7 ore.", "The feature is the data point used to decide, that is the 7 hours."] }
        ],
        hint: ["Chiediti: la risposta vera si conosce già, o si saprà dopo?", "Ask yourself: is the true answer already known, or will it be known later?"]
      },
      compose: {
        q: ["Componi la riga che salva in ore la caratteristica dell'esempio.", "Build the line that saves the feature of the example in ore."],
        pieces: ["ore", "=", "esempio[\"ore\"]", "esempio[\"etichetta\"]"],
        correct: ["ore", "=", "esempio[\"ore\"]"],
        why: ["La caratteristica è il dato \"ore\" dentro l'esempio, non l'etichetta.", "The feature is the \"ore\" data point inside the example, not the label."],
        solution: "ore = esempio[\"ore\"]"
      },
      write: {
        q: ["Scrivi il codice che salva esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}, poi salva in ore la caratteristica e in etichetta la risposta nota, e mostra ore e poi etichetta.", "Write the code that saves esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}, then saves the feature in ore and the known answer in etichetta, and shows ore and then etichetta."],
        hint: ["ore = esempio[\"ore\"] e etichetta = esempio[\"etichetta\"], poi due print.", "ore = esempio[\"ore\"] and etichetta = esempio[\"etichetta\"], then two print lines."],
        solution: "esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}\nore = esempio[\"ore\"]\netichetta = esempio[\"etichetta\"]\nprint(ore)\nprint(etichetta)",
        examples: ["esempio = {\"ore\": 2, \"etichetta\": \"bocciato\"}\nprint(esempio[\"ore\"])\nprint(esempio[\"etichetta\"])", "giorno = {\"temperatura\": 24, \"etichetta\": \"sole\"}\nprint(giorno[\"temperatura\"])\nprint(giorno[\"etichetta\"])"],
        check: { env: { ore: 6, etichetta: "promosso" }, output: ["6", "promosso"], contains: "(?=[\\s\\S]*esempio\\s*\\[\\s*[\"']ore[\"']\\s*\\])(?=[\\s\\S]*esempio\\s*\\[\\s*[\"']etichetta[\"']\\s*\\])" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: un nuovo studente ha studiato ore = 6. Con if ed else salva in previsione \"promosso\" se ore >= 5, altrimenti \"bocciato\". Poi mostra la previsione con una frase: Previsione: promosso (usa una f-string o print con più argomenti).", "Mini-project: a new student studied ore = 6. With if and else save \"promosso\" in previsione if ore >= 5, otherwise \"bocciato\". Then show the prediction with a sentence: Previsione: promosso (use an f-string or print with several arguments)."],
    hint: ["Come nel secondo argomento, ma alla fine print(f\"Previsione: {previsione}\").", "As in the second topic, but at the end print(f\"Previsione: {previsione}\")."],
    solution: "ore = 6\nif ore >= 5:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(f\"Previsione: {previsione}\")",
    examples: ["ore = 2\nif ore >= 5:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(f\"Previsione: {previsione}\")", "temperatura = 30\nprint(f\"Temperatura: {temperatura}\")"],
    check: { env: { ore: 6, previsione: "promosso" }, outputContains: ["Previsione:", "promosso"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)" }
  },
  test: [
    { type: "choice", q: ["Che cos'è l'etichetta?", "What is the label?"], code: "esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}",
      options: [
        { t: ["La risposta già nota di un caso passato", "The already known answer of a past case"], right: true, why: ["L'etichetta è attaccata agli esempi passati, dove la risposta si conosce.", "The label is attached to past examples, where the answer is known."] },
        { t: ["Il dato usato per decidere", "The data point used to decide"], right: false, why: ["Quella è la caratteristica, per esempio le ore.", "That is the feature, for example the hours."] },
        { t: ["La risposta per un caso nuovo", "The answer for a new case"], right: false, why: ["Quella è la previsione.", "That is the prediction."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva ore = 8, poi con if ed else salva in previsione \"promosso\" se ore >= 5, altrimenti \"bocciato\", e mostra previsione.", "Write the code that saves ore = 8, then with if and else saves \"promosso\" in previsione if ore >= 5, otherwise \"bocciato\", and shows previsione."],
      solution: "ore = 8\nif ore >= 5:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
      check: { env: { ore: 8, previsione: "promosso" }, output: ["promosso"], contains: "(?=[\\s\\S]*\\bif\\b[^\\n]*ore\\s*>=\\s*5)(?=[\\s\\S]*\\belse\\b)" } },
    { type: "choice", q: ["Che cosa mostra questo codice?", "What does this code show?"], code: "esempio = {\"ore\": 4, \"etichetta\": \"bocciato\"}\nprint(esempio[\"ore\"])",
      options: [
        { t: ["4", "4"], right: true, why: ["Si chiede la caratteristica \"ore\", che vale 4.", "The feature \"ore\" is asked for, which is 4."] },
        { t: ["bocciato", "bocciato"], right: false, why: ["\"bocciato\" è l'etichetta. Qui si chiede \"ore\".", "\"bocciato\" is the label. Here \"ore\" is asked for."] },
        { t: ["ore", "ore"], right: false, why: ["Python mostra il valore collegato alla chiave, non la chiave.", "Python shows the value linked to the key, not the key."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva esempio = {\"ore\": 2, \"etichetta\": \"bocciato\"} e poi mostra l'etichetta.", "Write the code that saves esempio = {\"ore\": 2, \"etichetta\": \"bocciato\"} and then shows the label."],
      solution: "esempio = {\"ore\": 2, \"etichetta\": \"bocciato\"}\nprint(esempio[\"etichetta\"])",
      check: { env: { esempio: { ore: 2, etichetta: "bocciato" } }, output: ["bocciato"], contains: "esempio\\s*\\[\\s*[\"']etichetta[\"']\\s*\\]" } },
    { type: "choice", q: ["Perché nel caso nuovo non puoi usare l'etichetta per decidere?", "Why can you not use the label to decide in the new case?"], code: "ore = 7",
      options: [
        { t: ["Perché nel caso nuovo la risposta non è ancora nota", "Because in the new case the answer is not yet known"], right: true, why: ["Se conoscessi già la risposta, non servirebbe prevedere.", "If you already knew the answer, there would be no need to predict."] },
        { t: ["Perché l'etichetta è sempre un numero", "Because the label is always a number"], right: false, why: ["L'etichetta può essere un testo, come \"promosso\".", "The label can be a text, like \"promosso\"."] },
        { t: ["Perché Python lo vieta", "Because Python forbids it"], right: false, why: ["Python non vieta niente: è la risposta che manca, perché il caso è nuovo.", "Python forbids nothing: it is the answer that is missing, because the case is new."] }
      ] }
  ]
},
{
  n: 13, level: 2,
  title: ["Media e percentuali", "Averages and percentages"],
  objective: ["Imparare da zero la media e la percentuale, i due calcoli più usati con i dati.", "Learn from zero the average and the percentage, the two most used calculations with data."],
  guide: [
    ["La media è la somma dei valori divisa per quanti valori ci sono.", "The average is the sum of the values divided by how many values there are."],
    ["Per la somma si usa un ciclo; per contare si usa len.", "For the sum you use a loop; to count you use len."],
    ["La percentuale dice quanti su cento: parte diviso totale, per 100.", "The percentage says how many out of a hundred: part divided by total, times 100."],
    ["Media e percentuale riassumono tanti dati in un numero solo.", "Average and percentage summarize many data points in a single number."]
  ],
  topics: [
    {
      name: ["Somma e conteggio", "Sum and count"],
      explain: [
        ["Prima di fare la media servono due cose: la somma di tutti i valori e quanti valori ci sono.", "Before computing the average you need two things: the sum of all the values and how many values there are."],
        ["La somma si fa con un ciclo: parti da totale = 0 e aggiungi un valore alla volta, come hai già visto con le liste.", "The sum is done with a loop: you start from totale = 0 and add one value at a time, as you have already seen with lists."],
        ["Quanti valori ci sono lo dice len, la funzione che conta gli elementi di una lista.", "How many values there are is told by len, the function that counts the elements of a list."]
      ],
      code: "voti = [6, 7, 8]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nprint(totale)\nprint(len(voti))",
      sim: ["Simulazione didattica con numeri preparati: il ciclo aggiunge 6, poi 7, poi 8: totale diventa 21. len(voti) conta 3 valori.", "Teaching simulation with prepared numbers: the loop adds 6, then 7, then 8: totale becomes 21. len(voti) counts 3 values."],
      simCode: "voti = [6, 7, 8]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nprint(totale)",
      practice: {
        q: ["Quanto fa la somma di [6, 7, 8]?", "How much is the sum of [6, 7, 8]?"],
        options: [["21", "21"], ["7", "7"], ["3", "3"]],
        correct: 0,
        why: ["6 + 7 + 8 fa 21. Il 7 è la media e il 3 è quanti valori ci sono.", "6 + 7 + 8 makes 21. The 7 is the average and the 3 is how many values there are."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "numeri = [10, 20]\ntotale = 0\nfor numero in numeri:\n    totale = totale + numero\nprint(totale)",
        options: [
          { t: ["30", "30"], right: true, why: ["Il ciclo aggiunge 10 e poi 20: totale diventa 30.", "The loop adds 10 and then 20: totale becomes 30."] },
          { t: ["20", "20"], right: false, why: ["20 è solo l'ultimo valore. La somma li aggiunge tutti: 10 + 20 fa 30.", "20 is only the last value. The sum adds them all: 10 + 20 makes 30."] },
          { t: ["2", "2"], right: false, why: ["2 è quanti valori ci sono, cioè len(numeri). Qui si mostra la somma.", "2 is how many values there are, that is len(numeri). Here the sum is shown."] }
        ],
        hint: ["Segui totale giro dopo giro: parte da 0, aggiunge 10, poi aggiunge 20.", "Follow totale turn after turn: it starts from 0, adds 10, then adds 20."]
      },
      compose: {
        q: ["Componi la riga dentro il ciclo che aggiunge voto a totale.", "Build the line inside the loop that adds voto to totale."],
        pieces: ["totale", "=", "totale", "+", "voto", "-"],
        correct: ["totale", "=", "totale", "+", "voto"],
        why: ["Python legge il vecchio totale, aggiunge voto e salva il nuovo totale con lo stesso nome.", "Python reads the old totale, adds voto and saves the new totale with the same name."],
        solution: "totale = totale + voto"
      },
      write: {
        q: ["Scrivi il codice che salva voti = [6, 7, 8], calcola la somma in totale con un ciclo e mostra totale.", "Write the code that saves voti = [6, 7, 8], calculates the sum in totale with a loop and shows totale."],
        hint: ["totale parte da 0. Poi for voto in voti: e dentro, rientrata, totale = totale + voto.", "totale starts from 0. Then for voto in voti: and inside, indented, totale = totale + voto."],
        solution: "voti = [6, 7, 8]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nprint(totale)",
        examples: ["voti = [5, 5]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nprint(totale)", "numeri = [1, 2, 3, 4]\nprint(len(numeri))"],
        check: { env: { voti: [6, 7, 8], totale: 21 }, output: ["21"], contains: "\\b(for|while)\\b" }
      }
    },
    {
      name: ["La media", "The average"],
      explain: [
        ["La media riassume tanti valori in un numero solo. Si calcola così: somma di tutti i valori, divisa per quanti valori ci sono.", "The average summarizes many values in a single number. It is calculated like this: sum of all the values, divided by how many values there are."],
        ["Esempio: voti 6, 7 e 8. La somma è 21, i valori sono 3, la media è 21 / 3, cioè 7.", "Example: grades 6, 7 and 8. The sum is 21, the values are 3, the average is 21 / 3, that is 7."],
        ["In Python: media = totale / len(voti). Con la divisione / il risultato è decimale: Python mostra 7.0.", "In Python: media = totale / len(voti). With division / the result is decimal: Python shows 7.0."]
      ],
      code: "voti = [6, 7, 8]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)",
      sim: ["Simulazione didattica con numeri preparati: totale vale 21 e len(voti) vale 3. La media è 21 / 3, cioè 7.0, e Python la mostra con il punto.", "Teaching simulation with prepared numbers: totale is 21 and len(voti) is 3. The average is 21 / 3, that is 7.0, and Python shows it with a dot."],
      simCode: "totale = 21\nvoti = [6, 7, 8]\nmedia = totale / len(voti)\nprint(media)",
      practice: {
        q: ["Qual è la media di [4, 8]?", "What is the average of [4, 8]?"],
        options: [["12", "12"], ["6", "6"], ["2", "2"]],
        correct: 1,
        why: ["Somma 4 + 8 = 12, valori 2, media 12 / 2 = 6.", "Sum 4 + 8 = 12, values 2, average 12 / 2 = 6."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "voti = [8, 10]\ntotale = 18\nmedia = totale / len(voti)\nprint(media)",
        options: [
          { t: ["9.0", "9.0"], right: true, why: ["len(voti) vale 2, quindi la media è 18 / 2, cioè 9.0.", "len(voti) is 2, so the average is 18 / 2, that is 9.0."] },
          { t: ["18", "18"], right: false, why: ["18 è la somma. La media divide la somma per quanti valori ci sono: 18 / 2.", "18 is the sum. The average divides the sum by how many values there are: 18 / 2."] },
          { t: ["6.0", "6.0"], right: false, why: ["6.0 sarebbe 18 / 3, ma i valori sono 2, non 3.", "6.0 would be 18 / 3, but the values are 2, not 3."] }
        ],
        hint: ["Prima conta i valori con len, poi dividi totale per quel numero.", "First count the values with len, then divide totale by that number."]
      },
      compose: {
        q: ["Componi la riga che calcola la media: totale diviso quanti voti ci sono.", "Build the line that calculates the average: totale divided by how many grades there are."],
        pieces: ["media", "=", "totale", "/", "len(voti)", "*"],
        correct: ["media", "=", "totale", "/", "len(voti)"],
        why: ["Media = somma divisa per il numero dei valori: totale / len(voti).", "Average = sum divided by the number of values: totale / len(voti)."],
        solution: "media = totale / len(voti)"
      },
      write: {
        q: ["Scrivi il codice che salva voti = [6, 8, 10], calcola totale con un ciclo, poi media = totale / len(voti) e mostra media.", "Write the code that saves voti = [6, 8, 10], calculates totale with a loop, then media = totale / len(voti) and shows media."],
        hint: ["Come nell'esempio: ciclo per totale, poi la divisione con len, poi print(media).", "As in the example: loop for totale, then the division with len, then print(media)."],
        solution: "voti = [6, 8, 10]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)",
        examples: ["voti = [5, 7]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)", "temperature = [20, 24]\nprint(len(temperature))"],
        check: { env: { voti: [6, 8, 10], totale: 24, media: 8 }, output: ["8.0"], contains: "(?=[\\s\\S]*\\b(for|while)\\b)(?=[\\s\\S]*len\\s*\\(\\s*voti\\s*\\))" }
      }
    },
    {
      name: ["La percentuale", "The percentage"],
      explain: [
        ["La percentuale dice quanti su cento. Se 8 risposte su 10 sono giuste, in percentuale sono 80 su cento: 80%.", "The percentage says how many out of a hundred. If 8 answers out of 10 are right, as a percentage they are 80 out of a hundred: 80%."],
        ["Si calcola così: parte diviso totale, poi per 100. Esempio: 8 / 10 fa 0.8, e 0.8 * 100 fa 80.", "It is calculated like this: part divided by total, then times 100. Example: 8 / 10 makes 0.8, and 0.8 * 100 makes 80."],
        ["In Python: percentuale = giuste / totale * 100. Python fa prima la divisione e poi la moltiplicazione, da sinistra a destra.", "In Python: percentuale = giuste / totale * 100. Python does the division first and then the multiplication, left to right."]
      ],
      code: "giuste = 8\ntotale = 10\npercentuale = giuste / totale * 100\nprint(percentuale)",
      sim: ["Simulazione didattica con numeri preparati: 8 diviso 10 fa 0.8. Poi 0.8 per 100 fa 80.0, cioè l'80% di risposte giuste.", "Teaching simulation with prepared numbers: 8 divided by 10 makes 0.8. Then 0.8 times 100 makes 80.0, that is 80% right answers."],
      simCode: "giuste = 8\ntotale = 10\npercentuale = giuste / totale * 100\nprint(percentuale)",
      practice: {
        q: ["5 risposte giuste su 10: che percentuale è?", "5 right answers out of 10: what percentage is that?"],
        options: [["5%", "5%"], ["50%", "50%"], ["500%", "500%"]],
        correct: 1,
        why: ["5 / 10 fa 0.5, per 100 fa 50: il 50%, cioè la metà.", "5 / 10 makes 0.5, times 100 makes 50: 50%, that is half."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "giuste = 3\ntotale = 4\npercentuale = giuste / totale * 100\nprint(percentuale)",
        options: [
          { t: ["75.0", "75.0"], right: true, why: ["3 / 4 fa 0.75, per 100 fa 75.0: il 75%.", "3 / 4 makes 0.75, times 100 makes 75.0: 75%."] },
          { t: ["0.75", "0.75"], right: false, why: ["0.75 è solo la divisione. Manca il per 100 della percentuale.", "0.75 is only the division. The times 100 of the percentage is missing."] },
          { t: ["12.0", "12.0"], right: false, why: ["12 sarebbe 3 * 4. La percentuale divide la parte per il totale, non moltiplica.", "12 would be 3 * 4. The percentage divides the part by the total, it does not multiply them."] }
        ],
        hint: ["Prima giuste diviso totale, poi per 100.", "First giuste divided by totale, then times 100."]
      },
      compose: {
        q: ["Componi la riga che calcola la percentuale di giuste su totale.", "Build the line that calculates the percentage of giuste out of totale."],
        pieces: ["percentuale", "=", "giuste", "/", "totale", "*", "100", "+"],
        correct: ["percentuale", "=", "giuste", "/", "totale", "*", "100"],
        why: ["Parte diviso totale, poi per 100: giuste / totale * 100.", "Part divided by total, then times 100: giuste / totale * 100."],
        solution: "percentuale = giuste / totale * 100"
      },
      write: {
        q: ["Scrivi il codice che salva giuste = 9 e totale = 10, calcola percentuale = giuste / totale * 100 e mostra percentuale.", "Write the code that saves giuste = 9 and totale = 10, calculates percentuale = giuste / totale * 100 and shows percentuale."],
        hint: ["Tre righe con = e alla fine print(percentuale). Ricorda il * 100.", "Three lines with = and at the end print(percentuale). Remember the * 100."],
        solution: "giuste = 9\ntotale = 10\npercentuale = giuste / totale * 100\nprint(percentuale)",
        examples: ["giuste = 5\ntotale = 10\npercentuale = giuste / totale * 100\nprint(percentuale)", "parte = 1\ntotale = 4\nprint(parte / totale)"],
        check: { env: { giuste: 9, totale: 10, percentuale: 90 }, output: ["90.0"], contains: "giuste\\s*/\\s*totale\\s*\\*\\s*100|giuste\\s*\\*\\s*100\\s*/\\s*totale|100\\s*\\*\\s*giuste\\s*/\\s*totale" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: salva temperature = [20, 22, 24, 26]. Calcola totale con un ciclo, poi la media con len, e mostra la media.", "Mini-project: save temperature = [20, 22, 24, 26]. Calculate totale with a loop, then the average with len, and show the average."],
    hint: ["Somma 92, valori 4, media 23.0. Il codice è come quello dei voti, con temperature al posto di voti.", "Sum 92, values 4, average 23.0. The code is like the grades one, with temperature instead of voti."],
    solution: "temperature = [20, 22, 24, 26]\ntotale = 0\nfor temperatura in temperature:\n    totale = totale + temperatura\nmedia = totale / len(temperature)\nprint(media)",
    examples: ["voti = [6, 8]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)", "giuste = 7\ntotale = 10\nprint(giuste / totale * 100)"],
    check: { env: { temperature: [20, 22, 24, 26], totale: 92, media: 23 }, output: ["23.0"], contains: "(?=[\\s\\S]*\\b(for|while)\\b)(?=[\\s\\S]*len\\s*\\(\\s*temperature\\s*\\))" }
  },
  test: [
    { type: "choice", q: ["Qual è la media di [10, 20, 30]?", "What is the average of [10, 20, 30]?"], code: "numeri = [10, 20, 30]",
      options: [
        { t: ["20", "20"], right: true, why: ["Somma 60, valori 3, media 60 / 3 = 20.", "Sum 60, values 3, average 60 / 3 = 20."] },
        { t: ["60", "60"], right: false, why: ["60 è la somma. La media divide per quanti valori ci sono.", "60 is the sum. The average divides by how many values there are."] },
        { t: ["3", "3"], right: false, why: ["3 è quanti valori ci sono, non la media.", "3 is how many values there are, not the average."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva voti = [7, 9], calcola totale con un ciclo, poi media = totale / len(voti) e mostra media.", "Write the code that saves voti = [7, 9], calculates totale with a loop, then media = totale / len(voti) and shows media."],
      solution: "voti = [7, 9]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)",
      check: { env: { voti: [7, 9], totale: 16, media: 8 }, output: ["8.0"], contains: "(?=[\\s\\S]*\\b(for|while)\\b)(?=[\\s\\S]*len\\s*\\(\\s*voti\\s*\\))" } },
    { type: "choice", q: ["Che cosa mostra questo codice?", "What does this code show?"], code: "giuste = 1\ntotale = 2\nprint(giuste / totale * 100)",
      options: [
        { t: ["50.0", "50.0"], right: true, why: ["1 / 2 fa 0.5, per 100 fa 50.0: il 50%.", "1 / 2 makes 0.5, times 100 makes 50.0: 50%."] },
        { t: ["0.5", "0.5"], right: false, why: ["Manca il per 100: 0.5 * 100 fa 50.0.", "The times 100 is missing: 0.5 * 100 makes 50.0."] },
        { t: ["200.0", "200.0"], right: false, why: ["200 sarebbe totale diviso giuste. La parte va divisa per il totale.", "200 would be total divided by part. The part is divided by the total."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva giuste = 6 e totale = 8, calcola percentuale = giuste / totale * 100 e mostra percentuale.", "Write the code that saves giuste = 6 and totale = 8, calculates percentuale = giuste / totale * 100 and shows percentuale."],
      solution: "giuste = 6\ntotale = 8\npercentuale = giuste / totale * 100\nprint(percentuale)",
      check: { env: { giuste: 6, totale: 8, percentuale: 75 }, output: ["75.0"], contains: "giuste\\s*/\\s*totale\\s*\\*\\s*100|giuste\\s*\\*\\s*100\\s*/\\s*totale|100\\s*\\*\\s*giuste\\s*/\\s*totale" } },
    { type: "choice", q: ["A che cosa servono media e percentuale?", "What are average and percentage for?"], code: "voti = [6, 7, 8, 9]",
      options: [
        { t: ["A riassumere tanti dati in un numero solo", "To summarize many data points in a single number"], right: true, why: ["Un numero solo è più facile da leggere e confrontare di una lista lunga.", "A single number is easier to read and compare than a long list."] },
        { t: ["A cancellare i dati", "To delete the data"], right: false, why: ["I dati restano: media e percentuale li riassumono soltanto.", "The data stays: average and percentage only summarize it."] },
        { t: ["A prevedere senza dati", "To predict with no data"], right: false, why: ["Senza dati non si calcola niente: servono i valori registrati.", "With no data nothing can be calculated: you need the recorded values."] }
      ] }
  ]
},
{
  n: 14, level: 2,
  title: ["Addestramento: imparare dagli esempi", "Training: learning from examples"],
  objective: ["Capire che addestrare significa trovare una regola guardando gli esempi con etichetta.", "Understand that training means finding a rule by looking at examples with labels."],
  guide: [
    ["Una regola semplice decide con un confronto: sopra o sotto un numero.", "A simple rule decides with a comparison: above or below a number."],
    ["Quel numero di confine si chiama soglia.", "That boundary number is called the threshold."],
    ["Addestrare significa scegliere la soglia guardando gli esempi passati.", "Training means choosing the threshold by looking at past examples."],
    ["Poi la regola con la soglia prevede i casi nuovi.", "Then the rule with the threshold predicts new cases."]
  ],
  topics: [
    {
      name: ["Una regola semplice e la soglia", "A simple rule and the threshold"],
      explain: [
        ["Una regola semplice decide con un confronto. Per esempio: se le ore di studio sono almeno 5, prevedi \"promosso\", altrimenti \"bocciato\".", "A simple rule decides with a comparison. For example: if the study hours are at least 5, predict \"promosso\", otherwise \"bocciato\"."],
        ["Il numero 5 è il confine tra le due risposte. Questo numero di confine si chiama soglia.", "The number 5 is the boundary between the two answers. This boundary number is called the threshold."],
        ["In Python la soglia si salva in memoria con il nome soglia, e la condizione confronta ore con soglia invece che con un numero fisso.", "In Python the threshold is saved in memory with the name soglia, and the condition compares ore with soglia instead of a fixed number."]
      ],
      code: "soglia = 5\nore = 7\nif ore >= soglia:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
      sim: ["Simulazione didattica con numeri preparati: la soglia è 5 e ore vale 7. Siccome 7 è maggiore o uguale a 5, la previsione è \"promosso\".", "Teaching simulation with prepared numbers: the threshold is 5 and ore is 7. Since 7 is greater than or equal to 5, the prediction is \"promosso\"."],
      simCode: "soglia = 5\nore = 7\nif ore >= soglia:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
      practice: {
        q: ["Che cos'è la soglia?", "What is the threshold?"],
        options: [["Il numero di confine tra le due risposte della regola", "The boundary number between the two answers of the rule"], ["Il numero degli esempi", "The number of examples"], ["L'etichetta di un esempio", "The label of an example"]],
        correct: 0,
        why: ["La soglia è il confine: sopra prevedi una risposta, sotto l'altra.", "The threshold is the boundary: above it you predict one answer, below it the other."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "soglia = 5\nore = 5\nif ore >= soglia:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
        options: [
          { t: ["promosso", "promosso"], right: true, why: ["ore vale 5 e la soglia è 5: 5 >= 5 è vero, perché >= vuol dire maggiore o uguale.", "ore is 5 and the threshold is 5: 5 >= 5 is true, because >= means greater than or equal."] },
          { t: ["bocciato", "bocciato"], right: false, why: ["Con >= anche il valore uguale alla soglia sta dalla parte del \"promosso\".", "With >= the value equal to the threshold is also on the \"promosso\" side."] },
          { t: ["5", "5"], right: false, why: ["Il codice mostra previsione, non ore né soglia.", "The code shows previsione, not ore or soglia."] }
        ],
        hint: ["Il segno >= comprende anche l'uguale.", "The >= sign also includes equal."]
      },
      compose: {
        q: ["Componi la riga di condizione: se ore è maggiore o uguale alla soglia.", "Build the condition line: if ore is greater than or equal to the threshold."],
        pieces: ["if", "ore", ">=", "soglia", ":", "5"],
        correct: ["if", "ore", ">=", "soglia", ":"],
        why: ["Si confronta ore con il nome soglia, così la soglia si può cambiare in un punto solo.", "You compare ore with the name soglia, so the threshold can be changed in one place only."],
        solution: "if ore >= soglia:"
      },
      write: {
        q: ["Scrivi il codice che salva soglia = 5 e ore = 4, poi con if ed else salva in previsione \"promosso\" se ore >= soglia, altrimenti \"bocciato\", e mostra previsione.", "Write the code that saves soglia = 5 and ore = 4, then with if and else saves \"promosso\" in previsione if ore >= soglia, otherwise \"bocciato\", and shows previsione."],
        hint: ["Due valori in memoria, poi la condizione ore >= soglia, con le righe rientrate.", "Two values in memory, then the condition ore >= soglia, with the indented lines."],
        solution: "soglia = 5\nore = 4\nif ore >= soglia:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
        examples: ["soglia = 5\nore = 9\nif ore >= soglia:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)", "soglia = 25\ntemperatura = 30\nif temperatura >= soglia:\n    previsione = \"caldo\"\nelse:\n    previsione = \"fresco\"\nprint(previsione)"],
        check: { env: { soglia: 5, ore: 4, previsione: "bocciato" }, output: ["bocciato"], contains: "(?=[\\s\\S]*\\bif\\b[^\\n]*ore\\s*>=\\s*soglia)(?=[\\s\\S]*\\belse\\b)" }
      }
    },
    {
      name: ["Scegliere la soglia dagli esempi", "Choosing the threshold from the examples"],
      explain: [
        ["Chi decide la soglia? Gli esempi passati. Guarda: con 2 e 3 ore l'etichetta è \"bocciato\", con 6 e 7 ore è \"promosso\".", "Who decides the threshold? The past examples. Look: with 2 and 3 hours the label is \"bocciato\", with 6 and 7 hours it is \"promosso\"."],
        ["Il confine sta tra 3 e 6. Un modo semplice: la soglia a metà strada, cioè (3 + 6) / 2, che fa 4.5.", "The boundary lies between 3 and 6. A simple way: the threshold halfway, that is (3 + 6) / 2, which makes 4.5."],
        ["Scegliere la soglia guardando gli esempi con etichetta si chiama addestramento. È questo che fa il machine learning: trova la regola dai dati.", "Choosing the threshold by looking at examples with labels is called training. This is what machine learning does: it finds the rule from the data."]
      ],
      code: "ore_bocciati = [2, 3]\nore_promossi = [6, 7]\nsoglia = (3 + 6) / 2\nprint(soglia)",
      sim: ["Simulazione didattica con numeri preparati: il bocciato con più ore ne ha 3, il promosso con meno ore ne ha 6. La soglia a metà è (3 + 6) / 2, cioè 4.5.", "Teaching simulation with prepared numbers: the failed student with the most hours has 3, the passed student with the fewest hours has 6. The halfway threshold is (3 + 6) / 2, that is 4.5."],
      simCode: "soglia = (3 + 6) / 2\nprint(soglia)",
      practice: {
        q: ["Che cosa significa addestrare?", "What does training mean?"],
        options: [["Scegliere la regola guardando gli esempi con etichetta", "Choosing the rule by looking at examples with labels"], ["Scrivere la regola a caso", "Writing the rule at random"], ["Cancellare gli esempi vecchi", "Deleting the old examples"]],
        correct: 0,
        why: ["Addestrare vuol dire far decidere i dati: la soglia viene dagli esempi passati.", "Training means letting the data decide: the threshold comes from past examples."]
      },
      choice: {
        q: ["Esempi: 1 e 2 ore \"bocciato\", 5 e 6 ore \"promosso\". Quale soglia sta a metà tra i due gruppi?", "Examples: 1 and 2 hours \"bocciato\", 5 and 6 hours \"promosso\". Which threshold lies halfway between the two groups?"],
        code: "soglia = (2 + 5) / 2\nprint(soglia)",
        options: [
          { t: ["3.5", "3.5"], right: true, why: ["Il confine sta tra 2 e 5: a metà strada è (2 + 5) / 2, cioè 3.5.", "The boundary lies between 2 and 5: halfway is (2 + 5) / 2, that is 3.5."] },
          { t: ["7", "7"], right: false, why: ["7 è la somma 2 + 5. A metà strada si divide per 2.", "7 is the sum 2 + 5. Halfway means dividing by 2."] },
          { t: ["2", "2"], right: false, why: ["2 è l'ultimo bocciato: una soglia di 2 prevederebbe \"promosso\" anche per lui, sbagliando.", "2 is the last failed student: a threshold of 2 would predict \"promosso\" for him too, wrongly."] }
        ],
        hint: ["Prendi il più alto dei bocciati e il più basso dei promossi, poi fai la media dei due.", "Take the highest of the failed and the lowest of the passed, then average the two."]
      },
      compose: {
        q: ["Componi la riga che calcola la soglia a metà tra 3 e 6.", "Build the line that calculates the threshold halfway between 3 and 6."],
        pieces: ["soglia", "=", "(3 + 6)", "/", "2", "*"],
        correct: ["soglia", "=", "(3 + 6)", "/", "2"],
        why: ["Prima la somma tra parentesi, poi diviso 2: è la media dei due confini.", "First the sum in parentheses, then divided by 2: it is the average of the two boundaries."],
        solution: "soglia = (3 + 6) / 2"
      },
      write: {
        q: ["Scrivi il codice che salva ore_bocciati = [2, 3] e ore_promossi = [6, 7], calcola soglia = (3 + 6) / 2 e mostra soglia.", "Write the code that saves ore_bocciati = [2, 3] and ore_promossi = [6, 7], calculates soglia = (3 + 6) / 2 and shows soglia."],
        hint: ["Le due liste, poi la soglia a metà tra 3 e 6 con le parentesi, poi print(soglia).", "The two lists, then the halfway threshold between 3 and 6 with parentheses, then print(soglia)."],
        solution: "ore_bocciati = [2, 3]\nore_promossi = [6, 7]\nsoglia = (3 + 6) / 2\nprint(soglia)",
        examples: ["ore_bocciati = [1, 2]\nore_promossi = [5, 6]\nsoglia = (2 + 5) / 2\nprint(soglia)", "soglia = (10 + 20) / 2\nprint(soglia)"],
        check: { env: { ore_bocciati: [2, 3], ore_promossi: [6, 7], soglia: 4.5 }, output: ["4.5"], contains: "soglia\\s*=\\s*\\(\\s*3\\s*\\+\\s*6\\s*\\)\\s*/\\s*2" }
      }
    },
    {
      name: ["La regola in una funzione", "The rule in a function"],
      explain: [
        ["La regola con la soglia si usa tante volte, per ogni caso nuovo. Conviene metterla in una funzione, come hai già visto con def e return.", "The rule with the threshold is used many times, for each new case. It is worth putting it in a function, as you have already seen with def and return."],
        ["La funzione prevedi riceve le ore e restituisce la previsione: \"promosso\" se le ore sono almeno la soglia, altrimenti \"bocciato\".", "The prevedi function receives the hours and returns the prediction: \"promosso\" if the hours are at least the threshold, otherwise \"bocciato\"."],
        ["La soglia trovata con l'addestramento resta salvata in memoria e la funzione la usa ogni volta.", "The threshold found with training stays saved in memory and the function uses it every time."]
      ],
      code: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(7))\nprint(prevedi(2))",
      sim: ["Simulazione didattica con numeri preparati: prevedi(7) confronta 7 con la soglia 4.5 e restituisce \"promosso\". prevedi(2) restituisce \"bocciato\".", "Teaching simulation with prepared numbers: prevedi(7) compares 7 with the threshold 4.5 and returns \"promosso\". prevedi(2) returns \"bocciato\"."],
      simCode: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(7))",
      practice: {
        q: ["Con soglia 4.5, che cosa restituisce prevedi(6)?", "With threshold 4.5, what does prevedi(6) return?"],
        options: [["\"promosso\"", "\"promosso\""], ["\"bocciato\"", "\"bocciato\""], ["6", "6"]],
        correct: 0,
        why: ["6 è maggiore o uguale alla soglia 4.5, quindi la regola restituisce \"promosso\".", "6 is greater than or equal to the threshold 4.5, so the rule returns \"promosso\"."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(4))",
        options: [
          { t: ["bocciato", "bocciato"], right: true, why: ["4 è minore della soglia 4.5, quindi la funzione va nell'else e restituisce \"bocciato\".", "4 is less than the threshold 4.5, so the function goes into the else and returns \"bocciato\"."] },
          { t: ["promosso", "promosso"], right: false, why: ["4 ore sono sotto la soglia 4.5: la previsione è \"bocciato\".", "4 hours are below the threshold 4.5: the prediction is \"bocciato\"."] },
          { t: ["4.5", "4.5"], right: false, why: ["Il codice mostra il risultato di prevedi(4), non la soglia.", "The code shows the result of prevedi(4), not the threshold."] }
        ],
        hint: ["Confronta 4 con la soglia 4.5.", "Compare 4 with the threshold 4.5."]
      },
      compose: {
        q: ["Componi la prima riga della funzione prevedi, che riceve ore.", "Build the first line of the prevedi function, which receives ore."],
        pieces: ["def", "prevedi", "(", "ore", ")", ":", "soglia"],
        correct: ["def", "prevedi", "(", "ore", ")", ":"],
        why: ["Una funzione inizia con def, il nome, il dato in ingresso tra parentesi e i due punti.", "A function starts with def, the name, the input data point in parentheses and the colon."],
        solution: "def prevedi(ore):"
      },
      write: {
        q: ["Scrivi il codice che salva soglia = 4.5, definisce la funzione prevedi(ore) che restituisce \"promosso\" se ore >= soglia, altrimenti \"bocciato\", e mostra prevedi(7).", "Write the code that saves soglia = 4.5, defines the prevedi(ore) function that returns \"promosso\" if ore >= soglia, otherwise \"bocciato\", and shows prevedi(7)."],
        hint: ["Dentro la funzione, if ed else rientrati, ognuno con il suo return rientrato ancora di più.", "Inside the function, indented if and else, each with its return indented even more."],
        solution: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(7))",
        examples: ["soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(1))", "def doppio(numero):\n    return numero * 2\nprint(doppio(5))"],
        check: { env: { soglia: 4.5 }, output: ["promosso"], contains: "(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\(\\s*\\w+\\s*\\))(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*prevedi\\s*\\(\\s*7\\s*\\))" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: esempi passati, bocciati con 2 e 3 ore, promossi con 6 e 7 ore. Calcola la soglia a metà tra 3 e 6, definisci prevedi(ore) con if ed else, e mostra la previsione per un nuovo studente con 5 ore.", "Mini-project: past examples, failed with 2 and 3 hours, passed with 6 and 7 hours. Calculate the halfway threshold between 3 and 6, define prevedi(ore) with if and else, and show the prediction for a new student with 5 hours."],
    hint: ["Soglia 4.5: 5 ore sono sopra la soglia, quindi la previsione è \"promosso\".", "Threshold 4.5: 5 hours are above the threshold, so the prediction is \"promosso\"."],
    solution: "soglia = (3 + 6) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(5))",
    examples: ["soglia = (2 + 5) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(4))", "soglia = 25\ndef prevedi(temperatura):\n    if temperatura >= soglia:\n        return \"caldo\"\n    else:\n        return \"fresco\"\nprint(prevedi(30))"],
    check: { env: { soglia: 4.5 }, output: ["promosso"], contains: "(?=[\\s\\S]*soglia\\s*=\\s*\\(\\s*3\\s*\\+\\s*6\\s*\\)\\s*/\\s*2)(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\()(?=[\\s\\S]*prevedi\\s*\\(\\s*5\\s*\\))" }
  },
  test: [
    { type: "choice", q: ["Che cos'è l'addestramento?", "What is training?"], code: "ore_bocciati = [2, 3]\nore_promossi = [6, 7]",
      options: [
        { t: ["Scegliere la regola guardando gli esempi con etichetta", "Choosing the rule by looking at examples with labels"], right: true, why: ["La soglia viene dagli esempi passati: è così che la regola impara.", "The threshold comes from past examples: this is how the rule learns."] },
        { t: ["Prevedere un caso nuovo", "Predicting a new case"], right: false, why: ["Prevedere viene dopo l'addestramento, quando la regola è pronta.", "Predicting comes after training, when the rule is ready."] },
        { t: ["Scrivere la soglia a caso", "Writing the threshold at random"], right: false, why: ["A caso la soglia può essere sbagliata: devono deciderla gli esempi.", "At random the threshold can be wrong: the examples must decide it."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva soglia = (2 + 6) / 2 e mostra soglia.", "Write the code that saves soglia = (2 + 6) / 2 and shows soglia."],
      solution: "soglia = (2 + 6) / 2\nprint(soglia)",
      check: { env: { soglia: 4 }, output: ["4.0"], contains: "soglia\\s*=\\s*\\(\\s*2\\s*\\+\\s*6\\s*\\)\\s*/\\s*2" } },
    { type: "choice", q: ["Che cosa mostra questo codice?", "What does this code show?"], code: "soglia = 10\ndef prevedi(punti):\n    if punti >= soglia:\n        return \"vinto\"\n    else:\n        return \"perso\"\nprint(prevedi(12))",
      options: [
        { t: ["vinto", "vinto"], right: true, why: ["12 è maggiore o uguale alla soglia 10: la funzione restituisce \"vinto\".", "12 is greater than or equal to the threshold 10: the function returns \"vinto\"."] },
        { t: ["perso", "perso"], right: false, why: ["\"perso\" sarebbe per punti sotto la soglia. Qui i punti sono 12.", "\"perso\" would be for points below the threshold. Here the points are 12."] },
        { t: ["12", "12"], right: false, why: ["Il codice mostra la previsione restituita, non i punti.", "The code shows the returned prediction, not the points."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva soglia = 5 e ore = 6, poi con if ed else salva in previsione \"promosso\" se ore >= soglia, altrimenti \"bocciato\", e mostra previsione.", "Write the code that saves soglia = 5 and ore = 6, then with if and else saves \"promosso\" in previsione if ore >= soglia, otherwise \"bocciato\", and shows previsione."],
      solution: "soglia = 5\nore = 6\nif ore >= soglia:\n    previsione = \"promosso\"\nelse:\n    previsione = \"bocciato\"\nprint(previsione)",
      check: { env: { soglia: 5, ore: 6, previsione: "promosso" }, output: ["promosso"], contains: "(?=[\\s\\S]*\\bif\\b[^\\n]*ore\\s*>=\\s*soglia)(?=[\\s\\S]*\\belse\\b)" } },
    { type: "choice", q: ["Esempi: bocciati con 1 e 3 ore, promossi con 7 e 8 ore. Dove sta il confine?", "Examples: failed with 1 and 3 hours, passed with 7 and 8 hours. Where is the boundary?"], code: "ore_bocciati = [1, 3]\nore_promossi = [7, 8]",
      options: [
        { t: ["Tra 3 e 7", "Between 3 and 7"], right: true, why: ["Il bocciato più alto ha 3 ore, il promosso più basso ne ha 7: il confine sta in mezzo.", "The highest failed has 3 hours, the lowest passed has 7: the boundary lies in between."] },
        { t: ["Sotto 1", "Below 1"], right: false, why: ["Sotto 1 la regola prevederebbe \"promosso\" per tutti, anche per i bocciati.", "Below 1 the rule would predict \"promosso\" for everyone, even the failed."] },
        { t: ["Sopra 8", "Above 8"], right: false, why: ["Sopra 8 la regola prevederebbe \"bocciato\" per tutti, anche per i promossi.", "Above 8 the rule would predict \"bocciato\" for everyone, even the passed."] }
      ] }
  ]
},
{
  n: 15, level: 2,
  title: ["Errore e valutazione", "Error and evaluation"],
  objective: ["Imparare a contare previsioni giuste e sbagliate e a calcolare l'accuratezza.", "Learn to count right and wrong predictions and to calculate accuracy."],
  guide: [
    ["Una previsione è giusta quando è uguale all'etichetta vera.", "A prediction is right when it equals the true label."],
    ["Per contare le giuste si confrontano le due liste posizione per posizione.", "To count the right ones you compare the two lists position by position."],
    ["L'accuratezza è la percentuale di previsioni giuste.", "Accuracy is the percentage of right predictions."],
    ["Valutare vuol dire misurare quanto la regola sbaglia, con numeri veri.", "Evaluating means measuring how much the rule gets wrong, with real numbers."]
  ],
  topics: [
    {
      name: ["Confrontare previsione ed etichetta", "Comparing prediction and label"],
      explain: [
        ["Quando il caso nuovo diventa passato, conosci anche la risposta vera: l'etichetta. Ora puoi controllare la previsione.", "When the new case becomes past, you also know the true answer: the label. Now you can check the prediction."],
        ["La previsione è giusta quando è uguale all'etichetta. In Python l'uguale si confronta con ==, come hai già visto.", "The prediction is right when it equals the label. In Python equality is compared with ==, as you have already seen."],
        ["Se previsione ed etichetta sono diverse, la previsione è sbagliata: è un errore della regola.", "If prediction and label are different, the prediction is wrong: it is an error of the rule."]
      ],
      code: "previsione = \"promosso\"\netichetta = \"promosso\"\nif previsione == etichetta:\n    print(\"Giusta\")\nelse:\n    print(\"Sbagliata\")",
      sim: ["Simulazione didattica con numeri preparati: previsione ed etichetta sono entrambe \"promosso\", quindi il confronto con == è vero e viene mostrato \"Giusta\".", "Teaching simulation with prepared numbers: prediction and label are both \"promosso\", so the comparison with == is true and \"Giusta\" is shown."],
      simCode: "previsione = \"promosso\"\netichetta = \"promosso\"\nif previsione == etichetta:\n    print(\"Giusta\")\nelse:\n    print(\"Sbagliata\")",
      practice: {
        q: ["Previsione \"promosso\", etichetta vera \"bocciato\". La previsione è...", "Prediction \"promosso\", true label \"bocciato\". The prediction is..."],
        options: [["Giusta", "Right"], ["Sbagliata", "Wrong"], ["Impossibile da controllare", "Impossible to check"]],
        correct: 1,
        why: ["Previsione ed etichetta sono diverse: la previsione è sbagliata.", "Prediction and label are different: the prediction is wrong."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "previsione = \"bocciato\"\netichetta = \"promosso\"\nif previsione == etichetta:\n    print(\"Giusta\")\nelse:\n    print(\"Sbagliata\")",
        options: [
          { t: ["Sbagliata", "Wrong"], right: true, why: ["\"bocciato\" e \"promosso\" sono diversi: il confronto è falso e si va nell'else.", "\"bocciato\" and \"promosso\" are different: the comparison is false and it goes into the else."] },
          { t: ["Giusta", "Right"], right: false, why: ["Giusta sarebbe se previsione ed etichetta fossero uguali. Qui sono diverse.", "Right would be if prediction and label were equal. Here they are different."] },
          { t: ["promosso", "promosso"], right: false, why: ["Il codice mostra \"Giusta\" o \"Sbagliata\", non l'etichetta.", "The code shows \"Giusta\" or \"Sbagliata\", not the label."] }
        ],
        hint: ["Confronta i due testi: sono uguali o diversi?", "Compare the two texts: are they equal or different?"]
      },
      compose: {
        q: ["Componi la riga di condizione: se la previsione è uguale all'etichetta.", "Build the condition line: if the prediction equals the label."],
        pieces: ["if", "previsione", "==", "etichetta", ":", "="],
        correct: ["if", "previsione", "==", "etichetta", ":"],
        why: ["Per confrontare si usa ==. Un solo = serve a salvare un valore in memoria.", "To compare you use ==. A single = is for saving a value in memory."],
        solution: "if previsione == etichetta:"
      },
      write: {
        q: ["Scrivi il codice che salva previsione = \"bocciato\" e etichetta = \"bocciato\", poi con if ed else mostra \"Giusta\" se sono uguali, altrimenti \"Sbagliata\".", "Write the code that saves previsione = \"bocciato\" and etichetta = \"bocciato\", then with if and else shows \"Giusta\" if they are equal, otherwise \"Sbagliata\"."],
        hint: ["La condizione è previsione == etichetta, con due segni di uguale.", "The condition is previsione == etichetta, with two equals signs."],
        solution: "previsione = \"bocciato\"\netichetta = \"bocciato\"\nif previsione == etichetta:\n    print(\"Giusta\")\nelse:\n    print(\"Sbagliata\")",
        examples: ["previsione = \"promosso\"\netichetta = \"bocciato\"\nif previsione == etichetta:\n    print(\"Giusta\")\nelse:\n    print(\"Sbagliata\")", "a = 5\nb = 5\nif a == b:\n    print(\"Uguali\")"],
        check: { env: { previsione: "bocciato", etichetta: "bocciato" }, output: ["Giusta"], contains: "(?=[\\s\\S]*previsione\\s*==\\s*etichetta)(?=[\\s\\S]*\\belse\\b)" }
      }
    },
    {
      name: ["Contare giuste e sbagliate", "Counting right and wrong"],
      explain: [
        ["Con tanti casi, le previsioni stanno in una lista e le etichette vere in un'altra lista, nello stesso ordine.", "With many cases, the predictions are in one list and the true labels in another list, in the same order."],
        ["Per contare le giuste si guardano le posizioni una alla volta: posizione 0 con posizione 0, posizione 1 con posizione 1, e così via. Un ciclo con range(len(...)) fa questo giro.", "To count the right ones you look at the positions one at a time: position 0 with position 0, position 1 with position 1, and so on. A loop with range(len(...)) makes this round."],
        ["Ogni volta che previsione ed etichetta in quella posizione sono uguali, il contatore giuste aumenta di 1. Le sbagliate sono il totale meno le giuste.", "Every time prediction and label at that position are equal, the giuste counter increases by 1. The wrong ones are the total minus the right ones."]
      ],
      code: "previsioni = [\"promosso\", \"bocciato\", \"promosso\"]\netichette = [\"promosso\", \"promosso\", \"promosso\"]\ngiuste = 0\nfor i in range(len(previsioni)):\n    if previsioni[i] == etichette[i]:\n        giuste = giuste + 1\nprint(giuste)",
      sim: ["Simulazione didattica con numeri preparati: posizione 0 uguale, posizione 1 diversa, posizione 2 uguale. Il contatore giuste arriva a 2.", "Teaching simulation with prepared numbers: position 0 equal, position 1 different, position 2 equal. The giuste counter reaches 2."],
      simCode: "previsioni = [\"promosso\", \"bocciato\", \"promosso\"]\netichette = [\"promosso\", \"promosso\", \"promosso\"]\ngiuste = 0\nfor i in range(len(previsioni)):\n    if previsioni[i] == etichette[i]:\n        giuste = giuste + 1\nprint(giuste)",
      practice: {
        q: ["Previsioni: promosso, bocciato. Etichette: promosso, promosso. Quante giuste?", "Predictions: promosso, bocciato. Labels: promosso, promosso. How many right?"],
        options: [["1", "1"], ["2", "2"], ["0", "0"]],
        correct: 0,
        why: ["La prima è uguale, la seconda è diversa: 1 giusta su 2.", "The first is equal, the second is different: 1 right out of 2."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "previsioni = [\"sole\", \"pioggia\", \"sole\"]\netichette = [\"sole\", \"sole\", \"pioggia\"]\ngiuste = 0\nfor i in range(len(previsioni)):\n    if previsioni[i] == etichette[i]:\n        giuste = giuste + 1\nprint(giuste)",
        options: [
          { t: ["1", "1"], right: true, why: ["Solo la posizione 0 è uguale (\"sole\" e \"sole\"). Le altre due sono diverse: giuste vale 1.", "Only position 0 is equal (\"sole\" and \"sole\"). The other two are different: giuste is 1."] },
          { t: ["2", "2"], right: false, why: ["Guarda posizione per posizione: uguale solo la prima. Le giuste sono 1.", "Look position by position: only the first is equal. The right ones are 1."] },
          { t: ["3", "3"], right: false, why: ["3 è il numero dei casi, non delle previsioni giuste.", "3 is the number of cases, not of right predictions."] }
        ],
        hint: ["Confronta le due liste nella stessa posizione, una alla volta.", "Compare the two lists at the same position, one at a time."]
      },
      compose: {
        q: ["Componi la riga del ciclo che gira sulle posizioni delle previsioni.", "Build the loop line that goes over the positions of the predictions."],
        pieces: ["for", "i", "in", "range(len(previsioni))", ":", "previsioni"],
        correct: ["for", "i", "in", "range(len(previsioni))", ":"],
        why: ["range(len(previsioni)) dà le posizioni 0, 1, 2 e così via, una per ogni previsione.", "range(len(previsioni)) gives the positions 0, 1, 2 and so on, one for each prediction."],
        solution: "for i in range(len(previsioni)):"
      },
      write: {
        q: ["Scrivi il codice che salva previsioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\"] e etichette = [\"promosso\", \"bocciato\", \"bocciato\", \"bocciato\"], conta le giuste con un ciclo sulle posizioni e mostra giuste.", "Write the code that saves previsioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\"] and etichette = [\"promosso\", \"bocciato\", \"bocciato\", \"bocciato\"], counts the right ones with a loop over the positions and shows giuste."],
        hint: ["giuste parte da 0. Nel ciclo, se previsioni[i] == etichette[i], giuste aumenta di 1.", "giuste starts from 0. In the loop, if previsioni[i] == etichette[i], giuste increases by 1."],
        solution: "previsioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\"]\netichette = [\"promosso\", \"bocciato\", \"bocciato\", \"bocciato\"]\ngiuste = 0\nfor i in range(len(previsioni)):\n    if previsioni[i] == etichette[i]:\n        giuste = giuste + 1\nprint(giuste)",
        examples: ["previsioni = [\"sole\", \"sole\"]\netichette = [\"sole\", \"pioggia\"]\ngiuste = 0\nfor i in range(len(previsioni)):\n    if previsioni[i] == etichette[i]:\n        giuste = giuste + 1\nprint(giuste)", "numeri = [1, 2, 3]\nfor i in range(len(numeri)):\n    print(numeri[i])"],
        check: { env: { giuste: 3 }, output: ["3"], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*range\\s*\\(\\s*len\\s*\\(\\s*previsioni\\s*\\))(?=[\\s\\S]*previsioni\\s*\\[\\s*i\\s*\\]\\s*==\\s*etichette\\s*\\[\\s*i\\s*\\])" }
      }
    },
    {
      name: ["L'accuratezza", "Accuracy"],
      explain: [
        ["Dire \"3 giuste\" non basta: 3 giuste su 4 è buono, 3 giuste su 100 è pessimo. Serve la percentuale.", "Saying \"3 right\" is not enough: 3 right out of 4 is good, 3 right out of 100 is terrible. You need the percentage."],
        ["La percentuale di previsioni giuste si chiama accuratezza. Si calcola come la percentuale che conosci: giuste diviso totale, per 100.", "The percentage of right predictions is called accuracy. It is calculated like the percentage you know: right divided by total, times 100."],
        ["Il totale dei casi è len(previsioni). Quindi: accuratezza = giuste / len(previsioni) * 100.", "The total of cases is len(previsioni). So: accuratezza = giuste / len(previsioni) * 100."]
      ],
      code: "giuste = 3\nprevisioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\"]\naccuratezza = giuste / len(previsioni) * 100\nprint(accuratezza)",
      sim: ["Simulazione didattica con numeri preparati: 3 giuste su 4 casi. 3 / 4 fa 0.75, per 100 fa 75.0: accuratezza del 75%.", "Teaching simulation with prepared numbers: 3 right out of 4 cases. 3 / 4 makes 0.75, times 100 makes 75.0: accuracy of 75%."],
      simCode: "giuste = 3\nprevisioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\"]\naccuratezza = giuste / len(previsioni) * 100\nprint(accuratezza)",
      practice: {
        q: ["8 previsioni giuste su 10 casi: qual è l'accuratezza?", "8 right predictions out of 10 cases: what is the accuracy?"],
        options: [["8%", "8%"], ["80%", "80%"], ["18%", "18%"]],
        correct: 1,
        why: ["8 / 10 fa 0.8, per 100 fa 80: accuratezza dell'80%.", "8 / 10 makes 0.8, times 100 makes 80: accuracy of 80%."]
      },
      choice: {
        q: ["Due regole: la prima 9 giuste su 10, la seconda 90 giuste su 200. Quale è migliore?", "Two rules: the first 9 right out of 10, the second 90 right out of 200. Which is better?"],
        code: "print(9 / 10 * 100)\nprint(90 / 200 * 100)",
        options: [
          { t: ["La prima: 90% contro 45%", "The first: 90% against 45%"], right: true, why: ["9 su 10 è il 90%. 90 su 200 è il 45%, anche se il numero 90 sembra grande.", "9 out of 10 is 90%. 90 out of 200 is 45%, even if the number 90 looks big."] },
          { t: ["La seconda: 90 giuste sono più di 9", "The second: 90 right are more than 9"], right: false, why: ["Conta la percentuale, non il numero secco: 90 su 200 è solo il 45%.", "What counts is the percentage, not the raw number: 90 out of 200 is only 45%."] },
          { t: ["Sono uguali", "They are equal"], right: false, why: ["90% e 45% non sono uguali: la prima regola sbaglia molto meno.", "90% and 45% are not equal: the first rule gets much less wrong."] }
        ],
        hint: ["Trasforma entrambe in percentuale prima di confrontare.", "Turn both into percentages before comparing."]
      },
      compose: {
        q: ["Componi la riga che calcola l'accuratezza: giuste diviso quanti casi, per 100.", "Build the line that calculates accuracy: right divided by how many cases, times 100."],
        pieces: ["accuratezza", "=", "giuste", "/", "len(previsioni)", "*", "100", "+"],
        correct: ["accuratezza", "=", "giuste", "/", "len(previsioni)", "*", "100"],
        why: ["Accuratezza = giuste / totale * 100, e il totale è len(previsioni).", "Accuracy = right / total * 100, and the total is len(previsioni)."],
        solution: "accuratezza = giuste / len(previsioni) * 100"
      },
      write: {
        q: ["Scrivi il codice che salva giuste = 8 e previsioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\"], calcola accuratezza = giuste / len(previsioni) * 100 e mostra accuratezza.", "Write the code that saves giuste = 8 and previsioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\"], calculates accuratezza = giuste / len(previsioni) * 100 and shows accuratezza."],
        hint: ["La lista ha 10 casi, quindi len(previsioni) vale 10 e l'accuratezza viene 80.0.", "The list has 10 cases, so len(previsioni) is 10 and the accuracy comes out 80.0."],
        solution: "giuste = 8\nprevisioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\", \"promosso\", \"bocciato\"]\naccuratezza = giuste / len(previsioni) * 100\nprint(accuratezza)",
        examples: ["giuste = 3\nprevisioni = [\"sole\", \"pioggia\", \"sole\", \"sole\"]\naccuratezza = giuste / len(previsioni) * 100\nprint(accuratezza)", "giuste = 5\ntotale = 10\nprint(giuste / totale * 100)"],
        check: { env: { giuste: 8, accuratezza: 80 }, output: ["80.0"], contains: "giuste\\s*/\\s*len\\s*\\(\\s*previsioni\\s*\\)\\s*\\*\\s*100|giuste\\s*\\*\\s*100\\s*/\\s*len\\s*\\(\\s*previsioni\\s*\\)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: previsioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\"] e etichette = [\"promosso\", \"bocciato\", \"bocciato\", \"bocciato\"]. Conta le giuste con un ciclo, calcola l'accuratezza e mostrala.", "Mini-project: previsioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\"] and etichette = [\"promosso\", \"bocciato\", \"bocciato\", \"bocciato\"]. Count the right ones with a loop, calculate the accuracy and show it."],
    hint: ["Giuste 3 su 4: accuratezza 75.0. Prima il ciclo che conta, poi giuste / len(previsioni) * 100.", "3 right out of 4: accuracy 75.0. First the counting loop, then giuste / len(previsioni) * 100."],
    solution: "previsioni = [\"promosso\", \"bocciato\", \"promosso\", \"bocciato\"]\netichette = [\"promosso\", \"bocciato\", \"bocciato\", \"bocciato\"]\ngiuste = 0\nfor i in range(len(previsioni)):\n    if previsioni[i] == etichette[i]:\n        giuste = giuste + 1\naccuratezza = giuste / len(previsioni) * 100\nprint(accuratezza)",
    examples: ["previsioni = [\"sole\", \"pioggia\"]\netichette = [\"sole\", \"sole\"]\ngiuste = 0\nfor i in range(len(previsioni)):\n    if previsioni[i] == etichette[i]:\n        giuste = giuste + 1\nprint(giuste / len(previsioni) * 100)", "giuste = 9\ntotale = 10\nprint(giuste / totale * 100)"],
    check: { env: { giuste: 3, accuratezza: 75 }, output: ["75.0"], contains: "(?=[\\s\\S]*\\bfor\\b[^\\n]*range\\s*\\(\\s*len\\s*\\()(?=[\\s\\S]*giuste\\s*/\\s*len\\s*\\(\\s*previsioni\\s*\\)\\s*\\*\\s*100)" }
  },
  test: [
    { type: "choice", q: ["Che cos'è l'accuratezza?", "What is accuracy?"], code: "giuste = 8\ntotale = 10",
      options: [
        { t: ["La percentuale di previsioni giuste", "The percentage of right predictions"], right: true, why: ["Accuratezza = giuste / totale * 100: dice quanto la regola ci prende, su cento.", "Accuracy = right / total * 100: it says how often the rule is right, out of a hundred."] },
        { t: ["Il numero delle previsioni sbagliate", "The number of wrong predictions"], right: false, why: ["Le sbagliate sono un conteggio, non una percentuale di giuste.", "The wrong ones are a count, not a percentage of right ones."] },
        { t: ["La soglia della regola", "The threshold of the rule"], right: false, why: ["La soglia è il confine della regola. L'accuratezza misura quanto la regola è giusta.", "The threshold is the boundary of the rule. Accuracy measures how right the rule is."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva previsione = \"promosso\" e etichetta = \"bocciato\", poi con if ed else mostra \"Giusta\" se sono uguali, altrimenti \"Sbagliata\".", "Write the code that saves previsione = \"promosso\" and etichetta = \"bocciato\", then with if and else shows \"Giusta\" if they are equal, otherwise \"Sbagliata\"."],
      solution: "previsione = \"promosso\"\netichetta = \"bocciato\"\nif previsione == etichetta:\n    print(\"Giusta\")\nelse:\n    print(\"Sbagliata\")",
      check: { env: { previsione: "promosso", etichetta: "bocciato" }, output: ["Sbagliata"], contains: "(?=[\\s\\S]*previsione\\s*==\\s*etichetta)(?=[\\s\\S]*\\belse\\b)" } },
    { type: "choice", q: ["Che cosa mostra questo codice?", "What does this code show?"], code: "previsioni = [\"sole\", \"pioggia\"]\netichette = [\"sole\", \"pioggia\"]\ngiuste = 0\nfor i in range(len(previsioni)):\n    if previsioni[i] == etichette[i]:\n        giuste = giuste + 1\nprint(giuste)",
      options: [
        { t: ["2", "2"], right: true, why: ["Entrambe le posizioni sono uguali: giuste arriva a 2.", "Both positions are equal: giuste reaches 2."] },
        { t: ["1", "1"], right: false, why: ["Guarda entrambe le posizioni: \"sole\" con \"sole\" e \"pioggia\" con \"pioggia\" sono uguali.", "Look at both positions: \"sole\" with \"sole\" and \"pioggia\" with \"pioggia\" are equal."] },
        { t: ["0", "0"], right: false, why: ["0 sarebbe se nessuna previsione fosse uguale all'etichetta. Qui lo sono entrambe.", "0 would be if no prediction equalled the label. Here both do."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva giuste = 7 e totale = 10, calcola accuratezza = giuste / totale * 100 e mostra accuratezza.", "Write the code that saves giuste = 7 and totale = 10, calculates accuratezza = giuste / totale * 100 and shows accuratezza."],
      solution: "giuste = 7\ntotale = 10\naccuratezza = giuste / totale * 100\nprint(accuratezza)",
      check: { env: { giuste: 7, totale: 10, accuratezza: 70 }, output: ["70.0"], contains: "giuste\\s*/\\s*totale\\s*\\*\\s*100|giuste\\s*\\*\\s*100\\s*/\\s*totale|100\\s*\\*\\s*giuste\\s*/\\s*totale" } },
    { type: "choice", q: ["Una regola ha accuratezza 50% su due risposte possibili. Che cosa vuol dire?", "A rule has 50% accuracy on two possible answers. What does that mean?"], code: "accuratezza = 50",
      options: [
        { t: ["Ci prende metà delle volte, come tirare a indovinare", "It is right half the time, like guessing"], right: true, why: ["Con due risposte, indovinare a caso dà circa il 50%: la regola non ha imparato niente di utile.", "With two answers, guessing at random gives about 50%: the rule has learned nothing useful."] },
        { t: ["È una regola perfetta", "It is a perfect rule"], right: false, why: ["Perfetta sarebbe 100%: tutte le previsioni giuste.", "Perfect would be 100%: all predictions right."] },
        { t: ["Sbaglia sempre", "It is always wrong"], right: false, why: ["Sbagliare sempre sarebbe 0%. Al 50% ci prende metà delle volte.", "Always wrong would be 0%. At 50% it is right half the time."] }
      ] }
  ]
},
{
  n: 16, level: 2,
  title: ["Classificazione e regressione", "Classification and regression"],
  objective: ["Distinguere i due tipi di previsione: una categoria oppure un numero.", "Tell apart the two kinds of prediction: a category or a number."],
  guide: [
    ["Se la previsione è una categoria, si chiama classificazione.", "If the prediction is a category, it is called classification."],
    ["Se la previsione è un numero, si chiama regressione.", "If the prediction is a number, it is called regression."],
    ["È la domanda a decidere il tipo: \"quale?\" oppure \"quanto?\".", "The question decides the kind: \"which one?\" or \"how much?\"."],
    ["La media è la previsione numerica più semplice.", "The average is the simplest numeric prediction."]
  ],
  topics: [
    {
      name: ["Classificazione: prevedere una categoria", "Classification: predicting a category"],
      explain: [
        ["Finora hai previsto \"promosso\" o \"bocciato\": risposte che sono categorie, cioè gruppi con un nome. Anche \"sole\" o \"pioggia\" sono categorie.", "So far you predicted \"promosso\" or \"bocciato\": answers that are categories, that is groups with a name. \"sole\" or \"pioggia\" are categories too."],
        ["Prevedere una categoria si chiama classificazione. La regola con la soglia che hai costruito è una classificazione.", "Predicting a category is called classification. The rule with the threshold you built is a classification."],
        ["Nella classificazione l'etichetta è una categoria e l'accuratezza dice in percentuale quanto spesso ci prendi.", "In classification the label is a category and accuracy says as a percentage how often you are right."]
      ],
      code: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(7))",
      sim: ["Simulazione didattica con numeri preparati: la funzione restituisce una categoria, \"promosso\". Prevedere una categoria è classificazione.", "Teaching simulation with prepared numbers: the function returns a category, \"promosso\". Predicting a category is classification."],
      simCode: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(7))",
      practice: {
        q: ["Prevedere \"pioggia\" o \"sole\" per domani è...", "Predicting \"pioggia\" or \"sole\" for tomorrow is..."],
        options: [["Classificazione, perché la risposta è una categoria", "Classification, because the answer is a category"], ["Regressione, perché la risposta è un numero", "Regression, because the answer is a number"], ["Né l'una né l'altra", "Neither one nor the other"]],
        correct: 0,
        why: ["\"pioggia\" e \"sole\" sono categorie con un nome: è classificazione.", "\"pioggia\" and \"sole\" are categories with a name: it is classification."]
      },
      choice: {
        q: ["Quale di queste è una classificazione?", "Which of these is a classification?"],
        code: "previsione = \"spam\"",
        options: [
          { t: ["Prevedere se un'email è \"spam\" o \"normale\"", "Predicting whether an email is \"spam\" or \"normale\""], right: true, why: ["\"spam\" e \"normale\" sono due categorie: prevedere quale è classificazione.", "\"spam\" and \"normale\" are two categories: predicting which one is classification."] },
          { t: ["Prevedere il prezzo di una casa in euro", "Predicting the price of a house in euros"], right: false, why: ["Il prezzo è un numero: prevedere un numero è regressione.", "The price is a number: predicting a number is regression."] },
          { t: ["Prevedere la temperatura di domani in gradi", "Predicting tomorrow's temperature in degrees"], right: false, why: ["La temperatura in gradi è un numero: è regressione.", "The temperature in degrees is a number: it is regression."] }
        ],
        hint: ["Chiediti: la risposta è una categoria con un nome, o un numero?", "Ask yourself: is the answer a category with a name, or a number?"]
      },
      compose: {
        q: ["Componi la riga che salva in previsione la categoria \"promosso\".", "Build the line that saves the category \"promosso\" in previsione."],
        pieces: ["previsione", "=", "\"promosso\"", "promosso"],
        correct: ["previsione", "=", "\"promosso\""],
        why: ["Una categoria è un testo, quindi va tra virgolette.", "A category is a text, so it goes in quotes."],
        solution: "previsione = \"promosso\""
      },
      write: {
        q: ["Scrivi il codice che salva soglia = 25 e temperatura = 30, poi con if ed else salva in previsione \"caldo\" se temperatura >= soglia, altrimenti \"fresco\", e mostra previsione.", "Write the code that saves soglia = 25 and temperatura = 30, then with if and else saves \"caldo\" in previsione if temperatura >= soglia, otherwise \"fresco\", and shows previsione."],
        hint: ["Come la regola promosso/bocciato, con temperatura e le categorie caldo/fresco.", "Like the promosso/bocciato rule, with temperatura and the caldo/fresco categories."],
        solution: "soglia = 25\ntemperatura = 30\nif temperatura >= soglia:\n    previsione = \"caldo\"\nelse:\n    previsione = \"fresco\"\nprint(previsione)",
        examples: ["soglia = 25\ntemperatura = 18\nif temperatura >= soglia:\n    previsione = \"caldo\"\nelse:\n    previsione = \"fresco\"\nprint(previsione)", "previsione = \"sole\"\nprint(previsione)"],
        check: { env: { soglia: 25, temperatura: 30, previsione: "caldo" }, output: ["caldo"], contains: "(?=[\\s\\S]*\\bif\\b[^\\n]*temperatura\\s*>=\\s*soglia)(?=[\\s\\S]*\\belse\\b)" }
      }
    },
    {
      name: ["Regressione: prevedere un numero", "Regression: predicting a number"],
      explain: [
        ["Altre volte la risposta è un numero: quanti gradi farà domani, quanto costerà una casa, che voto prenderai.", "Other times the answer is a number: how many degrees tomorrow, how much a house will cost, what grade you will get."],
        ["Prevedere un numero si chiama regressione. L'etichetta, negli esempi passati, è il numero vero che è successo.", "Predicting a number is called regression. The label, in past examples, is the true number that happened."],
        ["La previsione numerica più semplice è la media degli esempi passati: se i prezzi passati sono 100, 120 e 110, prevedi la loro media, 110.", "The simplest numeric prediction is the average of past examples: if past prices are 100, 120 and 110, you predict their average, 110."]
      ],
      code: "prezzi = [100, 120, 110]\ntotale = 0\nfor prezzo in prezzi:\n    totale = totale + prezzo\nprevisione = totale / len(prezzi)\nprint(previsione)",
      sim: ["Simulazione didattica con numeri preparati: la somma dei prezzi è 330, i prezzi sono 3, la media è 110.0. Quella è la previsione numerica: regressione.", "Teaching simulation with prepared numbers: the sum of the prices is 330, the prices are 3, the average is 110.0. That is the numeric prediction: regression."],
      simCode: "prezzi = [100, 120, 110]\ntotale = 0\nfor prezzo in prezzi:\n    totale = totale + prezzo\nprevisione = totale / len(prezzi)\nprint(previsione)",
      practice: {
        q: ["Prevedere quanti gradi farà domani è...", "Predicting how many degrees it will be tomorrow is..."],
        options: [["Regressione, perché la risposta è un numero", "Regression, because the answer is a number"], ["Classificazione, perché la risposta è una categoria", "Classification, because the answer is a category"], ["Addestramento", "Training"]],
        correct: 0,
        why: ["I gradi sono un numero: prevedere un numero è regressione.", "Degrees are a number: predicting a number is regression."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "temperature = [20, 24]\ntotale = 44\nprevisione = totale / len(temperature)\nprint(previsione)",
        options: [
          { t: ["22.0", "22.0"], right: true, why: ["La media di 20 e 24 è 44 / 2, cioè 22.0: la previsione numerica.", "The average of 20 and 24 is 44 / 2, that is 22.0: the numeric prediction."] },
          { t: ["44", "44"], right: false, why: ["44 è la somma. La previsione con la media divide per quanti valori ci sono.", "44 is the sum. The prediction with the average divides by how many values there are."] },
          { t: ["caldo", "caldo"], right: false, why: ["\"caldo\" sarebbe una categoria, cioè classificazione. Qui si prevede un numero.", "\"caldo\" would be a category, that is classification. Here a number is predicted."] }
        ],
        hint: ["È la media dei due valori: somma divisa per 2.", "It is the average of the two values: sum divided by 2."]
      },
      compose: {
        q: ["Componi la riga che calcola la previsione come media dei prezzi.", "Build the line that calculates the prediction as the average of the prices."],
        pieces: ["previsione", "=", "totale", "/", "len(prezzi)", "*"],
        correct: ["previsione", "=", "totale", "/", "len(prezzi)"],
        why: ["Media = somma divisa per quanti valori: totale / len(prezzi).", "Average = sum divided by how many values: totale / len(prezzi)."],
        solution: "previsione = totale / len(prezzi)"
      },
      write: {
        q: ["Scrivi il codice che salva temperature = [20, 22, 24], calcola totale con un ciclo, poi previsione = totale / len(temperature) e mostra previsione.", "Write the code that saves temperature = [20, 22, 24], calculates totale with a loop, then previsione = totale / len(temperature) and shows previsione."],
        hint: ["Somma 66, valori 3, previsione 22.0. Come la media dei voti.", "Sum 66, values 3, prediction 22.0. Like the average of the grades."],
        solution: "temperature = [20, 22, 24]\ntotale = 0\nfor temperatura in temperature:\n    totale = totale + temperatura\nprevisione = totale / len(temperature)\nprint(previsione)",
        examples: ["prezzi = [90, 110]\ntotale = 0\nfor prezzo in prezzi:\n    totale = totale + prezzo\nprevisione = totale / len(prezzi)\nprint(previsione)", "voti = [6, 8]\nprint(len(voti))"],
        check: { env: { temperature: [20, 22, 24], totale: 66, previsione: 22 }, output: ["22.0"], contains: "(?=[\\s\\S]*\\b(for|while)\\b)(?=[\\s\\S]*len\\s*\\(\\s*temperature\\s*\\))" }
      }
    },
    {
      name: ["È la domanda a decidere", "The question decides"],
      explain: [
        ["Lo stesso argomento può dare due domande diverse. \"Domani pioverà, sì o no?\" chiede una categoria: classificazione.", "The same topic can give two different questions. \"Will it rain tomorrow, yes or no?\" asks for a category: classification."],
        ["\"Quanti millimetri di pioggia cadranno?\" chiede un numero: regressione. Cambia la domanda, cambia il tipo di previsione.", "\"How many millimetres of rain will fall?\" asks for a number: regression. The question changes, the kind of prediction changes."],
        ["Regola pratica: se la risposta è \"quale?\" è classificazione, se è \"quanto?\" è regressione.", "Practical rule: if the answer is \"which one?\" it is classification, if it is \"how much?\" it is regression."]
      ],
      code: "categoria = \"pioggia\"\nquantita = 12\nprint(categoria)\nprint(quantita)",
      sim: ["Simulazione didattica con numeri preparati: \"pioggia\" è una categoria, quindi classificazione. 12 millimetri è un numero, quindi regressione.", "Teaching simulation with prepared numbers: \"pioggia\" is a category, so classification. 12 millimetres is a number, so regression."],
      simCode: "categoria = \"pioggia\"\nquantita = 12\nprint(categoria)\nprint(quantita)",
      practice: {
        q: ["\"Che voto prenderai, da 0 a 10?\" Che tipo di previsione è?", "\"What grade will you get, from 0 to 10?\" What kind of prediction is it?"],
        options: [["Regressione: la risposta è un numero", "Regression: the answer is a number"], ["Classificazione: la risposta è una categoria", "Classification: the answer is a category"], ["Nessuna delle due", "Neither of the two"]],
        correct: 0,
        why: ["Un voto da 0 a 10 è un numero: la domanda è \"quanto?\", quindi regressione.", "A grade from 0 to 10 is a number: the question is \"how much?\", so regression."]
      },
      choice: {
        q: ["Quale coppia è giusta?", "Which pair is right?"],
        code: "domanda1 = \"promosso o bocciato?\"\ndomanda2 = \"che voto?\"",
        options: [
          { t: ["\"Promosso o bocciato?\" classificazione, \"che voto?\" regressione", "\"Promosso o bocciato?\" classification, \"che voto?\" regression"], right: true, why: ["Promosso/bocciato sono categorie, il voto è un numero.", "Promosso/bocciato are categories, the grade is a number."] },
          { t: ["Entrambe classificazione", "Both classification"], right: false, why: ["Il voto è un numero, non una categoria: quella è regressione.", "The grade is a number, not a category: that is regression."] },
          { t: ["Entrambe regressione", "Both regression"], right: false, why: ["Promosso/bocciato sono categorie con un nome: quella è classificazione.", "Promosso/bocciato are categories with a name: that is classification."] }
        ],
        hint: ["Per ogni domanda: la risposta è \"quale?\" o \"quanto?\"", "For each question: is the answer \"which one?\" or \"how much?\""]
      },
      compose: {
        q: ["Componi la riga che salva in quantita il numero 12, la previsione di regressione.", "Build the line that saves the number 12, the regression prediction, in quantita."],
        pieces: ["quantita", "=", "12", "\"12\""],
        correct: ["quantita", "=", "12"],
        why: ["La regressione prevede un numero: 12 va senza virgolette.", "Regression predicts a number: 12 goes without quotes."],
        solution: "quantita = 12"
      },
      write: {
        q: ["Scrivi il codice che salva categoria = \"pioggia\" e quantita = 12, poi mostra categoria e poi quantita.", "Write the code that saves categoria = \"pioggia\" and quantita = 12, then shows categoria and then quantita."],
        hint: ["La categoria è un testo tra virgolette, la quantità è un numero senza virgolette.", "The category is a text in quotes, the quantity is a number without quotes."],
        solution: "categoria = \"pioggia\"\nquantita = 12\nprint(categoria)\nprint(quantita)",
        examples: ["categoria = \"sole\"\nquantita = 0\nprint(categoria)\nprint(quantita)", "previsione = \"promosso\"\nprint(previsione)"],
        check: { env: { categoria: "pioggia", quantita: 12 }, output: ["pioggia", "12"], contains: "(?=[\\s\\S]*categoria\\s*=)(?=[\\s\\S]*quantita\\s*=)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: due previsioni sullo stesso studente. Classificazione: con soglia = 4.5 e ore = 7, salva in categoria \"promosso\" se ore >= soglia, altrimenti \"bocciato\". Regressione: voti passati [6, 7, 8], calcola totale con un ciclo e previsione_voto come media. Mostra categoria e poi previsione_voto.", "Mini-project: two predictions about the same student. Classification: with soglia = 4.5 and ore = 7, save \"promosso\" in categoria if ore >= soglia, otherwise \"bocciato\". Regression: past grades [6, 7, 8], calculate totale with a loop and previsione_voto as the average. Show categoria and then previsione_voto."],
    hint: ["Prima la regola con if ed else, poi il ciclo per la media. Viene mostrato promosso e poi 7.0.", "First the rule with if and else, then the loop for the average. What is shown is promosso and then 7.0."],
    solution: "soglia = 4.5\nore = 7\nif ore >= soglia:\n    categoria = \"promosso\"\nelse:\n    categoria = \"bocciato\"\nvoti = [6, 7, 8]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nprevisione_voto = totale / len(voti)\nprint(categoria)\nprint(previsione_voto)",
    examples: ["soglia = 25\ntemperatura = 30\nif temperatura >= soglia:\n    categoria = \"caldo\"\nelse:\n    categoria = \"fresco\"\nprint(categoria)", "prezzi = [100, 120]\ntotale = 0\nfor prezzo in prezzi:\n    totale = totale + prezzo\nprint(totale / len(prezzi))"],
    check: { env: { categoria: "promosso", previsione_voto: 7 }, output: ["promosso", "7.0"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*len\\s*\\(\\s*voti\\s*\\))" }
  },
  test: [
    { type: "choice", q: ["Che cos'è la classificazione?", "What is classification?"], code: "previsione = \"spam\"",
      options: [
        { t: ["Prevedere una categoria", "Predicting a category"], right: true, why: ["Classificazione: la risposta è una categoria con un nome, come \"spam\".", "Classification: the answer is a category with a name, like \"spam\"."] },
        { t: ["Prevedere un numero", "Predicting a number"], right: false, why: ["Prevedere un numero è regressione.", "Predicting a number is regression."] },
        { t: ["Contare gli esempi", "Counting the examples"], right: false, why: ["Contare è len: non è un tipo di previsione.", "Counting is len: it is not a kind of prediction."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva prezzi = [80, 100], calcola totale con un ciclo, poi previsione = totale / len(prezzi) e mostra previsione.", "Write the code that saves prezzi = [80, 100], calculates totale with a loop, then previsione = totale / len(prezzi) and shows previsione."],
      solution: "prezzi = [80, 100]\ntotale = 0\nfor prezzo in prezzi:\n    totale = totale + prezzo\nprevisione = totale / len(prezzi)\nprint(previsione)",
      check: { env: { prezzi: [80, 100], totale: 180, previsione: 90 }, output: ["90.0"], contains: "(?=[\\s\\S]*\\b(for|while)\\b)(?=[\\s\\S]*len\\s*\\(\\s*prezzi\\s*\\))" } },
    { type: "choice", q: ["\"Quanti euro costerà?\" Che tipo di previsione è?", "\"How many euros will it cost?\" What kind of prediction is it?"], code: "domanda = \"quanti euro?\"",
      options: [
        { t: ["Regressione: la risposta è un numero", "Regression: the answer is a number"], right: true, why: ["Gli euro sono un numero: la domanda è \"quanto?\", quindi regressione.", "Euros are a number: the question is \"how much?\", so regression."] },
        { t: ["Classificazione: la risposta è una categoria", "Classification: the answer is a category"], right: false, why: ["Una categoria sarebbe \"caro\" o \"economico\". Qui si chiede quanti euro: un numero.", "A category would be \"caro\" or \"economico\". Here how many euros is asked: a number."] },
        { t: ["Addestramento", "Training"], right: false, why: ["L'addestramento è trovare la regola dagli esempi, non il tipo di risposta.", "Training is finding the rule from examples, not the kind of answer."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva soglia = 10 e punti = 8, poi con if ed else salva in previsione \"vinto\" se punti >= soglia, altrimenti \"perso\", e mostra previsione.", "Write the code that saves soglia = 10 and punti = 8, then with if and else saves \"vinto\" in previsione if punti >= soglia, otherwise \"perso\", and shows previsione."],
      solution: "soglia = 10\npunti = 8\nif punti >= soglia:\n    previsione = \"vinto\"\nelse:\n    previsione = \"perso\"\nprint(previsione)",
      check: { env: { soglia: 10, punti: 8, previsione: "perso" }, output: ["perso"], contains: "(?=[\\s\\S]*\\bif\\b[^\\n]*punti\\s*>=\\s*soglia)(?=[\\s\\S]*\\belse\\b)" } },
    { type: "choice", q: ["Nella regressione, che cos'è l'etichetta di un esempio passato?", "In regression, what is the label of a past example?"], code: "esempio = {\"ore\": 6, \"etichetta\": 8}",
      options: [
        { t: ["Il numero vero che è successo, per esempio il voto 8", "The true number that happened, for example the grade 8"], right: true, why: ["Nella regressione la risposta è un numero, quindi anche l'etichetta è un numero.", "In regression the answer is a number, so the label is a number too."] },
        { t: ["Una categoria, per esempio \"promosso\"", "A category, for example \"promosso\""], right: false, why: ["Quella è l'etichetta della classificazione.", "That is the label of classification."] },
        { t: ["La soglia della regola", "The threshold of the rule"], right: false, why: ["La soglia è il confine della regola, non la risposta di un esempio.", "The threshold is the boundary of the rule, not the answer of an example."] }
      ] }
  ]
},
{
  n: 17, level: 2,
  title: ["Overfitting: memorizzare o capire", "Overfitting: memorizing or understanding"],
  objective: ["Capire perché una regola che memorizza gli esempi vecchi fallisce sui casi nuovi.", "Understand why a rule that memorizes old examples fails on new cases."],
  guide: [
    ["Memorizzare gli esempi vecchi non vuol dire aver capito la regola vera.", "Memorizing old examples does not mean having understood the true rule."],
    ["Questo errore si chiama overfitting.", "This mistake is called overfitting."],
    ["Per scoprirlo si prova la regola su dati nuovi, mai usati per addestrare.", "To spot it you test the rule on new data, never used for training."],
    ["Una regola semplice e generale spesso vince sui dati nuovi.", "A simple, general rule often wins on new data."]
  ],
  topics: [
    {
      name: ["Memorizzare non è capire", "Memorizing is not understanding"],
      explain: [
        ["Esempi passati: con 6 e 7 ore l'etichetta è \"promosso\", con 2 ore è \"bocciato\". Una regola che memorizza dice: promosso solo se le ore sono esattamente 6 o esattamente 7.", "Past examples: with 6 and 7 hours the label is \"promosso\", with 2 hours it is \"bocciato\". A memorizing rule says: passed only if the hours are exactly 6 or exactly 7."],
        ["Sugli esempi vecchi questa regola ci prende sempre. Ma ha memorizzato i numeri, non ha capito che conta studiare abbastanza.", "On old examples this rule is always right. But it memorized the numbers, it did not understand that what matters is studying enough."],
        ["Arriva un caso nuovo: 9 ore di studio. La regola che memorizza dice \"bocciato\", perché 9 non è né 6 né 7. È assurdo: chi studia 9 ore è promosso.", "A new case arrives: 9 study hours. The memorizing rule says \"bocciato\", because 9 is neither 6 nor 7. That is absurd: who studies 9 hours passes."]
      ],
      code: "def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi_memoria(6))\nprint(prevedi_memoria(9))",
      sim: ["Simulazione didattica con numeri preparati: prevedi_memoria(6) dice \"promosso\", giusto sugli esempi vecchi. prevedi_memoria(9) dice \"bocciato\": sul caso nuovo la memoria fallisce.", "Teaching simulation with prepared numbers: prevedi_memoria(6) says \"promosso\", right on old examples. prevedi_memoria(9) says \"bocciato\": on the new case memory fails."],
      simCode: "def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi_memoria(9))",
      practice: {
        q: ["La regola \"promosso solo con esattamente 6 o 7 ore\" che cosa ha fatto?", "The rule \"passed only with exactly 6 or 7 hours\" has done what?"],
        options: [["Ha memorizzato gli esempi vecchi senza capire", "It memorized the old examples without understanding"], ["Ha capito che conta studiare abbastanza", "It understood that studying enough is what matters"], ["Ha usato troppi esempi", "It used too many examples"]],
        correct: 0,
        why: ["Ha imparato i numeri esatti degli esempi vecchi, non l'idea generale.", "It learned the exact numbers of the old examples, not the general idea."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi_memoria(8))",
        options: [
          { t: ["bocciato", "bocciato"], right: true, why: ["8 non è né 6 né 7, quindi la regola che memorizza va nell'else: \"bocciato\". Ed è sbagliato, perché 8 ore sono tante.", "8 is neither 6 nor 7, so the memorizing rule goes into the else: \"bocciato\". And it is wrong, because 8 hours are many."] },
          { t: ["promosso", "promosso"], right: false, why: ["\"promosso\" lo direbbe la regola con la soglia. Questa regola conosce solo 6 e 7 esatti.", "\"promosso\" would be said by the threshold rule. This rule knows only exactly 6 and 7."] },
          { t: ["8", "8"], right: false, why: ["Il codice mostra la previsione restituita, non le ore.", "The code shows the returned prediction, not the hours."] }
        ],
        hint: ["La condizione chiede: ore uguale a 6 oppure uguale a 7?", "The condition asks: hours equal to 6 or equal to 7?"]
      },
      compose: {
        q: ["Componi la riga di condizione della regola che memorizza: ore uguale a 6 oppure uguale a 7.", "Build the condition line of the memorizing rule: hours equal to 6 or equal to 7."],
        pieces: ["if", "ore", "==", "6", "or", "ore", "==", "7", ":", ">="],
        correct: ["if", "ore", "==", "6", "or", "ore", "==", "7", ":"],
        why: ["La parola or vuol dire \"oppure\": la condizione è vera se ore è 6 oppure se ore è 7.", "The word or means \"or\": the condition is true if ore is 6 or if ore is 7."],
        solution: "if ore == 6 or ore == 7:"
      },
      write: {
        q: ["Scrivi il codice che definisce prevedi_memoria(ore): restituisce \"promosso\" se ore == 6 or ore == 7, altrimenti \"bocciato\". Poi mostra prevedi_memoria(9).", "Write the code that defines prevedi_memoria(ore): it returns \"promosso\" if ore == 6 or ore == 7, otherwise \"bocciato\". Then show prevedi_memoria(9)."],
        hint: ["Dentro la funzione, if con or ed else, ognuno con il suo return.", "Inside the function, if with or and else, each with its return."],
        solution: "def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi_memoria(9))",
        examples: ["def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi_memoria(6))", "ore = 6\nif ore == 6 or ore == 7:\n    print(\"promosso\")"],
        check: { output: ["bocciato"], contains: "(?=[\\s\\S]*\\bdef\\s+prevedi_memoria\\s*\\()(?=[\\s\\S]*ore\\s*==\\s*6\\s+or\\s+ore\\s*==\\s*7)(?=[\\s\\S]*prevedi_memoria\\s*\\(\\s*9\\s*\\))" }
      }
    },
    {
      name: ["Dati nuovi per controllare", "New data to check"],
      explain: [
        ["Come si scopre che una regola ha solo memorizzato? Si prova su dati nuovi: casi mai usati per l'addestramento, con etichette conosciute dopo.", "How do you find out that a rule only memorized? You test it on new data: cases never used for training, with labels known afterwards."],
        ["Questi dati nuovi si chiamano dati di verifica. Sugli esempi vecchi anche la regola che memorizza sembra perfetta: è sui dati di verifica che crolla.", "This new data is called test data. On old examples even the memorizing rule looks perfect: it is on test data that it collapses."],
        ["Questo errore, imparare a memoria gli esempi vecchi invece della regola generale, si chiama overfitting.", "This mistake, learning the old examples by heart instead of the general rule, is called overfitting."]
      ],
      code: "ore_nuove = [9, 8, 1]\netichette_nuove = [\"promosso\", \"promosso\", \"bocciato\"]\nprint(len(ore_nuove))",
      sim: ["Simulazione didattica con numeri preparati: tre casi nuovi, mai usati per addestrare. Le loro etichette vere sono note: servono a controllare la regola.", "Teaching simulation with prepared numbers: three new cases, never used for training. Their true labels are known: they serve to check the rule."],
      simCode: "ore_nuove = [9, 8, 1]\netichette_nuove = [\"promosso\", \"promosso\", \"bocciato\"]\nprint(len(ore_nuove))",
      practice: {
        q: ["Che cosa sono i dati di verifica?", "What is test data?"],
        options: [["Casi nuovi, mai usati per addestrare, per controllare la regola", "New cases, never used for training, to check the rule"], ["Gli stessi esempi usati per addestrare", "The same examples used for training"], ["Dati senza etichetta che non si possono controllare", "Data with no label that cannot be checked"]],
        correct: 0,
        why: ["Solo su casi mai visti si capisce se la regola ha capito o memorizzato.", "Only on never-seen cases can you tell whether the rule understood or memorized."]
      },
      choice: {
        q: ["Una regola ha accuratezza 100% sugli esempi vecchi e 40% sui dati di verifica. Che cosa è successo?", "A rule has 100% accuracy on old examples and 40% on test data. What happened?"],
        code: "accuratezza_vecchi = 100\naccuratezza_nuovi = 40",
        options: [
          { t: ["Overfitting: ha memorizzato gli esempi vecchi", "Overfitting: it memorized the old examples"], right: true, why: ["Perfetta sui vecchi, pessima sui nuovi: è il segnale classico dell'overfitting.", "Perfect on the old, terrible on the new: it is the classic sign of overfitting."] },
          { t: ["La regola è perfetta", "The rule is perfect"], right: false, why: ["Perfetta vorrebbe dire giusta anche sui casi nuovi. Qui sui nuovi sbaglia più di metà.", "Perfect would mean right on new cases too. Here on the new ones it gets more than half wrong."] },
          { t: ["I dati di verifica sono sbagliati", "The test data is wrong"], right: false, why: ["I dati di verifica mostrano la verità: la regola non ha capito l'idea generale.", "Test data shows the truth: the rule did not understand the general idea."] }
        ],
        hint: ["Confronta l'accuratezza sui vecchi con quella sui nuovi.", "Compare the accuracy on the old with the one on the new."]
      },
      compose: {
        q: ["Componi la riga che salva in ore_nuove la lista dei casi nuovi 9, 8 e 1.", "Build the line that saves the list of new cases 9, 8 and 1 in ore_nuove."],
        pieces: ["ore_nuove", "=", "[9, 8, 1]", "[6, 7, 2]"],
        correct: ["ore_nuove", "=", "[9, 8, 1]"],
        why: ["I dati di verifica devono essere casi nuovi, diversi da quelli dell'addestramento.", "Test data must be new cases, different from the training ones."],
        solution: "ore_nuove = [9, 8, 1]"
      },
      write: {
        q: ["Scrivi il codice che salva ore_nuove = [9, 8, 1] e etichette_nuove = [\"promosso\", \"promosso\", \"bocciato\"], poi mostra quanti casi di verifica ci sono con len.", "Write the code that saves ore_nuove = [9, 8, 1] and etichette_nuove = [\"promosso\", \"promosso\", \"bocciato\"], then shows how many test cases there are with len."],
        hint: ["Due liste nello stesso ordine, poi print(len(ore_nuove)).", "Two lists in the same order, then print(len(ore_nuove))."],
        solution: "ore_nuove = [9, 8, 1]\netichette_nuove = [\"promosso\", \"promosso\", \"bocciato\"]\nprint(len(ore_nuove))",
        examples: ["ore_nuove = [5, 3]\netichette_nuove = [\"promosso\", \"bocciato\"]\nprint(len(ore_nuove))", "casi = [1, 2, 3, 4]\nprint(len(casi))"],
        check: { env: { ore_nuove: [9, 8, 1], etichette_nuove: ["promosso", "promosso", "bocciato"] }, output: ["3"], contains: "len\\s*\\(\\s*ore_nuove\\s*\\)" }
      }
    },
    {
      name: ["La regola semplice vince sui dati nuovi", "The simple rule wins on new data"],
      explain: [
        ["La regola con la soglia dice: promosso se le ore sono almeno 4.5. Non ricorda i numeri esatti: ha capito l'idea \"studiare abbastanza\".", "The threshold rule says: passed if the hours are at least 4.5. It does not remember the exact numbers: it understood the idea \"studying enough\"."],
        ["Sui dati nuovi 9, 8 e 1 ore, la regola semplice prevede promosso, promosso, bocciato: tutte giuste. La regola che memorizza prevede bocciato, bocciato, bocciato: una giusta sola.", "On the new data 9, 8 and 1 hours, the simple rule predicts promosso, promosso, bocciato: all right. The memorizing rule predicts bocciato, bocciato, bocciato: only one right."],
        ["Lezione importante: una regola semplice e generale, anche se non è perfetta sugli esempi vecchi, di solito vince sui casi nuovi.", "Important lesson: a simple, general rule, even if it is not perfect on old examples, usually wins on new cases."]
      ],
      code: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nore_nuove = [9, 8, 1]\nfor ore in ore_nuove:\n    print(prevedi(ore))",
      sim: ["Simulazione didattica con numeri preparati: la regola semplice prevede promosso per 9 e 8 ore e bocciato per 1 ora: tre previsioni giuste sui dati nuovi.", "Teaching simulation with prepared numbers: the simple rule predicts promosso for 9 and 8 hours and bocciato for 1 hour: three right predictions on new data."],
      simCode: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(9))",
      practice: {
        q: ["Perché la regola con la soglia vince sui dati nuovi?", "Why does the threshold rule win on new data?"],
        options: [["Perché ha capito l'idea generale: studiare abbastanza", "Because it understood the general idea: studying enough"], ["Perché ricorda tutti i numeri esatti", "Because it remembers all the exact numbers"], ["Perché usa più codice", "Because it uses more code"]],
        correct: 0,
        why: ["La soglia vale per qualsiasi numero di ore, anche mai visto prima.", "The threshold works for any number of hours, even never seen before."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(10))",
        options: [
          { t: ["promosso", "promosso"], right: true, why: ["10 ore sono sopra la soglia 4.5, anche se 10 non era negli esempi vecchi: la regola generale funziona.", "10 hours are above the threshold 4.5, even though 10 was not in the old examples: the general rule works."] },
          { t: ["bocciato", "bocciato"], right: false, why: ["\"bocciato\" lo direbbe la regola che memorizza, perché 10 non è 6 né 7.", "\"bocciato\" would be said by the memorizing rule, because 10 is neither 6 nor 7."] },
          { t: ["Un errore, perché 10 è nuovo", "An error, because 10 is new"], right: false, why: ["Nessun errore: la soglia confronta qualsiasi numero, nuovo o vecchio.", "No error: the threshold compares any number, new or old."] }
        ],
        hint: ["Confronta 10 con la soglia 4.5.", "Compare 10 with the threshold 4.5."]
      },
      compose: {
        q: ["Componi la riga dentro il ciclo che mostra la previsione per le ore di questo giro.", "Build the line inside the loop that shows the prediction for this turn's hours."],
        pieces: ["print", "(", "prevedi(ore)", ")", "prevedi(6)"],
        correct: ["print", "(", "prevedi(ore)", ")"],
        why: ["Nel ciclo, ore cambia a ogni giro: si prevede sul caso di questo giro, non sempre su 6.", "In the loop, ore changes every turn: you predict on this turn's case, not always on 6."],
        solution: "print(prevedi(ore))"
      },
      write: {
        q: ["Scrivi il codice che salva soglia = 4.5, definisce prevedi(ore) con la regola della soglia, salva ore_nuove = [9, 8, 1] e con un ciclo mostra la previsione per ogni caso nuovo.", "Write the code that saves soglia = 4.5, defines prevedi(ore) with the threshold rule, saves ore_nuove = [9, 8, 1] and with a loop shows the prediction for each new case."],
        hint: ["La funzione come sempre, poi for ore in ore_nuove: e dentro print(prevedi(ore)).", "The function as always, then for ore in ore_nuove: and inside print(prevedi(ore))."],
        solution: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nore_nuove = [9, 8, 1]\nfor ore in ore_nuove:\n    print(prevedi(ore))",
        examples: ["soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(3))", "numeri = [1, 2, 3]\nfor numero in numeri:\n    print(numero)"],
        check: { env: { soglia: 4.5, ore_nuove: [9, 8, 1] }, output: ["promosso", "promosso", "bocciato"], contains: "(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\()(?=[\\s\\S]*\\bfor\\b[^\\n]*ore_nuove)(?=[\\s\\S]*prevedi\\s*\\(\\s*ore\\s*\\))" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: confronta le due regole sui dati nuovi. Definisci prevedi_memoria(ore) (promosso solo con esattamente 6 o 7) e prevedi(ore) con soglia = 4.5. Poi mostra le due previsioni per un nuovo studente con 9 ore: prima quella della memoria, poi quella della soglia.", "Mini-project: compare the two rules on new data. Define prevedi_memoria(ore) (passed only with exactly 6 or 7) and prevedi(ore) with soglia = 4.5. Then show the two predictions for a new student with 9 hours: first the memory one, then the threshold one."],
    hint: ["La memoria dice bocciato, la soglia dice promosso: la seconda è quella giusta.", "Memory says bocciato, the threshold says promosso: the second is the right one."],
    solution: "def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nsoglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi_memoria(9))\nprint(prevedi(9))",
    examples: ["def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi_memoria(6))", "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(9))"],
    check: { env: { soglia: 4.5 }, output: ["bocciato", "promosso"], contains: "(?=[\\s\\S]*\\bdef\\s+prevedi_memoria\\s*\\()(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\()(?=[\\s\\S]*prevedi_memoria\\s*\\(\\s*9\\s*\\))(?=[\\s\\S]*prevedi\\s*\\(\\s*9\\s*\\))" }
  },
  test: [
    { type: "choice", q: ["Che cos'è l'overfitting?", "What is overfitting?"], code: "def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"",
      options: [
        { t: ["Memorizzare gli esempi vecchi invece di capire la regola generale", "Memorizing old examples instead of understanding the general rule"], right: true, why: ["La regola ricorda i numeri esatti e fallisce sui casi nuovi.", "The rule remembers the exact numbers and fails on new cases."] },
        { t: ["Usare una soglia", "Using a threshold"], right: false, why: ["La soglia è la regola generale che evita l'overfitting.", "The threshold is the general rule that avoids overfitting."] },
        { t: ["Avere troppi dati di verifica", "Having too much test data"], right: false, why: ["I dati di verifica servono proprio a scoprire l'overfitting.", "Test data serves exactly to spot overfitting."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva soglia = 4.5, definisce prevedi(ore) con la regola della soglia e mostra prevedi(10).", "Write the code that saves soglia = 4.5, defines prevedi(ore) with the threshold rule and shows prevedi(10)."],
      solution: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(10))",
      check: { env: { soglia: 4.5 }, output: ["promosso"], contains: "(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\()(?=[\\s\\S]*ore\\s*>=\\s*soglia)(?=[\\s\\S]*prevedi\\s*\\(\\s*10\\s*\\))" } },
    { type: "choice", q: ["Perché si controlla la regola su dati nuovi e non sugli esempi vecchi?", "Why do you check the rule on new data and not on old examples?"], code: "ore_nuove = [9, 8, 1]",
      options: [
        { t: ["Perché sugli esempi vecchi anche chi memorizza sembra perfetto", "Because on old examples even a memorizer looks perfect"], right: true, why: ["Solo i casi mai visti mostrano se la regola ha capito.", "Only never-seen cases show whether the rule understood."] },
        { t: ["Perché gli esempi vecchi si cancellano", "Because old examples get deleted"], right: false, why: ["Gli esempi vecchi restano: il problema è che non provano niente di nuovo.", "Old examples stay: the problem is they prove nothing new."] },
        { t: ["Perché Python lo richiede", "Because Python requires it"], right: false, why: ["Python esegue quello che scrivi: la scelta dei dati di verifica è tua.", "Python runs what you write: the choice of test data is yours."] }
      ] },
    { type: "write", q: ["Scrivi il codice che definisce prevedi_memoria(ore) (promosso solo se ore == 6 or ore == 7, altrimenti bocciato) e mostra prevedi_memoria(8).", "Write the code that defines prevedi_memoria(ore) (passed only if ore == 6 or ore == 7, otherwise failed) and shows prevedi_memoria(8)."],
      solution: "def prevedi_memoria(ore):\n    if ore == 6 or ore == 7:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi_memoria(8))",
      check: { output: ["bocciato"], contains: "(?=[\\s\\S]*\\bdef\\s+prevedi_memoria\\s*\\()(?=[\\s\\S]*ore\\s*==\\s*6\\s+or\\s+ore\\s*==\\s*7)(?=[\\s\\S]*prevedi_memoria\\s*\\(\\s*8\\s*\\))" } },
    { type: "choice", q: ["Quale regola è migliore per casi nuovi?", "Which rule is better for new cases?"], code: "soglia = 4.5",
      options: [
        { t: ["La regola semplice e generale con la soglia", "The simple, general rule with the threshold"], right: true, why: ["Vale per qualsiasi valore, anche mai visto: è l'idea generale, non la memoria.", "It works for any value, even never seen: it is the general idea, not memory."] },
        { t: ["La regola che ricorda tutti i numeri esatti degli esempi", "The rule that remembers all the exact numbers of the examples"], right: false, why: ["Quella è overfitting: crolla appena arriva un valore nuovo.", "That is overfitting: it collapses as soon as a new value arrives."] },
        { t: ["La regola più lunga da scrivere", "The longest rule to write"], right: false, why: ["La lunghezza del codice non dice niente: conta come va sui dati nuovi.", "Code length says nothing: what counts is how it does on new data."] }
      ] }
  ]
},
{
  n: 18, level: 2,
  title: ["Mini-progetto ML: prevedere con una regola dai dati", "ML mini-project: predicting with a rule from data"],
  objective: ["Mettere insieme tutto il livello: dati, addestramento, previsione, valutazione su dati nuovi, poi il test finale di livello.", "Put the whole level together: data, training, prediction, evaluation on new data, then the final level test."],
  guide: [
    ["Passo 1: preparare gli esempi con etichetta.", "Step 1: prepare the examples with labels."],
    ["Passo 2: addestrare, cioè trovare la soglia dagli esempi.", "Step 2: train, that is find the threshold from the examples."],
    ["Passo 3: prevedere i casi nuovi con la regola.", "Step 3: predict new cases with the rule."],
    ["Passo 4: valutare l'accuratezza su dati nuovi. Alla fine c'è il test finale di tutto il livello.", "Step 4: evaluate accuracy on new data. At the end there is the final test for the whole level."]
  ],
  topics: [
    {
      name: ["Passo 1: preparare i dati", "Step 1: prepare the data"],
      explain: [
        ["Il progetto: prevedere se uno studente sarà promosso dalle ore di studio. Gli esempi passati: 2 e 3 ore \"bocciato\", 6 e 7 ore \"promosso\".", "The project: predict whether a student will pass from the study hours. Past examples: 2 and 3 hours \"bocciato\", 6 and 7 hours \"promosso\"."],
        ["In Python gli esempi stanno in due liste nello stesso ordine: ore_esempi con le caratteristiche, etichette con le risposte note.", "In Python the examples are in two lists in the same order: ore_esempi with the features, etichette with the known answers."],
        ["La posizione collega caratteristica ed etichetta: ore_esempi[0] è 2 e la sua etichetta, etichette[0], è \"bocciato\".", "The position links feature and label: ore_esempi[0] is 2 and its label, etichette[0], is \"bocciato\"."]
      ],
      code: "ore_esempi = [2, 3, 6, 7]\netichette = [\"bocciato\", \"bocciato\", \"promosso\", \"promosso\"]\nprint(len(ore_esempi))\nprint(ore_esempi[0], etichette[0])",
      sim: ["Simulazione didattica con numeri preparati: quattro esempi passati. Il primo ha 2 ore ed etichetta \"bocciato\": caratteristica ed etichetta stanno nella stessa posizione, la 0.", "Teaching simulation with prepared numbers: four past examples. The first has 2 hours and label \"bocciato\": feature and label are at the same position, position 0."],
      simCode: "ore_esempi = [2, 3, 6, 7]\netichette = [\"bocciato\", \"bocciato\", \"promosso\", \"promosso\"]\nprint(ore_esempi[0], etichette[0])",
      practice: {
        q: ["In ore_esempi = [2, 3, 6, 7], che cosa sono i numeri?", "In ore_esempi = [2, 3, 6, 7], what are the numbers?"],
        options: [["Le caratteristiche degli esempi passati", "The features of the past examples"], ["Le etichette", "The labels"], ["Le previsioni", "The predictions"]],
        correct: 0,
        why: ["Le ore sono i dati usati per decidere: le caratteristiche. Le etichette sono promosso/bocciato.", "The hours are the data points used to decide: the features. The labels are promosso/bocciato."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "ore_esempi = [2, 3, 6, 7]\netichette = [\"bocciato\", \"bocciato\", \"promosso\", \"promosso\"]\nprint(etichette[2])",
        options: [
          { t: ["promosso", "promosso"], right: true, why: ["In posizione 2 ci sono 6 ore, e la sua etichetta è \"promosso\".", "At position 2 there are 6 hours, and its label is \"promosso\"."] },
          { t: ["bocciato", "bocciato"], right: false, why: ["\"bocciato\" sta nelle posizioni 0 e 1. La posizione 2 è \"promosso\".", "\"bocciato\" is at positions 0 and 1. Position 2 is \"promosso\"."] },
          { t: ["6", "6"], right: false, why: ["6 è la caratteristica in posizione 2. Qui si chiede l'etichetta in posizione 2.", "6 is the feature at position 2. Here the label at position 2 is asked for."] }
        ],
        hint: ["Conta le posizioni da 0: 0, 1, 2. Che etichetta sta in posizione 2?", "Count positions from 0: 0, 1, 2. What label is at position 2?"]
      },
      compose: {
        q: ["Componi la riga che salva in ore_esempi le caratteristiche 2, 3, 6 e 7.", "Build the line that saves the features 2, 3, 6 and 7 in ore_esempi."],
        pieces: ["ore_esempi", "=", "[2, 3, 6, 7]", "[\"bocciato\", \"promosso\"]"],
        correct: ["ore_esempi", "=", "[2, 3, 6, 7]"],
        why: ["Le caratteristiche sono numeri: la lista di numeri, non quella delle etichette.", "The features are numbers: the list of numbers, not the list of labels."],
        solution: "ore_esempi = [2, 3, 6, 7]"
      },
      write: {
        q: ["Scrivi il codice che salva ore_esempi = [2, 3, 6, 7] e etichette = [\"bocciato\", \"bocciato\", \"promosso\", \"promosso\"], poi mostra quanti esempi ci sono con len.", "Write the code that saves ore_esempi = [2, 3, 6, 7] and etichette = [\"bocciato\", \"bocciato\", \"promosso\", \"promosso\"], then shows how many examples there are with len."],
        hint: ["Due liste nello stesso ordine, poi print(len(ore_esempi)).", "Two lists in the same order, then print(len(ore_esempi))."],
        solution: "ore_esempi = [2, 3, 6, 7]\netichette = [\"bocciato\", \"bocciato\", \"promosso\", \"promosso\"]\nprint(len(ore_esempi))",
        examples: ["ore_esempi = [1, 5]\netichette = [\"bocciato\", \"promosso\"]\nprint(len(ore_esempi))", "temperature = [20, 22, 24]\nprint(len(temperature))"],
        check: { env: { ore_esempi: [2, 3, 6, 7], etichette: ["bocciato", "bocciato", "promosso", "promosso"] }, output: ["4"], contains: "len\\s*\\(\\s*ore_esempi\\s*\\)" }
      }
    },
    {
      name: ["Passo 2 e 3: addestrare e prevedere", "Steps 2 and 3: train and predict"],
      explain: [
        ["Addestramento: il bocciato con più ore ne ha 3, il promosso con meno ore ne ha 6. La soglia a metà è (3 + 6) / 2, cioè 4.5.", "Training: the failed student with the most hours has 3, the passed student with the fewest hours has 6. The halfway threshold is (3 + 6) / 2, that is 4.5."],
        ["La regola va in una funzione prevedi(ore): \"promosso\" se le ore sono almeno la soglia, altrimenti \"bocciato\". È una classificazione, perché la risposta è una categoria.", "The rule goes in a prevedi(ore) function: \"promosso\" if the hours are at least the threshold, otherwise \"bocciato\". It is classification, because the answer is a category."],
        ["Ora la regola prevede casi nuovi: con 5 ore prevede \"promosso\", con 4 ore prevede \"bocciato\".", "Now the rule predicts new cases: with 5 hours it predicts \"promosso\", with 4 hours it predicts \"bocciato\"."]
      ],
      code: "soglia = (3 + 6) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(5))\nprint(prevedi(4))",
      sim: ["Simulazione didattica con numeri preparati: soglia 4.5 dai dati. prevedi(5) dà \"promosso\" perché 5 è sopra la soglia, prevedi(4) dà \"bocciato\" perché 4 è sotto.", "Teaching simulation with prepared numbers: threshold 4.5 from the data. prevedi(5) gives \"promosso\" because 5 is above the threshold, prevedi(4) gives \"bocciato\" because 4 is below."],
      simCode: "soglia = (3 + 6) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(5))",
      practice: {
        q: ["Nel progetto, che cosa è l'addestramento?", "In the project, what is the training?"],
        options: [["Trovare la soglia 4.5 guardando gli esempi passati", "Finding the threshold 4.5 by looking at past examples"], ["Prevedere il caso nuovo con 5 ore", "Predicting the new case with 5 hours"], ["Contare gli esempi con len", "Counting the examples with len"]],
        correct: 0,
        why: ["Addestrare è far decidere la regola ai dati passati: qui la soglia a metà tra 3 e 6.", "Training is letting past data decide the rule: here the halfway threshold between 3 and 6."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "soglia = (3 + 6) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(4))",
        options: [
          { t: ["bocciato", "bocciato"], right: true, why: ["La soglia è 4.5 e 4 è sotto la soglia: la previsione è \"bocciato\".", "The threshold is 4.5 and 4 is below the threshold: the prediction is \"bocciato\"."] },
          { t: ["promosso", "promosso"], right: false, why: ["\"promosso\" richiede ore almeno 4.5. Qui le ore sono 4.", "\"promosso\" needs hours of at least 4.5. Here the hours are 4."] },
          { t: ["4.5", "4.5"], right: false, why: ["Il codice mostra la previsione, non la soglia.", "The code shows the prediction, not the threshold."] }
        ],
        hint: ["Prima calcola la soglia: (3 + 6) / 2. Poi confronta 4 con la soglia.", "First calculate the threshold: (3 + 6) / 2. Then compare 4 with the threshold."]
      },
      compose: {
        q: ["Componi la riga che addestra la soglia a metà tra 3 e 6.", "Build the line that trains the halfway threshold between 3 and 6."],
        pieces: ["soglia", "=", "(3 + 6)", "/", "2", "5"],
        correct: ["soglia", "=", "(3 + 6)", "/", "2"],
        why: ["La soglia viene dai dati: media tra il bocciato più alto, 3, e il promosso più basso, 6.", "The threshold comes from the data: average between the highest failed, 3, and the lowest passed, 6."],
        solution: "soglia = (3 + 6) / 2"
      },
      write: {
        q: ["Scrivi il codice che calcola soglia = (3 + 6) / 2, definisce prevedi(ore) con la regola della soglia e mostra prevedi(5).", "Write the code that calculates soglia = (3 + 6) / 2, defines prevedi(ore) with the threshold rule and shows prevedi(5)."],
        hint: ["Prima la soglia dai dati, poi la funzione, poi print(prevedi(5)).", "First the threshold from the data, then the function, then print(prevedi(5))."],
        solution: "soglia = (3 + 6) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(5))",
        examples: ["soglia = (2 + 5) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(4))", "soglia = 4.5\nprint(soglia)"],
        check: { env: { soglia: 4.5 }, output: ["promosso"], contains: "(?=[\\s\\S]*soglia\\s*=\\s*\\(\\s*3\\s*\\+\\s*6\\s*\\)\\s*/\\s*2)(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\()(?=[\\s\\S]*prevedi\\s*\\(\\s*5\\s*\\))" }
      }
    },
    {
      name: ["Passo 4: valutare su dati nuovi", "Step 4: evaluate on new data"],
      explain: [
        ["Ultimo passo: controllare la regola su dati nuovi, mai usati per addestrare. Casi nuovi: 9, 8, 1 e 4 ore, con etichette vere promosso, promosso, bocciato, bocciato.", "Last step: check the rule on new data, never used for training. New cases: 9, 8, 1 and 4 hours, with true labels promosso, promosso, bocciato, bocciato."],
        ["Un ciclo prevede ogni caso nuovo e confronta la previsione con l'etichetta vera nella stessa posizione. Ogni volta che sono uguali, giuste aumenta di 1.", "A loop predicts each new case and compares the prediction with the true label at the same position. Every time they are equal, giuste increases by 1."],
        ["Alla fine l'accuratezza è giuste diviso quanti casi nuovi, per 100. Se è alta sui dati nuovi, la regola ha capito e non ha memorizzato.", "At the end accuracy is right divided by how many new cases, times 100. If it is high on new data, the rule understood and did not memorize."]
      ],
      code: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nore_nuove = [9, 8, 1, 4]\netichette_nuove = [\"promosso\", \"promosso\", \"bocciato\", \"bocciato\"]\ngiuste = 0\nfor i in range(len(ore_nuove)):\n    if prevedi(ore_nuove[i]) == etichette_nuove[i]:\n        giuste = giuste + 1\naccuratezza = giuste / len(ore_nuove) * 100\nprint(accuratezza)",
      sim: ["Simulazione didattica con numeri preparati: la regola prevede promosso, promosso, bocciato, bocciato sui casi nuovi: 4 giuste su 4, accuratezza 100.0% sui dati di verifica.", "Teaching simulation with prepared numbers: the rule predicts promosso, promosso, bocciato, bocciato on the new cases: 4 right out of 4, accuracy 100.0% on test data."],
      simCode: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(9))",
      practice: {
        q: ["Perché la valutazione si fa su dati nuovi?", "Why is evaluation done on new data?"],
        options: [["Perché sugli esempi vecchi anche chi memorizza sembra perfetto", "Because on old examples even a memorizer looks perfect"], ["Perché i dati nuovi sono più facili", "Because new data is easier"], ["Perché gli esempi vecchi non hanno etichette", "Because old examples have no labels"]],
        correct: 0,
        why: ["Solo i casi mai visti provano che la regola ha capito: è la difesa dall'overfitting.", "Only never-seen cases prove the rule understood: it is the defence against overfitting."]
      },
      choice: {
        q: ["La regola prevede promosso, promosso, bocciato, bocciato. Le etichette vere sono promosso, bocciato, bocciato, bocciato. Qual è l'accuratezza?", "The rule predicts promosso, promosso, bocciato, bocciato. The true labels are promosso, bocciato, bocciato, bocciato. What is the accuracy?"],
        code: "giuste = 3\ntotale = 4\nprint(giuste / totale * 100)",
        options: [
          { t: ["75.0%", "75.0%"], right: true, why: ["Giuste 3 su 4: 3 / 4 * 100 fa 75.0%. Solo la seconda previsione è sbagliata.", "3 right out of 4: 3 / 4 * 100 makes 75.0%. Only the second prediction is wrong."] },
          { t: ["100.0%", "100.0%"], right: false, why: ["La seconda previsione, promosso, non è uguale all'etichetta bocciato: non è perfetta.", "The second prediction, promosso, does not equal the label bocciato: it is not perfect."] },
          { t: ["50.0%", "50.0%"], right: false, why: ["50% sarebbe 2 giuste su 4. Qui le giuste sono 3.", "50% would be 2 right out of 4. Here the right ones are 3."] }
        ],
        hint: ["Conta posizione per posizione quante previsioni sono uguali alle etichette.", "Count position by position how many predictions equal the labels."]
      },
      compose: {
        q: ["Componi la riga di condizione nel ciclo: se la previsione sul caso nuovo è uguale alla sua etichetta vera.", "Build the condition line in the loop: if the prediction on the new case equals its true label."],
        pieces: ["if", "prevedi(ore_nuove[i])", "==", "etichette_nuove[i]", ":", "="],
        correct: ["if", "prevedi(ore_nuove[i])", "==", "etichette_nuove[i]", ":"],
        why: ["Si confronta con == la previsione e l'etichetta vera nella stessa posizione i.", "You compare with == the prediction and the true label at the same position i."],
        solution: "if prevedi(ore_nuove[i]) == etichette_nuove[i]:"
      },
      write: {
        q: ["Scrivi il codice completo della valutazione: soglia = 4.5, funzione prevedi(ore) con la regola della soglia, ore_nuove = [9, 8, 1, 4], etichette_nuove = [\"promosso\", \"promosso\", \"bocciato\", \"bocciato\"], conta le giuste con un ciclo sulle posizioni, calcola l'accuratezza e mostrala.", "Write the complete evaluation code: soglia = 4.5, prevedi(ore) function with the threshold rule, ore_nuove = [9, 8, 1, 4], etichette_nuove = [\"promosso\", \"promosso\", \"bocciato\", \"bocciato\"], count the right ones with a loop over the positions, calculate the accuracy and show it."],
        hint: ["Come nell'esempio dell'argomento: funzione, due liste nuove, ciclo che conta, poi giuste / len(ore_nuove) * 100.", "As in the topic example: function, two new lists, counting loop, then giuste / len(ore_nuove) * 100."],
        solution: "soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nore_nuove = [9, 8, 1, 4]\netichette_nuove = [\"promosso\", \"promosso\", \"bocciato\", \"bocciato\"]\ngiuste = 0\nfor i in range(len(ore_nuove)):\n    if prevedi(ore_nuove[i]) == etichette_nuove[i]:\n        giuste = giuste + 1\naccuratezza = giuste / len(ore_nuove) * 100\nprint(accuratezza)",
        examples: ["soglia = 4.5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(9))\nprint(prevedi(1))", "giuste = 3\ntotale = 4\nprint(giuste / totale * 100)"],
        check: { env: { soglia: 4.5, giuste: 4, accuratezza: 100 }, output: ["100.0"], contains: "(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\()(?=[\\s\\S]*\\bfor\\b[^\\n]*range\\s*\\(\\s*len\\s*\\(\\s*ore_nuove\\s*\\))(?=[\\s\\S]*(giuste\\s*/\\s*len\\s*\\(\\s*ore_nuove\\s*\\)\\s*\\*\\s*100|giuste\\s*\\*\\s*100\\s*/\\s*len\\s*\\(\\s*ore_nuove\\s*\\)))" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto finale del livello: programma completo. Esempi passati ore_esempi = [2, 3, 6, 7] con etichette bocciato, bocciato, promosso, promosso. Addestra la soglia a metà tra 3 e 6, definisci prevedi(ore), poi valuta sui dati nuovi ore_nuove = [9, 8, 1, 4] con etichette vere promosso, promosso, bocciato, bocciato: conta le giuste con un ciclo, calcola l'accuratezza e mostrala. Alla fine mostra anche la previsione per un nuovo studente con 5 ore.", "Final mini-project of the level: complete program. Past examples ore_esempi = [2, 3, 6, 7] with labels bocciato, bocciato, promosso, promosso. Train the halfway threshold between 3 and 6, define prevedi(ore), then evaluate on the new data ore_nuove = [9, 8, 1, 4] with true labels promosso, promosso, bocciato, bocciato: count the right ones with a loop, calculate the accuracy and show it. At the end also show the prediction for a new student with 5 hours."],
    hint: ["Quattro passi in ordine: dati, soglia (3 + 6) / 2, funzione, valutazione. Viene mostrato 100.0 e poi promosso.", "Four steps in order: data, threshold (3 + 6) / 2, function, evaluation. What is shown is 100.0 and then promosso."],
    solution: "ore_esempi = [2, 3, 6, 7]\netichette = [\"bocciato\", \"bocciato\", \"promosso\", \"promosso\"]\nsoglia = (3 + 6) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nore_nuove = [9, 8, 1, 4]\netichette_nuove = [\"promosso\", \"promosso\", \"bocciato\", \"bocciato\"]\ngiuste = 0\nfor i in range(len(ore_nuove)):\n    if prevedi(ore_nuove[i]) == etichette_nuove[i]:\n        giuste = giuste + 1\naccuratezza = giuste / len(ore_nuove) * 100\nprint(accuratezza)\nprint(prevedi(5))",
    examples: ["soglia = (3 + 6) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(5))", "giuste = 4\ntotale = 4\nprint(giuste / totale * 100)"],
    check: { env: { ore_esempi: [2, 3, 6, 7], soglia: 4.5, giuste: 4, accuratezza: 100 }, output: ["100.0", "promosso"], contains: "(?=[\\s\\S]*soglia\\s*=\\s*\\(\\s*3\\s*\\+\\s*6\\s*\\)\\s*/\\s*2)(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\()(?=[\\s\\S]*\\bfor\\b[^\\n]*range\\s*\\(\\s*len\\s*\\()(?=[\\s\\S]*(giuste\\s*/\\s*len\\s*\\(\\s*ore_nuove\\s*\\)\\s*\\*\\s*100|giuste\\s*\\*\\s*100\\s*/\\s*len\\s*\\(\\s*ore_nuove\\s*\\)))(?=[\\s\\S]*prevedi\\s*\\(\\s*5\\s*\\))" }
  },
  test: [
    { type: "choice", q: ["Test finale di livello. In un esempio passato, che cos'è l'etichetta?", "Final level test. In a past example, what is the label?"], code: "esempio = {\"ore\": 6, \"etichetta\": \"promosso\"}",
      options: [
        { t: ["La risposta già nota di quel caso", "The already known answer of that case"], right: true, why: ["L'etichetta è la risposta nota degli esempi passati, da cui si impara.", "The label is the known answer of past examples, from which you learn."] },
        { t: ["La previsione per un caso nuovo", "The prediction for a new case"], right: false, why: ["Quella è la previsione: la risposta per un caso senza etichetta.", "That is the prediction: the answer for a case with no label."] },
        { t: ["La caratteristica usata per decidere", "The feature used to decide"], right: false, why: ["La caratteristica è il dato in ingresso, per esempio le ore.", "The feature is the input data point, for example the hours."] }
      ] },
    { type: "write", q: ["Test finale di livello. Scrivi il codice che salva voti = [6, 7, 8, 9], calcola totale con un ciclo, poi media = totale / len(voti) e mostra media.", "Final level test. Write the code that saves voti = [6, 7, 8, 9], calculates totale with a loop, then media = totale / len(voti) and shows media."],
      solution: "voti = [6, 7, 8, 9]\ntotale = 0\nfor voto in voti:\n    totale = totale + voto\nmedia = totale / len(voti)\nprint(media)",
      check: { env: { voti: [6, 7, 8, 9], totale: 30, media: 7.5 }, output: ["7.5"], contains: "(?=[\\s\\S]*\\b(for|while)\\b)(?=[\\s\\S]*len\\s*\\(\\s*voti\\s*\\))" } },
    { type: "choice", q: ["Test finale di livello. \"Quanti euro costerà la casa?\" e \"la casa si venderà, sì o no?\": che tipi di previsione sono?", "Final level test. \"How many euros will the house cost?\" and \"will the house sell, yes or no?\": what kinds of prediction are they?"], code: "domanda1 = \"quanti euro?\"\ndomanda2 = \"si vendera, si o no?\"",
      options: [
        { t: ["Regressione la prima, classificazione la seconda", "Regression the first, classification the second"], right: true, why: ["Gli euro sono un numero (regressione), sì/no sono categorie (classificazione).", "Euros are a number (regression), yes/no are categories (classification)."] },
        { t: ["Classificazione la prima, regressione la seconda", "Classification the first, regression the second"], right: false, why: ["È il contrario: numero = regressione, categoria = classificazione.", "It is the opposite: number = regression, category = classification."] },
        { t: ["Entrambe regressione", "Both regression"], right: false, why: ["Sì/no sono categorie con un nome: quella è classificazione.", "Yes/no are categories with a name: that is classification."] }
      ] },
    { type: "write", q: ["Test finale di livello. Esempi: bocciati con 1 e 2 ore, promossi con 5 e 6 ore. Scrivi il codice che addestra soglia = (2 + 5) / 2, definisce prevedi(ore) con la regola della soglia e mostra prevedi(4).", "Final level test. Examples: failed with 1 and 2 hours, passed with 5 and 6 hours. Write the code that trains soglia = (2 + 5) / 2, defines prevedi(ore) with the threshold rule and shows prevedi(4)."],
      solution: "soglia = (2 + 5) / 2\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(4))",
      check: { env: { soglia: 3.5 }, output: ["promosso"], contains: "(?=[\\s\\S]*soglia\\s*=\\s*\\(\\s*2\\s*\\+\\s*5\\s*\\)\\s*/\\s*2)(?=[\\s\\S]*\\bdef\\s+prevedi\\s*\\()(?=[\\s\\S]*ore\\s*>=\\s*soglia)(?=[\\s\\S]*prevedi\\s*\\(\\s*4\\s*\\))" } },
    { type: "choice", q: ["Test finale di livello. Una regola è perfetta sugli esempi vecchi ma sbaglia quasi tutto sui dati nuovi. Che cosa è successo e come si chiama?", "Final level test. A rule is perfect on old examples but gets almost everything wrong on new data. What happened and what is it called?"], code: "accuratezza_vecchi = 100\naccuratezza_nuovi = 25",
      options: [
        { t: ["Ha memorizzato gli esempi vecchi: overfitting", "It memorized the old examples: overfitting"], right: true, why: ["Perfetta sui vecchi, pessima sui nuovi: ha imparato a memoria, non la regola generale.", "Perfect on the old, terrible on the new: it learned by heart, not the general rule."] },
        { t: ["Ha capito la regola generale: accuratezza", "It understood the general rule: accuracy"], right: false, why: ["Se avesse capito, andrebbe bene anche sui dati nuovi. L'accuratezza è la misura, non l'errore.", "If it had understood, it would do well on new data too. Accuracy is the measure, not the mistake."] },
        { t: ["Ha usato una soglia troppo semplice: regressione", "It used too simple a threshold: regression"], right: false, why: ["La regola semplice generale è quella che vince sui dati nuovi. La regressione è prevedere un numero.", "The simple general rule is the one that wins on new data. Regression is predicting a number."] }
      ] }
  ]
}
];
