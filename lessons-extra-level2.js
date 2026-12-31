// Livello 2 extra: 2 lezioni nuove (201 seq 12.5, 202 seq 16.5) tra le lezioni 11-18.
// Ogni testo visibile e' una coppia [italiano, inglese]. Il codice Python resta uguale.
// Numeri preparati: simulazioni didattiche dichiarate in sim.
var LESSON_DEFS_XL2 = [
{
  n: 201, seq: 12.5, level: 2,
  title: ["Preparazione e pulizia dei dati", "Preparing and cleaning data"],
  objective: ["Riconoscere valori mancanti, valori sbagliati e duplicati in una tabella, e tenere solo i dati validi prima di imparare da essi.", "Recognize missing values, wrong values and duplicates in a table, and keep only the valid data before learning from it."],
  guide: [
    ["I dati spesso stanno in una tabella: ogni riga è un esempio, ogni colonna è un tipo di informazione.", "Data often sits in a table: each row is an example, each column is a kind of information."],
    ["Un valore mancante è un'informazione che doveva esserci, ma non è stata registrata.", "A missing value is information that should be there, but was not recorded."],
    ["Un valore sbagliato è presente, ma è impossibile o fuori posto, come 999 gradi.", "A wrong value is present, but it is impossible or out of place, like 999 degrees."],
    ["Pulire i dati significa controllare ogni valore e tenere solo quelli validi, senza duplicati.", "Cleaning data means checking every value and keeping only the valid ones, with no duplicates."]
  ],
  topics: [
    {
      name: ["La tabella: righe e colonne", "The table: rows and columns"],
      explain: [
        ["Una tabella è un modo ordinato di scrivere tanti esempi. Ogni riga della tabella è un esempio completo, per esempio un giorno. Ogni colonna è un tipo di informazione, per esempio la temperatura di quel giorno.", "A table is an orderly way to write many examples. Each row of the table is a complete example, for example one day. Each column is a kind of information, for example that day's temperature."],
        ["In Python una tabella si scrive come una lista di dizionari: la lista contiene le righe, e ogni dizionario è una riga con le sue colonne, scritte come etichette. Le liste e i dizionari li hai già visti.", "In Python a table is written as a list of dictionaries: the list holds the rows, and each dictionary is a row with its columns, written as labels. You have already seen lists and dictionaries."],
        ["tabella[0] è la prima riga. tabella[0][\"temperatura\"] è il valore nella colonna temperatura della prima riga: prima scegli la riga, poi la colonna.", "tabella[0] is the first row. tabella[0][\"temperatura\"] is the value in the temperatura column of the first row: first you choose the row, then the column."]
      ],
      code: "tabella = [{\"giorno\": \"lunedi\", \"temperatura\": 20}, {\"giorno\": \"martedi\", \"temperatura\": 22}, {\"giorno\": \"mercoledi\", \"temperatura\": 24}]\nprint(len(tabella))\nprint(tabella[0][\"temperatura\"])\nprint(tabella[2][\"giorno\"])",
      sim: ["Simulazione didattica con numeri preparati: la tabella ha tre righe, quindi len(tabella) dà 3. La temperatura della prima riga è 20 e il giorno della terza riga è mercoledi.", "Teaching simulation with prepared numbers: the table has three rows, so len(tabella) gives 3. The temperature of the first row is 20 and the day of the third row is mercoledi."],
      simCode: "tabella = [{\"giorno\": \"lunedi\", \"temperatura\": 20}, {\"giorno\": \"martedi\", \"temperatura\": 22}]\nprint(len(tabella))\nprint(tabella[1][\"temperatura\"])",
      practice: {
        q: ["In una tabella di giorni e temperature, che cos'è una riga?", "In a table of days and temperatures, what is a row?"],
        options: [
          ["Un esempio completo, per esempio un giorno con la sua temperatura", "A complete example, for example one day with its temperature"],
          ["Un tipo di informazione, per esempio solo le temperature", "A kind of information, for example only the temperatures"],
          ["Il nome della tabella", "The name of the table"]
        ],
        correct: 0,
        why: ["Ogni riga è un esempio completo. Il tipo di informazione, come la temperatura, è una colonna.", "Each row is a complete example. The kind of information, like the temperature, is a column."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "tabella = [{\"temperatura\": 20}, {\"temperatura\": 22}]\nprint(tabella[1][\"temperatura\"])",
        options: [
          { t: ["20", "20"], right: false, why: ["20 è la temperatura della prima riga, in posizione 0. Qui si chiede la riga in posizione 1.", "20 is the temperature of the first row, at position 0. Here the row at position 1 is asked for."] },
          { t: ["22", "22"], right: true, why: ["tabella[1] è la seconda riga e la sua colonna temperatura vale 22.", "tabella[1] is the second row and its temperatura column is 22."] },
          { t: ["2", "2"], right: false, why: ["2 sarebbe il numero di righe, dato da len(tabella). Qui si mostra un valore della tabella.", "2 would be the number of rows, given by len(tabella). Here a value from the table is shown."] }
        ],
        hint: ["Prima scegli la riga con il numero tra parentesi quadre, poi la colonna con la sua etichetta.", "First choose the row with the number in square brackets, then the column with its label."]
      },
      compose: {
        q: ["Componi la riga che mostra la temperatura della seconda riga della tabella.", "Build the line that shows the temperature of the second row of the table."],
        pieces: ["print(", "tabella[1]", "[\"temperatura\"]", ")", "tabella[0]"],
        correct: ["print(", "tabella[1]", "[\"temperatura\"]", ")"],
        why: ["La seconda riga è in posizione 1: tabella[1]. Poi si sceglie la colonna con [\"temperatura\"].", "The second row is at position 1: tabella[1]. Then the column is chosen with [\"temperatura\"]."],
        solution: "print(tabella[1][\"temperatura\"])"
      },
      write: {
        q: ["Scrivi il codice che salva tabella con due righe: {\"giorno\": \"lunedi\", \"temperatura\": 20} e {\"giorno\": \"martedi\", \"temperatura\": 22}. Poi mostra la temperatura della seconda riga leggendola dalla tabella. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that saves tabella with two rows: {\"giorno\": \"lunedi\", \"temperatura\": 20} and {\"giorno\": \"martedi\", \"temperatura\": 22}. Then show the temperature of the second row by reading it from the table. You can write it in any equivalent correct form."],
        hint: ["La tabella è una lista di due dizionari. Per mostrare: print(tabella[1][\"temperatura\"]).", "The table is a list of two dictionaries. To show it: print(tabella[1][\"temperatura\"])."],
        solution: "tabella = [{\"giorno\": \"lunedi\", \"temperatura\": 20}, {\"giorno\": \"martedi\", \"temperatura\": 22}]\nprint(tabella[1][\"temperatura\"])",
        examples: ["tabella = [{\"ore\": 2}, {\"ore\": 5}]\nprint(tabella[0][\"ore\"])", "righe = [{\"voto\": 6}, {\"voto\": 8}]\nprint(len(righe))"],
        check: { env: { tabella: [{ giorno: "lunedi", temperatura: 20 }, { giorno: "martedi", temperatura: 22 }] }, output: ["22"], contains: "(?=[\\s\\S]*tabella\\s*=)(?=[\\s\\S]*tabella\\s*\\[)" }
      }
    },
    {
      name: ["Valori mancanti e valori sbagliati", "Missing values and wrong values"],
      explain: [
        ["Un valore mancante è un'informazione che doveva esserci, ma non è stata registrata: per esempio un giorno senza misura della temperatura. In Python il valore mancante si scrive None, senza virgolette. None è una parola speciale di Python e significa: nessun valore. Non è zero: zero gradi è una misura vera, None è l'assenza di misura.", "A missing value is information that should be there, but was not recorded: for example a day with no temperature measurement. In Python the missing value is written None, without quotes. None is a special Python word and means: no value. It is not zero: zero degrees is a real measurement, None is the absence of a measurement."],
        ["Un valore sbagliato è presente, ma è impossibile o fuori posto: 999 gradi, oppure un voto di 99 quando i voti vanno da 0 a 10. Se impari da valori così, impari una cosa falsa.", "A wrong value is present, but it is impossible or out of place: 999 degrees, or a grade of 99 when grades go from 0 to 10. If you learn from values like that, you learn something false."],
        ["Per pulire, scorri i valori con un ciclo for e tieni solo quelli validi: diversi da None e dentro l'intervallo giusto. La parola and significa che entrambe le condizioni devono essere vere. append aggiunge un valore alla fine di una lista, come hai già visto.", "To clean, you go through the values with a for loop and keep only the valid ones: different from None and inside the right range. The word and means both conditions must be true. append adds a value at the end of a list, as you have already seen."]
      ],
      code: "voti = [6, None, 8, 99]\npuliti = []\nfor voto in voti:\n    if voto != None and voto >= 0 and voto <= 10:\n        puliti.append(voto)\nprint(puliti)\nprint(len(puliti))",
      sim: ["Simulazione didattica con numeri preparati: None viene scartato perché è mancante e 99 viene scartato perché un voto non può superare 10. Restano 6 e 8: due valori validi.", "Teaching simulation with prepared numbers: None is discarded because it is missing and 99 is discarded because a grade cannot be over 10. 6 and 8 remain: two valid values."],
      simCode: "voti = [6, None, 99]\npuliti = []\nfor voto in voti:\n    if voto != None and voto <= 10:\n        puliti.append(voto)\nprint(puliti)",
      practice: {
        q: ["Che cosa significa None in Python?", "What does None mean in Python?"],
        options: [
          ["Zero", "Zero"],
          ["Nessun valore: il dato manca", "No value: the data point is missing"],
          ["Un valore molto grande", "A very large value"]
        ],
        correct: 1,
        why: ["None significa nessun valore. Zero invece è una misura vera e va tenuto.", "None means no value. Zero, instead, is a real measurement and must be kept."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "temperature = [20, None, 999, 22]\nvalide = []\nfor t in temperature:\n    if t != None and t <= 50:\n        valide.append(t)\nprint(valide)",
        options: [
          { t: ["[20, 22]", "[20, 22]"], right: true, why: ["None è mancante e 999 è impossibile per una temperatura: restano 20 e 22.", "None is missing and 999 is impossible for a temperature: 20 and 22 remain."] },
          { t: ["[20, None, 22]", "[20, None, 22]"], right: false, why: ["La condizione t != None scarta anche il valore mancante, non solo il 999.", "The condition t != None discards the missing value too, not only the 999."] },
          { t: ["[20, 999, 22]", "[20, 999, 22]"], right: false, why: ["999 è maggiore di 50, quindi la condizione t <= 50 lo scarta.", "999 is greater than 50, so the condition t <= 50 discards it."] }
        ],
        hint: ["Controlla ogni valore: passa solo se è diverso da None e non supera 50.", "Check each value: it passes only if it is different from None and not over 50."]
      },
      compose: {
        q: ["Componi la riga di controllo che fa passare solo i voti presenti e non sopra 10.", "Build the check line that lets through only grades that are present and not over 10."],
        pieces: ["if", "voto != None", "and", "voto <= 10", ":", "voto == None"],
        correct: ["if", "voto != None", "and", "voto <= 10", ":"],
        why: ["Servono entrambe le condizioni: voto presente (diverso da None) e voto non sopra 10. La parola and le unisce.", "Both conditions are needed: grade present (different from None) and grade not over 10. The word and joins them."],
        solution: "if voto != None and voto <= 10:"
      },
      write: {
        q: ["Scrivi il codice che salva temperature = [18, None, 999, 21] e poi, con un ciclo for e un controllo if, costruisce valide con le temperature presenti e non sopra 50. Alla fine mostra valide. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that saves temperature = [18, None, 999, 21] and then, with a for loop and an if check, builds valide with the temperatures that are present and not over 50. At the end show valide. You can write it in any equivalent correct form."],
        hint: ["Parti da valide = []. Per ogni t in temperature: se t != None and t <= 50, fai valide.append(t).", "Start from valide = []. For each t in temperature: if t != None and t <= 50, do valide.append(t)."],
        solution: "temperature = [18, None, 999, 21]\nvalide = []\nfor t in temperature:\n    if t != None and t <= 50:\n        valide.append(t)\nprint(valide)",
        examples: ["voti = [6, None, 8]\npuliti = []\nfor voto in voti:\n    if voto != None:\n        puliti.append(voto)\nprint(puliti)", "ore = [2, 99, 5]\nvalide = []\nfor o in ore:\n    if o <= 24:\n        valide.append(o)\nprint(valide)"],
        check: { env: { valide: [18, 21] }, output: ["[18, 21]"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*None)(?=[\\s\\S]*\\bif\\b)" }
      }
    },
    {
      name: ["Duplicati e primi numeri di controllo", "Duplicates and first check numbers"],
      explain: [
        ["Un duplicato è lo stesso esempio registrato due volte, per esempio la stessa riga copiata per errore. Se un esempio è doppio, pesa il doppio quando impari, anche se non è più vero degli altri.", "A duplicate is the same example recorded twice, for example the same row copied by mistake. If an example is doubled, it counts twice when you learn, even though it is no more true than the others."],
        ["In Python, per chiedere se un valore è già in una lista si scrive: valore in lista. La parola in significa: è presente dentro. Con not in chiedi il contrario: non è ancora presente. Così tieni ogni valore una sola volta.", "In Python, to ask whether a value is already in a list you write: valore in lista. The word in means: it is present inside. With not in you ask the opposite: it is not present yet. This way you keep each value only once."],
        ["Dopo la pulizia si guardano i primi numeri di controllo, la statistica minima: quanti valori restano, qual è il più piccolo, qual è il più grande e qual è la media. La media è la somma di tutti i valori divisa per quanti sono. Se questi numeri sembrano impossibili, nei dati c'è ancora qualcosa da pulire.", "After cleaning, you look at the first check numbers, the minimum statistics: how many values remain, which is the smallest, which is the largest and what the average is. The average is the sum of all the values divided by how many there are. If these numbers look impossible, there is still something to clean in the data."]
      ],
      code: "voti = [6, 7, 6, 8, 7]\nunici = []\nfor voto in voti:\n    if voto not in unici:\n        unici.append(voto)\nprint(unici)\nprint(len(unici))",
      sim: ["Simulazione didattica con numeri preparati: il secondo 6 e il secondo 7 sono già presenti in unici, quindi non vengono aggiunti. Restano tre valori diversi: 6, 7 e 8.", "Teaching simulation with prepared numbers: the second 6 and the second 7 are already present in unici, so they are not added. Three different values remain: 6, 7 and 8."],
      simCode: "ore = [2, 2, 5]\nunici = []\nfor o in ore:\n    if o not in unici:\n        unici.append(o)\nprint(unici)",
      practice: {
        q: ["Perché un duplicato è un problema quando impari dai dati?", "Why is a duplicate a problem when you learn from data?"],
        options: [
          ["Perché Python non sa leggerlo", "Because Python cannot read it"],
          ["Perché quell'esempio pesa il doppio, anche se non è più vero degli altri", "Because that example counts twice, even though it is no more true than the others"],
          ["Perché occupa spazio nella memoria e basta", "Because it only takes up space in memory"]
        ],
        correct: 1,
        why: ["Un esempio doppio viene contato due volte: sposta quello che impari senza aggiungere informazione nuova.", "A doubled example is counted twice: it shifts what you learn without adding new information."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "temperature = [20, 22, 20, 24]\nunici = []\nfor t in temperature:\n    if t not in unici:\n        unici.append(t)\nprint(len(unici))",
        options: [
          { t: ["4", "4"], right: false, why: ["4 è il numero di valori prima della pulizia. Il secondo 20 è un duplicato e viene scartato.", "4 is the number of values before cleaning. The second 20 is a duplicate and is discarded."] },
          { t: ["3", "3"], right: true, why: ["I valori diversi sono 20, 22 e 24: tre valori. Il secondo 20 non viene aggiunto.", "The different values are 20, 22 and 24: three values. The second 20 is not added."] },
          { t: ["86", "86"], right: false, why: ["86 è la somma delle temperature. Qui len conta quanti valori unici restano.", "86 is the sum of the temperatures. Here len counts how many unique values remain."] }
        ],
        hint: ["Segui il ciclo: un valore entra in unici solo se non c'è già.", "Follow the loop: a value enters unici only if it is not already there."]
      },
      compose: {
        q: ["Componi la riga che fa passare solo i valori non ancora presenti in unici.", "Build the line that lets through only values not yet present in unici."],
        pieces: ["if", "voto", "not in", "unici", ":", "in"],
        correct: ["if", "voto", "not in", "unici", ":"],
        why: ["not in chiede: questo valore non è ancora nella lista unici? Se è vero, il valore viene aggiunto una sola volta.", "not in asks: is this value not in the unici list yet? If true, the value is added only once."],
        solution: "if voto not in unici:"
      },
      write: {
        q: ["Scrivi il codice che salva ore = [3, 5, 3, 6, 5] e poi, con un ciclo for e un controllo if con in, costruisce unici senza duplicati. Alla fine mostra unici e mostra quanti valori restano con len. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that saves ore = [3, 5, 3, 6, 5] and then, with a for loop and an if check with in, builds unici with no duplicates. At the end show unici and show how many values remain with len. You can write it in any equivalent correct form."],
        hint: ["Parti da unici = []. Per ogni o in ore: se o not in unici, fai unici.append(o). Poi print(unici) e print(len(unici)).", "Start from unici = []. For each o in ore: if o not in unici, do unici.append(o). Then print(unici) and print(len(unici))."],
        solution: "ore = [3, 5, 3, 6, 5]\nunici = []\nfor o in ore:\n    if o not in unici:\n        unici.append(o)\nprint(unici)\nprint(len(unici))",
        examples: ["voti = [6, 6, 7]\nunici = []\nfor voto in voti:\n    if voto not in unici:\n        unici.append(voto)\nprint(unici)", "nomi = [\"Anna\", \"Anna\", \"Luca\"]\nunici = []\nfor nome in nomi:\n    if nome not in unici:\n        unici.append(nome)\nprint(len(unici))"],
        check: { env: { unici: [3, 5, 6] }, output: ["[3, 5, 6]", "3"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*\\bin\\b\\s+unici)(?=[\\s\\S]*len\\s*\\(\\s*unici\\s*\\))" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: la tabella righe contiene le temperature di cinque giorni: 20, None, 999, 22 e ancora 20. Scrivi il codice che salva righe come lista di dizionari con la colonna temperatura, poi con un ciclo for costruisce pulite tenendo solo le temperature presenti, non sopra 50 e senza duplicati. Poi calcola la media delle temperature pulite, salvala con il nome media e mostra pulite, quanti valori restano e la media.", "Mini-project: the table righe holds the temperatures of five days: 20, None, 999, 22 and 20 again. Write the code that saves righe as a list of dictionaries with the temperatura column, then with a for loop builds pulite keeping only the temperatures that are present, not over 50 and with no duplicates. Then compute the average of the clean temperatures, save it with the name media and show pulite, how many values remain and the average."],
    hint: ["Per ogni riga leggi riga[\"temperatura\"]. Il controllo è: t != None and t <= 50 and t not in pulite. La media è la somma divisa per len(pulite).", "For each row read riga[\"temperatura\"]. The check is: t != None and t <= 50 and t not in pulite. The average is the sum divided by len(pulite)."],
    solution: "righe = [{\"temperatura\": 20}, {\"temperatura\": None}, {\"temperatura\": 999}, {\"temperatura\": 22}, {\"temperatura\": 20}]\npulite = []\nfor riga in righe:\n    t = riga[\"temperatura\"]\n    if t != None and t <= 50 and t not in pulite:\n        pulite.append(t)\nsomma = 0\nfor t in pulite:\n    somma = somma + t\nmedia = somma / len(pulite)\nprint(pulite)\nprint(len(pulite))\nprint(media)",
    examples: ["voti = [6, None, 6, 8]\npuliti = []\nfor voto in voti:\n    if voto != None and voto not in puliti:\n        puliti.append(voto)\nprint(puliti)", "ore = [2, 4, 6]\nsomma = 0\nfor o in ore:\n    somma = somma + o\nprint(somma / len(ore))"],
    check: { env: { pulite: [20, 22], media: 21 }, output: ["[20, 22]", "2", "21"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*None)(?=[\\s\\S]*temperatura)(?=[\\s\\S]*media\\s*=)" }
  },
  test: [
    { type: "choice", q: ["In una tabella, che cos'è una colonna?", "In a table, what is a column?"], code: "tabella = [{\"giorno\": \"lunedi\", \"temperatura\": 20}]",
      options: [
        { t: ["Un tipo di informazione, per esempio la temperatura di ogni giorno", "A kind of information, for example each day's temperature"], right: true, why: ["La colonna è un tipo di informazione ripetuto in ogni riga, come la temperatura.", "The column is a kind of information repeated in each row, like the temperature."] },
        { t: ["Un esempio completo, per esempio un giorno intero", "A complete example, for example a whole day"], right: false, why: ["L'esempio completo è la riga, non la colonna.", "The complete example is the row, not the column."] },
        { t: ["Il numero di righe della tabella", "The number of rows in the table"], right: false, why: ["Il numero di righe lo dà len(tabella). La colonna è un tipo di informazione.", "The number of rows is given by len(tabella). The column is a kind of information."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva voti = [7, None, 99, 8] e poi, con un ciclo for e un controllo if, costruisce puliti con i voti presenti e non sopra 10. Alla fine mostra puliti.", "Write the code that saves voti = [7, None, 99, 8] and then, with a for loop and an if check, builds puliti with the grades that are present and not over 10. At the end show puliti."],
      solution: "voti = [7, None, 99, 8]\npuliti = []\nfor voto in voti:\n    if voto != None and voto <= 10:\n        puliti.append(voto)\nprint(puliti)",
      check: { env: { puliti: [7, 8] }, output: ["[7, 8]"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*None)(?=[\\s\\S]*\\bif\\b)" } },
    { type: "choice", q: ["Una temperatura registrata è 0 gradi. Che cosa fai nella pulizia?", "A recorded temperature is 0 degrees. What do you do when cleaning?"], code: "temperature = [0, 20, None]",
      options: [
        { t: ["La scarto, perché 0 significa dato mancante", "I discard it, because 0 means missing data"], right: false, why: ["Il dato mancante è None. Zero gradi è una misura vera.", "The missing data point is None. Zero degrees is a real measurement."] },
        { t: ["La tengo: 0 è una misura vera, il mancante è None", "I keep it: 0 is a real measurement, the missing one is None"], right: true, why: ["Zero è un valore registrato come gli altri. Solo None indica l'assenza di misura.", "Zero is a recorded value like the others. Only None marks the absence of a measurement."] },
        { t: ["La sostituisco con 999", "I replace it with 999"], right: false, why: ["999 è un valore impossibile: sostituirlo così renderebbe i dati più sporchi, non più puliti.", "999 is an impossible value: replacing it like that would make the data dirtier, not cleaner."] }
      ] },
    { type: "write", q: ["Scrivi il codice che salva nomi = [\"Anna\", \"Luca\", \"Anna\"] e poi, con un ciclo for e un controllo if con in, costruisce unici senza duplicati. Alla fine mostra unici.", "Write the code that saves nomi = [\"Anna\", \"Luca\", \"Anna\"] and then, with a for loop and an if check with in, builds unici with no duplicates. At the end show unici."],
      solution: "nomi = [\"Anna\", \"Luca\", \"Anna\"]\nunici = []\nfor nome in nomi:\n    if nome not in unici:\n        unici.append(nome)\nprint(unici)",
      check: { env: { unici: ["Anna", "Luca"] }, output: ["['Anna', 'Luca']"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*\\bin\\b\\s+unici)" } },
    { type: "choice", q: ["Le temperature pulite sono [20, 22], media 21. Se lasci dentro anche il 999, che cosa succede alla media?", "The clean temperatures are [20, 22], average 21. If you also leave the 999 in, what happens to the average?"], code: "temperature = [20, 22, 999]",
      options: [
        { t: ["Resta 21, perché la media ignora i valori grandi", "It stays 21, because the average ignores large values"], right: false, why: ["La media somma tutti i valori: un 999 la sposta moltissimo.", "The average adds all the values: a 999 shifts it a lot."] },
        { t: ["Sale a circa 347: un solo valore sbagliato rovina il risultato", "It rises to about 347: a single wrong value ruins the result"], right: true, why: ["(20 + 22 + 999) diviso 3 fa circa 347. Per questo si pulisce prima di calcolare.", "(20 + 22 + 999) divided by 3 is about 347. That is why you clean before computing."] },
        { t: ["Scende sotto zero", "It drops below zero"], right: false, why: ["Tutti i valori sono positivi, quindi la media non può scendere sotto zero: sale, e di molto.", "All the values are positive, so the average cannot drop below zero: it rises, and by a lot."] }
      ] }
  ]
},
{
  n: 202, seq: 16.5, level: 2,
  title: ["Algoritmi e modelli: scegliere come imparare", "Algorithms and models: choosing how to learn"],
  objective: ["Distinguere algoritmo e modello, e scegliere tra regola con soglia, media e albero di domande secondo il tipo di risposta e i dati disponibili.", "Tell an algorithm apart from a model, and choose between a threshold rule, an average and a tree of questions according to the kind of answer and the data available."],
  guide: [
    ["Un algoritmo è il procedimento, fatto di passaggi, con cui si impara dai dati.", "An algorithm is the procedure, made of steps, used to learn from data."],
    ["Un modello è il risultato: le regole o i numeri imparati dai dati, pronti per prevedere.", "A model is the result: the rules or numbers learned from data, ready to predict."],
    ["Per prevedere un'etichetta si usa una regola, per esempio con una soglia o con domande in fila.", "To predict a label you use a rule, for example with a threshold or with questions in a row."],
    ["Per prevedere un numero si può usare la media dei numeri passati. La scelta dipende dalla domanda.", "To predict a number you can use the average of past numbers. The choice depends on the question."]
  ],
  topics: [
    {
      name: ["Algoritmo e modello: procedimento e risultato", "Algorithm and model: procedure and result"],
      explain: [
        ["Un algoritmo è un procedimento fatto di passaggi ordinati. Nell'apprendimento automatico, l'algoritmo è il procedimento con cui si impara dai dati: per esempio, provare tante soglie e tenere quella che sbaglia meno sugli esempi.", "An algorithm is a procedure made of ordered steps. In machine learning, the algorithm is the procedure used to learn from data: for example, trying many thresholds and keeping the one that makes the fewest mistakes on the examples."],
        ["Un modello è il risultato di quel procedimento: le regole o i numeri imparati dai dati. Se l'algoritmo ha trovato che la soglia migliore è 5 ore, il modello è la regola: se le ore sono almeno 5, prevedi promosso, altrimenti bocciato.", "A model is the result of that procedure: the rules or numbers learned from data. If the algorithm found that the best threshold is 5 hours, the model is the rule: if the hours are at least 5, predict promosso, otherwise bocciato."],
        ["In Python il modello si scrive spesso come una funzione: riceve i dati di un nuovo esempio e restituisce la previsione con return. Le funzioni le hai già viste. La soglia imparata sta salvata nella memoria con un nome.", "In Python the model is often written as a function: it receives the data of a new example and gives back the prediction with return. You have already seen functions. The learned threshold is saved in memory with a name."]
      ],
      code: "soglia = 5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(6))\nprint(prevedi(3))",
      sim: ["Simulazione didattica con numeri preparati: la soglia imparata è 5. Con 6 ore la regola prevede promosso, con 3 ore prevede bocciato. Il modello è questa regola, non il procedimento che l'ha trovata.", "Teaching simulation with prepared numbers: the learned threshold is 5. With 6 hours the rule predicts promosso, with 3 hours it predicts bocciato. The model is this rule, not the procedure that found it."],
      simCode: "soglia = 30\ndef prevedi(temperatura):\n    if temperatura >= soglia:\n        return \"caldo\"\n    else:\n        return \"fresco\"\nprint(prevedi(32))",
      practice: {
        q: ["L'algoritmo ha provato tante soglie e ha scelto 5 ore. Che cos'è il modello?", "The algorithm tried many thresholds and chose 5 hours. What is the model?"],
        options: [
          ["Il procedimento per provare le soglie", "The procedure for trying the thresholds"],
          ["La regola imparata: almeno 5 ore, promosso; altrimenti bocciato", "The learned rule: at least 5 hours, promosso; otherwise bocciato"],
          ["La lista degli esempi passati", "The list of past examples"]
        ],
        correct: 1,
        why: ["Il modello è il risultato imparato dai dati: la regola con la soglia 5. Il procedimento per trovarla è l'algoritmo.", "The model is the result learned from data: the rule with threshold 5. The procedure for finding it is the algorithm."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "soglia = 10\ndef prevedi(punti):\n    if punti >= soglia:\n        return \"vinto\"\n    else:\n        return \"perso\"\nprint(prevedi(10))",
        options: [
          { t: ["perso", "perso"], right: false, why: ["La condizione è punti >= soglia, cioè almeno 10: con 10 punti è vera.", "The condition is punti >= soglia, that is at least 10: with 10 points it is true."] },
          { t: ["vinto", "vinto"], right: true, why: ["10 è uguale alla soglia e la condizione usa >=, quindi la previsione è vinto.", "10 is equal to the threshold and the condition uses >=, so the prediction is vinto."] },
          { t: ["10", "10"], right: false, why: ["La funzione restituisce un'etichetta, vinto o perso, non il numero di punti.", "The function gives back a label, vinto or perso, not the number of points."] }
        ],
        hint: ["Confronta i punti con la soglia: >= significa maggiore o uguale.", "Compare the points with the threshold: >= means greater than or equal to."]
      },
      compose: {
        q: ["Componi la riga di controllo del modello: le ore raggiungono la soglia?", "Build the model's check line: do the hours reach the threshold?"],
        pieces: ["if", "ore", ">=", "soglia", ":", "ore < soglia"],
        correct: ["if", "ore", ">=", "soglia", ":"],
        why: ["La regola imparata dice: se le ore sono almeno la soglia, prevedi promosso. Almeno si scrive >=.", "The learned rule says: if the hours are at least the threshold, predict promosso. At least is written >=."],
        solution: "if ore >= soglia:"
      },
      write: {
        q: ["Scrivi il codice del modello che prevede il tempo: salva soglia = 30, poi scrivi la funzione prevedi(temperatura) che restituisce \"caldo\" se la temperatura è almeno la soglia, altrimenti \"fresco\". Alla fine mostra prevedi(32) e prevedi(20). Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code of the model that predicts the weather: save soglia = 30, then write the function prevedi(temperatura) that gives back \"caldo\" if the temperature is at least the threshold, otherwise \"fresco\". At the end show prevedi(32) and prevedi(20). You can write it in any equivalent correct form."],
        hint: ["Dentro la funzione: if temperatura >= soglia: return \"caldo\", altrimenti return \"fresco\".", "Inside the function: if temperatura >= soglia: return \"caldo\", otherwise return \"fresco\"."],
        solution: "soglia = 30\ndef prevedi(temperatura):\n    if temperatura >= soglia:\n        return \"caldo\"\n    else:\n        return \"fresco\"\nprint(prevedi(32))\nprint(prevedi(20))",
        examples: ["soglia = 5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprint(prevedi(6))", "def saluta(nome):\n    return \"Ciao \" + nome\nprint(saluta(\"Anna\"))"],
        check: { env: { soglia: 30 }, output: ["caldo", "fresco"], contains: "(?=[\\s\\S]*def\\s+prevedi\\s*\\()(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*return)" }
      }
    },
    {
      name: ["Tre modi di imparare: soglia, media, albero", "Three ways to learn: threshold, average, tree"],
      explain: [
        ["La regola con soglia prevede un'etichetta guardando un solo numero: sopra la soglia una risposta, sotto l'altra. È semplice e si capisce subito, ma guarda una sola colonna dei dati.", "The threshold rule predicts a label by looking at a single number: above the threshold one answer, below it the other. It is simple and easy to understand, but it looks at only one column of the data."],
        ["Il modello della media prevede un numero: la media dei numeri passati. La media è la somma di tutti i valori divisa per quanti sono. Se i voti passati sono 6, 8 e 7, la previsione per il prossimo voto è 7. Qui il numero imparato dai dati è la media stessa.", "The average model predicts a number: the average of past numbers. The average is the sum of all the values divided by how many there are. If past grades are 6, 8 and 7, the prediction for the next grade is 7. Here the number learned from data is the average itself."],
        ["Un albero di domande, detto anche albero decisionale, prevede un'etichetta facendo domande in fila: prima una domanda, poi, secondo la risposta, un'altra domanda. Si chiama albero perché le risposte si dividono come rami, ma in Python sono solo controlli if uno dentro l'altro o in fila. L'albero può guardare più colonne, per esempio ore di studio e ripasso fatto.", "A tree of questions, also called a decision tree, predicts a label by asking questions in a row: first one question, then, depending on the answer, another question. It is called a tree because the answers split like branches, but in Python they are just if checks one inside another or in a row. The tree can look at more columns, for example study hours and whether revision was done."]
      ],
      code: "def prevedi(ore, ripassato):\n    if ore >= 5:\n        if ripassato == \"si\":\n            return \"promosso\"\n        else:\n            return \"forse\"\n    else:\n        return \"bocciato\"\nprint(prevedi(6, \"si\"))\nprint(prevedi(6, \"no\"))\nprint(prevedi(2, \"si\"))",
      sim: ["Simulazione didattica con numeri preparati: con 6 ore e ripasso fatto, l'albero risponde promosso. Con 6 ore senza ripasso risponde forse. Con 2 ore risponde bocciato subito, senza guardare il ripasso.", "Teaching simulation with prepared numbers: with 6 hours and revision done, the tree answers promosso. With 6 hours and no revision it answers forse. With 2 hours it answers bocciato right away, without looking at the revision."],
      simCode: "voti = [6, 8, 7]\nsomma = 0\nfor voto in voti:\n    somma = somma + voto\nprevisione = somma / len(voti)\nprint(previsione)",
      practice: {
        q: ["Devi prevedere il prossimo voto, cioè un numero. Quale modello è adatto?", "You must predict the next grade, that is a number. Which model fits?"],
        options: [
          ["La media dei voti passati", "The average of past grades"],
          ["Una soglia che risponde promosso o bocciato", "A threshold that answers promosso or bocciato"],
          ["Nessuno: un numero non si può prevedere", "None: a number cannot be predicted"]
        ],
        correct: 0,
        why: ["Per prevedere un numero serve un modello che restituisce un numero: la media dei voti passati. La soglia restituisce un'etichetta.", "To predict a number you need a model that gives back a number: the average of past grades. The threshold gives back a label."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def prevedi(ore, ripassato):\n    if ore >= 5:\n        if ripassato == \"si\":\n            return \"promosso\"\n        else:\n            return \"forse\"\n    else:\n        return \"bocciato\"\nprint(prevedi(7, \"no\"))",
        options: [
          { t: ["promosso", "promosso"], right: false, why: ["Le ore bastano, ma il ripasso non è stato fatto: la seconda domanda risponde forse.", "The hours are enough, but the revision was not done: the second question answers forse."] },
          { t: ["forse", "forse"], right: true, why: ["Prima domanda: 7 ore sono almeno 5, sì. Seconda domanda: ripasso fatto? No. Quindi forse.", "First question: are 7 hours at least 5? Yes. Second question: revision done? No. So forse."] },
          { t: ["bocciato", "bocciato"], right: false, why: ["Bocciato arriva solo quando le ore sono sotto 5. Qui le ore sono 7.", "Bocciato comes only when the hours are below 5. Here the hours are 7."] }
        ],
        hint: ["Segui le domande in fila: prima le ore, poi il ripasso.", "Follow the questions in a row: first the hours, then the revision."]
      },
      compose: {
        q: ["Componi la riga che calcola la previsione come media dei voti.", "Build the line that computes the prediction as the average of the grades."],
        pieces: ["previsione", "=", "somma", "/", "len(voti)", "somma + len(voti)"],
        correct: ["previsione", "=", "somma", "/", "len(voti)"],
        why: ["La media è la somma divisa per quanti valori ci sono: somma / len(voti).", "The average is the sum divided by how many values there are: somma / len(voti)."],
        solution: "previsione = somma / len(voti)"
      },
      write: {
        q: ["Scrivi il codice del modello della media: salva voti = [6, 8, 10], poi con un ciclo for calcola la somma, salva la media con il nome previsione e mostrala. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code of the average model: save voti = [6, 8, 10], then with a for loop compute the sum, save the average with the name previsione and show it. You can write it in any equivalent correct form."],
        hint: ["Parti da somma = 0 e aggiungi ogni voto. Poi previsione = somma / len(voti).", "Start from somma = 0 and add each grade. Then previsione = somma / len(voti)."],
        solution: "voti = [6, 8, 10]\nsomma = 0\nfor voto in voti:\n    somma = somma + voto\nprevisione = somma / len(voti)\nprint(previsione)",
        examples: ["ore = [2, 4, 6]\nsomma = 0\nfor o in ore:\n    somma = somma + o\nprint(somma / len(ore))", "temperature = [20, 22]\nprint((20 + 22) / 2)"],
        check: { env: { previsione: 8 }, output: ["8"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*len\\s*\\(\\s*voti\\s*\\))(?=[\\s\\S]*previsione\\s*=)" }
      }
    },
    {
      name: ["Scegliere il modello giusto", "Choosing the right model"],
      explain: [
        ["La prima domanda per scegliere è: che tipo di risposta serve? Se la risposta è un'etichetta, come promosso o bocciato, serve una regola: soglia o albero. Se la risposta è un numero, come il prossimo voto, serve un modello che restituisce un numero, come la media.", "The first question for choosing is: what kind of answer is needed? If the answer is a label, like promosso or bocciato, you need a rule: threshold or tree. If the answer is a number, like the next grade, you need a model that gives back a number, like the average."],
        ["La seconda domanda è: quante colonne utili hai? Se una sola colonna decide quasi tutto, la soglia basta ed è la più semplice da capire. Se contano più colonne insieme, per esempio ore e ripasso, l'albero può usarle tutte, ma con troppe domande rischia di imparare a memoria gli esempi invece della regola vera.", "The second question is: how many useful columns do you have? If a single column decides almost everything, the threshold is enough and is the simplest to understand. If several columns matter together, for example hours and revision, the tree can use them all, but with too many questions it risks memorizing the examples instead of the true rule."],
        ["Per confrontare due modelli si contano le previsioni giuste su esempi con etichetta già nota: ogni volta che la previsione è uguale all'etichetta, si aggiunge 1 al conteggio. Vince il modello che sbaglia meno, non quello più complicato.", "To compare two models you count the correct predictions on examples with a known label: each time the prediction equals the label, you add 1 to the count. The model that makes fewer mistakes wins, not the most complicated one."]
      ],
      code: "esempi = [{\"ore\": 6, \"etichetta\": \"promosso\"}, {\"ore\": 2, \"etichetta\": \"bocciato\"}, {\"ore\": 7, \"etichetta\": \"promosso\"}, {\"ore\": 4, \"etichetta\": \"promosso\"}]\nsoglia = 5\ngiuste = 0\nfor esempio in esempi:\n    if esempio[\"ore\"] >= soglia:\n        previsione = \"promosso\"\n    else:\n        previsione = \"bocciato\"\n    if previsione == esempio[\"etichetta\"]:\n        giuste = giuste + 1\nprint(giuste)",
      sim: ["Simulazione didattica con numeri preparati: la soglia 5 indovina i primi tre esempi, ma sbaglia il quarto, promosso con 4 ore. Le previsioni giuste sono 3 su 4.", "Teaching simulation with prepared numbers: threshold 5 gets the first three examples right, but misses the fourth, promosso with 4 hours. The correct predictions are 3 out of 4."],
      simCode: "esempi = [{\"ore\": 6, \"etichetta\": \"promosso\"}, {\"ore\": 2, \"etichetta\": \"bocciato\"}]\ngiuste = 0\nfor esempio in esempi:\n    if esempio[\"ore\"] >= 5:\n        previsione = \"promosso\"\n    else:\n        previsione = \"bocciato\"\n    if previsione == esempio[\"etichetta\"]:\n        giuste = giuste + 1\nprint(giuste)",
      practice: {
        q: ["Hai una sola colonna utile, le ore di studio, e devi prevedere promosso o bocciato. Quale modello scegli per primo?", "You have a single useful column, study hours, and must predict promosso or bocciato. Which model do you choose first?"],
        options: [
          ["La media delle ore", "The average of the hours"],
          ["La regola con soglia sulle ore", "The threshold rule on the hours"],
          ["Un albero con dieci domande su colonne che non hai", "A tree with ten questions on columns you do not have"]
        ],
        correct: 1,
        why: ["La risposta è un'etichetta e una sola colonna decide: la soglia è il modello più semplice che può funzionare. La media restituirebbe un numero, non un'etichetta.", "The answer is a label and a single column decides: the threshold is the simplest model that can work. The average would give back a number, not a label."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "esempi = [{\"ore\": 6, \"etichetta\": \"promosso\"}, {\"ore\": 6, \"etichetta\": \"bocciato\"}, {\"ore\": 1, \"etichetta\": \"bocciato\"}]\ngiuste = 0\nfor esempio in esempi:\n    if esempio[\"ore\"] >= 5:\n        previsione = \"promosso\"\n    else:\n        previsione = \"bocciato\"\n    if previsione == esempio[\"etichetta\"]:\n        giuste = giuste + 1\nprint(giuste)",
        options: [
          { t: ["3", "3"], right: false, why: ["Il secondo esempio ha 6 ore ma etichetta bocciato: la soglia prevede promosso e sbaglia.", "The second example has 6 hours but label bocciato: the threshold predicts promosso and is wrong."] },
          { t: ["2", "2"], right: true, why: ["La soglia indovina il primo e il terzo esempio, sbaglia il secondo: 2 previsioni giuste.", "The threshold gets the first and third examples right, misses the second: 2 correct predictions."] },
          { t: ["1", "1"], right: false, why: ["Solo un esempio viene sbagliato, quindi le giuste sono 2, non 1.", "Only one example is missed, so the correct ones are 2, not 1."] }
        ],
        hint: ["Applica la soglia 5 a ogni esempio e confronta la previsione con l'etichetta.", "Apply threshold 5 to each example and compare the prediction with the label."]
      },
      compose: {
        q: ["Componi la riga che controlla se la previsione è uguale all'etichetta dell'esempio.", "Build the line that checks whether the prediction equals the example's label."],
        pieces: ["if", "previsione", "==", "esempio[\"etichetta\"]", ":", "previsione = esempio"],
        correct: ["if", "previsione", "==", "esempio[\"etichetta\"]", ":"],
        why: ["Per confrontare due valori si usa ==. Con un solo = salveresti un valore invece di confrontare.", "To compare two values you use ==. With a single = you would save a value instead of comparing."],
        solution: "if previsione == esempio[\"etichetta\"]:"
      },
      write: {
        q: ["Scrivi il codice che salva esempi con tre righe: {\"ore\": 8, \"etichetta\": \"promosso\"}, {\"ore\": 3, \"etichetta\": \"bocciato\"} e {\"ore\": 4, \"etichetta\": \"promosso\"}. Poi con soglia = 5 e un ciclo for conta in giuste le previsioni uguali all'etichetta e mostra giuste. Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that saves esempi with three rows: {\"ore\": 8, \"etichetta\": \"promosso\"}, {\"ore\": 3, \"etichetta\": \"bocciato\"} and {\"ore\": 4, \"etichetta\": \"promosso\"}. Then with soglia = 5 and a for loop count in giuste the predictions equal to the label and show giuste. You can write it in any equivalent correct form."],
        hint: ["Per ogni esempio: se ore >= soglia la previsione è promosso, altrimenti bocciato. Se previsione == etichetta, giuste = giuste + 1.", "For each example: if ore >= soglia the prediction is promosso, otherwise bocciato. If previsione == etichetta, giuste = giuste + 1."],
        solution: "esempi = [{\"ore\": 8, \"etichetta\": \"promosso\"}, {\"ore\": 3, \"etichetta\": \"bocciato\"}, {\"ore\": 4, \"etichetta\": \"promosso\"}]\nsoglia = 5\ngiuste = 0\nfor esempio in esempi:\n    if esempio[\"ore\"] >= soglia:\n        previsione = \"promosso\"\n    else:\n        previsione = \"bocciato\"\n    if previsione == esempio[\"etichetta\"]:\n        giuste = giuste + 1\nprint(giuste)",
        examples: ["esempi = [{\"ore\": 6, \"etichetta\": \"promosso\"}]\ngiuste = 0\nfor esempio in esempi:\n    if esempio[\"ore\"] >= 5:\n        previsione = \"promosso\"\n    else:\n        previsione = \"bocciato\"\n    if previsione == esempio[\"etichetta\"]:\n        giuste = giuste + 1\nprint(giuste)", "voti = [6, 8]\nconta = 0\nfor voto in voti:\n    if voto >= 6:\n        conta = conta + 1\nprint(conta)"],
        check: { env: { giuste: 2 }, output: ["2"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*etichetta)(?=[\\s\\S]*giuste\\s*=\\s*giuste\\s*\\+\\s*1)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: due domande, due modelli. Prima domanda, un numero: i voti passati sono [6, 7, 8]; con un ciclo for calcola la media e salvala con il nome previsione_voto. Seconda domanda, un'etichetta: scrivi la funzione prevedi(ore) con soglia 5 che restituisce \"promosso\" o \"bocciato\", e salva in previsione il risultato di prevedi(6). Alla fine mostra previsione_voto e previsione.", "Mini-project: two questions, two models. First question, a number: past grades are [6, 7, 8]; with a for loop compute the average and save it with the name previsione_voto. Second question, a label: write the function prevedi(ore) with threshold 5 that gives back \"promosso\" or \"bocciato\", and save in previsione the result of prevedi(6). At the end show previsione_voto and previsione."],
    hint: ["Per il numero usa la media: somma divisa per len. Per l'etichetta usa la soglia dentro la funzione, con if e return.", "For the number use the average: sum divided by len. For the label use the threshold inside the function, with if and return."],
    solution: "voti = [6, 7, 8]\nsomma = 0\nfor voto in voti:\n    somma = somma + voto\nprevisione_voto = somma / len(voti)\nsoglia = 5\ndef prevedi(ore):\n    if ore >= soglia:\n        return \"promosso\"\n    else:\n        return \"bocciato\"\nprevisione = prevedi(6)\nprint(previsione_voto)\nprint(previsione)",
    examples: ["ore = [2, 4, 6]\nsomma = 0\nfor o in ore:\n    somma = somma + o\nprint(somma / len(ore))", "def prevedi(temperatura):\n    if temperatura >= 30:\n        return \"caldo\"\n    else:\n        return \"fresco\"\nprint(prevedi(32))"],
    check: { env: { previsione_voto: 7, previsione: "promosso" }, output: ["7", "promosso"], contains: "(?=[\\s\\S]*\\bfor\\b)(?=[\\s\\S]*def\\s+prevedi\\s*\\()(?=[\\s\\S]*return)" }
  },
  test: [
    { type: "choice", q: ["Qual è la differenza tra algoritmo e modello?", "What is the difference between an algorithm and a model?"], code: "soglia = 5",
      options: [
        { t: ["L'algoritmo è il procedimento per imparare, il modello è la regola imparata", "The algorithm is the procedure for learning, the model is the learned rule"], right: true, why: ["L'algoritmo è il procedimento, per esempio provare le soglie. Il modello è il risultato: la regola con la soglia scelta.", "The algorithm is the procedure, for example trying thresholds. The model is the result: the rule with the chosen threshold."] },
        { t: ["Sono la stessa cosa con due nomi", "They are the same thing with two names"], right: false, why: ["No: uno è il procedimento, l'altro è il risultato imparato dai dati.", "No: one is the procedure, the other is the result learned from data."] },
        { t: ["L'algoritmo è la regola imparata, il modello è il procedimento", "The algorithm is the learned rule, the model is the procedure"], right: false, why: ["È il contrario: algoritmo uguale procedimento, modello uguale regola imparata.", "It is the opposite: algorithm equals procedure, model equals learned rule."] }
      ] },
    { type: "write", q: ["Scrivi la funzione prevedi(ore, ripassato) dell'albero: se le ore sono almeno 5 e il ripasso è \"si\" restituisce \"promosso\"; se le ore sono almeno 5 senza ripasso restituisce \"forse\"; altrimenti restituisce \"bocciato\". Poi mostra prevedi(6, \"si\") e prevedi(3, \"si\").", "Write the tree function prevedi(ore, ripassato): if the hours are at least 5 and revision is \"si\" it gives back \"promosso\"; if the hours are at least 5 without revision it gives back \"forse\"; otherwise it gives back \"bocciato\". Then show prevedi(6, \"si\") and prevedi(3, \"si\")."],
      solution: "def prevedi(ore, ripassato):\n    if ore >= 5:\n        if ripassato == \"si\":\n            return \"promosso\"\n        else:\n            return \"forse\"\n    else:\n        return \"bocciato\"\nprint(prevedi(6, \"si\"))\nprint(prevedi(3, \"si\"))",
      check: { env: {}, output: ["promosso", "bocciato"], contains: "(?=[\\s\\S]*def\\s+prevedi\\s*\\()(?=[\\s\\S]*ripassato)(?=[\\s\\S]*return)" } },
    { type: "choice", q: ["Devi prevedere quanti gradi ci saranno domani, cioè un numero. Quale modello è adatto per primo?", "You must predict how many degrees there will be tomorrow, that is a number. Which model fits first?"], code: "temperature = [20, 22, 24]",
      options: [
        { t: ["Una soglia che risponde caldo o fresco", "A threshold that answers caldo or fresco"], right: false, why: ["La soglia restituisce un'etichetta. Qui serve un numero di gradi.", "The threshold gives back a label. Here a number of degrees is needed."] },
        { t: ["La media delle temperature passate", "The average of past temperatures"], right: true, why: ["La media restituisce un numero: (20 + 22 + 24) diviso 3 fa 22 gradi previsti.", "The average gives back a number: (20 + 22 + 24) divided by 3 makes 22 predicted degrees."] },
        { t: ["Nessun modello può prevedere un numero", "No model can predict a number"], right: false, why: ["Prevedere un numero è possibile: la media dei valori passati è il modello più semplice.", "Predicting a number is possible: the average of past values is the simplest model."] }
      ] },
    { type: "write", q: ["Scrivi il codice del modello con soglia: salva soglia = 18, poi scrivi la funzione prevedi(punti) che restituisce \"vinto\" se i punti sono almeno la soglia, altrimenti \"perso\". Alla fine mostra prevedi(20) e prevedi(10).", "Write the code of the threshold model: save soglia = 18, then write the function prevedi(punti) that gives back \"vinto\" if the points are at least the threshold, otherwise \"perso\". At the end show prevedi(20) and prevedi(10)."],
      solution: "soglia = 18\ndef prevedi(punti):\n    if punti >= soglia:\n        return \"vinto\"\n    else:\n        return \"perso\"\nprint(prevedi(20))\nprint(prevedi(10))",
      check: { env: { soglia: 18 }, output: ["vinto", "perso"], contains: "(?=[\\s\\S]*def\\s+prevedi\\s*\\()(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*return)" } },
    { type: "choice", q: ["Contano insieme ore di studio e ripasso fatto, e devi prevedere promosso o bocciato. Quale modello può usare entrambe le colonne?", "Study hours and revision done matter together, and you must predict promosso or bocciato. Which model can use both columns?"], code: "esempio = {\"ore\": 6, \"ripassato\": \"si\", \"etichetta\": \"promosso\"}",
      options: [
        { t: ["L'albero di domande: prima le ore, poi il ripasso", "The tree of questions: first the hours, then the revision"], right: true, why: ["L'albero fa domande in fila e può guardare più colonne, una dopo l'altra.", "The tree asks questions in a row and can look at several columns, one after another."] },
        { t: ["La media delle ore", "The average of the hours"], right: false, why: ["La media restituisce un numero e guarda una sola colonna: non prevede l'etichetta.", "The average gives back a number and looks at a single column: it does not predict the label."] },
        { t: ["La soglia sulle sole ore guarda già anche il ripasso", "The threshold on hours alone already looks at the revision too"], right: false, why: ["La soglia guarda un solo numero: il ripasso resta fuori dalla regola.", "The threshold looks at a single number: the revision stays out of the rule."] }
      ] }
  ]
}
];
