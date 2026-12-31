// Livello 4: LLM e prompt. Ogni testo visibile e' una coppia [italiano, inglese].
// Il codice Python resta uguale nelle due lingue. Le simulazioni sono didattiche:
// nessun modello vero, nessuna API, nessuna chiave.
var LESSON_DEFS_L4 = [
{
  n: 26,
  level: 4,
  title: ["Cos'è un LLM", "What an LLM is"],
  objective: ["Capire che un LLM prevede il pezzo di testo successivo, usando le probabilità.", "Understand that an LLM predicts the next piece of text, using probabilities."],
  guide: [
    ["LLM significa modello linguistico grande: un programma che lavora con il testo.", "LLM means large language model: a program that works with text."],
    ["A ogni passo prevede il pezzo di testo che viene dopo.", "At each step it predicts the piece of text that comes next."],
    ["Ogni pezzo possibile ha una probabilità: più è alta, più è probabile.", "Every possible piece has a probability: the higher it is, the more likely it is."],
    ["Prevedere parole probabili non è la stessa cosa che sapere la verità.", "Predicting likely words is not the same as knowing the truth."]
  ],
  topics: [
    {
      name: ["Prevede la parola dopo", "It predicts the next word"],
      explain: [
        ["Immagina la frase incompleta: «Il gatto dorme sul...». Un LLM guarda il testo scritto finora e si chiede: che cosa viene dopo?", "Imagine the unfinished sentence: “The cat sleeps on the...”. An LLM looks at the text written so far and asks itself: what comes next?"],
        ["Non c'è una sola continuazione possibile. «tetto» è possibile, «divano» è possibile, «mare» è molto meno probabile.", "There is not just one possible continuation. “roof” is possible, “sofa” is possible, “sea” is much less likely."],
        ["Il modello assegna una probabilità a ogni continuazione, ne sceglie una, la aggiunge al testo e ricomincia. Così, pezzo dopo pezzo, nasce la risposta.", "The model gives a probability to each continuation, chooses one, adds it to the text and starts again. This is how the answer is built, piece after piece."]
      ],
      code: "# Simulazione didattica: numeri inventati da noi, non un LLM vero\nprobabilita = {\"tetto\": 0.5, \"divano\": 0.3, \"mare\": 0.2}\nprint(probabilita[\"tetto\"])\nprint(probabilita[\"mare\"])",
      sim: ["Questa è una simulazione didattica con numeri inventati da noi. Il dizionario probabilita dice: dopo «Il gatto dorme sul», «tetto» ha probabilità 0.5 e «mare» solo 0.2. Un LLM vero fa un calcolo simile, ma con moltissime possibilità.", "This is a teaching simulation with numbers invented by us. The probabilita dictionary says: after “The cat sleeps on the”, “roof” has probability 0.5 and “sea” only 0.2. A real LLM does a similar calculation, but with very many possibilities."],
      simCode: "probabilita = {\"tetto\": 0.5, \"mare\": 0.2}\nprint(probabilita[\"tetto\"])",
      practice: {
        q: ["Che cosa fa un LLM a ogni passo mentre scrive una risposta?", "What does an LLM do at each step while writing an answer?"],
        options: [["Cerca la frase già pronta in un archivio", "It looks for a ready-made sentence in an archive"], ["Prevede il pezzo di testo successivo", "It predicts the next piece of text"], ["Chiede la risposta a una persona", "It asks a person for the answer"]],
        correct: 1,
        why: ["Un LLM prevede il pezzo successivo, lo aggiunge e ricomincia, fino alla fine della risposta.", "An LLM predicts the next piece, adds it and starts again, until the end of the answer."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "probabilita = {\"tetto\": 0.5, \"divano\": 0.3, \"mare\": 0.2}\nprint(probabilita[\"divano\"])",
        options: [
          { t: ["0.3", "0.3"], right: true, why: ["Nel dizionario, alla chiave \"divano\" è collegato il valore 0.3.", "In the dictionary, the key \"divano\" is linked to the value 0.3."] },
          { t: ["0.5", "0.5"], right: false, why: ["0.5 è la probabilità di \"tetto\". Qui chiediamo quella di \"divano\": 0.3.", "0.5 is the probability of \"tetto\". Here we ask for \"divano\": 0.3."] },
          { t: ["divano", "divano"], right: false, why: ["probabilita[\"divano\"] dà il valore collegato alla chiave, cioè 0.3, non la chiave stessa.", "probabilita[\"divano\"] gives the value linked to the key, that is 0.3, not the key itself."] }
        ],
        hint: ["Cerca la chiave \"divano\" nel dizionario e guarda il suo valore.", "Look for the key \"divano\" in the dictionary and check its value."]
      },
      compose: {
        q: ["Componi la riga che crea il dizionario probabilita con la chiave \"tetto\" e il valore 0.5.", "Build the line that creates the probabilita dictionary with the key \"tetto\" and the value 0.5."],
        pieces: ["probabilita", "=", "{", "\"tetto\"", ":", "0.5", "}", "["],
        correct: ["probabilita", "=", "{", "\"tetto\"", ":", "0.5", "}"],
        why: ["Un dizionario si scrive con le parentesi graffe: chiave, due punti, valore.", "A dictionary is written with curly braces: key, colon, value."],
        solution: "probabilita = {\"tetto\": 0.5}"
      },
      write: {
        q: ["Scrivi il codice che crea il dizionario probabilita con \"sole\": 0.7 e \"pioggia\": 0.3, poi mostra la probabilità di \"sole\". Puoi scriverlo in qualsiasi forma corretta equivalente.", "Write the code that creates the probabilita dictionary with \"sole\": 0.7 and \"pioggia\": 0.3, then shows the probability of \"sole\". You can write it in any equivalent correct form."],
        hint: ["Prima la riga con il dizionario tra parentesi graffe. Poi print con probabilita[\"sole\"] tra parentesi.", "First the line with the dictionary in curly braces. Then print with probabilita[\"sole\"] in parentheses."],
        solution: "probabilita = {\"sole\": 0.7, \"pioggia\": 0.3}\nprint(probabilita[\"sole\"])",
        examples: ["probabilita = {\"tetto\": 0.5, \"mare\": 0.2}\nprint(probabilita[\"mare\"])", "voti = {\"matematica\": 8}\nprint(voti[\"matematica\"])"],
        check: { output: ["0.7"], contains: "probabilita\\s*(=|\\[)" }
      }
    },
    {
      name: ["La probabilità, in modo semplice", "Probability, in a simple way"],
      explain: [
        ["La probabilità è un numero da 0 a 1. Zero significa impossibile, 1 significa sicuro. In mezzo ci sono tutte le possibilità.", "Probability is a number from 0 to 1. Zero means impossible, 1 means certain. In between there are all the possibilities."],
        ["0.8 è una probabilità alta: succede spesso, ma non sempre. 0.2 è bassa: succede raramente, ma può succedere.", "0.8 is a high probability: it happens often, but not always. 0.2 is low: it happens rarely, but it can happen."],
        ["Per questo un LLM può dare risposte diverse alla stessa domanda: a volte viene scelto un pezzo meno probabile.", "This is why an LLM can give different answers to the same question: sometimes a less likely piece is chosen."]
      ],
      code: "p_sole = 0.8\np_pioggia = 0.2\nif p_sole > p_pioggia:\n    print(\"Il sole è più probabile\")\nelse:\n    print(\"La pioggia è più probabile\")",
      sim: ["Guarda: p_sole vale 0.8 e p_pioggia vale 0.2. La condizione p_sole > p_pioggia è vera, quindi Python mostra la prima frase.", "Watch: p_sole is 0.8 and p_pioggia is 0.2. The condition p_sole > p_pioggia is true, so Python shows the first sentence."],
      simCode: "p_sole = 0.8\nif p_sole > 0.5:\n    print(\"Probabile\")",
      practice: {
        q: ["Una continuazione ha probabilità 0.9 e un'altra 0.1. Che cosa significa?", "One continuation has probability 0.9 and another 0.1. What does that mean?"],
        options: [["La prima è più probabile, ma non sicura", "The first is more likely, but not certain"], ["La prima succede di sicuro", "The first will happen for sure"], ["La seconda non succede mai", "The second never happens"]],
        correct: 0,
        why: ["0.9 è alto ma non è 1: è molto probabile, non sicuro. E 0.1 non è 0: è raro, non impossibile.", "0.9 is high but it is not 1: it is very likely, not certain. And 0.1 is not 0: it is rare, not impossible."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "p_sole = 0.3\nif p_sole > 0.5:\n    print(\"Probabile\")\nelse:\n    print(\"Poco probabile\")",
        options: [
          { t: ["Probabile", "Probabile"], right: false, why: ["p_sole vale 0.3, che non è maggiore di 0.5. La condizione è falsa.", "p_sole is 0.3, which is not greater than 0.5. The condition is false."] },
          { t: ["Poco probabile", "Poco probabile"], right: true, why: ["0.3 non è maggiore di 0.5, quindi Python esegue il ramo else.", "0.3 is not greater than 0.5, so Python runs the else branch."] },
          { t: ["0.3", "0.3"], right: false, why: ["Nessuna riga mostra p_sole: le print mostrano solo le due frasi.", "No line shows p_sole: the prints only show the two sentences."] }
        ],
        hint: ["Confronta 0.3 con 0.5: quale è più grande?", "Compare 0.3 with 0.5: which one is bigger?"]
      },
      compose: {
        q: ["Componi la riga che controlla se p_sole è maggiore di 0.5.", "Build the line that checks whether p_sole is greater than 0.5."],
        pieces: ["if", "p_sole", ">", "0.5", ":", "<"],
        correct: ["if", "p_sole", ">", "0.5", ":"],
        why: ["La riga if finisce con i due punti, e > significa maggiore di.", "The if line ends with a colon, and > means greater than."],
        solution: "if p_sole > 0.5:"
      },
      write: {
        q: ["Scrivi il codice che salva p_sole = 0.8, poi con if e else mostra \"Probabile\" se p_sole è maggiore di 0.5, altrimenti mostra \"Poco probabile\".", "Write the code that saves p_sole = 0.8, then with if and else shows \"Probabile\" if p_sole is greater than 0.5, otherwise shows \"Poco probabile\"."],
        hint: ["Tre parti: la riga con p_sole, la riga if con i due punti, la riga else con i due punti. Le print vanno rientrate.", "Three parts: the line with p_sole, the if line with a colon, the else line with a colon. The prints are indented."],
        solution: "p_sole = 0.8\nif p_sole > 0.5:\n    print(\"Probabile\")\nelse:\n    print(\"Poco probabile\")",
        examples: ["p_pioggia = 0.2\nif p_pioggia > 0.5:\n    print(\"Probabile\")\nelse:\n    print(\"Poco probabile\")", "voto = 7\nif voto >= 6:\n    print(\"Promosso\")\nelse:\n    print(\"Da riprovare\")"],
        check: { env: { p_sole: 0.8 }, output: ["Probabile"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)" }
      }
    },
    {
      name: ["Come impara, e che cosa non è", "How it learns, and what it is not"],
      explain: [
        ["Prima di essere usato, un LLM viene addestrato: legge moltissimi testi e regola i suoi numeri interni, cioè i valori che guidano le previsioni, per prevedere meglio il pezzo successivo.", "Before being used, an LLM is trained: it reads a huge amount of text and adjusts its internal numbers, that is, the values that guide its predictions, to predict the next piece better."],
        ["Non ha esperienze e non ricorda come una persona. Ha imparato regolarità nei testi: per esempio, dopo «Buongiorno, come» spesso viene «stai?».", "It has no experiences and does not remember like a person. It has learned patterns in texts: for example, after “Good morning, how” often comes “are you?”."],
        ["Soprattutto: prevede testo probabile, non controlla se è vero. Una frase può suonare bene ed essere falsa. Ne riparliamo nella lezione sulle allucinazioni.", "Most importantly: it predicts likely text, it does not check whether it is true. A sentence can sound good and be false. We will talk about this again in the lesson on hallucinations."]
      ],
      code: "# Simulazione didattica: una regola semplice scritta da noi\ndef completa(frase):\n    if frase.endswith(\"sul\"):\n        return frase + \" tetto\"\n    return frase + \" ...\"\nprint(completa(\"Il gatto dorme sul\"))",
      sim: ["Questa è una simulazione didattica: la funzione completa segue una regola fissa scritta da noi. Se la frase finisce con «sul», aggiunge « tetto». Un LLM vero non ha regole fisse così: usa le probabilità imparate dai testi.", "This is a teaching simulation: the completa function follows a fixed rule written by us. If the sentence ends with “sul”, it adds “ tetto”. A real LLM does not have fixed rules like this: it uses the probabilities learned from texts."],
      simCode: "def completa(frase):\n    return frase + \" tetto\"\nprint(completa(\"Il gatto dorme sul\"))",
      practice: {
        q: ["Come impara un LLM a prevedere il testo?", "How does an LLM learn to predict text?"],
        options: [["Vivendo esperienze come una persona", "By living experiences like a person"], ["Leggendo moltissimi testi durante l'addestramento", "By reading a huge amount of text during training"], ["Memorizzando una risposta per ogni domanda", "By memorising one answer for every question"]],
        correct: 1,
        why: ["Durante l'addestramento legge moltissimi testi e impara quali pezzi di testo seguono di solito gli altri.", "During training it reads a huge amount of text and learns which pieces of text usually follow others."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def completa(frase):\n    if frase.endswith(\"sul\"):\n        return frase + \" tetto\"\n    return frase + \" ...\"\nprint(completa(\"Il cane corre\"))",
        options: [
          { t: ["Il cane corre tetto", "Il cane corre tetto"], right: false, why: ["« tetto» viene aggiunto solo se la frase finisce con \"sul\". Questa finisce con \"corre\".", "“ tetto” is added only if the sentence ends with \"sul\". This one ends with \"corre\"."] },
          { t: ["Il cane corre ...", "Il cane corre ..."], right: true, why: ["La frase non finisce con \"sul\", quindi la funzione restituisce la frase più \" ...\".", "The sentence does not end with \"sul\", so the function returns the sentence plus \" ...\"."] },
          { t: ["Il cane corre", "Il cane corre"], right: false, why: ["La funzione aggiunge sempre qualcosa: o \" tetto\" o \" ...\".", "The function always adds something: either \" tetto\" or \" ...\"."] }
        ],
        hint: ["La frase finisce con la parola \"sul\"? Controlla l'ultima parola.", "Does the sentence end with the word \"sul\"? Check the last word."]
      },
      compose: {
        q: ["Componi la riga che restituisce la frase con \" tetto\" aggiunto alla fine.", "Build the line that returns the sentence with \" tetto\" added at the end."],
        pieces: ["return", "frase", "+", "\" tetto\"", "-"],
        correct: ["return", "frase", "+", "\" tetto\""],
        why: ["Il segno + tra due testi li unisce. Lo spazio prima di tetto è dentro il testo.", "The + sign between two texts joins them. The space before tetto is inside the text."],
        solution: "return frase + \" tetto\""
      },
      write: {
        q: ["Scrivi una funzione completa(frase) che restituisce frase + \" tetto\" se la frase finisce con \"sul\", altrimenti restituisce frase + \" ...\". Poi mostra completa(\"Il gatto dorme sul\"). È una simulazione didattica con una regola semplice.", "Write a function completa(frase) that returns frase + \" tetto\" if the sentence ends with \"sul\", otherwise returns frase + \" ...\". Then show completa(\"Il gatto dorme sul\"). It is a teaching simulation with a simple rule."],
        hint: ["Dentro la funzione: una riga if con endswith(\"sul\"), un return rientrato, poi il secondo return.", "Inside the function: an if line with endswith(\"sul\"), an indented return, then the second return."],
        solution: "def completa(frase):\n    if frase.endswith(\"sul\"):\n        return frase + \" tetto\"\n    return frase + \" ...\"\nprint(completa(\"Il gatto dorme sul\"))",
        examples: ["def completa(frase):\n    return frase + \" domani\"\nprint(completa(\"Ci vediamo\"))", "def saluta(nome):\n    return \"Ciao \" + nome\nprint(saluta(\"Luca\"))"],
        check: { output: ["Il gatto dorme sul tetto"], contains: "(?=[\\s\\S]*\\bdef\\s+completa\\s*\\()(?=[\\s\\S]*\\breturn\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: crea il dizionario probabilita con \"tetto\": 0.6 e \"mare\": 0.4. Poi con if e else mostra la parola più probabile: se probabilita[\"tetto\"] è maggiore di probabilita[\"mare\"] mostra \"tetto\", altrimenti mostra \"mare\".", "Mini-project: create the probabilita dictionary with \"tetto\": 0.6 and \"mare\": 0.4. Then with if and else show the most likely word: if probabilita[\"tetto\"] is greater than probabilita[\"mare\"] show \"tetto\", otherwise show \"mare\"."],
    hint: ["Prima il dizionario. Poi la condizione confronta i due valori presi dal dizionario con le chiavi tra parentesi quadre.", "First the dictionary. Then the condition compares the two values taken from the dictionary with the keys in square brackets."],
    solution: "probabilita = {\"tetto\": 0.6, \"mare\": 0.4}\nif probabilita[\"tetto\"] > probabilita[\"mare\"]:\n    print(\"tetto\")\nelse:\n    print(\"mare\")",
    examples: ["probabilita = {\"sole\": 0.3, \"pioggia\": 0.7}\nif probabilita[\"sole\"] > probabilita[\"pioggia\"]:\n    print(\"sole\")\nelse:\n    print(\"pioggia\")", "voti = {\"storia\": 7, \"arte\": 9}\nprint(voti[\"arte\"])"],
    check: { output: ["tetto"], contains: "(?=[\\s\\S]*probabilita\\s*\\[)(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa fa un LLM mentre scrive una risposta?", "What does an LLM do while writing an answer?"],
      code: "frase = \"Il gatto dorme sul\"\nprint(frase)",
      options: [
        { t: ["Prevede un pezzo alla volta, scegliendo tra continuazioni con probabilità diverse", "It predicts one piece at a time, choosing among continuations with different probabilities"], right: true, why: ["Un LLM prevede il pezzo successivo usando le probabilità, lo aggiunge e ricomincia.", "An LLM predicts the next piece using probabilities, adds it and starts again."] },
        { t: ["Copia la risposta da un archivio di frasi pronte", "It copies the answer from an archive of ready-made sentences"], right: false, why: ["Non copia frasi pronte: costruisce la risposta pezzo dopo pezzo.", "It does not copy ready-made sentences: it builds the answer piece after piece."] },
        { t: ["Controlla prima se la risposta è vera, poi la scrive", "It first checks whether the answer is true, then writes it"], right: false, why: ["Prevede testo probabile, non controlla i fatti prima di scrivere.", "It predicts likely text, it does not check facts before writing."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea il dizionario probabilita con \"divano\": 0.4 e \"tetto\": 0.6, poi mostra la probabilità di \"tetto\".", "Write the code that creates the probabilita dictionary with \"divano\": 0.4 and \"tetto\": 0.6, then shows the probability of \"tetto\"."],
      solution: "probabilita = {\"divano\": 0.4, \"tetto\": 0.6}\nprint(probabilita[\"tetto\"])",
      check: { output: ["0.6"], contains: "probabilita\\s*(=|\\[)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "p = 0.9\nif p > 0.5:\n    print(\"Molto probabile\")\nelse:\n    print(\"Poco probabile\")",
      options: [
        { t: ["Poco probabile", "Poco probabile"], right: false, why: ["0.9 è maggiore di 0.5, quindi la condizione è vera e parte il primo ramo.", "0.9 is greater than 0.5, so the condition is true and the first branch runs."] },
        { t: ["Molto probabile", "Molto probabile"], right: true, why: ["p vale 0.9, che è maggiore di 0.5: Python mostra la prima frase.", "p is 0.9, which is greater than 0.5: Python shows the first sentence."] },
        { t: ["0.9", "0.9"], right: false, why: ["Nessuna print mostra p: mostrano solo le due frasi.", "No print shows p: they only show the two sentences."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva p_mare = 0.2, poi con if e else mostra \"Probabile\" se p_mare è maggiore di 0.5, altrimenti mostra \"Poco probabile\".", "Write the code that saves p_mare = 0.2, then with if and else shows \"Probabile\" if p_mare is greater than 0.5, otherwise shows \"Poco probabile\"."],
      solution: "p_mare = 0.2\nif p_mare > 0.5:\n    print(\"Probabile\")\nelse:\n    print(\"Poco probabile\")",
      check: { env: { p_mare: 0.2 }, output: ["Poco probabile"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)" }
    },
    {
      type: "choice",
      q: ["Una risposta di un LLM suona molto sicura. Che cosa puoi concludere?", "An LLM answer sounds very confident. What can you conclude?"],
      code: "risposta = \"La capitale è Parigi\"\nprint(risposta)",
      options: [
        { t: ["È vera di sicuro, perché suona sicura", "It is certainly true, because it sounds confident"], right: false, why: ["Il tono sicuro viene dai testi imparati, non da un controllo dei fatti.", "The confident tone comes from the texts it learned from, not from checking facts."] },
        { t: ["Niente sulla verità: il modello prevede testo probabile, non controlla i fatti", "Nothing about truth: the model predicts likely text, it does not check facts"], right: true, why: ["Il modello prevede testo probabile: la risposta va verificata, anche se suona sicura.", "The model predicts likely text: the answer must be verified, even if it sounds confident."] },
        { t: ["È falsa di sicuro", "It is certainly false"], right: false, why: ["Può anche essere vera: il punto è che il tono sicuro non lo garantisce.", "It may well be true: the point is that the confident tone does not guarantee it."] }
      ]
    }
  ]
},
{
  n: 27,
  level: 4,
  title: ["Token e contesto", "Tokens and context"],
  objective: ["Capire che il modello legge il testo a pezzetti, i token, e che vede solo il contesto che gli dai.", "Understand that the model reads text in small pieces, tokens, and that it only sees the context you give it."],
  guide: [
    ["Un token è un pezzetto di testo: una parola, una parte di parola o un segno.", "A token is a small piece of text: a word, part of a word, or a sign."],
    ["Il modello non legge lettere una a una: legge e scrive token.", "The model does not read letters one by one: it reads and writes tokens."],
    ["Il contesto è tutto il testo che il modello ha davanti: la tua domanda e la conversazione finora.", "The context is all the text the model has in front of it: your question and the conversation so far."],
    ["Il contesto ha un limite: se è troppo lungo, la parte più vecchia può uscire.", "The context has a limit: if it is too long, the oldest part can fall out."]
  ],
  topics: [
    {
      name: ["I token: il testo a pezzetti", "Tokens: text in small pieces"],
      explain: [
        ["Quando scrivi a un LLM, il tuo testo viene diviso in pezzetti chiamati token. Un token può essere una parola intera, una parte di parola, uno spazio o un segno come la virgola.", "When you write to an LLM, your text is split into small pieces called tokens. A token can be a whole word, part of a word, a space, or a sign such as a comma."],
        ["Per esempio «Il gatto dorme» potrebbe diventare tre token, uno per parola. Una parola lunga o rara invece viene spesso divisa in più pezzi.", "For example, “The cat sleeps” might become three tokens, one per word. A long or rare word, instead, is often split into several pieces."],
        ["Nel codice qui sotto usiamo split(), che divide il testo agli spazi. È una semplificazione didattica: i token veri possono essere diversi dalle parole.", "In the code below we use split(), which splits the text at spaces. It is a teaching simplification: real tokens can be different from words."]
      ],
      code: "# Semplificazione didattica: parole al posto dei token veri\nfrase = \"Il gatto dorme sul tetto\"\nparole = frase.split()\nprint(parole)\nprint(len(parole))",
      sim: ["Guarda: frase.split() divide il testo a ogni spazio e crea una lista di 5 parole. len(parole) conta gli elementi della lista: 5. I token veri di un LLM sono pezzetti simili, ma non sempre uguali alle parole.", "Watch: frase.split() splits the text at every space and creates a list of 5 words. len(parole) counts the items in the list: 5. A real LLM's tokens are similar pieces, but not always the same as words."],
      simCode: "frase = \"Il gatto dorme\"\nparole = frase.split()\nprint(len(parole))",
      practice: {
        q: ["Che cos'è un token?", "What is a token?"],
        options: [["Un pezzetto di testo, per esempio una parola o una parte di parola", "A small piece of text, for example a word or part of a word"], ["Una password per usare il modello", "A password to use the model"], ["Una domanda fatta al modello", "A question asked to the model"]],
        correct: 0,
        why: ["Il modello divide il testo in token, pezzetti come parole, parti di parole o segni, e li prevede uno alla volta.", "The model splits text into tokens, pieces such as words, parts of words or signs, and predicts them one at a time."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "frase = \"Ciao come stai\"\nparole = frase.split()\nprint(len(parole))",
        options: [
          { t: ["3", "3"], right: true, why: ["split() divide agli spazi: la lista ha 3 parole, quindi len(parole) vale 3.", "split() splits at spaces: the list has 3 words, so len(parole) is 3."] },
          { t: ["13", "13"], right: false, why: ["13 sarebbe il numero di caratteri della frase. Qui contiamo le parole della lista: 3.", "13 would be the number of characters in the sentence. Here we count the words in the list: 3."] },
          { t: ["Ciao", "Ciao"], right: false, why: ["len(parole) conta gli elementi, non mostra la prima parola. Gli elementi sono 3.", "len(parole) counts the items, it does not show the first word. There are 3 items."] }
        ],
        hint: ["Quante parole ci sono nella frase, separate da spazi?", "How many words are in the sentence, separated by spaces?"]
      },
      compose: {
        q: ["Componi la riga che salva in parole la lista delle parole di frase, usando split().", "Build the line that saves in parole the list of words of frase, using split()."],
        pieces: ["parole", "=", "frase", ".", "split", "(", ")", "len"],
        correct: ["parole", "=", "frase", ".", "split", "(", ")"],
        why: ["split() si scrive dopo il testo, con un punto: frase.split().", "split() is written after the text, with a dot: frase.split()."],
        solution: "parole = frase.split()"
      },
      write: {
        q: ["Scrivi il codice che salva frase = \"Il sole splende oggi\", poi salva in parole la lista delle parole usando split(), e mostra quante parole ci sono con len(parole).", "Write the code that saves frase = \"Il sole splende oggi\", then saves in parole the list of words using split(), and shows how many words there are with len(parole)."],
        hint: ["Tre righe: la frase, parole = frase.split(), poi print(len(parole)).", "Three lines: the sentence, parole = frase.split(), then print(len(parole))."],
        solution: "frase = \"Il sole splende oggi\"\nparole = frase.split()\nprint(len(parole))",
        examples: ["frase = \"Ciao come stai\"\nparole = frase.split()\nprint(len(parole))", "frase = \"Uno due\"\nprint(frase.split())"],
        check: { env: { frase: "Il sole splende oggi", parole: ["Il", "sole", "splende", "oggi"] }, output: ["4"], contains: "split\\s*\\(" }
      }
    },
    {
      name: ["Il contesto: quello che il modello vede", "Context: what the model sees"],
      explain: [
        ["Il contesto è tutto il testo che il modello ha davanti quando risponde: la tua domanda, le risposte precedenti e le informazioni che gli hai dato.", "The context is all the text the model has in front of it when it answers: your question, the previous answers, and the information you gave it."],
        ["Se nel contesto c'è scritto «Mi chiamo Luca e ho un cane», il modello può usare queste informazioni. Se non ci sono, non può inventarle dal nulla: non sa chi sei.", "If the context says “My name is Luca and I have a dog”, the model can use this information. If it is not there, it cannot invent it from nothing: it does not know who you are."],
        ["Per questo, quando chiedi qualcosa, conviene dare nel messaggio le informazioni importanti: il modello vede solo quello che sta nel contesto.", "This is why, when you ask something, it is worth putting the important information in the message: the model only sees what is in the context."]
      ],
      code: "info = \"Mi chiamo Luca. Ho un cane.\"\ndomanda = \"Come si chiama il mio cane?\"\ncontesto = info + \" \" + domanda\nprint(contesto)",
      sim: ["Guarda: il contesto unisce le informazioni e la domanda in un unico testo. Nota però che il nome del cane non c'è: il modello non può saperlo, perché non sta nel contesto.", "Watch: the context joins the information and the question into a single text. Notice, though, that the dog's name is not there: the model cannot know it, because it is not in the context."],
      simCode: "info = \"Ho un cane di nome Rex.\"\ndomanda = \"Come si chiama il mio cane?\"\nprint(info + \" \" + domanda)",
      practice: {
        q: ["Vuoi che il modello ti risponda usando il tuo nome. Che cosa devi fare?", "You want the model to answer using your name. What should you do?"],
        options: [["Niente: il modello sa già chi sei", "Nothing: the model already knows who you are"], ["Scrivere il tuo nome nel messaggio, così entra nel contesto", "Write your name in the message, so it enters the context"], ["Scrivere la domanda in maiuscolo", "Write the question in capital letters"]],
        correct: 1,
        why: ["Il modello vede solo il contesto: se il nome è scritto nel messaggio, può usarlo; altrimenti non lo sa.", "The model only sees the context: if the name is written in the message, it can use it; otherwise it does not know it."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "info = \"Ho un cane.\"\ndomanda = \"Che animale ho?\"\nprint(info + \" \" + domanda)",
        options: [
          { t: ["Ho un cane. Che animale ho?", "Ho un cane. Che animale ho?"], right: true, why: ["Il segno + unisce i testi: prima info, poi uno spazio, poi domanda.", "The + sign joins the texts: first info, then a space, then domanda."] },
          { t: ["Ho un cane.Che animale ho?", "Ho un cane.Che animale ho?"], right: false, why: ["Tra i due testi c'è anche \" \", uno spazio scritto apposta nel codice.", "Between the two texts there is also \" \", a space written on purpose in the code."] },
          { t: ["Che animale ho? Ho un cane.", "Che animale ho? Ho un cane."], right: false, why: ["L'ordine è quello scritto nel codice: prima info, poi domanda.", "The order is the one written in the code: first info, then domanda."] }
        ],
        hint: ["Leggi la riga print da sinistra a destra: info, spazio, domanda.", "Read the print line from left to right: info, space, domanda."]
      },
      compose: {
        q: ["Componi la riga che salva in contesto le informazioni e la domanda unite con uno spazio in mezzo.", "Build the line that saves in contesto the information and the question joined with a space in between."],
        pieces: ["contesto", "=", "info", "+", "\" \"", "+", "domanda", "-"],
        correct: ["contesto", "=", "info", "+", "\" \"", "+", "domanda"],
        why: ["I testi si uniscono con +. Lo spazio in mezzo va scritto come testo: \" \".", "Texts are joined with +. The space in between must be written as text: \" \"."],
        solution: "contesto = info + \" \" + domanda"
      },
      write: {
        q: ["Scrivi il codice che salva info = \"Studio Python da un mese.\" e domanda = \"Da quanto tempo studio?\", poi salva in contesto i due testi uniti con uno spazio in mezzo, usando i due nomi, e mostra contesto. Puoi usare + oppure una f-string.", "Write the code that saves info = \"Studio Python da un mese.\" and domanda = \"Da quanto tempo studio?\", then saves in contesto the two texts joined with a space in between, using the two names, and shows contesto. You can use + or an f-string."],
        hint: ["contesto = info + \" \" + domanda, oppure contesto = f\"{info} {domanda}\". Poi print(contesto).", "contesto = info + \" \" + domanda, or contesto = f\"{info} {domanda}\". Then print(contesto)."],
        solution: "info = \"Studio Python da un mese.\"\ndomanda = \"Da quanto tempo studio?\"\ncontesto = info + \" \" + domanda\nprint(contesto)",
        examples: ["info = \"Ho un cane.\"\ndomanda = \"Che animale ho?\"\ncontesto = f\"{info} {domanda}\"\nprint(contesto)", "nome = \"Luca\"\nprint(\"Ciao \" + nome)"],
        check: { env: { contesto: "Studio Python da un mese. Da quanto tempo studio?" }, output: ["Studio Python da un mese. Da quanto tempo studio?"], contains: "(info\\s*\\+|\\{info\\})[\\s\\S]*(domanda|\\{domanda\\})" }
      }
    },
    {
      name: ["Il limite del contesto", "The context limit"],
      explain: [
        ["Il contesto non è infinito: ogni modello può tenere davanti solo una certa quantità di token. Questo limite si chiama finestra di contesto.", "The context is not infinite: each model can keep only a certain amount of tokens in front of it. This limit is called the context window."],
        ["Se la conversazione diventa troppo lunga, la parte più vecchia può uscire dalla finestra. Il modello allora «dimentica» le prime cose dette.", "If the conversation becomes too long, the oldest part can fall out of the window. The model then “forgets” the first things said."],
        ["Per questo, in una conversazione lunga, a volte conviene ripetere le informazioni importanti o iniziare una conversazione nuova con un riassunto.", "This is why, in a long conversation, it is sometimes worth repeating the important information or starting a new conversation with a summary."]
      ],
      code: "messaggi = [\"Mi chiamo Luca\", \"Ho un cane\", \"Il cane si chiama Rex\"]\nprint(len(messaggi))\nprint(messaggi[2])",
      sim: ["Guarda: la lista messaggi ha 3 elementi e messaggi[2] è l'ultimo, perché si conta da 0. In una conversazione vera, se i messaggi sono troppi, i primi possono uscire dalla finestra di contesto.", "Watch: the messaggi list has 3 items and messaggi[2] is the last one, because counting starts from 0. In a real conversation, if there are too many messages, the first ones can fall out of the context window."],
      simCode: "messaggi = [\"Ciao\", \"Come stai?\", \"Bene\"]\nprint(messaggi[2])",
      practice: {
        q: ["In una conversazione molto lunga il modello dimentica una cosa detta all'inizio. Perché può succedere?", "In a very long conversation the model forgets something said at the beginning. Why can this happen?"],
        options: [["Perché si stanca", "Because it gets tired"], ["Perché la parte più vecchia è uscita dalla finestra di contesto", "Because the oldest part fell out of the context window"], ["Perché la domanda era troppo corta", "Because the question was too short"]],
        correct: 1,
        why: ["La finestra di contesto ha un limite: quando il testo è troppo, la parte più vecchia può uscire e il modello non la vede più.", "The context window has a limit: when there is too much text, the oldest part can fall out and the model no longer sees it."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "messaggi = [\"Ciao\", \"Come stai?\", \"Bene\"]\nprint(messaggi[0])",
        options: [
          { t: ["Bene", "Bene"], right: false, why: ["\"Bene\" è l'ultimo messaggio, con indice 2. L'indice 0 è il primo.", "“Bene” is the last message, with index 2. Index 0 is the first."] },
          { t: ["Come stai?", "Come stai?"], right: false, why: ["\"Come stai?\" è il secondo messaggio, con indice 1.", "“Come stai?” is the second message, with index 1."] },
          { t: ["Ciao", "Ciao"], right: true, why: ["In una lista si conta da 0: messaggi[0] è il primo messaggio, \"Ciao\".", "In a list counting starts from 0: messaggi[0] is the first message, \"Ciao\"."] }
        ],
        hint: ["Ricorda: il primo elemento di una lista ha indice 0.", "Remember: the first item of a list has index 0."]
      },
      compose: {
        q: ["Componi la riga che mostra l'ultimo messaggio della lista messaggi, che ha 3 elementi.", "Build the line that shows the last message of the messaggi list, which has 3 items."],
        pieces: ["print", "(", "messaggi", "[", "2", "]", ")", "3"],
        correct: ["print", "(", "messaggi", "[", "2", "]", ")"],
        why: ["Con 3 elementi gli indici sono 0, 1 e 2: l'ultimo è messaggi[2].", "With 3 items the indexes are 0, 1 and 2: the last is messaggi[2]."],
        solution: "print(messaggi[2])"
      },
      write: {
        q: ["Scrivi il codice che crea la lista messaggi con \"Mi chiamo Luca\", \"Ho un cane\" e \"Il cane si chiama Rex\", poi mostra l'ultimo messaggio usando il suo indice.", "Write the code that creates the messaggi list with \"Mi chiamo Luca\", \"Ho un cane\" and \"Il cane si chiama Rex\", then shows the last message using its index."],
        hint: ["La lista si scrive tra parentesi quadre, con le virgole tra gli elementi. L'ultimo indice è 2, oppure -1.", "The list is written in square brackets, with commas between items. The last index is 2, or -1."],
        solution: "messaggi = [\"Mi chiamo Luca\", \"Ho un cane\", \"Il cane si chiama Rex\"]\nprint(messaggi[2])",
        examples: ["messaggi = [\"Ciao\", \"Bene\"]\nprint(messaggi[1])", "colori = [\"rosso\", \"blu\"]\nprint(colori[0])"],
        check: { env: { messaggi: ["Mi chiamo Luca", "Ho un cane", "Il cane si chiama Rex"] }, output: ["Il cane si chiama Rex"], contains: "messaggi\\s*\\[\\s*(2|-1)\\s*\\]" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: salva domanda = \"Che cosa sono i token?\". Poi salva in prompt il testo \"Rispondi in modo semplice. \" unito alla domanda, usando il nome domanda. Mostra prompt e poi mostra quante parole contiene, con len(prompt.split()).", "Mini-project: save domanda = \"Che cosa sono i token?\". Then save in prompt the text \"Rispondi in modo semplice. \" joined to the question, using the name domanda. Show prompt and then show how many words it contains, with len(prompt.split())."],
    hint: ["prompt = \"Rispondi in modo semplice. \" + domanda. Poi due print: una per prompt, una per len(prompt.split()).", "prompt = \"Rispondi in modo semplice. \" + domanda. Then two prints: one for prompt, one for len(prompt.split())."],
    solution: "domanda = \"Che cosa sono i token?\"\nprompt = \"Rispondi in modo semplice. \" + domanda\nprint(prompt)\nprint(len(prompt.split()))",
    examples: ["domanda = \"Che ore sono?\"\nprompt = \"Rispondi breve. \" + domanda\nprint(prompt)\nprint(len(prompt.split()))", "frase = \"Uno due tre\"\nprint(len(frase.split()))"],
    check: { env: { prompt: "Rispondi in modo semplice. Che cosa sono i token?" }, output: ["Rispondi in modo semplice. Che cosa sono i token?", "9"], contains: "(?=[\\s\\S]*(\\+\\s*domanda|\\{domanda\\}))(?=[\\s\\S]*split\\s*\\()" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cos'è un token?", "What is a token?"],
      code: "frase = \"Il gatto dorme\"\nprint(frase.split())",
      options: [
        { t: ["Un pezzetto di testo che il modello legge e prevede", "A small piece of text that the model reads and predicts"], right: true, why: ["Il testo viene diviso in token: parole, parti di parole o segni.", "Text is split into tokens: words, parts of words, or signs."] },
        { t: ["Una parola segreta per entrare nel modello", "A secret word to enter the model"], right: false, why: ["Quella sarebbe una password. Un token è un pezzetto di testo.", "That would be a password. A token is a small piece of text."] },
        { t: ["L'intera conversazione", "The whole conversation"], right: false, why: ["L'intera conversazione è il contesto. Un token è un singolo pezzetto di testo.", "The whole conversation is the context. A token is a single small piece of text."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva frase = \"Studio Python ogni giorno\", poi salva in parole la lista delle parole usando split(), e mostra quante parole ci sono con len(parole).", "Write the code that saves frase = \"Studio Python ogni giorno\", then saves in parole the list of words using split(), and shows how many words there are with len(parole)."],
      solution: "frase = \"Studio Python ogni giorno\"\nparole = frase.split()\nprint(len(parole))",
      check: { env: { parole: ["Studio", "Python", "ogni", "giorno"] }, output: ["4"], contains: "split\\s*\\(" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "info = \"Abito a Bari.\"\ndomanda = \"Dove abito?\"\nprint(info + \" \" + domanda)",
      options: [
        { t: ["Abito a Bari. Dove abito?", "Abito a Bari. Dove abito?"], right: true, why: ["I due testi vengono uniti con uno spazio in mezzo, nell'ordine scritto.", "The two texts are joined with a space in between, in the written order."] },
        { t: ["Dove abito? Abito a Bari.", "Dove abito? Abito a Bari."], right: false, why: ["L'ordine nel codice è info prima e domanda dopo.", "The order in the code is info first and domanda after."] },
        { t: ["Abito a Bari.Dove abito?", "Abito a Bari.Dove abito?"], right: false, why: ["Nel codice c'è anche \" \", lo spazio tra i due testi.", "In the code there is also \" \", the space between the two texts."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista messaggi con \"Ciao\", \"Studio Python\" e \"Mi piace\", poi mostra il primo messaggio usando il suo indice.", "Write the code that creates the messaggi list with \"Ciao\", \"Studio Python\" and \"Mi piace\", then shows the first message using its index."],
      solution: "messaggi = [\"Ciao\", \"Studio Python\", \"Mi piace\"]\nprint(messaggi[0])",
      check: { env: { messaggi: ["Ciao", "Studio Python", "Mi piace"] }, output: ["Ciao"], contains: "messaggi\\s*\\[\\s*0\\s*\\]" }
    },
    {
      type: "choice",
      q: ["Il modello non sa una cosa che gli hai detto all'inizio di una conversazione lunghissima. Qual è la spiegazione più probabile?", "The model does not know something you told it at the start of a very long conversation. What is the most likely explanation?"],
      code: "messaggi = [\"Prima cosa\", \"Seconda cosa\", \"Terza cosa\"]\nprint(len(messaggi))",
      options: [
        { t: ["La parte più vecchia è uscita dalla finestra di contesto", "The oldest part fell out of the context window"], right: true, why: ["Il contesto ha un limite di token: la parte più vecchia può uscire e il modello non la vede più.", "The context has a token limit: the oldest part can fall out and the model no longer sees it."] },
        { t: ["Il modello ha deciso di non rispondere", "The model decided not to answer"], right: false, why: ["Il modello non decide come una persona: vede solo il contesto che sta nella finestra.", "The model does not decide like a person: it only sees the context inside the window."] },
        { t: ["I token si sono rotti", "The tokens broke"], right: false, why: ["I token non si rompono: semplicemente i più vecchi possono uscire dalla finestra di contesto.", "Tokens do not break: the oldest ones can simply fall out of the context window."] }
      ]
    }
  ]
},
{
  n: 28,
  level: 4,
  title: ["Prompt chiaro", "A clear prompt"],
  objective: ["Imparare a scrivere prompt chiari: istruzione, contesto e formato della risposta.", "Learn to write clear prompts: instruction, context, and answer format."],
  guide: [
    ["Il prompt è il testo che dai al modello: domanda, istruzioni e informazioni.", "The prompt is the text you give the model: question, instructions, and information."],
    ["Un prompt chiaro dice che cosa deve fare il modello: questa è l'istruzione.", "A clear prompt says what the model must do: this is the instruction."],
    ["Dice anche le informazioni utili: questo è il contesto.", "It also gives the useful information: this is the context."],
    ["E dice come deve essere la risposta: questo è il formato.", "And it says how the answer should look: this is the format."]
  ],
  topics: [
    {
      name: ["L'istruzione: che cosa deve fare", "The instruction: what it must do"],
      explain: [
        ["Il prompt è il testo che scrivi al modello. Se il prompt è vago, per esempio «Parla dei cani», il modello deve indovinare che cosa vuoi: una storia? consigli? informazioni?", "The prompt is the text you write to the model. If the prompt is vague, for example “Talk about dogs”, the model must guess what you want: a story? advice? information?"],
        ["Un'istruzione chiara dice esattamente il compito: «Scrivi 3 consigli per chi ha appena preso un cane». Ora il modello sa che cosa fare e per chi.", "A clear instruction says exactly the task: “Write 3 tips for someone who has just got a dog”. Now the model knows what to do and for whom."],
        ["Regola semplice: prima di inviare, chiediti se una persona capirebbe che cosa vuoi. Se no, riscrivi il prompt.", "Simple rule: before sending, ask yourself whether a person would understand what you want. If not, rewrite the prompt."]
      ],
      code: "prompt_vago = \"Parla dei cani\"\nprompt_chiaro = \"Scrivi 3 consigli per chi ha appena preso un cane\"\nprint(prompt_vago)\nprint(prompt_chiaro)",
      sim: ["Guarda i due prompt: il primo non dice che cosa fare. Il secondo dice il compito (scrivi 3 consigli) e per chi è (chi ha appena preso un cane).", "Look at the two prompts: the first does not say what to do. The second says the task (write 3 tips) and who it is for (someone who has just got a dog)."],
      simCode: "prompt_chiaro = \"Scrivi 3 consigli per chi ha appena preso un cane\"\nprint(prompt_chiaro)",
      practice: {
        q: ["Quale prompt è più chiaro?", "Which prompt is clearer?"],
        options: [["Parla dei cani", "Talk about dogs"], ["Cani", "Dogs"], ["Scrivi 3 consigli per chi ha appena preso un cane", "Write 3 tips for someone who has just got a dog"]],
        correct: 2,
        why: ["Dice il compito esatto e per chi è la risposta: il modello non deve indovinare.", "It says the exact task and who the answer is for: the model does not have to guess."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "istruzione = \"Riassumi il testo\"\nprompt = istruzione + \" in 2 frasi\"\nprint(prompt)",
        options: [
          { t: ["Riassumi il testo in 2 frasi", "Summarise the text in 2 sentences"], right: true, why: ["Il segno + unisce istruzione con \" in 2 frasi\", spazio incluso.", "The + sign joins istruzione with \" in 2 frasi\", space included."] },
          { t: ["Riassumi il testo in 2 frasi", "Summarise the text in 2 sentences"], right: false, why: ["Lo spazio c'è: è all'inizio del secondo testo, \" in 2 frasi\".", "The space is there: it is at the start of the second text, \" in 2 frasi\"."] },
          { t: ["istruzione in 2 frasi", "istruzione in 2 frasi"], right: false, why: ["Python usa il valore salvato con il nome istruzione, non la parola istruzione.", "Python uses the value saved with the name istruzione, not the word istruzione."] }
        ],
        hint: ["Che cosa vale istruzione? Poi aggiungi il secondo testo.", "What is istruzione worth? Then add the second text."]
      },
      compose: {
        q: ["Componi la riga che salva in prompt il testo \"Scrivi 3 consigli sui cani\".", "Build the line that saves in prompt the text \"Scrivi 3 consigli sui cani\"."],
        pieces: ["prompt", "=", "\"Scrivi 3 consigli sui cani\"", "\"Parla dei cani\""],
        correct: ["prompt", "=", "\"Scrivi 3 consigli sui cani\""],
        why: ["A sinistra dell'= va il nome prompt, a destra il testo tra virgolette.", "The name prompt goes on the left of the =, the text in quotes on the right."],
        solution: "prompt = \"Scrivi 3 consigli sui cani\""
      },
      write: {
        q: ["Scrivi il codice che salva istruzione = \"Riassumi il testo\", poi salva in prompt l'istruzione con \" in 2 frasi\" aggiunto, usando il nome istruzione, e mostra prompt. Puoi usare + oppure una f-string.", "Write the code that saves istruzione = \"Riassumi il testo\", then saves in prompt the instruction with \" in 2 frasi\" added, using the name istruzione, and shows prompt. You can use + or an f-string."],
        hint: ["prompt = istruzione + \" in 2 frasi\", oppure prompt = f\"{istruzione} in 2 frasi\". Poi print(prompt).", "prompt = istruzione + \" in 2 frasi\", or prompt = f\"{istruzione} in 2 frasi\". Then print(prompt)."],
        solution: "istruzione = \"Riassumi il testo\"\nprompt = istruzione + \" in 2 frasi\"\nprint(prompt)",
        examples: ["istruzione = \"Traduci la frase\"\nprompt = f\"{istruzione} in inglese\"\nprint(prompt)", "nome = \"Luca\"\nprint(\"Ciao \" + nome)"],
        check: { env: { prompt: "Riassumi il testo in 2 frasi" }, output: ["Riassumi il testo in 2 frasi"], contains: "(istruzione\\s*\\+|\\{istruzione\\})" }
      }
    },
    {
      name: ["Il contesto nel prompt", "The context in the prompt"],
      explain: [
        ["Oltre all'istruzione, un buon prompt dà il contesto: le informazioni che servono per rispondere bene. Per esempio, per chi è la risposta e che cosa sa già.", "Besides the instruction, a good prompt gives the context: the information needed to answer well. For example, who the answer is for and what they already know."],
        ["«Spiega le frazioni» è vago. «Spiega le frazioni a un bambino di 10 anni, con un esempio con la pizza» dice per chi è e come spiegarlo.", "“Explain fractions” is vague. “Explain fractions to a 10-year-old child, with an example using pizza” says who it is for and how to explain it."],
        ["Nel codice possiamo costruire il prompt con una f-string: le parti che cambiano, come l'argomento, stanno tra parentesi graffe.", "In code we can build the prompt with an f-string: the parts that change, such as the topic, go in curly braces."]
      ],
      code: "argomento = \"le frazioni\"\npubblico = \"un bambino di 10 anni\"\nprompt = f\"Spiega {argomento} a {pubblico}, con un esempio semplice.\"\nprint(prompt)",
      sim: ["Guarda: la f-string mette i valori di argomento e pubblico dentro la frase, al posto delle parentesi graffe. Il prompt finale dice che cosa spiegare e per chi.", "Watch: the f-string puts the values of argomento and pubblico into the sentence, in place of the curly braces. The final prompt says what to explain and for whom."],
      simCode: "argomento = \"le frazioni\"\nprompt = f\"Spiega {argomento} con un esempio semplice.\"\nprint(prompt)",
      practice: {
        q: ["Perché conviene scrivere nel prompt per chi è la risposta?", "Why is it worth writing in the prompt who the answer is for?"],
        options: [["Perché il modello adatta parole ed esempi a quella persona", "Because the model adapts words and examples to that person"], ["Perché la risposta diventa sempre vera", "Because the answer always becomes true"], ["Perché il prompt diventa più corto", "Because the prompt becomes shorter"]],
        correct: 0,
        why: ["Con il contesto il modello sceglie parole ed esempi adatti: diversi per un bambino o per un esperto.", "With context the model chooses suitable words and examples: different for a child or for an expert."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "tema = \"i vulcani\"\nprompt = f\"Spiega {tema} a un principiante.\"\nprint(prompt)",
        options: [
          { t: ["Spiega {tema} a un principiante.", "Spiega {tema} a un principiante."], right: false, why: ["In una f-string le parentesi graffe vengono sostituite dal valore: qui tema vale \"i vulcani\".", "In an f-string the curly braces are replaced by the value: here tema is \"i vulcani\"."] },
          { t: ["Spiega i vulcani a un principiante.", "Spiega i vulcani a un principiante."], right: true, why: ["La f-string mette il valore di tema, cioè \"i vulcani\", dentro la frase.", "The f-string puts the value of tema, that is \"i vulcani\", into the sentence."] },
          { t: ["Spiega tema a un principiante.", "Spiega tema a un principiante."], right: false, why: ["Non viene scritta la parola tema, ma il suo valore: \"i vulcani\".", "The word tema is not written, but its value: \"i vulcani\"."] }
        ],
        hint: ["Che cosa vale tema? Quel valore va dentro la frase.", "What is tema worth? That value goes into the sentence."]
      },
      compose: {
        q: ["Componi la riga che salva in prompt la f-string \"Spiega {argomento} a un principiante.\"", "Build the line that saves in prompt the f-string \"Spiega {argomento} a un principiante.\""],
        pieces: ["prompt", "=", "f\"Spiega {argomento} a un principiante.\"", "\"Spiega argomento\""],
        correct: ["prompt", "=", "f\"Spiega {argomento} a un principiante.\""],
        why: ["La lettera f prima delle virgolette rende il testo una f-string: {argomento} viene sostituito dal valore.", "The letter f before the quotes makes the text an f-string: {argomento} is replaced by the value."],
        solution: "prompt = f\"Spiega {argomento} a un principiante.\""
      },
      write: {
        q: ["Scrivi il codice che salva tema = \"le frazioni\", poi salva in prompt il testo \"Spiega le frazioni con un esempio semplice.\" costruendolo con il nome tema, e mostra prompt. Puoi usare una f-string oppure +.", "Write the code that saves tema = \"le frazioni\", then saves in prompt the text \"Spiega le frazioni con un esempio semplice.\" building it with the name tema, and shows prompt. You can use an f-string or +."],
        hint: ["prompt = f\"Spiega {tema} con un esempio semplice.\" Poi print(prompt).", "prompt = f\"Spiega {tema} con un esempio semplice.\" Then print(prompt)."],
        solution: "tema = \"le frazioni\"\nprompt = f\"Spiega {tema} con un esempio semplice.\"\nprint(prompt)",
        examples: ["tema = \"i vulcani\"\nprompt = \"Spiega \" + tema + \" a un principiante.\"\nprint(prompt)", "nome = \"Anna\"\nprint(f\"Ciao {nome}\")"],
        check: { env: { prompt: "Spiega le frazioni con un esempio semplice." }, output: ["Spiega le frazioni con un esempio semplice."], contains: "(\\{tema\\}|\\+\\s*tema|tema\\s*\\+)" }
      }
    },
    {
      name: ["Il formato della risposta", "The answer format"],
      explain: [
        ["La terza parte di un prompt chiaro è il formato: come deve essere fatta la risposta. Per esempio un elenco di 3 punti, una sola frase, o una tabella.", "The third part of a clear prompt is the format: how the answer should be shaped. For example a list of 3 points, a single sentence, or a table."],
        ["Senza formato, il modello sceglie da solo: a volte risponde con un testo lunghissimo quando volevi solo due righe.", "Without a format, the model chooses by itself: sometimes it answers with a very long text when you only wanted two lines."],
        ["Esempi di formato: «Rispondi con un elenco di 3 punti», «Rispondi in una sola frase», «Prima la risposta breve, poi la spiegazione».", "Examples of format: “Answer with a list of 3 points”, “Answer in a single sentence”, “First the short answer, then the explanation”."]
      ],
      code: "istruzione = \"Dammi consigli per studiare meglio\"\nformato = \"un elenco di 3 punti\"\nprompt = f\"{istruzione}. Formato: {formato}.\"\nprint(prompt)",
      sim: ["Guarda: la f-string unisce istruzione e formato in un unico prompt. Chi legge sa che cosa fare e in che forma rispondere.", "Watch: the f-string joins instruction and format into a single prompt. Whoever reads it knows what to do and in what form to answer."],
      simCode: "formato = \"una sola frase\"\nprompt = f\"Rispondi in {formato}.\"\nprint(prompt)",
      practice: {
        q: ["Quale frase indica il formato della risposta?", "Which sentence states the answer format?"],
        options: [["Parla dello studio", "Talk about studying"], ["Rispondi con un elenco di 3 punti", "Answer with a list of 3 points"], ["Lo studio è importante", "Studying is important"]],
        correct: 1,
        why: ["«Un elenco di 3 punti» dice come deve essere fatta la risposta: è il formato.", "“A list of 3 points” says how the answer should be shaped: it is the format."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "formato = \"una sola frase\"\nprint(f\"Rispondi in {formato}.\")",
        options: [
          { t: ["Rispondi in una sola frase.", "Answer in a single sentence."], right: true, why: ["La f-string mette il valore di formato dentro la frase.", "The f-string puts the value of formato into the sentence."] },
          { t: ["Rispondi in {formato}.", "Rispondi in {formato}."], right: false, why: ["Con la f davanti, {formato} viene sostituito dal valore \"una sola frase\".", "With the f in front, {formato} is replaced by the value \"una sola frase\"."] },
          { t: ["una sola frase", "una sola frase"], right: false, why: ["La print mostra tutta la frase, non solo il valore di formato.", "The print shows the whole sentence, not only the value of formato."] }
        ],
        hint: ["La frase è una f-string: che cosa va al posto di {formato}?", "The sentence is an f-string: what goes in place of {formato}?"]
      },
      compose: {
        q: ["Componi la riga che salva in prompt l'istruzione e il formato uniti in una f-string: \"{istruzione}. Formato: {formato}.\"", "Build the line that saves in prompt the instruction and the format joined in an f-string: \"{istruzione}. Formato: {formato}.\""],
        pieces: ["prompt", "=", "f\"{istruzione}. Formato: {formato}.\"", "\"istruzione formato\""],
        correct: ["prompt", "=", "f\"{istruzione}. Formato: {formato}.\""],
        why: ["Nella f-string, {istruzione} e {formato} vengono sostituiti dai loro valori.", "In the f-string, {istruzione} and {formato} are replaced by their values."],
        solution: "prompt = f\"{istruzione}. Formato: {formato}.\""
      },
      write: {
        q: ["Scrivi il codice che salva istruzione = \"Dammi consigli per dormire meglio\" e formato = \"un elenco di 3 punti\", poi salva in prompt il testo \"Dammi consigli per dormire meglio. Formato: un elenco di 3 punti.\" costruendolo con i due nomi, e mostra prompt. Puoi usare una f-string oppure +.", "Write the code that saves istruzione = \"Dammi consigli per dormire meglio\" and formato = \"un elenco di 3 punti\", then saves in prompt the text \"Dammi consigli per dormire meglio. Formato: un elenco di 3 punti.\" building it with the two names, and shows prompt. You can use an f-string or +."],
        hint: ["prompt = f\"{istruzione}. Formato: {formato}.\" Poi print(prompt).", "prompt = f\"{istruzione}. Formato: {formato}.\" Then print(prompt)."],
        solution: "istruzione = \"Dammi consigli per dormire meglio\"\nformato = \"un elenco di 3 punti\"\nprompt = f\"{istruzione}. Formato: {formato}.\"\nprint(prompt)",
        examples: ["istruzione = \"Spiega i vulcani\"\nformato = \"una sola frase\"\nprompt = istruzione + \". Formato: \" + formato + \".\"\nprint(prompt)", "nome = \"Luca\"\neta = 30\nprint(f\"{nome} ha {eta} anni\")"],
        check: { env: { prompt: "Dammi consigli per dormire meglio. Formato: un elenco di 3 punti." }, output: ["Dammi consigli per dormire meglio. Formato: un elenco di 3 punti."], contains: "(\\{istruzione\\}|istruzione\\s*\\+)[\\s\\S]*(\\{formato\\}|\\+\\s*formato)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: costruisci un prompt completo. Salva istruzione = \"Spiega che cosa sono i token\", contesto = \"a chi sta imparando Python da zero\" e formato = \"un elenco di 3 punti\". Poi salva in prompt un testo su tre righe: la prima riga è l'istruzione, la seconda inizia con \"Contesto: \" e la terza con \"Formato: \", costruendolo con i tre nomi. Mostra prompt.", "Mini-project: build a complete prompt. Save istruzione = \"Spiega che cosa sono i token\", contesto = \"a chi sta imparando Python da zero\" and formato = \"un elenco di 3 punti\". Then save in prompt a three-line text: the first line is the instruction, the second starts with \"Contesto: \" and the third with \"Formato: \", building it with the three names. Show prompt."],
    hint: ["In una f-string, \\n manda a capo: prompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\". Poi print(prompt).", "In an f-string, \\n starts a new line: prompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\". Then print(prompt)."],
    solution: "istruzione = \"Spiega che cosa sono i token\"\ncontesto = \"a chi sta imparando Python da zero\"\nformato = \"un elenco di 3 punti\"\nprompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\"\nprint(prompt)",
    examples: ["istruzione = \"Spiega le frazioni\"\ncontesto = \"a un bambino\"\nformato = \"una sola frase\"\nprompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\"\nprint(prompt)", "nome = \"Anna\"\nprint(f\"Ciao {nome}\\nCome stai?\")"],
    check: { env: { prompt: "Spiega che cosa sono i token\nContesto: a chi sta imparando Python da zero\nFormato: un elenco di 3 punti" }, output: ["Spiega che cosa sono i token\nContesto: a chi sta imparando Python da zero\nFormato: un elenco di 3 punti"], contains: "(\\{istruzione\\}|istruzione\\s*\\+)[\\s\\S]*(\\{contesto\\}|\\+\\s*contesto)[\\s\\S]*(\\{formato\\}|\\+\\s*formato)" }
  },
  test: [
    {
      type: "choice",
      q: ["Quale prompt è più chiaro?", "Which prompt is clearer?"],
      code: "prompt = \"Scrivi 3 consigli per chi ha appena preso un cane\"\nprint(prompt)",
      options: [
        { t: ["Parla dei cani", "Talk about dogs"], right: false, why: ["È vago: non dice che cosa fare né per chi.", "It is vague: it does not say what to do or who it is for."] },
        { t: ["Scrivi 3 consigli per chi ha appena preso un cane", "Write 3 tips for someone who has just got a dog"], right: true, why: ["Dice il compito esatto e per chi è la risposta.", "It says the exact task and who the answer is for."] },
        { t: ["Cani cani cani", "Dogs dogs dogs"], right: false, why: ["Ripetere la parola non aggiunge istruzioni: il compito resta ignoto.", "Repeating the word adds no instructions: the task stays unknown."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva tema = \"i vulcani\", poi salva in prompt il testo \"Spiega i vulcani a un principiante.\" costruendolo con il nome tema, e mostra prompt. Puoi usare una f-string oppure +.", "Write the code that saves tema = \"i vulcani\", then saves in prompt the text \"Spiega i vulcani a un principiante.\" building it with the name tema, and shows prompt. You can use an f-string or +."],
      solution: "tema = \"i vulcani\"\nprompt = f\"Spiega {tema} a un principiante.\"\nprint(prompt)",
      check: { env: { prompt: "Spiega i vulcani a un principiante." }, output: ["Spiega i vulcani a un principiante."], contains: "(\\{tema\\}|\\+\\s*tema|tema\\s*\\+)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "formato = \"un elenco di 3 punti\"\nprompt = f\"Rispondi con {formato}.\"\nprint(prompt)",
      options: [
        { t: ["Rispondi con un elenco di 3 punti.", "Answer with a numbered list of 3 points."], right: true, why: ["La f-string mette il valore di formato dentro la frase.", "The f-string puts the value of formato into the sentence."] },
        { t: ["Rispondi con {formato}.", "Answer with {formato}."], right: false, why: ["Con la f davanti alle virgolette, {formato} viene sostituito dal suo valore.", "With the f before the quotes, {formato} is replaced by its value."] },
        { t: ["un elenco di 3 punti", "a numbered list of 3 points"], right: false, why: ["La print mostra tutto il prompt, non solo il formato.", "The print shows the whole prompt, not only the format."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva istruzione = \"Riassumi la storia\" e formato = \"una sola frase\", poi salva in prompt il testo \"Riassumi la storia. Formato: una sola frase.\" costruendolo con i due nomi, e mostra prompt. Puoi usare una f-string oppure +.", "Write the code that saves istruzione = \"Riassumi la storia\" and formato = \"una sola frase\", then saves in prompt the text \"Riassumi la storia. Formato: una sola frase.\" building it with the two names, and shows prompt. You can use an f-string or +."],
      solution: "istruzione = \"Riassumi la storia\"\nformato = \"una sola frase\"\nprompt = f\"{istruzione}. Formato: {formato}.\"\nprint(prompt)",
      check: { env: { prompt: "Riassumi la storia. Formato: una sola frase." }, output: ["Riassumi la storia. Formato: una sola frase."], contains: "(\\{istruzione\\}|istruzione\\s*\\+)[\\s\\S]*(\\{formato\\}|\\+\\s*formato)" }
    },
    {
      type: "choice",
      q: ["Vuoi una risposta breve e ordinata. Che cosa aggiungi al prompt?", "You want a short, tidy answer. What do you add to the prompt?"],
      code: "prompt = \"Spiega i token. Formato: un elenco di 3 punti.\"\nprint(prompt)",
      options: [
        { t: ["Il formato, per esempio: rispondi con un elenco di 3 punti", "The format, for example: answer with a list of 3 points"], right: true, why: ["Il formato dice come deve essere fatta la risposta: breve e ordinata.", "The format says how the answer should be shaped: short and tidy."] },
        { t: ["La stessa domanda ripetuta tre volte", "The same question repeated three times"], right: false, why: ["Ripetere non dice la forma della risposta: serve il formato.", "Repeating does not state the shape of the answer: you need the format."] },
        { t: ["Niente: il modello indovina sempre la forma giusta", "Nothing: the model always guesses the right shape"], right: false, why: ["Senza formato il modello sceglie da solo, e può rispondere troppo a lungo.", "Without a format the model chooses by itself, and may answer at too much length."] }
      ]
    }
  ]
},
{
  n: 29,
  level: 4,
  title: ["Esempi nel prompt (few-shot)", "Examples in the prompt (few-shot)"],
  objective: ["Imparare a mostrare al modello alcuni esempi nel prompt, così capisce il compito e il formato.", "Learn to show the model a few examples in the prompt, so it understands the task and the format."],
  guide: [
    ["Few-shot significa «pochi esempi»: nel prompt mostri alcuni esempi già fatti.", "Few-shot means “a few examples”: in the prompt you show some examples already done."],
    ["Ogni esempio mostra una domanda e la risposta giusta, sempre nello stesso formato.", "Each example shows a question and the right answer, always in the same format."],
    ["Il modello imita il formato degli esempi per il nuovo caso.", "The model imitates the format of the examples for the new case."],
    ["Senza esempi si dice zero-shot: solo l'istruzione, nessun esempio.", "With no examples it is called zero-shot: only the instruction, no example."]
  ],
  topics: [
    {
      name: ["Mostrare esempi nel prompt", "Showing examples in the prompt"],
      explain: [
        ["A volte spiegare il compito a parole è difficile. È più facile mostrare esempi: «cane -> animale», «rosa -> fiore». Il modello capisce lo schema e lo continua.", "Sometimes explaining the task in words is hard. It is easier to show examples: “dog -> animal”, “rose -> flower”. The model understands the pattern and continues it."],
        ["Questa tecnica si chiama few-shot, cioè «pochi esempi». Di solito bastano da 2 a 5 esempi, chiari e coerenti tra loro.", "This technique is called few-shot, that is, “a few examples”. Usually 2 to 5 examples are enough, clear and consistent with each other."],
        ["Nel codice teniamo gli esempi in una lista e li uniamo con \"\\n\".join(esempi): join unisce i testi della lista mettendo tra loro il testo scritto prima del punto, qui un a capo.", "In code we keep the examples in a list and join them with \"\\n\".join(esempi): join joins the texts in the list putting between them the text written before the dot, here a new line."]
      ],
      code: "esempi = [\"cane -> animale\", \"rosa -> fiore\"]\nprompt = \"\\n\".join(esempi) + \"\\nmela ->\"\nprint(prompt)",
      sim: ["Guarda: join unisce i due esempi con un a capo in mezzo. Poi aggiungiamo il nuovo caso, «mela ->», senza risposta: è il modello a doverla completare, imitando gli esempi.", "Watch: join joins the two examples with a new line between them. Then we add the new case, “mela ->”, with no answer: the model must complete it, imitating the examples."],
      simCode: "esempi = [\"cane -> animale\", \"rosa -> fiore\"]\nprint(\"\\n\".join(esempi))",
      practice: {
        q: ["Che cosa significa few-shot?", "What does few-shot mean?"],
        options: [["Dare al modello pochi esempi già fatti nel prompt", "Giving the model a few ready-made examples in the prompt"], ["Fare poche domande al modello", "Asking the model few questions"], ["Usare un modello piccolo", "Using a small model"]],
        correct: 0,
        why: ["Few-shot vuol dire mostrare pochi esempi di domanda e risposta, così il modello imita lo schema.", "Few-shot means showing a few examples of question and answer, so the model imitates the pattern."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "esempi = [\"cane -> animale\", \"rosa -> fiore\"]\nprint(\"\\n\".join(esempi))",
        options: [
          { t: ["cane -> animale\nrosa -> fiore", "cane -> animale\nrosa -> fiore"], right: true, why: ["join unisce i due testi mettendo un a capo tra loro: due righe separate.", "join joins the two texts putting a new line between them: two separate lines."] },
          { t: ["cane -> animalerosa -> fiore", "cane -> animalerosa -> fiore"], right: false, why: ["Tra i due testi join mette \"\\n\", cioè un a capo: non restano attaccati.", "Between the two texts join puts \"\\n\", that is, a new line: they do not stay stuck together."] },
          { t: ["['cane -> animale', 'rosa -> fiore']", "['cane -> animale', 'rosa -> fiore']"], right: false, why: ["Quella sarebbe la lista stampata così com'è. join invece crea un unico testo.", "That would be the list printed as it is. join instead creates a single text."] }
        ],
        hint: ["Che cosa mette join tra un elemento e l'altro della lista?", "What does join put between one item of the list and the next?"]
      },
      compose: {
        q: ["Componi la riga che salva in prompt gli esempi uniti con un a capo tra loro, usando join.", "Build the line that saves in prompt the examples joined with a new line between them, using join."],
        pieces: ["prompt", "=", "\"\\n\"", ".", "join", "(", "esempi", ")", "split"],
        correct: ["prompt", "=", "\"\\n\"", ".", "join", "(", "esempi", ")"],
        why: ["join si scrive dopo il testo separatore: \"\\n\".join(esempi).", "join is written after the separator text: \"\\n\".join(esempi)."],
        solution: "prompt = \"\\n\".join(esempi)"
      },
      write: {
        q: ["Scrivi il codice che crea la lista esempi con \"cane -> animale\" e \"rosa -> fiore\", poi salva in prompt gli esempi uniti con un a capo tra loro usando join, con \"\\nmela ->\" aggiunto alla fine, e mostra prompt.", "Write the code that creates the esempi list with \"cane -> animale\" and \"rosa -> fiore\", then saves in prompt the examples joined with a new line between them using join, with \"\\nmela ->\" added at the end, and shows prompt."],
        hint: ["prompt = \"\\n\".join(esempi) + \"\\nmela ->\". Poi print(prompt).", "prompt = \"\\n\".join(esempi) + \"\\nmela ->\". Then print(prompt)."],
        solution: "esempi = [\"cane -> animale\", \"rosa -> fiore\"]\nprompt = \"\\n\".join(esempi) + \"\\nmela ->\"\nprint(prompt)",
        examples: ["esempi = [\"sole -> giorno\", \"luna -> notte\"]\nprompt = \"\\n\".join(esempi) + \"\\nstella ->\"\nprint(prompt)", "parole = [\"uno\", \"due\"]\nprint(\"-\".join(parole))"],
        check: { env: { esempi: ["cane -> animale", "rosa -> fiore"], prompt: "cane -> animale\nrosa -> fiore\nmela ->" }, output: ["cane -> animale\nrosa -> fiore\nmela ->"], contains: "join\\s*\\(\\s*esempi\\s*\\)" }
      }
    },
    {
      name: ["Esempi coerenti, stesso formato", "Consistent examples, same format"],
      explain: [
        ["Gli esempi devono essere coerenti: tutti con lo stesso formato. Se uno è «Film bello -> positivo» e l'altro «negativo: film brutto», il modello riceve segnali confusi.", "Examples must be consistent: all in the same format. If one is “Nice film -> positive” and the other “negative: bad film”, the model receives confusing signals."],
        ["Conviene anche mostrare casi diversi: per classificare un'opinione, un esempio positivo e uno negativo, non due positivi.", "It is also worth showing different cases: to classify an opinion, one positive example and one negative, not two positive ones."],
        ["Se un esempio è sbagliato, il modello può imitare l'errore. Gli esempi vanno controllati come le istruzioni.", "If an example is wrong, the model may imitate the mistake. Examples must be checked like instructions."]
      ],
      code: "esempi = [\"Film bello -> positivo\", \"Film brutto -> negativo\"]\nesempi.append(\"Libro interessante -> positivo\")\nprint(len(esempi))\nprint(esempi[2])",
      sim: ["Guarda: append aggiunge un terzo esempio alla lista, con lo stesso formato degli altri. len(esempi) ora vale 3 ed esempi[2] è l'esempio appena aggiunto.", "Watch: append adds a third example to the list, in the same format as the others. len(esempi) is now 3 and esempi[2] is the example just added."],
      simCode: "esempi = [\"Film bello -> positivo\"]\nesempi.append(\"Film brutto -> negativo\")\nprint(esempi)",
      practice: {
        q: ["Vuoi che il modello classifichi opinioni in positivo o negativo. Quali esempi sono migliori?", "You want the model to classify opinions as positive or negative. Which examples are better?"],
        options: [["Due esempi positivi", "Two positive examples"], ["Un esempio positivo e uno negativo, nello stesso formato", "One positive and one negative example, in the same format"], ["Esempi con formati tutti diversi", "Examples with all different formats"]],
        correct: 1,
        why: ["Casi diversi e stesso formato: così il modello capisce sia le due risposte possibili sia come scriverle.", "Different cases and the same format: this way the model understands both the two possible answers and how to write them."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "esempi = [\"Film bello -> positivo\"]\nesempi.append(\"Film brutto -> negativo\")\nprint(len(esempi))",
        options: [
          { t: ["1", "1"], right: false, why: ["La lista parte con 1 elemento, ma append ne aggiunge un secondo.", "The list starts with 1 item, but append adds a second one."] },
          { t: ["2", "2"], right: true, why: ["Dopo append la lista ha 2 esempi, quindi len(esempi) vale 2.", "After append the list has 2 examples, so len(esempi) is 2."] },
          { t: ["Film brutto -> negativo", "Film brutto -> negativo"], right: false, why: ["len(esempi) conta gli elementi, non mostra l'ultimo. Gli elementi sono 2.", "len(esempi) counts the items, it does not show the last one. There are 2 items."] }
        ],
        hint: ["Quanti elementi ha la lista dopo la riga con append?", "How many items does the list have after the append line?"]
      },
      compose: {
        q: ["Componi la riga che aggiunge alla lista esempi il testo \"Libro noioso -> negativo\".", "Build the line that adds the text \"Libro noioso -> negativo\" to the esempi list."],
        pieces: ["esempi", ".", "append", "(", "\"Libro noioso -> negativo\"", ")", "join"],
        correct: ["esempi", ".", "append", "(", "\"Libro noioso -> negativo\"", ")"],
        why: ["append si scrive dopo la lista, con un punto: esempi.append(...).", "append is written after the list, with a dot: esempi.append(...)."],
        solution: "esempi.append(\"Libro noioso -> negativo\")"
      },
      write: {
        q: ["Scrivi il codice che crea la lista esempi con \"Film bello -> positivo\" e \"Film brutto -> negativo\", poi aggiunge con append l'esempio \"Libro noioso -> negativo\", e mostra quanti esempi ci sono con len(esempi).", "Write the code that creates the esempi list with \"Film bello -> positivo\" and \"Film brutto -> negativo\", then adds with append the example \"Libro noioso -> negativo\", and shows how many examples there are with len(esempi)."],
        hint: ["Tre righe: la lista, esempi.append(...), poi print(len(esempi)).", "Three lines: the list, esempi.append(...), then print(len(esempi))."],
        solution: "esempi = [\"Film bello -> positivo\", \"Film brutto -> negativo\"]\nesempi.append(\"Libro noioso -> negativo\")\nprint(len(esempi))",
        examples: ["esempi = [\"cane -> animale\"]\nesempi.append(\"rosa -> fiore\")\nprint(len(esempi))", "colori = [\"rosso\"]\ncolori.append(\"blu\")\nprint(colori)"],
        check: { env: { esempi: ["Film bello -> positivo", "Film brutto -> negativo", "Libro noioso -> negativo"] }, output: ["3"], contains: "esempi\\.append\\s*\\(" }
      }
    },
    {
      name: ["Un finto modello che segue gli esempi", "A fake model that follows the examples"],
      explain: [
        ["Per capire l'idea, costruiamo una simulazione didattica: una funzione che classifica un'opinione con regole semplici scritte da noi.", "To understand the idea, let us build a teaching simulation: a function that classifies an opinion with simple rules written by us."],
        ["La funzione cerca la parola «bello» nel testo: se c'è, risponde «positivo». Se c'è «brutto», risponde «negativo». Altrimenti dice «non so».", "The function looks for the word “bello” in the text: if it is there, it answers “positivo”. If “brutto” is there, it answers “negativo”. Otherwise it says “non so”."],
        ["Un LLM vero non ha queste regole fisse: impara dagli esempi nel prompt. La nostra funzione serve solo a vedere il meccanismo in piccolo.", "A real LLM does not have these fixed rules: it learns from the examples in the prompt. Our function is only to see the mechanism in miniature."]
      ],
      code: "# Simulazione didattica: regole semplici, nessun modello vero\ndef classifica(testo):\n    if \"bello\" in testo.lower():\n        return \"positivo\"\n    elif \"brutto\" in testo.lower():\n        return \"negativo\"\n    return \"non so\"\nprint(classifica(\"Film bello\"))\nprint(classifica(\"Film brutto\"))",
      sim: ["Questa è una simulazione didattica. lower() rende il testo tutto minuscolo, così «Bello» e «bello» vengono trovati allo stesso modo. La parola «in» controlla se un testo sta dentro un altro testo.", "This is a teaching simulation. lower() makes the text all lowercase, so “Bello” and “bello” are found in the same way. The word “in” checks whether one text is inside another text."],
      simCode: "def classifica(testo):\n    if \"bello\" in testo.lower():\n        return \"positivo\"\n    return \"non so\"\nprint(classifica(\"Film bello\"))",
      practice: {
        q: ["Nella nostra simulazione, che cosa fa la funzione classifica?", "In our simulation, what does the classifica function do?"],
        options: [["Chiama un modello vero su internet", "It calls a real model on the internet"], ["Segue regole semplici scritte da noi, per esempio cerca la parola «bello»", "It follows simple rules written by us, for example it looks for the word “bello”"], ["Impara da sola dagli esempi", "It learns by itself from the examples"]],
        correct: 1,
        why: ["È una simulazione didattica: le regole sono scritte da noi nel codice. Un LLM vero invece usa gli esempi nel prompt.", "It is a teaching simulation: the rules are written by us in the code. A real LLM instead uses the examples in the prompt."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def classifica(testo):\n    if \"bello\" in testo.lower():\n        return \"positivo\"\n    elif \"brutto\" in testo.lower():\n        return \"negativo\"\n    return \"non so\"\nprint(classifica(\"Libro interessante\"))",
        options: [
          { t: ["positivo", "positivo"], right: false, why: ["Nel testo non c'è la parola \"bello\": c'è \"interessante\", che la regola non conosce.", "The text does not contain the word \"bello\": it contains \"interessante\", which the rule does not know."] },
          { t: ["negativo", "negativo"], right: false, why: ["Nel testo non c'è nemmeno la parola \"brutto\".", "The text does not contain the word \"brutto\" either."] },
          { t: ["non so", "non so"], right: true, why: ["Nessuna delle due parole cercate è nel testo, quindi la funzione arriva all'ultimo return: \"non so\".", "Neither of the two searched words is in the text, so the function reaches the last return: \"non so\"."] }
        ],
        hint: ["Controlla le due parole cercate: ci sono nel testo \"Libro interessante\"?", "Check the two searched words: are they in the text \"Libro interessante\"?"]
      },
      compose: {
        q: ["Componi la riga che controlla se la parola \"bello\" sta dentro testo, rendendolo prima tutto minuscolo.", "Build the line that checks whether the word \"bello\" is inside testo, first making it all lowercase."],
        pieces: ["if", "\"bello\"", "in", "testo", ".", "lower", "(", ")", ":", "upper"],
        correct: ["if", "\"bello\"", "in", "testo", ".", "lower", "(", ")", ":"],
        why: ["La parola in controlla se un testo sta dentro un altro. lower() rende tutto minuscolo.", "The word in checks whether one text is inside another. lower() makes everything lowercase."],
        solution: "if \"bello\" in testo.lower():"
      },
      write: {
        q: ["Scrivi una funzione classifica(testo) che restituisce \"positivo\" se \"bello\" sta in testo.lower(), \"negativo\" se ci sta \"brutto\", altrimenti \"non so\". Poi mostra classifica(\"Film bello\"). È una simulazione didattica con regole semplici.", "Write a function classifica(testo) that returns \"positivo\" if \"bello\" is in testo.lower(), \"negativo\" if \"brutto\" is in it, otherwise \"non so\". Then show classifica(\"Film bello\"). It is a teaching simulation with simple rules."],
        hint: ["Dentro la funzione: if con \"bello\" in testo.lower(), elif con \"brutto\", poi l'ultimo return. Alla fine print(classifica(\"Film bello\")).", "Inside the function: if with \"bello\" in testo.lower(), elif with \"brutto\", then the last return. At the end print(classifica(\"Film bello\"))."],
        solution: "def classifica(testo):\n    if \"bello\" in testo.lower():\n        return \"positivo\"\n    elif \"brutto\" in testo.lower():\n        return \"negativo\"\n    return \"non so\"\nprint(classifica(\"Film bello\"))",
        examples: ["def classifica(testo):\n    if \"sole\" in testo.lower():\n        return \"giorno\"\n    return \"non so\"\nprint(classifica(\"C'è il sole\"))", "def saluta(nome):\n    return \"Ciao \" + nome\nprint(saluta(\"Anna\"))"],
        check: { output: ["positivo"], contains: "(?=[\\s\\S]*\\bdef\\s+classifica\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\bin\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: costruisci un prompt few-shot completo. Crea la lista esempi con \"cane -> animale\", \"rosa -> fiore\" e \"sole -> stella\". Poi salva in prompt gli esempi uniti con join e un a capo tra loro, con \"\\nmela ->\" aggiunto alla fine. Mostra prompt.", "Mini-project: build a complete few-shot prompt. Create the esempi list with \"cane -> animale\", \"rosa -> fiore\" and \"sole -> stella\". Then save in prompt the examples joined with join and a new line between them, with \"\\nmela ->\" added at the end. Show prompt."],
    hint: ["prompt = \"\\n\".join(esempi) + \"\\nmela ->\". Poi print(prompt).", "prompt = \"\\n\".join(esempi) + \"\\nmela ->\". Then print(prompt)."],
    solution: "esempi = [\"cane -> animale\", \"rosa -> fiore\", \"sole -> stella\"]\nprompt = \"\\n\".join(esempi) + \"\\nmela ->\"\nprint(prompt)",
    examples: ["esempi = [\"Film bello -> positivo\", \"Film brutto -> negativo\"]\nprompt = \"\\n\".join(esempi) + \"\\nLibro noioso ->\"\nprint(prompt)", "parole = [\"uno\", \"due\", \"tre\"]\nprint(\"\\n\".join(parole))"],
    check: { env: { prompt: "cane -> animale\nrosa -> fiore\nsole -> stella\nmela ->" }, output: ["cane -> animale\nrosa -> fiore\nsole -> stella\nmela ->"], contains: "join\\s*\\(\\s*esempi\\s*\\)" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa fa un prompt few-shot?", "What does a few-shot prompt do?"],
      code: "esempi = [\"cane -> animale\", \"rosa -> fiore\"]\nprint(\"\\n\".join(esempi))",
      options: [
        { t: ["Mostra pochi esempi già fatti, così il modello imita lo schema", "It shows a few ready-made examples, so the model imitates the pattern"], right: true, why: ["Gli esempi mostrano domanda e risposta nello stesso formato: il modello continua lo schema.", "The examples show question and answer in the same format: the model continues the pattern."] },
        { t: ["Fa la domanda molte volte finché il modello risponde", "It asks the question many times until the model answers"], right: false, why: ["Few-shot riguarda gli esempi nel prompt, non il numero di domande.", "Few-shot is about the examples in the prompt, not the number of questions."] },
        { t: ["Rende il modello più veloce", "It makes the model faster"], right: false, why: ["Gli esempi aiutano a capire compito e formato, non la velocità.", "Examples help understand the task and format, not the speed."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista esempi con \"sole -> giorno\" e \"luna -> notte\", poi salva in prompt gli esempi uniti con join e un a capo tra loro, con \"\\nstella ->\" aggiunto alla fine, e mostra prompt.", "Write the code that creates the esempi list with \"sole -> giorno\" and \"luna -> notte\", then saves in prompt the examples joined with join and a new line between them, with \"\\nstella ->\" added at the end, and shows prompt."],
      solution: "esempi = [\"sole -> giorno\", \"luna -> notte\"]\nprompt = \"\\n\".join(esempi) + \"\\nstella ->\"\nprint(prompt)",
      check: { env: { prompt: "sole -> giorno\nluna -> notte\nstella ->" }, output: ["sole -> giorno\nluna -> notte\nstella ->"], contains: "join\\s*\\(\\s*esempi\\s*\\)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "esempi = [\"Film bello -> positivo\", \"Film brutto -> negativo\"]\nprint(esempi[1])",
      options: [
        { t: ["Film bello -> positivo", "Film bello -> positivo"], right: false, why: ["Quello è il primo esempio, con indice 0.", "That is the first example, with index 0."] },
        { t: ["Film brutto -> negativo", "Film brutto -> negativo"], right: true, why: ["Si conta da 0: esempi[1] è il secondo esempio.", "Counting starts from 0: esempi[1] is the second example."] },
        { t: ["2", "2"], right: false, why: ["2 sarebbe len(esempi), il numero di esempi. Qui chiediamo l'elemento con indice 1.", "2 would be len(esempi), the number of examples. Here we ask for the item with index 1."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista esempi con \"cane -> animale\", poi aggiunge con append l'esempio \"rosa -> fiore\", e mostra quanti esempi ci sono con len(esempi).", "Write the code that creates the esempi list with \"cane -> animale\", then adds with append the example \"rosa -> fiore\", and shows how many examples there are with len(esempi)."],
      solution: "esempi = [\"cane -> animale\"]\nesempi.append(\"rosa -> fiore\")\nprint(len(esempi))",
      check: { env: { esempi: ["cane -> animale", "rosa -> fiore"] }, output: ["2"], contains: "esempi\\.append\\s*\\(" }
    },
    {
      type: "choice",
      q: ["Un esempio nel prompt è sbagliato. Che cosa può succedere?", "One example in the prompt is wrong. What can happen?"],
      code: "esempi = [\"cane -> fiore\", \"rosa -> fiore\"]\nprint(esempi[0])",
      options: [
        { t: ["Niente: gli esempi non influenzano la risposta", "Nothing: examples do not influence the answer"], right: false, why: ["Gli esempi guidano il modello: se uno è sbagliato, può imitare l'errore.", "Examples guide the model: if one is wrong, it may imitate the mistake."] },
        { t: ["Il modello può imitare l'errore e rispondere in modo sbagliato", "The model may imitate the mistake and answer wrongly"], right: true, why: ["Il modello segue lo schema degli esempi, errori compresi: vanno controllati.", "The model follows the pattern of the examples, mistakes included: they must be checked."] },
        { t: ["Il modello corregge l'esempio da solo, sempre", "The model always corrects the example by itself"], right: false, why: ["Può succedere, ma non è garantito: meglio dare esempi corretti e coerenti.", "It can happen, but it is not guaranteed: better to give correct, consistent examples."] }
      ]
    }
  ]
},
{
  n: 30,
  level: 4,
  title: ["Temperatura e variabilità", "Temperature and variability"],
  objective: ["Capire la temperatura: bassa per risposte stabili, alta per risposte più varie.", "Understand temperature: low for stable answers, high for more varied answers."],
  guide: [
    ["La temperatura è un'impostazione che regola quanto le scelte del modello sono prevedibili.", "Temperature is a setting that controls how predictable the model's choices are."],
    ["Temperatura bassa: viene scelto quasi sempre il pezzo più probabile. Risposte simili e stabili.", "Low temperature: the most likely piece is almost always chosen. Similar, stable answers."],
    ["Temperatura alta: anche i pezzi meno probabili hanno spazio. Risposte più varie, ma anche più errori.", "High temperature: less likely pieces also get a chance. More varied answers, but also more mistakes."],
    ["La scala dipende dal servizio: nei nostri esempi usiamo valori da 0.0 a 1.0.", "The scale depends on the service: in our examples we use values from 0.0 to 1.0."]
  ],
  topics: [
    {
      name: ["Bassa o alta: che cosa cambia", "Low or high: what changes"],
      explain: [
        ["Ricordi le probabilità? A ogni passo il modello ha continuazioni più probabili e meno probabili. La temperatura regola quanto conta la probabilità nella scelta.", "Remember the probabilities? At each step the model has more likely and less likely continuations. Temperature controls how much probability matters in the choice."],
        ["Con temperatura bassa vince quasi sempre la continuazione più probabile: le risposte sono stabili e simili tra loro. Utile per fatti, calcoli e istruzioni precise.", "With low temperature the most likely continuation almost always wins: answers are stable and similar to each other. Useful for facts, calculations, and precise instructions."],
        ["Con temperatura alta anche le continuazioni meno probabili vengono scelte spesso: le risposte sono più varie e sorprendenti, ma aumentano gli errori. Utile per idee e storie.", "With high temperature less likely continuations are also chosen often: answers are more varied and surprising, but mistakes increase. Useful for ideas and stories."]
      ],
      code: "temperatura_bassa = 0.2\ntemperatura_alta = 0.9\nif temperatura_bassa < temperatura_alta:\n    print(\"La bassa è più prevedibile\")\nelse:\n    print(\"L'alta è più prevedibile\")",
      sim: ["Guarda: 0.2 è minore di 0.9, quindi la condizione è vera. Il numero più piccolo è la temperatura bassa: scelte più prevedibili.", "Watch: 0.2 is less than 0.9, so the condition is true. The smaller number is the low temperature: more predictable choices."],
      simCode: "temperatura = 0.2\nif temperatura < 0.5:\n    print(\"Risposte più stabili\")",
      practice: {
        q: ["Devi far riassumere un documento in modo preciso e sempre uguale. Quale temperatura conviene?", "You need a document summarised precisely and always the same way. Which temperature is better?"],
        options: [["Alta, così ogni volta è diverso", "High, so it is different every time"], ["Bassa, così le risposte sono stabili", "Low, so answers are stable"], ["La temperatura non conta mai", "Temperature never matters"]],
        correct: 1,
        why: ["Per compiti precisi conviene la temperatura bassa: vince la continuazione più probabile e le risposte sono stabili.", "For precise tasks low temperature is better: the most likely continuation wins and answers are stable."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "temperatura = 0.9\nif temperatura < 0.5:\n    print(\"Risposte più stabili\")\nelse:\n    print(\"Risposte più varie\")",
        options: [
          { t: ["Risposte più stabili", "More stable answers"], right: false, why: ["0.9 non è minore di 0.5: è una temperatura alta, quindi parte il ramo else.", "0.9 is not less than 0.5: it is a high temperature, so the else branch runs."] },
          { t: ["Risposte più varie", "More varied answers"], right: true, why: ["La condizione temperatura < 0.5 è falsa, quindi Python esegue l'else.", "The condition temperatura < 0.5 is false, so Python runs the else."] },
          { t: ["0.9", "0.9"], right: false, why: ["Nessuna print mostra temperatura: mostrano solo le due frasi.", "No print shows temperatura: they only show the two sentences."] }
        ],
        hint: ["Confronta 0.9 con 0.5: 0.9 è minore o maggiore?", "Compare 0.9 with 0.5: is 0.9 smaller or bigger?"]
      },
      compose: {
        q: ["Componi la riga che salva in temperatura il valore 0.2.", "Build the line that saves the value 0.2 in temperatura."],
        pieces: ["temperatura", "=", "0.2", "0.9"],
        correct: ["temperatura", "=", "0.2"],
        why: ["A sinistra dell'= va il nome temperatura, a destra il numero decimale 0.2, con il punto.", "The name temperatura goes on the left of the =, the decimal number 0.2 on the right, with a dot."],
        solution: "temperatura = 0.2"
      },
      write: {
        q: ["Scrivi il codice che salva temperatura = 0.2, poi con if e else mostra \"Risposte più stabili\" se temperatura è minore di 0.5, altrimenti mostra \"Risposte più varie\".", "Write the code that saves temperatura = 0.2, then with if and else shows \"Risposte più stabili\" if temperatura is less than 0.5, otherwise shows \"Risposte più varie\"."],
        hint: ["La riga if usa il segno <: if temperatura < 0.5:. Le print vanno rientrate.", "The if line uses the < sign: if temperatura < 0.5:. The prints are indented."],
        solution: "temperatura = 0.2\nif temperatura < 0.5:\n    print(\"Risposte più stabili\")\nelse:\n    print(\"Risposte più varie\")",
        examples: ["temperatura = 0.9\nif temperatura < 0.5:\n    print(\"Risposte più stabili\")\nelse:\n    print(\"Risposte più varie\")", "voto = 5\nif voto < 6:\n    print(\"Da riprovare\")\nelse:\n    print(\"Promosso\")"],
        check: { env: { temperatura: 0.2 }, output: ["Risposte più stabili"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)" }
      }
    },
    {
      name: ["Una simulazione della scelta", "A simulation of the choice"],
      explain: [
        ["Costruiamo una simulazione didattica: una funzione che, data la temperatura, dice che tipo di scelta fa il modello.", "Let us build a teaching simulation: a function that, given the temperature, says what kind of choice the model makes."],
        ["Se la temperatura è bassa, la funzione restituisce la parola più probabile, «tetto». Se è alta, restituisce una scelta più varia. È una semplificazione: nella realtà, con temperatura alta, la scelta cambia da una volta all'altra.", "If the temperature is low, the function returns the most likely word, “tetto”. If it is high, it returns a more varied choice. It is a simplification: in reality, with high temperature, the choice changes from one time to the next."],
        ["Importante: temperatura alta non significa risposte migliori o più intelligenti. Significa solo più varietà, e anche più rischio di errori.", "Important: high temperature does not mean better or smarter answers. It only means more variety, and also more risk of mistakes."]
      ],
      code: "# Simulazione didattica: mostra l'idea, non il caso vero\ndef scegli(temperatura):\n    if temperatura <= 0.3:\n        return \"tetto\"\n    return \"una scelta più varia\"\nprint(scegli(0.2))\nprint(scegli(0.9))",
      sim: ["Questa è una simulazione didattica. Con 0.2 la funzione restituisce «tetto», la scelta più probabile. Con 0.9 restituisce «una scelta più varia»: nella realtà cambierebbe da una volta all'altra.", "This is a teaching simulation. With 0.2 the function returns “tetto”, the most likely choice. With 0.9 it returns “una scelta più varia”: in reality it would change from one time to the next."],
      simCode: "def scegli(temperatura):\n    if temperatura <= 0.3:\n        return \"tetto\"\n    return \"una scelta più varia\"\nprint(scegli(0.2))",
      practice: {
        q: ["Con temperatura alta, le risposte sono migliori?", "With high temperature, are answers better?"],
        options: [["Sì, sempre più intelligenti", "Yes, always smarter"], ["No: sono più varie, ma anche con più rischio di errori", "No: they are more varied, but also with more risk of mistakes"], ["Sì, perché il modello pensa di più", "Yes, because the model thinks more"]],
        correct: 1,
        why: ["La temperatura regola solo la varietà delle scelte, non la qualità: alta significa più varietà e più errori possibili.", "Temperature only controls the variety of choices, not quality: high means more variety and more possible mistakes."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def scegli(temperatura):\n    if temperatura <= 0.3:\n        return \"tetto\"\n    return \"una scelta più varia\"\nprint(scegli(0.9))",
        options: [
          { t: ["tetto", "tetto"], right: false, why: ["«tetto» viene restituito solo se la temperatura è minore o uguale a 0.3. Qui è 0.9.", "“tetto” is returned only if the temperature is less than or equal to 0.3. Here it is 0.9."] },
          { t: ["una scelta più varia", "a more varied choice"], right: true, why: ["0.9 è maggiore di 0.3, quindi la funzione arriva all'ultimo return.", "0.9 is greater than 0.3, so the function reaches the last return."] },
          { t: ["0.9", "0.9"], right: false, why: ["La print mostra il valore restituito dalla funzione, non la temperatura.", "The print shows the value returned by the function, not the temperature."] }
        ],
        hint: ["Confronta 0.9 con 0.3: la condizione temperatura <= 0.3 è vera o falsa?", "Compare 0.9 with 0.3: is the condition temperatura <= 0.3 true or false?"]
      },
      compose: {
        q: ["Componi la riga che restituisce il testo \"tetto\".", "Build the line that returns the text \"tetto\"."],
        pieces: ["return", "\"tetto\"", "print"],
        correct: ["return", "\"tetto\""],
        why: ["return restituisce un valore a chi ha chiamato la funzione. print invece lo mostrerebbe soltanto.", "return gives a value back to whoever called the function. print would only show it."],
        solution: "return \"tetto\""
      },
      write: {
        q: ["Scrivi una funzione scegli(temperatura) che restituisce \"tetto\" se temperatura è minore o uguale a 0.3, altrimenti restituisce \"una scelta più varia\". Poi mostra scegli(0.2) e scegli(0.9), una per riga. È una simulazione didattica.", "Write a function scegli(temperatura) that returns \"tetto\" if temperatura is less than or equal to 0.3, otherwise returns \"una scelta più varia\". Then show scegli(0.2) and scegli(0.9), one per line. It is a teaching simulation."],
        hint: ["Dentro la funzione: una riga if con <=, un return rientrato, poi il secondo return. Alla fine due print.", "Inside the function: an if line with <=, an indented return, then the second return. At the end two prints."],
        solution: "def scegli(temperatura):\n    if temperatura <= 0.3:\n        return \"tetto\"\n    return \"una scelta più varia\"\nprint(scegli(0.2))\nprint(scegli(0.9))",
        examples: ["def scegli(temperatura):\n    if temperatura <= 0.3:\n        return \"sole\"\n    return \"una scelta più varia\"\nprint(scegli(0.1))", "def doppio(numero):\n    return numero * 2\nprint(doppio(4))"],
        check: { output: ["tetto", "una scelta più varia"], contains: "(?=[\\s\\S]*\\bdef\\s+scegli\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\bif\\b)" }
      }
    },
    {
      name: ["Scegliere in base al compito", "Choosing based on the task"],
      explain: [
        ["La temperatura giusta dipende dal compito. Fatti, calcoli, traduzioni e istruzioni precise: bassa. Idee, storie e nomi nuovi: più alta, ma senza esagerare.", "The right temperature depends on the task. Facts, calculations, translations, and precise instructions: low. Ideas, stories, and new names: higher, but without exaggerating."],
        ["Anche con temperatura bassa, la risposta non è garantita uguale o vera: è solo più stabile. La verifica resta necessaria.", "Even with low temperature, the answer is not guaranteed to be the same or true: it is only more stable. Checking is still necessary."],
        ["Nel codice possiamo scrivere compito e temperatura in un unico testo, per ricordare la scelta fatta.", "In code we can write task and temperature in a single text, to remember the choice made."]
      ],
      code: "compito = \"idee per una storia\"\ntemperatura = 0.8\nprompt = f\"Compito: {compito}. Temperatura: {temperatura}\"\nprint(prompt)",
      sim: ["Guarda: la f-string mette compito e temperatura nella frase. Per le idee abbiamo scelto 0.8, una temperatura alta: risposte più varie.", "Watch: the f-string puts task and temperature into the sentence. For ideas we chose 0.8, a high temperature: more varied answers."],
      simCode: "compito = \"idee per una storia\"\ntemperatura = 0.8\nprint(f\"{compito}: {temperatura}\")",
      practice: {
        q: ["Devi inventare nomi per un nuovo negozio. Quale temperatura conviene?", "You need to invent names for a new shop. Which temperature is better?"],
        options: [["Bassa, così propone sempre lo stesso nome", "Low, so it always suggests the same name"], ["Più alta, così propone nomi più vari", "Higher, so it suggests more varied names"], ["Zero sempre, per ogni compito", "Zero always, for every task"]],
        correct: 1,
        why: ["Per le idee serve varietà: una temperatura più alta fa scegliere anche continuazioni meno probabili.", "For ideas you need variety: a higher temperature also makes less likely continuations get chosen."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "compito = \"fatti storici\"\ntemperatura = 0.2\nprint(f\"{compito}: {temperatura}\")",
        options: [
          { t: ["fatti storici: 0.2", "fatti storici: 0.2"], right: true, why: ["La f-string mette i valori di compito e temperatura nella frase.", "The f-string puts the values of compito and temperatura into the sentence."] },
          { t: ["{compito}: {temperatura}", "{compito}: {temperatura}"], right: false, why: ["Con la f davanti, le parentesi graffe vengono sostituite dai valori.", "With the f in front, the curly braces are replaced by the values."] },
          { t: ["compito: temperatura", "compito: temperatura"], right: false, why: ["Non vengono scritti i nomi, ma i valori salvati: \"fatti storici\" e 0.2.", "The names are not written, but the saved values: \"fatti storici\" and 0.2."] }
        ],
        hint: ["Che cosa valgono compito e temperatura? Quei valori vanno nella frase.", "What are compito and temperatura worth? Those values go into the sentence."]
      },
      compose: {
        q: ["Componi la riga che salva in prompt la f-string \"Compito: {compito}. Temperatura: {temperatura}\"", "Build the line that saves in prompt the f-string \"Compito: {compito}. Temperatura: {temperatura}\""],
        pieces: ["prompt", "=", "f\"Compito: {compito}. Temperatura: {temperatura}\"", "\"compito temperatura\""],
        correct: ["prompt", "=", "f\"Compito: {compito}. Temperatura: {temperatura}\""],
        why: ["Nella f-string, {compito} e {temperatura} vengono sostituiti dai loro valori.", "In the f-string, {compito} and {temperatura} are replaced by their values."],
        solution: "prompt = f\"Compito: {compito}. Temperatura: {temperatura}\""
      },
      write: {
        q: ["Scrivi il codice che salva compito = \"fatti storici\" e temperatura = 0.2, poi salva in prompt il testo \"Compito: fatti storici. Temperatura: 0.2\" costruendolo con i due nomi, e mostra prompt. Puoi usare una f-string oppure + con str(temperatura).", "Write the code that saves compito = \"fatti storici\" and temperatura = 0.2, then saves in prompt the text \"Compito: fatti storici. Temperatura: 0.2\" building it with the two names, and shows prompt. You can use an f-string or + with str(temperatura)."],
        hint: ["prompt = f\"Compito: {compito}. Temperatura: {temperatura}\". Poi print(prompt).", "prompt = f\"Compito: {compito}. Temperatura: {temperatura}\". Then print(prompt)."],
        solution: "compito = \"fatti storici\"\ntemperatura = 0.2\nprompt = f\"Compito: {compito}. Temperatura: {temperatura}\"\nprint(prompt)",
        examples: ["compito = \"idee per una storia\"\ntemperatura = 0.8\nprompt = f\"Compito: {compito}. Temperatura: {temperatura}\"\nprint(prompt)", "nome = \"Anna\"\neta = 25\nprint(f\"{nome} ha {eta} anni\")"],
        check: { env: { prompt: "Compito: fatti storici. Temperatura: 0.2" }, output: ["Compito: fatti storici. Temperatura: 0.2"], contains: "(\\{compito\\}|compito\\s*\\+)[\\s\\S]*(\\{temperatura\\}|str\\s*\\(\\s*temperatura\\s*\\))" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: scrivi una funzione consiglio(compito) che restituisce 0.2 se compito è \"fatti\", 0.8 se compito è \"idee\", altrimenti 0.5. Poi mostra consiglio(\"fatti\") e consiglio(\"idee\"), una per riga.", "Mini-project: write a function consiglio(compito) that returns 0.2 if compito is \"fatti\", 0.8 if compito is \"idee\", otherwise 0.5. Then show consiglio(\"fatti\") and consiglio(\"idee\"), one per line."],
    hint: ["Dentro la funzione usa if, elif e l'ultimo return. Il confronto tra testi si fa con ==.", "Inside the function use if, elif and the last return. Comparing texts is done with ==."],
    solution: "def consiglio(compito):\n    if compito == \"fatti\":\n        return 0.2\n    elif compito == \"idee\":\n        return 0.8\n    return 0.5\nprint(consiglio(\"fatti\"))\nprint(consiglio(\"idee\"))",
    examples: ["def consiglio(compito):\n    if compito == \"storie\":\n        return 0.9\n    return 0.5\nprint(consiglio(\"storie\"))", "def saluta(nome):\n    if nome == \"Luca\":\n        return \"Ciao Luca\"\n    return \"Ciao\"\nprint(saluta(\"Luca\"))"],
    check: { output: ["0.2", "0.8"], contains: "(?=[\\s\\S]*\\bdef\\s+consiglio\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*==)" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa fa la temperatura bassa?", "What does low temperature do?"],
      code: "temperatura = 0.2\nprint(temperatura)",
      options: [
        { t: ["Fa scegliere quasi sempre la continuazione più probabile: risposte stabili", "It makes the most likely continuation almost always be chosen: stable answers"], right: true, why: ["Con temperatura bassa vince quasi sempre il pezzo più probabile.", "With low temperature the most likely piece almost always wins."] },
        { t: ["Rende le risposte sempre vere", "It makes answers always true"], right: false, why: ["Le rende più stabili, non vere: la verifica resta necessaria.", "It makes them more stable, not true: checking is still necessary."] },
        { t: ["Fa rispondere il modello più in fretta", "It makes the model answer faster"], right: false, why: ["La temperatura regola la varietà delle scelte, non la velocità.", "Temperature controls the variety of choices, not the speed."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che salva temperatura = 0.9, poi con if e else mostra \"Risposte più stabili\" se temperatura è minore di 0.5, altrimenti mostra \"Risposte più varie\".", "Write the code that saves temperatura = 0.9, then with if and else shows \"Risposte più stabili\" if temperatura is less than 0.5, otherwise shows \"Risposte più varie\"."],
      solution: "temperatura = 0.9\nif temperatura < 0.5:\n    print(\"Risposte più stabili\")\nelse:\n    print(\"Risposte più varie\")",
      check: { env: { temperatura: 0.9 }, output: ["Risposte più varie"], contains: "(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\belse\\b)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "def scegli(temperatura):\n    if temperatura <= 0.3:\n        return \"tetto\"\n    return \"una scelta più varia\"\nprint(scegli(0.1))",
      options: [
        { t: ["una scelta più varia", "a more varied choice"], right: false, why: ["0.1 è minore o uguale a 0.3, quindi la funzione restituisce subito \"tetto\".", "0.1 is less than or equal to 0.3, so the function immediately returns \"tetto\"."] },
        { t: ["tetto", "tetto"], right: true, why: ["La condizione temperatura <= 0.3 è vera: viene restituito \"tetto\".", "The condition temperatura <= 0.3 is true: \"tetto\" is returned."] },
        { t: ["0.1", "0.1"], right: false, why: ["La print mostra il valore restituito dalla funzione, non la temperatura.", "The print shows the value returned by the function, not the temperature."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi una funzione consiglio(compito) che restituisce 0.2 se compito è \"fatti\", altrimenti restituisce 0.8. Poi mostra consiglio(\"idee\").", "Write a function consiglio(compito) that returns 0.2 if compito is \"fatti\", otherwise returns 0.8. Then show consiglio(\"idee\")."],
      solution: "def consiglio(compito):\n    if compito == \"fatti\":\n        return 0.2\n    return 0.8\nprint(consiglio(\"idee\"))",
      check: { output: ["0.8"], contains: "(?=[\\s\\S]*\\bdef\\s+consiglio\\s*\\()(?=[\\s\\S]*\\breturn\\b)" }
    },
    {
      type: "choice",
      q: ["Per inventare idee per una storia, quale temperatura conviene?", "To invent ideas for a story, which temperature is better?"],
      code: "compito = \"idee per una storia\"\ntemperatura = 0.8\nprint(f\"{compito}: {temperatura}\")",
      options: [
        { t: ["Bassa, così le idee sono sempre le stesse", "Low, so the ideas are always the same"], right: false, why: ["Per le idee serve varietà: la temperatura bassa ripete le scelte più probabili.", "For ideas you need variety: low temperature repeats the most likely choices."] },
        { t: ["Più alta, così le idee sono più varie", "Higher, so the ideas are more varied"], right: true, why: ["Temperatura più alta: anche continuazioni meno probabili vengono scelte, idee più varie.", "Higher temperature: less likely continuations also get chosen, more varied ideas."] },
        { t: ["La temperatura cambia solo la velocità", "Temperature only changes the speed"], right: false, why: ["Cambia la varietà delle scelte, non la velocità.", "It changes the variety of choices, not the speed."] }
      ]
    }
  ]
},
{
  n: 31,
  level: 4,
  title: ["Limiti e allucinazioni", "Limits and hallucinations"],
  objective: ["Capire che il modello può inventare risposte false e imparare a verificarle sempre.", "Understand that the model can invent false answers and learn to always verify them."],
  guide: [
    ["Un'allucinazione è una risposta falsa detta con sicurezza, come se fosse vera.", "A hallucination is a false answer said with confidence, as if it were true."],
    ["Succede perché il modello prevede testo probabile, non controlla i fatti.", "It happens because the model predicts likely text, it does not check facts."],
    ["Nomi, date, numeri e citazioni inventati sono i casi più frequenti.", "Invented names, dates, numbers, and quotes are the most frequent cases."],
    ["Regola d'oro: verifica sempre le informazioni importanti su una fonte affidabile.", "Golden rule: always verify important information on a reliable source."]
  ],
  topics: [
    {
      name: ["Perché il modello inventa", "Why the model invents"],
      explain: [
        ["Un'allucinazione è una risposta inventata: falsa, ma scritta con sicurezza e con frasi ben fatte. Per esempio un libro che non esiste, con tanto di autore e anno.", "A hallucination is an invented answer: false, but written with confidence and well-made sentences. For example a book that does not exist, complete with author and year."],
        ["Succede perché il modello prevede il testo più probabile, non controlla se è vero. Se non sa una cosa, spesso completa lo stesso la frase in modo plausibile.", "It happens because the model predicts the most likely text, it does not check whether it is true. If it does not know something, it often completes the sentence anyway in a plausible way."],
        ["Altri limiti: le informazioni possono essere vecchie, e se il prompt è ambiguo la risposta può partire per un'altra strada. Il tono sicuro non è una prova.", "Other limits: information can be old, and if the prompt is ambiguous the answer can go down a different path. A confident tone is not proof."]
      ],
      code: "# Simulazione didattica: risponde solo a ciò che conosce\ndef rispondi(domanda):\n    if \"capitale della Francia\" in domanda:\n        return \"Parigi\"\n    return \"Non lo so\"\nprint(rispondi(\"Qual è la capitale della Francia?\"))\nprint(rispondi(\"Chi ha vinto la gara ieri?\"))",
      sim: ["Questa è una simulazione didattica: la nostra funzione, quando non conosce la risposta, dice «Non lo so». Un LLM vero invece spesso inventa una risposta plausibile: è l'allucinazione.", "This is a teaching simulation: our function, when it does not know the answer, says “Non lo so”. A real LLM instead often invents a plausible answer: that is the hallucination."],
      simCode: "def rispondi(domanda):\n    if \"capitale della Francia\" in domanda:\n        return \"Parigi\"\n    return \"Non lo so\"\nprint(rispondi(\"Chi ha vinto la gara ieri?\"))",
      practice: {
        q: ["Che cos'è un'allucinazione di un LLM?", "What is an LLM hallucination?"],
        options: [["Una risposta falsa detta con sicurezza", "A false answer said with confidence"], ["Un errore di stampa sullo schermo", "A printing error on the screen"], ["Una risposta troppo lunga", "An answer that is too long"]],
        correct: 0,
        why: ["L'allucinazione è testo inventato ma plausibile: suona vero, ma non lo è.", "A hallucination is invented but plausible text: it sounds true, but it is not."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def rispondi(domanda):\n    if \"capitale della Francia\" in domanda:\n        return \"Parigi\"\n    return \"Non lo so\"\nprint(rispondi(\"Qual è la capitale della Spagna?\"))",
        options: [
          { t: ["Parigi", "Parigi"], right: false, why: ["«Parigi» viene restituito solo se nella domanda c'è \"capitale della Francia\". Qui c'è la Spagna.", "“Parigi” is returned only if the question contains \"capitale della Francia\". Here it is Spain."] },
          { t: ["Madrid", "Madrid"], right: false, why: ["La nostra funzione simulata conosce una sola risposta: per il resto dice \"Non lo so\".", "Our simulated function knows only one answer: for the rest it says \"Non lo so\"."] },
          { t: ["Non lo so", "Non lo so"], right: true, why: ["La condizione è falsa, quindi la funzione arriva all'ultimo return: \"Non lo so\".", "The condition is false, so the function reaches the last return: \"Non lo so\"."] }
        ],
        hint: ["Nella domanda c'è esattamente il testo \"capitale della Francia\"?", "Does the question contain exactly the text \"capitale della Francia\"?"]
      },
      compose: {
        q: ["Componi la riga che restituisce il testo \"Non lo so\".", "Build the line that returns the text \"Non lo so\"."],
        pieces: ["return", "\"Non lo so\"", "\"Parigi\""],
        correct: ["return", "\"Non lo so\""],
        why: ["return restituisce il testo a chi ha chiamato la funzione.", "return gives the text back to whoever called the function."],
        solution: "return \"Non lo so\""
      },
      write: {
        q: ["Scrivi una funzione rispondi(domanda) che restituisce \"Parigi\" se \"capitale della Francia\" sta in domanda, altrimenti restituisce \"Non lo so\". Poi mostra rispondi(\"Chi ha vinto la gara ieri?\"). È una simulazione didattica.", "Write a function rispondi(domanda) that returns \"Parigi\" if \"capitale della Francia\" is in domanda, otherwise returns \"Non lo so\". Then show rispondi(\"Chi ha vinto la gara ieri?\"). It is a teaching simulation."],
        hint: ["Dentro la funzione: una riga if con in, un return rientrato, poi il secondo return. Alla fine la print con la chiamata.", "Inside the function: an if line with in, an indented return, then the second return. At the end the print with the call."],
        solution: "def rispondi(domanda):\n    if \"capitale della Francia\" in domanda:\n        return \"Parigi\"\n    return \"Non lo so\"\nprint(rispondi(\"Chi ha vinto la gara ieri?\"))",
        examples: ["def rispondi(domanda):\n    if \"capitale dell'Italia\" in domanda:\n        return \"Roma\"\n    return \"Non lo so\"\nprint(rispondi(\"Qual è la capitale dell'Italia?\"))", "def saluta(nome):\n    return \"Ciao \" + nome\nprint(saluta(\"Luca\"))"],
        check: { output: ["Non lo so"], contains: "(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\bin\\b)" }
      }
    },
    {
      name: ["Verificare sempre", "Always verify"],
      explain: [
        ["La difesa migliore è verificare. Per un fatto importante, controlla su una fonte affidabile: un sito ufficiale, un documento, una persona esperta.", "The best defence is to verify. For an important fact, check on a reliable source: an official website, a document, an expert person."],
        ["Puoi chiedere al modello le fonti, ma anche le fonti vanno controllate: a volte inventa pure quelle, con titoli e collegamenti falsi.", "You can ask the model for sources, but sources must be checked too: sometimes it invents those as well, with false titles and links."],
        ["Attenzione speciale a nomi, date, numeri, prezzi e citazioni: sono le cose inventate più spesso. E per decisioni importanti, salute o soldi, non fidarti solo del modello.", "Pay special attention to names, dates, numbers, prices, and quotes: they are the things invented most often. And for important decisions, health or money, do not trust only the model."]
      ],
      code: "verifiche = [\"Controlla la fonte\", \"Confronta con un sito ufficiale\", \"Controlla nomi, date e numeri\"]\nfor verifica in verifiche:\n    print(\"- \" + verifica)",
      sim: ["Guarda: il ciclo for prende un elemento alla volta dalla lista verifiche e lo mostra con un trattino davanti. È la nostra lista di controllo prima di usare una risposta.", "Watch: the for loop takes one item at a time from the verifiche list and shows it with a dash in front. It is our checklist before using an answer."],
      simCode: "verifiche = [\"Controlla la fonte\", \"Controlla i numeri\"]\nfor verifica in verifiche:\n    print(\"- \" + verifica)",
      practice: {
        q: ["Il modello ti dà una data e un nome di legge. Che cosa fai prima di usarli?", "The model gives you a date and the name of a law. What do you do before using them?"],
        options: [["Li uso subito: il modello suona sicuro", "I use them right away: the model sounds confident"], ["Li controllo su una fonte affidabile", "I check them on a reliable source"], ["Chiedo al modello se è sicuro e mi fido della risposta", "I ask the model if it is sure and trust the answer"]],
        correct: 1,
        why: ["Date e nomi sono tra le cose inventate più spesso: vanno controllati su una fonte affidabile.", "Dates and names are among the things invented most often: they must be checked on a reliable source."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "verifiche = [\"Controlla la fonte\", \"Controlla i numeri\"]\nfor verifica in verifiche:\n    print(\"- \" + verifica)",
        options: [
          { t: ["- Controlla la fonte\n- Controlla i numeri", "- Controlla la fonte\n- Controlla i numeri"], right: true, why: ["Il ciclo mostra ogni elemento della lista, uno per riga, con un trattino davanti.", "The loop shows each item of the list, one per line, with a dash in front."] },
          { t: ["- Controlla i numeri\n- Controlla la fonte", "- Controlla i numeri\n- Controlla la fonte"], right: false, why: ["Il ciclo segue l'ordine della lista: prima \"Controlla la fonte\".", "The loop follows the order of the list: first \"Controlla la fonte\"."] },
          { t: ["verifica\nverifica", "verifica\nverifica"], right: false, why: ["Python usa il valore di verifica a ogni giro, non la parola verifica.", "Python uses the value of verifica at each turn, not the word verifica."] }
        ],
        hint: ["Il ciclo prende gli elementi in ordine, dal primo all'ultimo.", "The loop takes the items in order, from first to last."]
      },
      compose: {
        q: ["Componi la riga che inizia un ciclo for sugli elementi della lista verifiche, chiamando ogni elemento verifica.", "Build the line that starts a for loop over the items of the verifiche list, calling each item verifica."],
        pieces: ["for", "verifica", "in", "verifiche", ":", "while"],
        correct: ["for", "verifica", "in", "verifiche", ":"],
        why: ["La riga for si scrive: for, nome dell'elemento, in, lista, due punti.", "The for line is written: for, item name, in, list, colon."],
        solution: "for verifica in verifiche:"
      },
      write: {
        q: ["Scrivi il codice che crea la lista verifiche con \"Controlla la fonte\", \"Confronta con un sito ufficiale\" e \"Controlla nomi, date e numeri\", poi con un ciclo for mostra ogni elemento con \"- \" davanti.", "Write the code that creates the verifiche list with \"Controlla la fonte\", \"Confronta con un sito ufficiale\" and \"Controlla nomi, date e numeri\", then with a for loop shows each item with \"- \" in front."],
        hint: ["Prima la lista tra parentesi quadre. Poi for verifica in verifiche: e la print rientrata con \"- \" + verifica.", "First the list in square brackets. Then for verifica in verifiche: and the indented print with \"- \" + verifica."],
        solution: "verifiche = [\"Controlla la fonte\", \"Confronta con un sito ufficiale\", \"Controlla nomi, date e numeri\"]\nfor verifica in verifiche:\n    print(\"- \" + verifica)",
        examples: ["verifiche = [\"Controlla la fonte\", \"Controlla i numeri\"]\nfor verifica in verifiche:\n    print(\"- \" + verifica)", "colori = [\"rosso\", \"blu\"]\nfor colore in colori:\n    print(colore)"],
        check: { env: { verifiche: ["Controlla la fonte", "Confronta con un sito ufficiale", "Controlla nomi, date e numeri"] }, output: ["- Controlla la fonte", "- Confronta con un sito ufficiale", "- Controlla nomi, date e numeri"], contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*verifiche" }
      }
    },
    {
      name: ["Dati personali: prudenza", "Personal data: be careful"],
      explain: [
        ["Nel prompt non scrivere dati personali o segreti: password, documenti, dati di clienti o di altre persone. Il testo che invii esce dal tuo computer.", "Do not write personal or secret data in the prompt: passwords, documents, data about clients or other people. The text you send leaves your computer."],
        ["Se ti serve aiuto su un caso vero, descrivilo in generale e sostituisci i nomi con segnaposto come [nome] o [città]. Il modello capisce lo stesso.", "If you need help with a real case, describe it in general terms and replace names with placeholders such as [nome] or [città]. The model understands anyway."],
        ["Vale anche al contrario: se il modello ti chiede dati personali, non darli. Per chiedere aiuto basta quasi sempre una descrizione generale.", "It also works the other way: if the model asks you for personal data, do not give it. To ask for help, a general description is almost always enough."]
      ],
      code: "problema = \"la caldaia si spegne dopo pochi minuti\"\nprompt = f\"Aiutami con questo problema generale: {problema}. Non usare dati personali.\"\nprint(prompt)",
      sim: ["Guarda: nel prompt c'è solo la descrizione generale del problema, senza nomi, indirizzi o documenti. Così si chiede aiuto senza esporre dati personali.", "Watch: in the prompt there is only the general description of the problem, with no names, addresses, or documents. This is how you ask for help without exposing personal data."],
      simCode: "problema = \"il computer è lento\"\nprint(f\"Aiutami: {problema}\")",
      practice: {
        q: ["Quale prompt è prudente?", "Which prompt is careful?"],
        options: [["Ecco nome, indirizzo e documento del cliente: scrivigli una lettera", "Here are the client's name, address and document: write him a letter"], ["Un cliente ha la caldaia che si spegne: che controlli posso suggerire?", "A client has a boiler that turns off: what checks can I suggest?"], ["La mia password è questa: ricordala per dopo", "My password is this: remember it for later"]],
        correct: 1,
        why: ["La descrizione generale basta per chiedere aiuto, senza inviare dati personali o segreti.", "A general description is enough to ask for help, without sending personal or secret data."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "testo = \"Cliente: [nome], problema: caldaia spenta\"\nprint(testo)",
        options: [
          { t: ["Cliente: [nome], problema: caldaia spenta", "Cliente: [nome], problema: caldaia spenta"], right: true, why: ["La print mostra il testo così com'è, con il segnaposto [nome] al posto del nome vero.", "The print shows the text as it is, with the placeholder [nome] instead of the real name."] },
          { t: ["Cliente: Luca, problema: caldaia spenta", "Cliente: Luca, problema: caldaia spenta"], right: false, why: ["Nel codice non c'è nessun nome vero: c'è il segnaposto [nome], ed è giusto così.", "In the code there is no real name: there is the placeholder [nome], and that is how it should be."] },
          { t: ["testo", "testo"], right: false, why: ["Python mostra il valore salvato con il nome testo, non la parola testo.", "Python shows the value saved with the name testo, not the word testo."] }
        ],
        hint: ["La print mostra il valore di testo, parola per parola.", "The print shows the value of testo, word by word."]
      },
      compose: {
        q: ["Componi la riga che salva in testo il testo \"Cliente: [nome], problema: caldaia spenta\".", "Build the line that saves in testo the text \"Cliente: [nome], problema: caldaia spenta\"."],
        pieces: ["testo", "=", "\"Cliente: [nome], problema: caldaia spenta\"", "\"Cliente: Luca\""],
        correct: ["testo", "=", "\"Cliente: [nome], problema: caldaia spenta\""],
        why: ["Il segnaposto [nome] sostituisce il nome vero: così non invii dati personali.", "The placeholder [nome] replaces the real name: this way you do not send personal data."],
        solution: "testo = \"Cliente: [nome], problema: caldaia spenta\""
      },
      write: {
        q: ["Scrivi il codice che salva problema = \"la caldaia si spegne dopo pochi minuti\", poi salva in prompt il testo \"Aiutami con questo problema generale: la caldaia si spegne dopo pochi minuti. Non usare dati personali.\" costruendolo con il nome problema, e mostra prompt. Puoi usare una f-string oppure +.", "Write the code that saves problema = \"la caldaia si spegne dopo pochi minuti\", then saves in prompt the text \"Aiutami con questo problema generale: la caldaia si spegne dopo pochi minuti. Non usare dati personali.\" building it with the name problema, and shows prompt. You can use an f-string or +."],
        hint: ["prompt = f\"Aiutami con questo problema generale: {problema}. Non usare dati personali.\" Poi print(prompt).", "prompt = f\"Aiutami con questo problema generale: {problema}. Non usare dati personali.\" Then print(prompt)."],
        solution: "problema = \"la caldaia si spegne dopo pochi minuti\"\nprompt = f\"Aiutami con questo problema generale: {problema}. Non usare dati personali.\"\nprint(prompt)",
        examples: ["problema = \"il computer è lento\"\nprompt = \"Aiutami con questo problema generale: \" + problema + \". Non usare dati personali.\"\nprint(prompt)", "nome = \"Anna\"\nprint(f\"Ciao {nome}\")"],
        check: { env: { prompt: "Aiutami con questo problema generale: la caldaia si spegne dopo pochi minuti. Non usare dati personali." }, output: ["Aiutami con questo problema generale: la caldaia si spegne dopo pochi minuti. Non usare dati personali."], contains: "(\\{problema\\}|\\+\\s*problema|problema\\s*\\+)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto: scrivi una funzione controlla(risposta, fonte_verificata) che restituisce \"Puoi usarla\" se fonte_verificata è vero, altrimenti restituisce \"Verifica prima\". Poi mostra controlla(\"La data è il 3 maggio\", False).", "Mini-project: write a function controlla(risposta, fonte_verificata) that returns \"Puoi usarla\" if fonte_verificata is true, otherwise returns \"Verifica prima\". Then show controlla(\"La data è il 3 maggio\", False)."],
    hint: ["Dentro la funzione: if fonte_verificata: con un return rientrato, poi il secondo return. False significa falso.", "Inside the function: if fonte_verificata: with an indented return, then the second return. False means false."],
    solution: "def controlla(risposta, fonte_verificata):\n    if fonte_verificata:\n        return \"Puoi usarla\"\n    return \"Verifica prima\"\nprint(controlla(\"La data è il 3 maggio\", False))",
    examples: ["def controlla(risposta, fonte_verificata):\n    if fonte_verificata:\n        return \"Puoi usarla\"\n    return \"Verifica prima\"\nprint(controlla(\"Il prezzo è 50 euro\", True))", "def saluta(nome):\n    return \"Ciao \" + nome\nprint(saluta(\"Anna\"))"],
    check: { output: ["Verifica prima"], contains: "(?=[\\s\\S]*\\bdef\\s+controlla\\s*\\()(?=[\\s\\S]*\\bif\\b)(?=[\\s\\S]*\\breturn\\b)" }
  },
  test: [
    {
      type: "choice",
      q: ["Il modello cita un libro con autore e anno, ma il libro non esiste. Che cosa è successo?", "The model quotes a book with author and year, but the book does not exist. What happened?"],
      code: "risposta = \"Lo dice il libro di Mario Rossi del 1998\"\nprint(risposta)",
      options: [
        { t: ["Un'allucinazione: una risposta inventata detta con sicurezza", "A hallucination: an invented answer said with confidence"], right: true, why: ["Il modello ha previsto testo plausibile invece di controllare i fatti.", "The model predicted plausible text instead of checking the facts."] },
        { t: ["Un guasto del computer", "A computer failure"], right: false, why: ["Non è un guasto: è il modo in cui il modello prevede il testo.", "It is not a failure: it is how the model predicts text."] },
        { t: ["Il libro esiste di sicuro, lo dice il modello", "The book surely exists, the model says so"], right: false, why: ["Il tono sicuro non è una prova: nomi e citazioni vanno verificati.", "A confident tone is not proof: names and quotes must be verified."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi una funzione rispondi(domanda) che restituisce \"Roma\" se \"capitale dell'Italia\" sta in domanda, altrimenti restituisce \"Non lo so\". Poi mostra rispondi(\"Qual è la capitale dell'Italia?\").", "Write a function rispondi(domanda) that returns \"Roma\" if \"capitale dell'Italia\" is in domanda, otherwise returns \"Non lo so\". Then show rispondi(\"Qual è la capitale dell'Italia?\")."],
      solution: "def rispondi(domanda):\n    if \"capitale dell'Italia\" in domanda:\n        return \"Roma\"\n    return \"Non lo so\"\nprint(rispondi(\"Qual è la capitale dell'Italia?\"))",
      check: { output: ["Roma"], contains: "(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\bin\\b)" }
    },
    {
      type: "choice",
      q: ["Che cosa mostra questo codice?", "What does this code show?"],
      code: "verifiche = [\"Controlla la fonte\"]\nfor verifica in verifiche:\n    print(\"- \" + verifica)",
      options: [
        { t: ["- Controlla la fonte", "- Controlla la fonte"], right: true, why: ["Il ciclo prende l'unico elemento e lo mostra con un trattino davanti.", "The loop takes the only item and shows it with a dash in front."] },
        { t: ["Controlla la fonte", "Controlla la fonte"], right: false, why: ["Davanti all'elemento viene unito anche \"- \", il trattino con lo spazio.", "In front of the item \"- \" is also joined, the dash with the space."] },
        { t: ["- verifica", "- verifica"], right: false, why: ["Python usa il valore di verifica, non la parola verifica.", "Python uses the value of verifica, not the word verifica."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista verifiche con \"Controlla la fonte\" e \"Controlla i numeri\", poi con un ciclo for mostra ogni elemento con \"- \" davanti.", "Write the code that creates the verifiche list with \"Controlla la fonte\" and \"Controlla i numeri\", then with a for loop shows each item with \"- \" in front."],
      solution: "verifiche = [\"Controlla la fonte\", \"Controlla i numeri\"]\nfor verifica in verifiche:\n    print(\"- \" + verifica)",
      check: { env: { verifiche: ["Controlla la fonte", "Controlla i numeri"] }, output: ["- Controlla la fonte", "- Controlla i numeri"], contains: "\\bfor\\b[^\\n]*\\bin\\b[^\\n]*verifiche" }
    },
    {
      type: "choice",
      q: ["Devi chiedere aiuto su un caso di un cliente. Che cosa scrivi nel prompt?", "You need to ask for help about a client's case. What do you write in the prompt?"],
      code: "testo = \"Cliente: [nome], problema: caldaia spenta\"\nprint(testo)",
      options: [
        { t: ["Nome, indirizzo e documento del cliente", "The client's name, address, and document"], right: false, why: ["Sono dati personali: non vanno inviati al modello.", "That is personal data: it must not be sent to the model."] },
        { t: ["Una descrizione generale, con segnaposto come [nome] al posto dei dati veri", "A general description, with placeholders such as [nome] instead of real data"], right: true, why: ["La descrizione generale basta per l'aiuto e non espone dati personali.", "A general description is enough for help and does not expose personal data."] },
        { t: ["La password del cliente, così il modello entra nel suo account", "The client's password, so the model can enter his account"], right: false, why: ["Le password non si condividono mai, con nessuno e con nessun modello.", "Passwords are never shared, with anyone and with no model."] }
      ]
    }
  ]
},
{
  n: 32,
  level: 4,
  title: ["Mini-progetto: prompt e finto modello", "Mini-project: prompts and a fake model"],
  objective: ["Mettere insieme tutto il livello: scrivere prompt completi e provarli con un finto modello simulato in Python.", "Put the whole level together: write complete prompts and try them with a fake model simulated in Python."],
  guide: [
    ["Un prompt completo ha istruzione, contesto e formato. Se serve, anche esempi.", "A complete prompt has instruction, context, and format. If needed, examples too."],
    ["Qui proviamo i prompt con un finto modello: una funzione Python con regole semplici.", "Here we try prompts with a fake model: a Python function with simple rules."],
    ["È una simulazione didattica: nessuna API vera, nessuna chiave, nessuna connessione.", "It is a teaching simulation: no real API, no key, no connection."],
    ["Alla fine c'è il test finale di tutto il livello.", "At the end there is the final test for the whole level."]
  ],
  topics: [
    {
      name: ["Costruire il prompt completo", "Building the complete prompt"],
      explain: [
        ["Ripassiamo: un prompt chiaro dice che cosa fare (istruzione), dà le informazioni utili (contesto) e dice la forma della risposta (formato).", "Let us review: a clear prompt says what to do (instruction), gives the useful information (context), and says the shape of the answer (format)."],
        ["Nel codice teniamo le tre parti in tre nomi separati e le uniamo in un unico testo su più righe: così è facile cambiare una parte sola.", "In code we keep the three parts in three separate names and join them into a single multi-line text: this way it is easy to change just one part."],
        ["Prima di inviare un prompt vero, rileggilo: una persona capirebbe che cosa vuoi, per chi è e in che forma deve rispondere?", "Before sending a real prompt, read it again: would a person understand what you want, who it is for, and in what shape they must answer?"]
      ],
      code: "istruzione = \"Spiega che cosa sono i token\"\ncontesto = \"a chi sta imparando Python da zero\"\nformato = \"un elenco di 3 punti\"\nprompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\"\nprint(prompt)",
      sim: ["Guarda: la f-string unisce le tre parti, e \\n manda a capo a ogni parte. Il prompt finale si legge come una piccola scheda: compito, contesto, formato.", "Watch: the f-string joins the three parts, and \\n starts a new line at each part. The final prompt reads like a small card: task, context, format."],
      simCode: "istruzione = \"Spiega i token\"\nformato = \"un elenco di 3 punti\"\nprint(f\"{istruzione}\\nFormato: {formato}\")",
      practice: {
        q: ["Quali sono le tre parti di un prompt chiaro?", "What are the three parts of a clear prompt?"],
        options: [["Istruzione, contesto e formato", "Instruction, context, and format"], ["Titolo, firma e data", "Title, signature, and date"], ["Domanda ripetuta tre volte", "The question repeated three times"]],
        correct: 0,
        why: ["Istruzione: che cosa fare. Contesto: le informazioni utili. Formato: la forma della risposta.", "Instruction: what to do. Context: the useful information. Format: the shape of the answer."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "istruzione = \"Spiega i token\"\nformato = \"una sola frase\"\nprint(f\"{istruzione}\\nFormato: {formato}\")",
        options: [
          { t: ["Spiega i token\nFormato: una sola frase", "Explain tokens\nFormat: a single sentence"], right: true, why: ["La f-string mette i valori nella frase e \\n manda a capo: due righe.", "The f-string puts the values into the sentence and \\n starts a new line: two lines."] },
          { t: ["Spiega i token Formato: una sola frase", "Explain tokens Format: a single sentence"], right: false, why: ["Tra le due parti c'è \\n, che manda a capo: sono due righe, non una.", "Between the two parts there is \\n, which starts a new line: they are two lines, not one."] },
          { t: ["{istruzione}\nFormato: {formato}", "{istruzione}\nFormato: {formato}"], right: false, why: ["Con la f davanti, le parentesi graffe vengono sostituite dai valori.", "With the f in front, the curly braces are replaced by the values."] }
        ],
        hint: ["Che cosa fa \\n dentro un testo?", "What does \\n do inside a text?"]
      },
      compose: {
        q: ["Componi la riga che salva in prompt l'istruzione e il formato su due righe, in una f-string.", "Build the line that saves in prompt the instruction and the format on two lines, in an f-string."],
        pieces: ["prompt", "=", "f\"{istruzione}\\nFormato: {formato}\"", "\"istruzione formato\""],
        correct: ["prompt", "=", "f\"{istruzione}\\nFormato: {formato}\""],
        why: ["Nella f-string, \\n manda a capo tra l'istruzione e la riga del formato.", "In the f-string, \\n starts a new line between the instruction and the format line."],
        solution: "prompt = f\"{istruzione}\\nFormato: {formato}\""
      },
      write: {
        q: ["Scrivi il codice che salva istruzione = \"Spiega che cosa è la temperatura\", contesto = \"a chi sta imparando Python da zero\" e formato = \"una sola frase\", poi salva in prompt un testo su tre righe: la prima è l'istruzione, la seconda inizia con \"Contesto: \" e la terza con \"Formato: \", costruendolo con i tre nomi. Mostra prompt.", "Write the code that saves istruzione = \"Spiega che cosa è la temperatura\", contesto = \"a chi sta imparando Python da zero\" and formato = \"una sola frase\", then saves in prompt a three-line text: the first is the instruction, the second starts with \"Contesto: \" and the third with \"Formato: \", building it with the three names. Show prompt."],
        hint: ["prompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\". Poi print(prompt).", "prompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\". Then print(prompt)."],
        solution: "istruzione = \"Spiega che cosa è la temperatura\"\ncontesto = \"a chi sta imparando Python da zero\"\nformato = \"una sola frase\"\nprompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\"\nprint(prompt)",
        examples: ["istruzione = \"Spiega i token\"\ncontesto = \"a un principiante\"\nformato = \"un elenco di 3 punti\"\nprompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\"\nprint(prompt)", "nome = \"Luca\"\nprint(f\"Ciao {nome}\\nCome stai?\")"],
        check: { env: { prompt: "Spiega che cosa è la temperatura\nContesto: a chi sta imparando Python da zero\nFormato: una sola frase" }, output: ["Spiega che cosa è la temperatura\nContesto: a chi sta imparando Python da zero\nFormato: una sola frase"], contains: "(\\{istruzione\\}|istruzione\\s*\\+)[\\s\\S]*(\\{contesto\\}|\\+\\s*contesto)[\\s\\S]*(\\{formato\\}|\\+\\s*formato)" }
      }
    },
    {
      name: ["Il finto modello simulato", "The simulated fake model"],
      explain: [
        ["Ora costruiamo un finto modello: una funzione Python che riceve un prompt e restituisce una risposta seguendo regole semplici scritte da noi.", "Now let us build a fake model: a Python function that receives a prompt and returns an answer following simple rules written by us."],
        ["Se nel prompt c'è la parola «elenco», risponde con un elenco. Se c'è «riassumi», risponde con un riassunto. Altrimenti dà una risposta generica.", "If the prompt contains the word “elenco”, it answers with a list. If it contains “riassumi”, it answers with a summary. Otherwise it gives a generic answer."],
        ["Diciamolo chiaro: è una simulazione didattica. Nessuna API vera, nessuna chiave, nessuna connessione a internet. Un modello vero prevede token con le probabilità, non segue regole fisse.", "Let us be clear: it is a teaching simulation. No real API, no key, no internet connection. A real model predicts tokens with probabilities, it does not follow fixed rules."]
      ],
      code: "# Simulazione didattica: finto modello, nessuna API vera\ndef finto_modello(prompt):\n    testo = prompt.lower()\n    if \"elenco\" in testo:\n        return \"1. Primo punto\\n2. Secondo punto\"\n    elif \"riassumi\" in testo:\n        return \"Riassunto simulato del testo.\"\n    return \"Risposta simulata generica.\"\nprint(finto_modello(\"Dammi un elenco di consigli\"))",
      sim: ["Questa è una simulazione didattica. La funzione rende il prompt tutto minuscolo con lower(), poi cerca le parole «elenco» e «riassumi». Qui trova «elenco» e restituisce un elenco di due punti.", "This is a teaching simulation. The function makes the prompt all lowercase with lower(), then looks for the words “elenco” and “riassumi”. Here it finds “elenco” and returns a two-point list."],
      simCode: "def finto_modello(prompt):\n    if \"elenco\" in prompt.lower():\n        return \"1. Primo punto\\n2. Secondo punto\"\n    return \"Risposta simulata generica.\"\nprint(finto_modello(\"Dammi un elenco\"))",
      practice: {
        q: ["Che cos'è il nostro finto modello?", "What is our fake model?"],
        options: [["Un modello vero collegato a internet", "A real model connected to the internet"], ["Una funzione Python con regole semplici: una simulazione didattica", "A Python function with simple rules: a teaching simulation"], ["Un programma che richiede una chiave segreta", "A program that requires a secret key"]],
        correct: 1,
        why: ["È solo una funzione con regole scritte da noi: nessuna API, nessuna chiave, nessuna connessione.", "It is only a function with rules written by us: no API, no key, no connection."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def finto_modello(prompt):\n    testo = prompt.lower()\n    if \"elenco\" in testo:\n        return \"1. Primo punto\\n2. Secondo punto\"\n    elif \"riassumi\" in testo:\n        return \"Riassunto simulato del testo.\"\n    return \"Risposta simulata generica.\"\nprint(finto_modello(\"Riassumi questa storia\"))",
        options: [
          { t: ["1. Primo punto\n2. Secondo punto", "1. Primo punto\n2. Secondo punto"], right: false, why: ["L'elenco viene restituito solo se nel prompt c'è la parola \"elenco\". Qui c'è \"riassumi\".", "The list is returned only if the prompt contains the word \"elenco\". Here it contains \"riassumi\"."] },
          { t: ["Riassunto simulato del testo.", "Riassunto simulato del testo."], right: true, why: ["Nel prompt, reso minuscolo, c'è la parola \"riassumi\": parte il ramo elif.", "In the prompt, made lowercase, there is the word \"riassumi\": the elif branch runs."] },
          { t: ["Risposta simulata generica.", "Risposta simulata generica."], right: false, why: ["La risposta generica arriva solo se non c'è né \"elenco\" né \"riassumi\".", "The generic answer comes only if there is neither \"elenco\" nor \"riassumi\"."] }
        ],
        hint: ["Cerca nel prompt le due parole chiave: «elenco» e «riassumi». Quale c'è?", "Look in the prompt for the two key words: “elenco” and “riassumi”. Which one is there?"]
      },
      compose: {
        q: ["Componi la riga che controlla se la parola \"elenco\" sta dentro testo.", "Build the line that checks whether the word \"elenco\" is inside testo."],
        pieces: ["if", "\"elenco\"", "in", "testo", ":", "not"],
        correct: ["if", "\"elenco\"", "in", "testo", ":"],
        why: ["La parola in controlla se un testo sta dentro un altro testo. La riga if finisce con i due punti.", "The word in checks whether one text is inside another text. The if line ends with a colon."],
        solution: "if \"elenco\" in testo:"
      },
      write: {
        q: ["Scrivi una funzione finto_modello(prompt) che rende il prompt minuscolo, restituisce \"1. Primo punto\\n2. Secondo punto\" se contiene \"elenco\", \"Riassunto simulato del testo.\" se contiene \"riassumi\", altrimenti \"Risposta simulata generica.\". Poi mostra finto_modello(\"Dammi un elenco di consigli\"). È una simulazione didattica, senza API vere.", "Write a function finto_modello(prompt) that makes the prompt lowercase, returns \"1. Primo punto\\n2. Secondo punto\" if it contains \"elenco\", \"Riassunto simulato del testo.\" if it contains \"riassumi\", otherwise \"Risposta simulata generica.\". Then show finto_modello(\"Dammi un elenco di consigli\"). It is a teaching simulation, with no real APIs."],
        hint: ["Prima testo = prompt.lower(). Poi if con \"elenco\" in testo, elif con \"riassumi\", poi l'ultimo return. Alla fine la print con la chiamata.", "First testo = prompt.lower(). Then if with \"elenco\" in testo, elif with \"riassumi\", then the last return. At the end the print with the call."],
        solution: "def finto_modello(prompt):\n    testo = prompt.lower()\n    if \"elenco\" in testo:\n        return \"1. Primo punto\\n2. Secondo punto\"\n    elif \"riassumi\" in testo:\n        return \"Riassunto simulato del testo.\"\n    return \"Risposta simulata generica.\"\nprint(finto_modello(\"Dammi un elenco di consigli\"))",
        examples: ["def finto_modello(prompt):\n    if \"ciao\" in prompt.lower():\n        return \"Ciao! Risposta simulata.\"\n    return \"Risposta simulata generica.\"\nprint(finto_modello(\"Ciao, come stai?\"))", "def saluta(nome):\n    return \"Ciao \" + nome\nprint(saluta(\"Anna\"))"],
        check: { output: ["1. Primo punto\n2. Secondo punto"], contains: "(?=[\\s\\S]*\\bdef\\s+finto_modello\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\bin\\b)" }
      }
    },
    {
      name: ["Provare e migliorare il prompt", "Trying and improving the prompt"],
      explain: [
        ["Un buon modo di lavorare: prova il prompt, guarda la risposta, poi migliora il prompt. Se la risposta è troppo lunga, aggiungi il formato. Se è fuori tema, aggiungi contesto.", "A good way to work: try the prompt, look at the answer, then improve the prompt. If the answer is too long, add the format. If it is off topic, add context."],
        ["Con la nostra simulazione possiamo anche controllare il prompt: una funzione che cerca le parole «contesto» e «formato» e dice se il prompt è completo.", "With our simulation we can also check the prompt: a function that looks for the words “contesto” and “formato” and says whether the prompt is complete."],
        ["La parola and significa «e»: la condizione è vera solo se sono vere entrambe le parti. Qui: «contesto» nel testo e «formato» nel testo.", "The word and means “and”: the condition is true only if both parts are true. Here: “contesto” in the text and “formato” in the text."]
      ],
      code: "# Simulazione didattica: controllo semplice del prompt\ndef valuta_prompt(prompt):\n    testo = prompt.lower()\n    if \"contesto\" in testo and \"formato\" in testo:\n        return \"Prompt completo\"\n    return \"Aggiungi contesto e formato\"\nprint(valuta_prompt(\"Spiega i token\"))\nprint(valuta_prompt(\"Spiega i token\\nContesto: a un principiante\\nFormato: un elenco\"))",
      sim: ["Questa è una simulazione didattica. Il primo prompt non ha né contesto né formato: la funzione chiede di aggiungerli. Il secondo li ha entrambi, quindi la condizione con and è vera.", "This is a teaching simulation. The first prompt has neither context nor format: the function asks to add them. The second has both, so the condition with and is true."],
      simCode: "def valuta_prompt(prompt):\n    testo = prompt.lower()\n    if \"contesto\" in testo and \"formato\" in testo:\n        return \"Prompt completo\"\n    return \"Aggiungi contesto e formato\"\nprint(valuta_prompt(\"Spiega i token\"))",
      practice: {
        q: ["La risposta del modello è troppo lunga e disordinata. Che cosa aggiungi al prompt?", "The model's answer is too long and messy. What do you add to the prompt?"],
        options: [["Il formato, per esempio un elenco di 3 punti", "The format, for example a list of 3 points"], ["La stessa domanda in maiuscolo", "The same question in capital letters"], ["Dati personali, così risponde meglio", "Personal data, so it answers better"]],
        correct: 0,
        why: ["Il formato dice la forma della risposta: con un elenco di 3 punti diventa breve e ordinata.", "The format states the shape of the answer: with a list of 3 points it becomes short and tidy."]
      },
      choice: {
        q: ["Che cosa mostra questo codice?", "What does this code show?"],
        code: "def valuta_prompt(prompt):\n    testo = prompt.lower()\n    if \"contesto\" in testo and \"formato\" in testo:\n        return \"Prompt completo\"\n    return \"Aggiungi contesto e formato\"\nprint(valuta_prompt(\"Spiega i token\\nFormato: un elenco\"))",
        options: [
          { t: ["Prompt completo", "Prompt completo"], right: false, why: ["Nel prompt c'è \"formato\" ma manca \"contesto\": con and servono entrambe le parole.", "The prompt contains \"formato\" but \"contesto\" is missing: with and both words are needed."] },
          { t: ["Aggiungi contesto e formato", "Aggiungi contesto e formato"], right: true, why: ["La condizione con and è falsa perché manca \"contesto\", quindi arriva l'ultimo return.", "The condition with and is false because \"contesto\" is missing, so the last return is reached."] },
          { t: ["Spiega i token", "Spiega i token"], right: false, why: ["La print mostra il valore restituito dalla funzione, non il prompt.", "The print shows the value returned by the function, not the prompt."] }
        ],
        hint: ["Con and la condizione è vera solo se ci sono entrambe le parole. Controllale una a una.", "With and the condition is true only if both words are there. Check them one by one."]
      },
      compose: {
        q: ["Componi la riga che controlla se in testo ci sono sia \"contesto\" sia \"formato\".", "Build the line that checks whether testo contains both \"contesto\" and \"formato\"."],
        pieces: ["if", "\"contesto\"", "in", "testo", "and", "\"formato\"", "in", "testo", ":", "or"],
        correct: ["if", "\"contesto\"", "in", "testo", "and", "\"formato\"", "in", "testo", ":"],
        why: ["La parola and unisce due condizioni: devono essere vere entrambe.", "The word and joins two conditions: both must be true."],
        solution: "if \"contesto\" in testo and \"formato\" in testo:"
      },
      write: {
        q: ["Scrivi una funzione valuta_prompt(prompt) che rende il prompt minuscolo e restituisce \"Prompt completo\" se contiene sia \"contesto\" sia \"formato\", altrimenti restituisce \"Aggiungi contesto e formato\". Poi mostra valuta_prompt(\"Spiega i token\\nContesto: a un principiante\\nFormato: un elenco\"). È una simulazione didattica.", "Write a function valuta_prompt(prompt) that makes the prompt lowercase and returns \"Prompt completo\" if it contains both \"contesto\" and \"formato\", otherwise returns \"Aggiungi contesto e formato\". Then show valuta_prompt(\"Spiega i token\\nContesto: a un principiante\\nFormato: un elenco\"). It is a teaching simulation."],
        hint: ["Prima testo = prompt.lower(). Poi la riga if con le due condizioni unite da and. Alla fine la print con la chiamata.", "First testo = prompt.lower(). Then the if line with the two conditions joined by and. At the end the print with the call."],
        solution: "def valuta_prompt(prompt):\n    testo = prompt.lower()\n    if \"contesto\" in testo and \"formato\" in testo:\n        return \"Prompt completo\"\n    return \"Aggiungi contesto e formato\"\nprint(valuta_prompt(\"Spiega i token\\nContesto: a un principiante\\nFormato: un elenco\"))",
        examples: ["def valuta_prompt(prompt):\n    testo = prompt.lower()\n    if \"formato\" in testo:\n        return \"Ha il formato\"\n    return \"Manca il formato\"\nprint(valuta_prompt(\"Spiega i token\\nFormato: un elenco\"))", "def saluta(nome):\n    return \"Ciao \" + nome\nprint(saluta(\"Luca\"))"],
        check: { output: ["Prompt completo"], contains: "(?=[\\s\\S]*\\bdef\\s+valuta_prompt\\s*\\()(?=[\\s\\S]*\\band\\b)(?=[\\s\\S]*\\breturn\\b)" }
      }
    }
  ],
  mini: {
    q: ["Mini-progetto finale del livello: costruisci un prompt completo e provalo con il finto modello. Salva istruzione = \"Dammi consigli per studiare Python\", contesto = \"studio da zero, 20 minuti al giorno\" e formato = \"un elenco di 3 punti\". Salva in prompt un testo su tre righe: istruzione, riga \"Contesto: \" e riga \"Formato: \", costruendolo con i tre nomi. Poi scrivi la funzione finto_modello(prompt) della simulazione: prompt minuscolo, \"1. Primo punto\\n2. Secondo punto\" se contiene \"elenco\", altrimenti \"Risposta simulata generica.\". Salva in risposta il risultato di finto_modello(prompt). Mostra prompt e poi mostra risposta.", "Final mini-project of the level: build a complete prompt and try it with the fake model. Save istruzione = \"Dammi consigli per studiare Python\", contesto = \"studio da zero, 20 minuti al giorno\" and formato = \"un elenco di 3 punti\". Save in prompt a three-line text: instruction, a \"Contesto: \" line and a \"Formato: \" line, building it with the three names. Then write the simulation function finto_modello(prompt): lowercase prompt, \"1. Primo punto\\n2. Secondo punto\" if it contains \"elenco\", otherwise \"Risposta simulata generica.\". Save in risposta the result of finto_modello(prompt). Show prompt and then show risposta."],
    hint: ["Ordine: le tre parti, il prompt con la f-string, la funzione finto_modello, risposta = finto_modello(prompt), poi print(prompt) e print(risposta). Ricorda: nel prompt c'è la parola «elenco», dentro il formato.", "Order: the three parts, the prompt with the f-string, the finto_modello function, risposta = finto_modello(prompt), then print(prompt) and print(risposta). Remember: the prompt contains the word “elenco”, inside the format."],
    solution: "istruzione = \"Dammi consigli per studiare Python\"\ncontesto = \"studio da zero, 20 minuti al giorno\"\nformato = \"un elenco di 3 punti\"\nprompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\"\ndef finto_modello(prompt):\n    testo = prompt.lower()\n    if \"elenco\" in testo:\n        return \"1. Primo punto\\n2. Secondo punto\"\n    return \"Risposta simulata generica.\"\nrisposta = finto_modello(prompt)\nprint(prompt)\nprint(risposta)",
    examples: ["istruzione = \"Dammi consigli per dormire meglio\"\ncontesto = \"vado a letto tardi\"\nformato = \"un elenco di 3 punti\"\nprompt = f\"{istruzione}\\nContesto: {contesto}\\nFormato: {formato}\"\ndef finto_modello(prompt):\n    if \"elenco\" in prompt.lower():\n        return \"1. Primo punto\\n2. Secondo punto\"\n    return \"Risposta simulata generica.\"\nrisposta = finto_modello(prompt)\nprint(prompt)\nprint(risposta)", "def saluta(nome):\n    return \"Ciao \" + nome\nrisposta = saluta(\"Anna\")\nprint(risposta)"],
    check: { env: { prompt: "Dammi consigli per studiare Python\nContesto: studio da zero, 20 minuti al giorno\nFormato: un elenco di 3 punti", risposta: "1. Primo punto\n2. Secondo punto" }, output: ["Dammi consigli per studiare Python\nContesto: studio da zero, 20 minuti al giorno\nFormato: un elenco di 3 punti", "1. Primo punto\n2. Secondo punto"], contains: "(?=[\\s\\S]*\\bdef\\s+finto_modello\\s*\\()(?=[\\s\\S]*(\\{istruzione\\}|istruzione\\s*\\+))(?=[\\s\\S]*finto_modello\\s*\\(\\s*prompt\\s*\\))" }
  },
  test: [
    {
      type: "choice",
      q: ["Che cosa fa un LLM e che cosa sono i token?", "What does an LLM do and what are tokens?"],
      code: "frase = \"Il gatto dorme\"\nprint(frase.split())",
      options: [
        { t: ["Prevede il pezzo di testo successivo; i token sono i pezzetti in cui il testo viene diviso", "It predicts the next piece of text; tokens are the small pieces the text is split into"], right: true, why: ["Il modello divide il testo in token e prevede il token successivo, uno alla volta.", "The model splits text into tokens and predicts the next token, one at a time."] },
        { t: ["Cerca risposte già pronte; i token sono le password", "It looks for ready-made answers; tokens are passwords"], right: false, why: ["Non cerca risposte pronte e i token non sono password: sono pezzetti di testo.", "It does not look for ready-made answers and tokens are not passwords: they are small pieces of text."] },
        { t: ["Controlla i fatti prima di rispondere; i token sono le fonti", "It checks facts before answering; tokens are the sources"], right: false, why: ["Il modello prevede testo probabile, non controlla i fatti. I token sono pezzetti di testo.", "The model predicts likely text, it does not check facts. Tokens are small pieces of text."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi il codice che crea la lista esempi con \"cane -> animale\" e \"rosa -> fiore\", poi salva in prompt gli esempi uniti con join e un a capo tra loro, con \"\\nmela ->\" aggiunto alla fine, e mostra prompt.", "Write the code that creates the esempi list with \"cane -> animale\" and \"rosa -> fiore\", then saves in prompt the examples joined with join and a new line between them, with \"\\nmela ->\" added at the end, and shows prompt."],
      solution: "esempi = [\"cane -> animale\", \"rosa -> fiore\"]\nprompt = \"\\n\".join(esempi) + \"\\nmela ->\"\nprint(prompt)",
      check: { env: { prompt: "cane -> animale\nrosa -> fiore\nmela ->" }, output: ["cane -> animale\nrosa -> fiore\nmela ->"], contains: "join\\s*\\(\\s*esempi\\s*\\)" }
    },
    {
      type: "choice",
      q: ["Per un compito preciso e sempre uguale, quale temperatura conviene? E per le idee?", "For a precise task that must always be the same, which temperature is better? And for ideas?"],
      code: "temperatura = 0.2\nprint(temperatura)",
      options: [
        { t: ["Bassa per il compito preciso, più alta per le idee", "Low for the precise task, higher for ideas"], right: true, why: ["Bassa: risposte stabili. Più alta: risposte più varie, utili per le idee.", "Low: stable answers. Higher: more varied answers, useful for ideas."] },
        { t: ["Alta per il compito preciso, bassa per le idee", "High for the precise task, low for ideas"], right: false, why: ["È il contrario: alta significa più varietà e più errori possibili.", "It is the opposite: high means more variety and more possible mistakes."] },
        { t: ["La temperatura non cambia mai niente", "Temperature never changes anything"], right: false, why: ["Cambia quanto le scelte sono prevedibili: stabili con temperatura bassa, varie con temperatura alta.", "It changes how predictable the choices are: stable with low temperature, varied with high temperature."] }
      ]
    },
    {
      type: "write",
      q: ["Scrivi una funzione finto_modello(prompt) che restituisce \"1. Primo punto\\n2. Secondo punto\" se \"elenco\" sta in prompt.lower(), altrimenti restituisce \"Risposta simulata generica.\". Poi mostra finto_modello(\"Dammi un elenco di consigli\").", "Write a function finto_modello(prompt) that returns \"1. Primo punto\\n2. Secondo punto\" if \"elenco\" is in prompt.lower(), otherwise returns \"Risposta simulata generica.\". Then show finto_modello(\"Dammi un elenco di consigli\")."],
      solution: "def finto_modello(prompt):\n    if \"elenco\" in prompt.lower():\n        return \"1. Primo punto\\n2. Secondo punto\"\n    return \"Risposta simulata generica.\"\nprint(finto_modello(\"Dammi un elenco di consigli\"))",
      check: { output: ["1. Primo punto\n2. Secondo punto"], contains: "(?=[\\s\\S]*\\bdef\\s+finto_modello\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\bin\\b)" }
    },
    {
      type: "choice",
      q: ["Il modello risponde con una data precisa, con tono molto sicuro. Che cosa fai?", "The model answers with a precise date, in a very confident tone. What do you do?"],
      code: "risposta = \"È successo il 3 maggio 1998\"\nprint(risposta)",
      options: [
        { t: ["La uso subito: il tono sicuro è una prova", "I use it right away: the confident tone is proof"], right: false, why: ["Il tono sicuro non prova niente: date e numeri sono inventati spesso.", "A confident tone proves nothing: dates and numbers are often invented."] },
        { t: ["La verifico su una fonte affidabile prima di usarla", "I verify it on a reliable source before using it"], right: true, why: ["Le allucinazioni suonano sicure: le informazioni importanti si verificano sempre.", "Hallucinations sound confident: important information is always verified."] },
        { t: ["Chiedo al modello se è sicuro e mi fido", "I ask the model if it is sure and trust it"], right: false, why: ["Anche la risposta «sono sicuro» è testo previsto: non è una verifica.", "Even the answer “I am sure” is predicted text: it is not a verification."] }
      ]
    }
  ]
}
];
