// Livello 4 extra: Transformer intuitivo, prompt completo, addestramento e conoscenza.
// Ogni testo visibile e' una coppia [italiano, inglese]. Il codice Python resta uguale nelle due lingue.
// Tutte le simulazioni sono didattiche e dichiarate: finto modello simulato, nessun modello vero,
// nessuna API vera, nessuna chiave, nessun costo.
var LESSON_DEFS_XL4 = [
  {
    "n": 401,
    "seq": 27.5,
    "level": 4,
    "title": [
      "Transformer intuitivo: attenzione alle parole",
      "Intuitive Transformer: attention to words"
    ],
    "objective": [
      "Capire in modo intuitivo che cosa fa un Transformer: ogni parola guarda le altre e dà più peso a quelle utili per capire la frase. È una semplificazione dichiarata, non la matematica vera.",
      "Understand intuitively what a Transformer does: each word looks at the others and gives more weight to the ones that help understand the sentence. This is a declared simplification, not the real maths."
    ],
    "guide": [
      [
        "Transformer è il tipo di architettura, cioè di struttura, usato da molti LLM moderni.",
        "Transformer is the type of architecture, that is structure, used by many modern LLMs."
      ],
      [
        "La sua idea chiave si chiama attenzione: ogni parola guarda le altre parole della frase.",
        "Its key idea is called attention: each word looks at the other words in the sentence."
      ],
      [
        "Non tutte le parole contano uguale: quelle più utili ricevono un peso più alto.",
        "Not all words count the same: the most useful ones receive a higher weight."
      ],
      [
        "Qui usiamo numeri inventati e un finto modello simulato: è una semplificazione dichiarata.",
        "Here we use invented numbers and a simulated fake model: it is a declared simplification."
      ]
    ],
    "topics": [
      {
        "name": [
          "Ogni parola guarda le altre",
          "Each word looks at the others"
        ],
        "explain": [
          [
            "Nella frase «Il gatto dorme sul tetto», per capire la parola «dorme» aiuta sapere chi dorme: «gatto». La parola «il» invece aggiunge poco.",
            "In the sentence “The cat sleeps on the roof”, to understand the word “sleeps” it helps to know who sleeps: “cat”. The word “the” instead adds little."
          ],
          [
            "L'attenzione è il meccanismo con cui il modello decide, per ogni parola, quanto guardare ciascuna delle altre parole. A parole più utili dà un peso più alto.",
            "Attention is the mechanism by which the model decides, for each word, how much to look at each of the other words. It gives a higher weight to more useful words."
          ],
          [
            "Nella nostra simulazione didattica i pesi sono numeri inventati da noi in un dizionario. In un Transformer vero i pesi sono calcolati dal modello, con molta matematica che qui saltiamo: semplificazione dichiarata.",
            "In our teaching simulation the weights are numbers invented by us in a dictionary. In a real Transformer the weights are calculated by the model, with a lot of maths that we skip here: a declared simplification."
          ]
        ],
        "code": "# Finto modello simulato, dichiarato: pesi di attenzione inventati da noi\nattenzione = {\"gatto\": 0.7, \"tetto\": 0.2, \"il\": 0.1}\nprint(attenzione[\"gatto\"])\nprint(attenzione[\"il\"])",
        "sim": [
          "Questo è un finto modello simulato, dichiarato: il dizionario attenzione dice quanto la parola «dorme» guarda le altre. «gatto» ha peso 0.7, cioè conta molto; «il» ha peso 0.1, cioè conta poco.",
          "This is a declared simulated fake model: the attenzione dictionary says how much the word “sleeps” looks at the others. “gatto” has weight 0.7, that is it counts a lot; “il” has weight 0.1, that is it counts little."
        ],
        "simCode": "attenzione = {\"gatto\": 0.7, \"tetto\": 0.2, \"il\": 0.1}\nprint(attenzione[\"tetto\"])",
        "practice": {
          "q": [
            "Che cosa fa il meccanismo di attenzione?",
            "What does the attention mechanism do?"
          ],
          "options": [
            [
              "Cancella le parole difficili dalla frase",
              "It deletes the difficult words from the sentence"
            ],
            [
              "Decide quanto ogni parola deve guardare le altre, dando più peso a quelle utili",
              "It decides how much each word should look at the others, giving more weight to the useful ones"
            ],
            [
              "Traduce la frase in un'altra lingua",
              "It translates the sentence into another language"
            ]
          ],
          "correct": 1,
          "why": [
            "L'attenzione assegna pesi: parole più utili per capire il contesto contano di più.",
            "Attention assigns weights: words that are more useful for understanding the context count more."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "attenzione = {\"gatto\": 0.7, \"tetto\": 0.2, \"il\": 0.1}\nprint(attenzione[\"il\"])",
          "options": [
            {
              "t": [
                "0.7",
                "0.7"
              ],
              "right": false,
              "why": [
                "0.7 è il peso di «gatto». Qui chiediamo il peso di «il».",
                "0.7 is the weight of “gatto”. Here we ask for the weight of “il”."
              ]
            },
            {
              "t": [
                "0.1",
                "0.1"
              ],
              "right": true,
              "why": [
                "Alla chiave \"il\" è collegato il numero 0.1.",
                "The key \"il\" is linked to the number 0.1."
              ]
            },
            {
              "t": [
                "il",
                "il"
              ],
              "right": false,
              "why": [
                "attenzione[\"il\"] dà il valore collegato alla chiave, non la chiave stessa.",
                "attenzione[\"il\"] gives the value linked to the key, not the key itself."
              ]
            }
          ],
          "hint": [
            "Cerca la chiave \"il\" nel dizionario e guarda il suo valore.",
            "Look for the key \"il\" in the dictionary and check its value."
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che mostra il peso di attenzione di «gatto».",
            "Build the line that shows the attention weight of “gatto”."
          ],
          "pieces": [
            "print",
            "(",
            "attenzione",
            "[",
            "\"gatto\"",
            "]",
            ")",
            "\"il\""
          ],
          "correct": [
            "print",
            "(",
            "attenzione",
            "[",
            "\"gatto\"",
            "]",
            ")"
          ],
          "why": [
            "Per prendere un valore da un dizionario si scrive il nome, poi la chiave tra parentesi quadre.",
            "To take a value from a dictionary you write the name, then the key in square brackets."
          ],
          "solution": "print(attenzione[\"gatto\"])"
        },
        "write": {
          "q": [
            "Scrivi il codice che crea il dizionario attenzione con \"gatto\": 0.7, \"tetto\": 0.2 e \"il\": 0.1, poi mostra il peso di \"gatto\". Puoi scriverlo in qualsiasi forma corretta equivalente.",
            "Write the code that creates the attenzione dictionary with \"gatto\": 0.7, \"tetto\": 0.2 and \"il\": 0.1, then shows the weight of \"gatto\". You can write it in any equivalent correct form."
          ],
          "hint": [
            "Prima la riga con il dizionario tra parentesi graffe. Poi print con attenzione[\"gatto\"].",
            "First the line with the dictionary in curly braces. Then print with attenzione[\"gatto\"]."
          ],
          "solution": "attenzione = {\"gatto\": 0.7, \"tetto\": 0.2, \"il\": 0.1}\nprint(attenzione[\"gatto\"])",
          "examples": [
            "attenzione = {\"cane\": 0.6, \"casa\": 0.4}\nprint(attenzione[\"cane\"])",
            "pesi = {\"sole\": 0.9}\nprint(pesi[\"sole\"])"
          ],
          "check": {
            "output": [
              "0.7"
            ],
            "contains": "attenzione\\s*(=|\\[)"
          }
        }
      },
      {
        "name": [
          "Il contesto cambia il significato",
          "Context changes the meaning"
        ],
        "explain": [
          [
            "La parola «banca» può significare due cose: la sponda di un fiume oppure l'istituto dove tieni i soldi. Da sola, la parola non basta: serve il contesto.",
            "The Italian word “banca” can mean two things: the bank of a river or the institution where you keep money. On its own, the word is not enough: context is needed."
          ],
          [
            "Con l'attenzione, «banca» guarda le parole vicine. Se vicino c'è «fiume», contano le parole del fiume; se vicino c'è «conto», contano le parole dei soldi.",
            "With attention, “banca” looks at the nearby words. If “fiume” (river) is nearby, the river words count; if “conto” (account) is nearby, the money words count."
          ],
          [
            "Nel nostro finto modello simulato questa scelta è una regola fissa scritta da noi con un if. Un Transformer vero non ha regole scritte a mano: i pesi li ha imparati durante l'addestramento.",
            "In our simulated fake model this choice is a fixed rule written by us with an if. A real Transformer has no hand-written rules: it learned the weights during training."
          ]
        ],
        "code": "# Finto modello simulato, dichiarato: regola fissa nostra, nessun modello vero\ndef significato(contesto):\n    if contesto == \"fiume\":\n        return \"sponda del fiume\"\n    return \"istituto di credito\"\nprint(significato(\"fiume\"))\nprint(significato(\"conto\"))",
        "sim": [
          "Questo è un finto modello simulato, dichiarato: la funzione significato guarda la parola di contesto e sceglie il significato. È una regola nostra, non il calcolo vero di un Transformer.",
          "This is a declared simulated fake model: the significato function looks at the context word and chooses the meaning. It is our rule, not the real calculation of a Transformer."
        ],
        "simCode": "def significato(contesto):\n    if contesto == \"fiume\":\n        return \"sponda del fiume\"\n    return \"istituto di credito\"\nprint(significato(\"conto\"))",
        "practice": {
          "q": [
            "Perché la stessa parola può essere capita in due modi diversi dal modello?",
            "Why can the same word be understood in two different ways by the model?"
          ],
          "options": [
            [
              "Perché il modello tira a sorte",
              "Because the model draws lots"
            ],
            [
              "Perché guarda le parole vicine: il contesto cambia quali parole contano",
              "Because it looks at the nearby words: context changes which words count"
            ],
            [
              "Perché le parole cambiano significato ogni giorno",
              "Because words change meaning every day"
            ]
          ],
          "correct": 1,
          "why": [
            "L'attenzione pesa le parole del contesto: parole vicine diverse portano a significati diversi.",
            "Attention weighs the context words: different nearby words lead to different meanings."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "def significato(contesto):\n    if contesto == \"fiume\":\n        return \"sponda del fiume\"\n    return \"istituto di credito\"\nprint(significato(\"conto\"))",
          "options": [
            {
              "t": [
                "sponda del fiume",
                "sponda del fiume"
              ],
              "right": false,
              "why": [
                "Quella risposta esce solo se contesto vale \"fiume\". Qui vale \"conto\".",
                "That answer comes out only if contesto is \"fiume\". Here it is \"conto\"."
              ]
            },
            {
              "t": [
                "istituto di credito",
                "istituto di credito"
              ],
              "right": true,
              "why": [
                "La condizione è falsa, quindi la funzione arriva all'ultimo return.",
                "The condition is false, so the function reaches the last return."
              ]
            },
            {
              "t": [
                "conto",
                "conto"
              ],
              "right": false,
              "why": [
                "La funzione restituisce un significato, non la parola di contesto.",
                "The function returns a meaning, not the context word."
              ]
            }
          ],
          "hint": [
            "Confronta il contesto passato, \"conto\", con la parola cercata dall'if.",
            "Compare the context passed, \"conto\", with the word the if looks for."
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che controlla se il contesto è \"fiume\".",
            "Build the line that checks whether the context is \"fiume\"."
          ],
          "pieces": [
            "if",
            "contesto",
            "==",
            "\"fiume\"",
            ":",
            "="
          ],
          "correct": [
            "if",
            "contesto",
            "==",
            "\"fiume\"",
            ":"
          ],
          "why": [
            "Per confrontare due valori si usa ==, con due segni di uguale. La riga if finisce con i due punti.",
            "To compare two values you use ==, with two equals signs. The if line ends with a colon."
          ],
          "solution": "if contesto == \"fiume\":"
        },
        "write": {
          "q": [
            "Scrivi una funzione significato(contesto) del finto modello simulato: se contesto è \"fiume\" restituisce \"sponda del fiume\", altrimenti restituisce \"istituto di credito\". Poi mostra significato(\"fiume\").",
            "Write a function significato(contesto) of the simulated fake model: if contesto is \"fiume\" it returns \"sponda del fiume\", otherwise it returns \"istituto di credito\". Then show significato(\"fiume\")."
          ],
          "hint": [
            "Dentro la funzione: una riga if con ==, un return rientrato, poi il secondo return. Alla fine la print con la chiamata.",
            "Inside the function: an if line with ==, an indented return, then the second return. At the end the print with the call."
          ],
          "solution": "def significato(contesto):\n    if contesto == \"fiume\":\n        return \"sponda del fiume\"\n    return \"istituto di credito\"\nprint(significato(\"fiume\"))",
          "examples": [
            "def saluta(ora):\n    if ora == \"mattina\":\n        return \"Buongiorno\"\n    return \"Buonasera\"\nprint(saluta(\"mattina\"))",
            "def etichetta(testo):\n    return \"Nota: \" + testo\nprint(etichetta(\"ciao\"))"
          ],
          "check": {
            "output": [
              "sponda del fiume"
            ],
            "contains": "(?=[\\s\\S]*\\bdef\\s+significato\\s*\\()(?=[\\s\\S]*\\breturn\\b)"
          }
        }
      },
      {
        "name": [
          "Che cosa stiamo semplificando",
          "What we are simplifying"
        ],
        "explain": [
          [
            "La nostra immagine è una semplificazione dichiarata. In un Transformer vero ogni parola diventa prima una lunga lista di numeri, e l'attenzione si calcola su quei numeri, non su parole scritte.",
            "Our picture is a declared simplification. In a real Transformer each word first becomes a long list of numbers, and attention is calculated on those numbers, not on written words."
          ],
          [
            "Inoltre il calcolo si ripete in molti strati, uno sopra l'altro, e in più modi in parallelo. Ogni strato raffina la comprensione della frase.",
            "Moreover the calculation is repeated in many layers, one on top of the other, and in several ways in parallel. Each layer refines the understanding of the sentence."
          ],
          [
            "Un dettaglio che teniamo anche nella simulazione: i pesi di attenzione su una frase sommano a 1, come percentuali di un totale. Se una parola conta di più, le altre contano di meno.",
            "One detail we keep even in the simulation: the attention weights over a sentence add up to 1, like percentages of a total. If one word counts more, the others count less."
          ]
        ],
        "code": "# Simulazione didattica: i pesi inventati sommano a 1\npesi = [0.7, 0.2, 0.1]\nprint(sum(pesi))",
        "sim": [
          "Questa è una simulazione didattica: sum(pesi) addiziona i tre pesi inventati e dà 1, cioè il totale intero, come 100%.",
          "This is a teaching simulation: sum(pesi) adds the three invented weights and gives 1, that is the whole total, like 100%."
        ],
        "simCode": "pesi = [0.5, 0.5]\nprint(sum(pesi))",
        "practice": {
          "q": [
            "Che cosa manca nella nostra simulazione rispetto a un Transformer vero?",
            "What is missing in our simulation compared with a real Transformer?"
          ],
          "options": [
            [
              "Niente: è identica",
              "Nothing: it is identical"
            ],
            [
              "Le liste di numeri per ogni parola, i molti strati e i pesi imparati con l'addestramento",
              "The lists of numbers for each word, the many layers, and the weights learned through training"
            ],
            [
              "Solo il colore dello schermo",
              "Only the colour of the screen"
            ]
          ],
          "correct": 1,
          "why": [
            "Abbiamo tenuto solo l'idea dei pesi: il resto è matematica e addestramento che qui saltiamo, e lo diciamo chiaramente.",
            "We kept only the idea of weights: the rest is maths and training that we skip here, and we say so clearly."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "pesi = [0.6, 0.3, 0.1]\nprint(sum(pesi))",
          "options": [
            {
              "t": [
                "0.6",
                "0.6"
              ],
              "right": false,
              "why": [
                "0.6 è solo il primo peso. sum li addiziona tutti.",
                "0.6 is only the first weight. sum adds them all."
              ]
            },
            {
              "t": [
                "1.0",
                "1.0"
              ],
              "right": true,
              "why": [
                "0.6 + 0.3 + 0.1 fa 1.0: i pesi sommano al totale intero.",
                "0.6 + 0.3 + 0.1 makes 1.0: the weights add up to the whole total."
              ]
            },
            {
              "t": [
                "3",
                "3"
              ],
              "right": false,
              "why": [
                "3 sarebbe il numero di pesi, cioè len(pesi), non la loro somma.",
                "3 would be the number of weights, that is len(pesi), not their sum."
              ]
            }
          ],
          "hint": [
            "Addiziona i tre numeri della lista.",
            "Add up the three numbers in the list."
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che mostra la somma dei pesi.",
            "Build the line that shows the sum of the weights."
          ],
          "pieces": [
            "print",
            "(",
            "sum",
            "(",
            "pesi",
            ")",
            ")",
            "len"
          ],
          "correct": [
            "print",
            "(",
            "sum",
            "(",
            "pesi",
            ")",
            ")"
          ],
          "why": [
            "sum(pesi) addiziona i numeri della lista; print lo mostra.",
            "sum(pesi) adds up the numbers in the list; print shows it."
          ],
          "solution": "print(sum(pesi))"
        },
        "write": {
          "q": [
            "Scrivi il codice che crea la lista pesi con 0.6, 0.3 e 0.1, poi mostra la somma dei pesi usando sum.",
            "Write the code that creates the pesi list with 0.6, 0.3 and 0.1, then shows the sum of the weights using sum."
          ],
          "hint": [
            "Due righe: la lista tra parentesi quadre, poi print(sum(pesi)).",
            "Two lines: the list in square brackets, then print(sum(pesi))."
          ],
          "solution": "pesi = [0.6, 0.3, 0.1]\nprint(sum(pesi))",
          "examples": [
            "pesi = [0.5, 0.5]\nprint(sum(pesi))",
            "numeri = [1, 2, 3]\nprint(sum(numeri))"
          ],
          "check": {
            "output": [
              "1"
            ],
            "contains": "(?=[\\s\\S]*pesi\\s*=)(?=[\\s\\S]*\\bsum\\s*\\()"
          }
        }
      }
    ],
    "mini": {
      "q": [
        "Mini-progetto: crea il dizionario attenzione con \"gatto\": 0.7, \"tetto\": 0.2 e \"il\": 0.1. Crea poi parola = \"gatto\" e salva in peso il valore attenzione[parola]. Infine mostra parola e poi peso, usando i nomi attenzione e parola.",
        "Mini-project: create the attenzione dictionary with \"gatto\": 0.7, \"tetto\": 0.2 and \"il\": 0.1. Then create parola = \"gatto\" and save in peso the value attenzione[parola]. Finally show parola and then peso, using the names attenzione and parola."
      ],
      "hint": [
        "Il peso si prende con attenzione[parola]: la chiave è il contenuto della variabile parola, senza virgolette.",
        "The weight is taken with attenzione[parola]: the key is the content of the variable parola, without quotes."
      ],
      "solution": "attenzione = {\"gatto\": 0.7, \"tetto\": 0.2, \"il\": 0.1}\nparola = \"gatto\"\npeso = attenzione[parola]\nprint(parola)\nprint(peso)",
      "examples": [
        "attenzione = {\"cane\": 0.6, \"casa\": 0.4}\nparola = \"cane\"\npeso = attenzione[parola]\nprint(parola)\nprint(peso)",
        "pesi = {\"sole\": 0.9}\nparola = \"sole\"\nprint(pesi[parola])"
      ],
      "check": {
        "env": {
          "peso": 0.7
        },
        "output": [
          "gatto",
          "0.7"
        ],
        "contains": "attenzione\\s*\\["
      }
    },
    "test": [
      {
        "type": "choice",
        "q": [
          "Che cos'è l'attenzione in un Transformer?",
          "What is attention in a Transformer?"
        ],
        "code": "attenzione = {\"gatto\": 0.7, \"il\": 0.1}\nprint(attenzione[\"gatto\"])",
        "options": [
          {
            "t": [
              "Il meccanismo che decide quanto ogni parola guarda le altre, con pesi diversi",
              "The mechanism that decides how much each word looks at the others, with different weights"
            ],
            "right": true,
            "why": [
              "Parole più utili per il contesto ricevono peso più alto.",
              "Words that are more useful for the context receive a higher weight."
            ]
          },
          {
            "t": [
              "Un programma che corregge l'ortografia",
              "A program that corrects spelling"
            ],
            "right": false,
            "why": [
              "L'attenzione riguarda i rapporti tra parole, non l'ortografia.",
              "Attention is about relationships between words, not spelling."
            ]
          },
          {
            "t": [
              "La memoria del computer dove si salvano i file",
              "The computer memory where files are saved"
            ],
            "right": false,
            "why": [
              "È un calcolo dentro il modello, non un posto dove salvare file.",
              "It is a calculation inside the model, not a place to save files."
            ]
          }
        ]
      },
      {
        "type": "write",
        "q": [
          "Scrivi il codice che crea il dizionario attenzione con \"fiume\": 0.8 e \"conto\": 0.2, poi mostra il peso di \"fiume\".",
          "Write the code that creates the attenzione dictionary with \"fiume\": 0.8 and \"conto\": 0.2, then shows the weight of \"fiume\"."
        ],
        "solution": "attenzione = {\"fiume\": 0.8, \"conto\": 0.2}\nprint(attenzione[\"fiume\"])",
        "check": {
          "output": [
            "0.8"
          ],
          "contains": "attenzione\\s*(=|\\[)"
        }
      },
      {
        "type": "choice",
        "q": [
          "Che cosa mostra questo codice?",
          "What does this code show?"
        ],
        "code": "pesi = [0.8, 0.2]\nprint(sum(pesi))",
        "options": [
          {
            "t": [
              "0.8",
              "0.8"
            ],
            "right": false,
            "why": [
              "0.8 è solo il primo peso: sum li addiziona entrambi.",
              "0.8 is only the first weight: sum adds both of them."
            ]
          },
          {
            "t": [
              "1.0",
              "1.0"
            ],
            "right": true,
            "why": [
              "0.8 + 0.2 fa 1.0, il totale intero.",
              "0.8 + 0.2 makes 1.0, the whole total."
            ]
          },
          {
            "t": [
              "2",
              "2"
            ],
            "right": false,
            "why": [
              "2 è il numero di pesi, non la loro somma.",
              "2 is the number of weights, not their sum."
            ]
          }
        ]
      },
      {
        "type": "write",
        "q": [
          "Scrivi una funzione significato(contesto) del finto modello simulato: se contesto è \"fiume\" restituisce \"sponda del fiume\", altrimenti restituisce \"istituto di credito\". Poi mostra significato(\"conto\").",
          "Write a function significato(contesto) of the simulated fake model: if contesto is \"fiume\" it returns \"sponda del fiume\", otherwise it returns \"istituto di credito\". Then show significato(\"conto\")."
        ],
        "solution": "def significato(contesto):\n    if contesto == \"fiume\":\n        return \"sponda del fiume\"\n    return \"istituto di credito\"\nprint(significato(\"conto\"))",
        "check": {
          "output": [
            "istituto di credito"
          ],
          "contains": "(?=[\\s\\S]*\\bdef\\s+significato\\s*\\()(?=[\\s\\S]*\\breturn\\b)"
        }
      },
      {
        "type": "choice",
        "q": [
          "La nostra simulazione con tre pesi inventati è uguale a un Transformer vero?",
          "Is our simulation with three invented weights the same as a real Transformer?"
        ],
        "code": "pesi = [0.7, 0.2, 0.1]\nprint(sum(pesi))",
        "options": [
          {
            "t": [
              "Sì, cambia solo il nome",
              "Yes, only the name changes"
            ],
            "right": false,
            "why": [
              "Mancano liste di numeri, molti strati e pesi imparati: è una semplificazione dichiarata.",
              "Lists of numbers, many layers and learned weights are missing: it is a declared simplification."
            ]
          },
          {
            "t": [
              "No: tiene solo l'idea dei pesi, il resto è semplificato e dichiarato",
              "No: it keeps only the idea of weights, the rest is simplified and declared"
            ],
            "right": true,
            "why": [
              "Serve a capire l'idea, non a copiare il calcolo vero.",
              "It helps understand the idea, not copy the real calculation."
            ]
          },
          {
            "t": [
              "Sì, ma è più veloce",
              "Yes, but it is faster"
            ],
            "right": false,
            "why": [
              "Non è lo stesso calcolo reso veloce: è un modello finto con numeri inventati.",
              "It is not the same calculation made faster: it is a fake model with invented numbers."
            ]
          }
        ]
      }
    ]
  },
  {
    "n": 402,
    "seq": 28.5,
    "level": 4,
    "title": [
      "Ruoli, contesto, vincoli e formato di risposta",
      "Roles, context, constraints and answer format"
    ],
    "objective": [
      "Imparare a costruire un prompt completo con quattro pezzi: ruolo, contesto, vincoli e formato di risposta.",
      "Learn to build a complete prompt with four pieces: role, context, constraints and answer format."
    ],
    "guide": [
      [
        "Il ruolo dice al modello come comportarsi, per esempio un tutor paziente per principianti.",
        "The role tells the model how to behave, for example a patient tutor for beginners."
      ],
      [
        "Il contesto dice la situazione: chi sei, che cosa stai facendo, che cosa sai già.",
        "The context gives the situation: who you are, what you are doing, what you already know."
      ],
      [
        "I vincoli sono i limiti: lingua, lunghezza, che cosa evitare.",
        "Constraints are the limits: language, length, what to avoid."
      ],
      [
        "Il formato dice come deve essere fatta la risposta: elenco, poche righe, campi precisi.",
        "The format says how the answer should be shaped: a list, a few lines, precise fields."
      ]
    ],
    "topics": [
      {
        "name": [
          "Ruolo e contesto: chi risponde e per chi",
          "Role and context: who answers and for whom"
        ],
        "explain": [
          [
            "Il ruolo è un'istruzione sul comportamento: «Sei un tutor paziente che spiega a chi parte da zero». Non trasforma il modello in una persona vera e non garantisce competenza: orienta tono e modo di rispondere.",
            "The role is an instruction about behaviour: “You are a patient tutor who explains to someone starting from zero”. It does not turn the model into a real person and does not guarantee expertise: it guides tone and way of answering."
          ],
          [
            "Il contesto è la situazione intorno alla domanda: «Sto imparando Python da una settimana e non ho mai programmato». Con il contesto, la risposta può partire dal punto giusto invece che a caso.",
            "The context is the situation around the question: “I have been learning Python for a week and I have never programmed”. With context, the answer can start from the right point instead of at random."
          ],
          [
            "Ruolo e contesto si scrivono nel prompt come testo normale. Nella simulazione li teniamo in due variabili e li uniamo con la domanda.",
            "Role and context are written in the prompt as normal text. In the simulation we keep them in two variables and join them with the question."
          ]
        ],
        "code": "# Simulazione didattica: ruolo e contesto in due variabili\nruolo = \"Sei un tutor paziente per principianti.\"\ncontesto = \"Sto imparando Python da una settimana.\"\nprint(ruolo)\nprint(contesto)",
        "sim": [
          "Questa è una simulazione didattica: nessun modello vero sta rispondendo. Le due variabili contengono le prime due parti del prompt, pronte da unire alla domanda.",
          "This is a teaching simulation: no real model is answering. The two variables contain the first two parts of the prompt, ready to be joined with the question."
        ],
        "simCode": "ruolo = \"Sei un tutor paziente.\"\ncontesto = \"Parto da zero.\"\nprint(ruolo + \" \" + contesto)",
        "practice": {
          "q": [
            "Quale frase è un contesto, e non un ruolo?",
            "Which sentence is a context, and not a role?"
          ],
          "options": [
            [
              "Sei un tutor paziente",
              "You are a patient tutor"
            ],
            [
              "Sto imparando Python da una settimana e parto da zero",
              "I have been learning Python for a week and I start from zero"
            ],
            [
              "Rispondi in modo breve",
              "Answer briefly"
            ]
          ],
          "correct": 1,
          "why": [
            "Il contesto descrive la tua situazione; il ruolo descrive come deve comportarsi il modello.",
            "The context describes your situation; the role describes how the model should behave."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "ruolo = \"Sei un tutor paziente.\"\ncontesto = \"Parto da zero.\"\nprint(contesto)",
          "options": [
            {
              "t": [
                "Sei un tutor paziente.",
                "Sei un tutor paziente."
              ],
              "right": false,
              "why": [
                "Quello è il contenuto di ruolo. Qui mostriamo contesto.",
                "That is the content of ruolo. Here we show contesto."
              ]
            },
            {
              "t": [
                "Parto da zero.",
                "Parto da zero."
              ],
              "right": true,
              "why": [
                "La variabile contesto contiene il testo \"Parto da zero.\".",
                "The contesto variable contains the text \"Parto da zero.\"."
              ]
            },
            {
              "t": [
                "contesto",
                "contesto"
              ],
              "right": false,
              "why": [
                "print mostra il contenuto della variabile, non il suo nome.",
                "print shows the content of the variable, not its name."
              ]
            }
          ],
          "hint": [
            "Guarda che cosa è stato salvato nella variabile contesto.",
            "Look at what was saved in the contesto variable."
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che unisce ruolo, uno spazio e contesto, salvando il risultato in inizio.",
            "Build the line that joins ruolo, a space and contesto, saving the result in inizio."
          ],
          "pieces": [
            "inizio",
            "=",
            "ruolo",
            "+",
            "\" \"",
            "+",
            "contesto",
            "print"
          ],
          "correct": [
            "inizio",
            "=",
            "ruolo",
            "+",
            "\" \"",
            "+",
            "contesto"
          ],
          "why": [
            "Con + si uniscono i testi; \" \" è uno spazio tra le due frasi.",
            "With + texts are joined; \" \" is a space between the two sentences."
          ],
          "solution": "inizio = ruolo + \" \" + contesto"
        },
        "write": {
          "q": [
            "Scrivi il codice che crea ruolo = \"Sei un tutor paziente.\" e contesto = \"Parto da zero.\", poi salva in prompt ruolo, uno spazio e contesto usando i nomi ruolo e contesto, e mostra prompt. Puoi usare + oppure una f-string.",
            "Write the code that creates ruolo = \"Sei un tutor paziente.\" and contesto = \"Parto da zero.\", then saves in prompt ruolo, a space and contesto using the names ruolo and contesto, and shows prompt. You can use + or an f-string."
          ],
          "hint": [
            "Tre righe per le variabili, poi prompt = ruolo + \" \" + contesto, oppure una f-string con le stesse parti. Infine print(prompt).",
            "Three lines for the variables, then prompt = ruolo + \" \" + contesto, or an f-string with the same parts. Finally print(prompt)."
          ],
          "solution": "ruolo = \"Sei un tutor paziente.\"\ncontesto = \"Parto da zero.\"\nprompt = ruolo + \" \" + contesto\nprint(prompt)",
          "examples": [
            "ruolo = \"Sei un tutor.\"\ncontesto = \"Sono nuovo.\"\nprompt = f\"{ruolo} {contesto}\"\nprint(prompt)",
            "a = \"Ciao\"\nb = \"mondo\"\nprint(a + \" \" + b)"
          ],
          "check": {
            "env": {
              "prompt": "Sei un tutor paziente. Parto da zero."
            },
            "output": [
              "Sei un tutor paziente. Parto da zero."
            ],
            "contains": "(?=[\\s\\S]*\\bruolo\\b)(?=[\\s\\S]*\\bcontesto\\b)(?=[\\s\\S]*prompt\\s*=)"
          }
        }
      },
      {
        "name": [
          "Vincoli: i limiti della risposta",
          "Constraints: the limits of the answer"
        ],
        "explain": [
          [
            "I vincoli dicono che cosa la risposta deve rispettare: «Rispondi in italiano», «Massimo tre frasi», «Non usare parole tecniche senza spiegarle». Senza vincoli, il modello sceglie da solo e spesso sbaglia misura.",
            "Constraints say what the answer must respect: “Answer in Italian”, “At most three sentences”, “Do not use technical words without explaining them”. Without constraints, the model chooses on its own and often gets the measure wrong."
          ],
          [
            "Un vincolo utile è concreto e controllabile. «Sii breve» è vago; «Massimo 3 frasi» si può verificare contando. Più il vincolo è preciso, più è facile accorgersi se non è stato rispettato.",
            "A useful constraint is concrete and checkable. “Be brief” is vague; “At most 3 sentences” can be verified by counting. The more precise the constraint, the easier it is to notice if it was not respected."
          ],
          [
            "Attenzione: i vincoli sono richieste nel testo, non comandi garantiti. Il modello può dimenticarne uno, soprattutto se sono tanti o in conflitto tra loro. Controlla sempre la risposta.",
            "Careful: constraints are requests in the text, not guaranteed commands. The model can forget one, especially if there are many or they conflict with each other. Always check the answer."
          ]
        ],
        "code": "# Simulazione didattica: controlliamo un vincolo di lunghezza\ndef rispetta(testo):\n    return len(testo) <= 20\nprint(rispetta(\"Ciao mondo\"))\nprint(rispetta(\"Questa frase e molto piu lunga di venti caratteri\"))",
        "sim": [
          "Questa è una simulazione didattica: la funzione rispetta conta i caratteri con len e dice True se sono al massimo 20. È il nostro controllo, non un modello vero che obbedisce.",
          "This is a teaching simulation: the rispetta function counts the characters with len and says True if there are at most 20. It is our check, not a real model obeying."
        ],
        "simCode": "def rispetta(testo):\n    return len(testo) <= 20\nprint(rispetta(\"Ciao\"))",
        "practice": {
          "q": [
            "Quale vincolo è più facile da controllare?",
            "Which constraint is easier to check?"
          ],
          "options": [
            [
              "Sii breve",
              "Be brief"
            ],
            [
              "Massimo 3 frasi, in italiano",
              "At most 3 sentences, in Italian"
            ],
            [
              "Rispondi bene",
              "Answer well"
            ]
          ],
          "correct": 1,
          "why": [
            "«Massimo 3 frasi» si conta e «in italiano» si vede subito: è un vincolo concreto.",
            "“At most 3 sentences” can be counted and “in Italian” can be seen at once: it is a concrete constraint."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "def rispetta(testo):\n    return len(testo) <= 20\nprint(rispetta(\"Questa frase e molto lunga davvero\"))",
          "options": [
            {
              "t": [
                "True",
                "True"
              ],
              "right": false,
              "why": [
                "La frase ha più di 20 caratteri, quindi il confronto è falso.",
                "The sentence has more than 20 characters, so the comparison is false."
              ]
            },
            {
              "t": [
                "False",
                "False"
              ],
              "right": true,
              "why": [
                "len conta più di 20 caratteri, quindi len(testo) <= 20 è False.",
                "len counts more than 20 characters, so len(testo) <= 20 is False."
              ]
            },
            {
              "t": [
                "20",
                "20"
              ],
              "right": false,
              "why": [
                "La funzione restituisce True o False, non il numero 20.",
                "The function returns True or False, not the number 20."
              ]
            }
          ],
          "hint": [
            "Conta all'incirca i caratteri della frase: sono più o meno di 20?",
            "Count roughly the characters of the sentence: are they more or less than 20?"
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che restituisce vero se il testo ha al massimo 20 caratteri.",
            "Build the line that returns true if the text has at most 20 characters."
          ],
          "pieces": [
            "return",
            "len",
            "(",
            "testo",
            ")",
            "<=",
            "20",
            "=="
          ],
          "correct": [
            "return",
            "len",
            "(",
            "testo",
            ")",
            "<=",
            "20"
          ],
          "why": [
            "<= significa «minore o uguale»: al massimo 20, quindi 20 va bene.",
            "<= means “less than or equal”: at most 20, so 20 is fine."
          ],
          "solution": "return len(testo) <= 20"
        },
        "write": {
          "q": [
            "Scrivi una funzione rispetta(testo) che restituisce len(testo) <= 20. Poi mostra rispetta(\"Ciao mondo\").",
            "Write a function rispetta(testo) that returns len(testo) <= 20. Then show rispetta(\"Ciao mondo\")."
          ],
          "hint": [
            "Dentro la funzione basta una riga return con len e <=. Poi la print con la chiamata.",
            "Inside the function one return line with len and <= is enough. Then the print with the call."
          ],
          "solution": "def rispetta(testo):\n    return len(testo) <= 20\nprint(rispetta(\"Ciao mondo\"))",
          "examples": [
            "def corta(testo):\n    return len(testo) <= 5\nprint(corta(\"Ciao\"))",
            "testo = \"Ciao\"\nprint(len(testo))"
          ],
          "check": {
            "output": [
              "True"
            ],
            "contains": "(?=[\\s\\S]*\\bdef\\s+rispetta\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\blen\\s*\\()"
          }
        }
      },
      {
        "name": [
          "Formato: la forma della risposta",
          "Format: the shape of the answer"
        ],
        "explain": [
          [
            "Il formato dice come deve essere fatta la risposta: un elenco numerato di 3 punti, una tabella, oppure campi precisi come nome e città. Senza formato, la risposta può essere un lungo paragrafo difficile da usare.",
            "The format says how the answer should be shaped: a numbered list of 3 points, a table, or precise fields like name and city. Without a format, the answer may be a long paragraph that is hard to use."
          ],
          [
            "Un formato chiaro dice quanti pezzi vuoi e che cosa contiene ogni pezzo: «Rispondi con un elenco numerato di 3 punti, una frase per punto».",
            "A clear format says how many pieces you want and what each piece contains: “Answer with a numbered list of 3 points, one sentence per point”."
          ],
          [
            "Anche il formato è una richiesta, non una garanzia: il modello può aggiungere una frase in più o dimenticare un campo. Prima di usare la risposta, controlla che la forma sia quella chiesta.",
            "Format too is a request, not a guarantee: the model can add an extra sentence or forget a field. Before using the answer, check that the shape is the one requested."
          ]
        ],
        "code": "# Simulazione didattica: controlliamo i campi di una risposta\ndati = {\"nome\": \"Anna\", \"citta\": \"Bari\"}\nprint(\"nome\" in dati and \"citta\" in dati)",
        "sim": [
          "Questa è una simulazione didattica: \"nome\" in dati controlla se la chiave \"nome\" esiste. Con and controlliamo due campi insieme: qui ci sono entrambi, quindi True.",
          "This is a teaching simulation: \"nome\" in dati checks whether the \"nome\" key exists. With and we check two fields together: here both are there, so True."
        ],
        "simCode": "dati = {\"nome\": \"Anna\"}\nprint(\"citta\" in dati)",
        "practice": {
          "q": [
            "Quale richiesta di formato è più chiara?",
            "Which format request is clearer?"
          ],
          "options": [
            [
              "Rispondi bene",
              "Answer well"
            ],
            [
              "Rispondi con un elenco numerato di 3 punti, una frase per punto",
              "Answer with a numbered list of 3 points, one sentence per point"
            ],
            [
              "Rispondi come vuoi tu",
              "Answer however you like"
            ]
          ],
          "correct": 1,
          "why": [
            "Dice quanti punti vuoi e quanto deve essere lungo ogni punto: il modello non deve indovinare.",
            "It says how many points you want and how long each point should be: the model does not have to guess."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "dati = {\"nome\": \"Anna\"}\nprint(\"nome\" in dati and \"citta\" in dati)",
          "options": [
            {
              "t": [
                "True",
                "True"
              ],
              "right": false,
              "why": [
                "\"nome\" c'è, ma \"citta\" no: con and servono entrambe.",
                "“nome” is there, but “citta” is not: with and both are needed."
              ]
            },
            {
              "t": [
                "False",
                "False"
              ],
              "right": true,
              "why": [
                "Manca la chiave \"citta\", quindi l'intero controllo con and è False.",
                "The \"citta\" key is missing, so the whole check with and is False."
              ]
            },
            {
              "t": [
                "Anna",
                "Anna"
              ],
              "right": false,
              "why": [
                "in e and danno True o False, non valori del dizionario.",
                "in and and give True or False, not dictionary values."
              ]
            }
          ],
          "hint": [
            "Quali chiavi ci sono nel dizionario dati?",
            "Which keys are in the dati dictionary?"
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che restituisce vero solo se ci sono entrambe le chiavi \"nome\" e \"citta\" in dati.",
            "Build the line that returns true only if both keys \"nome\" and \"citta\" are in dati."
          ],
          "pieces": [
            "return",
            "\"nome\"",
            "in",
            "dati",
            "and",
            "\"citta\"",
            "in",
            "dati",
            "or"
          ],
          "correct": [
            "return",
            "\"nome\"",
            "in",
            "dati",
            "and",
            "\"citta\"",
            "in",
            "dati"
          ],
          "why": [
            "and significa «e»: entrambe le condizioni devono essere vere.",
            "and means “and”: both conditions must be true."
          ],
          "solution": "return \"nome\" in dati and \"citta\" in dati"
        },
        "write": {
          "q": [
            "Scrivi una funzione ha_campi(dati) che restituisce \"nome\" in dati and \"citta\" in dati. Poi mostra ha_campi({\"nome\": \"Anna\", \"citta\": \"Bari\"}).",
            "Write a function ha_campi(dati) that returns \"nome\" in dati and \"citta\" in dati. Then show ha_campi({\"nome\": \"Anna\", \"citta\": \"Bari\"})."
          ],
          "hint": [
            "Dentro la funzione basta una riga return con i due controlli uniti da and. Poi la print con la chiamata.",
            "Inside the function one return line is enough, with the two checks joined by and. Then the print with the call."
          ],
          "solution": "def ha_campi(dati):\n    return \"nome\" in dati and \"citta\" in dati\nprint(ha_campi({\"nome\": \"Anna\", \"citta\": \"Bari\"}))",
          "examples": [
            "def ha_nome(dati):\n    return \"nome\" in dati\nprint(ha_nome({\"nome\": \"Luca\"}))",
            "dati = {\"eta\": 30}\nprint(\"eta\" in dati)"
          ],
          "check": {
            "output": [
              "True"
            ],
            "contains": "(?=[\\s\\S]*\\bdef\\s+ha_campi\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\bin\\b)"
          }
        }
      }
    ],
    "mini": {
      "q": [
        "Mini-progetto: crea ruolo = \"Sei un tutor paziente.\", contesto = \"Parto da zero.\", vincoli = \"Massimo 3 frasi.\" e formato = \"Formato: un elenco di 3 punti.\". Poi salva in prompt le quattro parti unite con una nuova riga tra una e l'altra, usando i quattro nomi, e mostra prompt. Puoi usare una lista con join oppure una f-string.",
        "Mini-project: create ruolo = \"Sei un tutor paziente.\", contesto = \"Parto da zero.\", vincoli = \"Massimo 3 frasi.\" and formato = \"Formato: un elenco di 3 punti.\". Then save in prompt the four parts joined with a new line between them, using the four names, and show prompt. You can use a list with join or an f-string."
      ],
      "hint": [
        "Una strada: prompt = \"\\n\".join([ruolo, contesto, vincoli, formato]). Oppure una f-string con le quattro parti e \\n in mezzo.",
        "One way: prompt = \"\\n\".join([ruolo, contesto, vincoli, formato]). Or an f-string with the four parts and \\n between them."
      ],
      "solution": "ruolo = \"Sei un tutor paziente.\"\ncontesto = \"Parto da zero.\"\nvincoli = \"Massimo 3 frasi.\"\nformato = \"Formato: un elenco di 3 punti.\"\nprompt = \"\\n\".join([ruolo, contesto, vincoli, formato])\nprint(prompt)",
      "examples": [
        "ruolo = \"Sei un tutor.\"\nformato = \"Formato: elenco.\"\nprompt = \"\\n\".join([ruolo, formato])\nprint(prompt)",
        "a = \"Uno\"\nb = \"Due\"\nprint(f\"{a}\\n{b}\")"
      ],
      "check": {
        "env": {
          "prompt": "Sei un tutor paziente.\nParto da zero.\nMassimo 3 frasi.\nFormato: un elenco di 3 punti."
        },
        "output": [
          "Sei un tutor paziente.\nParto da zero.\nMassimo 3 frasi.\nFormato: un elenco di 3 punti."
        ],
        "contains": "(?=[\\s\\S]*\\bruolo\\b)(?=[\\s\\S]*\\bcontesto\\b)(?=[\\s\\S]*\\bvincoli\\b)(?=[\\s\\S]*\\bformato\\b)(?=[\\s\\S]*prompt\\s*=)"
      }
    },
    "test": [
      {
        "type": "choice",
        "q": [
          "In un prompt, che cosa sono i vincoli?",
          "In a prompt, what are constraints?"
        ],
        "code": "vincoli = \"Massimo 3 frasi.\"\nprint(vincoli)",
        "options": [
          {
            "t": [
              "I limiti che la risposta deve rispettare, come lingua e lunghezza",
              "The limits the answer must respect, such as language and length"
            ],
            "right": true,
            "why": [
              "Vincoli concreti, come «massimo 3 frasi», si possono anche controllare dopo.",
              "Concrete constraints, such as “at most 3 sentences”, can also be checked afterwards."
            ]
          },
          {
            "t": [
              "La domanda principale",
              "The main question"
            ],
            "right": false,
            "why": [
              "La domanda è il compito; i vincoli sono i limiti intorno alla risposta.",
              "The question is the task; constraints are the limits around the answer."
            ]
          },
          {
            "t": [
              "Una garanzia che il modello obbedisca sempre",
              "A guarantee that the model always obeys"
            ],
            "right": false,
            "why": [
              "I vincoli sono richieste nel testo: il modello può dimenticarne uno.",
              "Constraints are requests in the text: the model can forget one."
            ]
          }
        ]
      },
      {
        "type": "write",
        "q": [
          "Scrivi il codice che crea ruolo = \"Sei un tutor paziente.\" e domanda = \"Che cosa sono i token?\", poi salva in prompt ruolo, uno spazio e domanda usando i nomi ruolo e domanda, e mostra prompt.",
          "Write the code that creates ruolo = \"Sei un tutor paziente.\" and domanda = \"Che cosa sono i token?\", then saves in prompt ruolo, a space and domanda using the names ruolo and domanda, and shows prompt."
        ],
        "solution": "ruolo = \"Sei un tutor paziente.\"\ndomanda = \"Che cosa sono i token?\"\nprompt = ruolo + \" \" + domanda\nprint(prompt)",
        "check": {
          "env": {
            "prompt": "Sei un tutor paziente. Che cosa sono i token?"
          },
          "output": [
            "Sei un tutor paziente. Che cosa sono i token?"
          ],
          "contains": "(?=[\\s\\S]*\\bruolo\\b)(?=[\\s\\S]*\\bdomanda\\b)(?=[\\s\\S]*prompt\\s*=)"
        }
      },
      {
        "type": "choice",
        "q": [
          "Che cosa mostra questo codice?",
          "What does this code show?"
        ],
        "code": "def rispetta(testo):\n    return len(testo) <= 20\nprint(rispetta(\"Ciao\"))",
        "options": [
          {
            "t": [
              "True",
              "True"
            ],
            "right": true,
            "why": [
              "\"Ciao\" ha 4 caratteri, quindi è entro il limite di 20.",
              "“Ciao” has 4 characters, so it is within the limit of 20."
            ]
          },
          {
            "t": [
              "False",
              "False"
            ],
            "right": false,
            "why": [
              "4 caratteri sono meno di 20: il confronto è vero.",
              "4 characters are less than 20: the comparison is true."
            ]
          },
          {
            "t": [
              "4",
              "4"
            ],
            "right": false,
            "why": [
              "La funzione restituisce True o False, non il conteggio.",
              "The function returns True or False, not the count."
            ]
          }
        ]
      },
      {
        "type": "write",
        "q": [
          "Scrivi una funzione ha_campi(dati) che restituisce \"nome\" in dati and \"citta\" in dati. Poi mostra ha_campi({\"nome\": \"Anna\"}).",
          "Write a function ha_campi(dati) that returns \"nome\" in dati and \"citta\" in dati. Then show ha_campi({\"nome\": \"Anna\"})."
        ],
        "solution": "def ha_campi(dati):\n    return \"nome\" in dati and \"citta\" in dati\nprint(ha_campi({\"nome\": \"Anna\"}))",
        "check": {
          "output": [
            "False"
          ],
          "contains": "(?=[\\s\\S]*\\bdef\\s+ha_campi\\s*\\()(?=[\\s\\S]*\\breturn\\b)(?=[\\s\\S]*\\bin\\b)"
        }
      },
      {
        "type": "choice",
        "q": [
          "Hai scritto ruolo, contesto, vincoli e formato perfetti. Che cosa puoi concludere sulla risposta?",
          "You wrote a perfect role, context, constraints and format. What can you conclude about the answer?"
        ],
        "code": "formato = \"Formato: un elenco di 3 punti.\"\nprint(formato)",
        "options": [
          {
            "t": [
              "È garantita giusta e nel formato chiesto",
              "It is guaranteed right and in the requested format"
            ],
            "right": false,
            "why": [
              "Un buon prompt aiuta molto, ma non garantisce né forma né contenuto.",
              "A good prompt helps a lot, but guarantees neither shape nor content."
            ]
          },
          {
            "t": [
              "Ha più probabilità di essere utile e nella forma giusta, ma va controllata",
              "It is more likely to be useful and in the right shape, but it must be checked"
            ],
            "right": true,
            "why": [
              "Ruolo, contesto, vincoli e formato orientano il modello: la verifica resta a te.",
              "Role, context, constraints and format guide the model: checking remains up to you."
            ]
          },
          {
            "t": [
              "Il modello rifiuterà di rispondere",
              "The model will refuse to answer"
            ],
            "right": false,
            "why": [
              "Di solito risponde seguendo le indicazioni: proprio per questo serve attenzione.",
              "It usually answers following the instructions: that is exactly why care is needed."
            ]
          }
        ]
      }
    ]
  },
  {
    "n": 403,
    "seq": 29.5,
    "level": 4,
    "title": [
      "Addestramento e conoscenza del modello: cosa sa e cosa non sa",
      "Training and model knowledge: what it knows and what it does not"
    ],
    "objective": [
      "Capire da dove viene ciò che un modello «sa»: i dati di addestramento, il taglio della conoscenza e il fatto che da solo non cerca informazioni nuove.",
      "Understand where what a model “knows” comes from: the training data, the knowledge cutoff, and the fact that on its own it does not search for new information."
    ],
    "guide": [
      [
        "Un modello impara dai dati di addestramento: moltissimi testi letti prima di essere usato.",
        "A model learns from training data: a huge amount of text read before being used."
      ],
      [
        "Impara schemi e probabilità, non una lista di fatti verificati uno a uno.",
        "It learns patterns and probabilities, not a list of facts verified one by one."
      ],
      [
        "La sua conoscenza ha un taglio: oltre una certa data, di suo non sa che cosa è successo.",
        "Its knowledge has a cutoff: beyond a certain date, on its own it does not know what happened."
      ],
      [
        "Da solo non cerca su internet: per informazioni nuove serve uno strumento collegato o una fonte che gli dai tu.",
        "On its own it does not search the internet: for new information it needs a connected tool or a source you give it."
      ]
    ],
    "topics": [
      {
        "name": [
          "Impara dai dati di addestramento",
          "It learns from training data"
        ],
        "explain": [
          [
            "Prima di essere usato, un modello viene addestrato: legge moltissimi testi — libri, articoli, pagine, codice — e impara a prevedere il pezzo di testo successivo, come hai visto nella lezione sugli LLM.",
            "Before being used, a model is trained: it reads a huge amount of text — books, articles, pages, code — and learns to predict the next piece of text, as you saw in the lesson on LLMs."
          ],
          [
            "Da quei testi impara schemi: quali parole stanno bene insieme, come è fatto un riassunto, come si scrive una lettera. Non salva una lista di fatti controllati: se nei dati c'erano errori o opinioni, può ripeterli.",
            "From those texts it learns patterns: which words go well together, how a summary is shaped, how a letter is written. It does not save a list of checked facts: if the data contained errors or opinions, it can repeat them."
          ],
          [
            "Nel nostro finto modello simulato, «imparare» è contare: dopo «Il gatto dorme sul», la parola vista più spesso vince. È una semplificazione dichiarata, ma mostra l'idea: la risposta viene da ciò che è stato visto in addestramento.",
            "In our simulated fake model, “learning” is counting: after “The cat sleeps on the”, the word seen most often wins. It is a declared simplification, but it shows the idea: the answer comes from what was seen in training."
          ]
        ],
        "code": "# Finto modello simulato, dichiarato: conteggi inventati, nessun modello vero\nconteggi = {\"tetto\": 50, \"divano\": 30, \"mare\": 5}\nprint(conteggi[\"tetto\"])\nprint(conteggi[\"mare\"])",
        "sim": [
          "Questo è un finto modello simulato, dichiarato: il dizionario conteggi dice quante volte ogni continuazione è stata vista nei nostri dati inventati. «tetto» è la più vista, quindi la più probabile.",
          "This is a declared simulated fake model: the conteggi dictionary says how many times each continuation was seen in our invented data. “tetto” is the most seen, therefore the most likely."
        ],
        "simCode": "conteggi = {\"tetto\": 50, \"divano\": 30, \"mare\": 5}\nprint(conteggi[\"divano\"])",
        "practice": {
          "q": [
            "Da dove viene ciò che un modello «sa»?",
            "Where does what a model “knows” come from?"
          ],
          "options": [
            [
              "Da una lista di fatti verificati uno a uno da persone",
              "From a list of facts verified one by one by people"
            ],
            [
              "Dai testi letti in addestramento, dai quali ha imparato schemi e probabilità",
              "From the texts read in training, from which it learned patterns and probabilities"
            ],
            [
              "Da ricerche su internet fatte al momento della domanda",
              "From internet searches made at the moment of the question"
            ]
          ],
          "correct": 1,
          "why": [
            "Il modello impara schemi dai dati di addestramento: errori presenti nei dati possono riemergere nelle risposte.",
            "The model learns patterns from training data: errors present in the data can reappear in the answers."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "conteggi = {\"tetto\": 50, \"divano\": 30, \"mare\": 5}\nprint(conteggi[\"mare\"])",
          "options": [
            {
              "t": [
                "50",
                "50"
              ],
              "right": false,
              "why": [
                "50 è il conteggio di «tetto». Qui chiediamo «mare».",
                "50 is the count of “tetto”. Here we ask for “mare”."
              ]
            },
            {
              "t": [
                "5",
                "5"
              ],
              "right": true,
              "why": [
                "Alla chiave \"mare\" è collegato il numero 5: è la continuazione vista meno spesso.",
                "The key \"mare\" is linked to the number 5: it is the continuation seen least often."
              ]
            },
            {
              "t": [
                "mare",
                "mare"
              ],
              "right": false,
              "why": [
                "conteggi[\"mare\"] dà il valore collegato alla chiave, non la chiave stessa.",
                "conteggi[\"mare\"] gives the value linked to the key, not the key itself."
              ]
            }
          ],
          "hint": [
            "Cerca la chiave \"mare\" nel dizionario e guarda il suo valore.",
            "Look for the key \"mare\" in the dictionary and check its value."
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che mostra quante volte è stato visto «tetto».",
            "Build the line that shows how many times “tetto” was seen."
          ],
          "pieces": [
            "print",
            "(",
            "conteggi",
            "[",
            "\"tetto\"",
            "]",
            ")",
            "\"mare\""
          ],
          "correct": [
            "print",
            "(",
            "conteggi",
            "[",
            "\"tetto\"",
            "]",
            ")"
          ],
          "why": [
            "Per prendere un valore da un dizionario si scrive il nome, poi la chiave tra parentesi quadre.",
            "To take a value from a dictionary you write the name, then the key in square brackets."
          ],
          "solution": "print(conteggi[\"tetto\"])"
        },
        "write": {
          "q": [
            "Scrivi il codice che crea il dizionario conteggi con \"tetto\": 50, \"divano\": 30 e \"mare\": 5, poi mostra il conteggio di \"divano\". Puoi scriverlo in qualsiasi forma corretta equivalente.",
            "Write the code that creates the conteggi dictionary with \"tetto\": 50, \"divano\": 30 and \"mare\": 5, then shows the count of \"divano\". You can write it in any equivalent correct form."
          ],
          "hint": [
            "Prima la riga con il dizionario tra parentesi graffe. Poi print con conteggi[\"divano\"].",
            "First the line with the dictionary in curly braces. Then print with conteggi[\"divano\"]."
          ],
          "solution": "conteggi = {\"tetto\": 50, \"divano\": 30, \"mare\": 5}\nprint(conteggi[\"divano\"])",
          "examples": [
            "conteggi = {\"cane\": 10, \"gatto\": 8}\nprint(conteggi[\"cane\"])",
            "voti = {\"Anna\": 9}\nprint(voti[\"Anna\"])"
          ],
          "check": {
            "output": [
              "30"
            ],
            "contains": "conteggi\\s*(=|\\[)"
          }
        }
      },
      {
        "name": [
          "Il taglio della conoscenza",
          "The knowledge cutoff"
        ],
        "explain": [
          [
            "I dati di addestramento arrivano fino a una certa data: è il taglio della conoscenza. Per esempio, se il taglio è il 2024, il modello di suo non sa che cosa è successo nel 2025 o nel 2026.",
            "Training data goes up to a certain date: that is the knowledge cutoff. For example, if the cutoff is 2024, on its own the model does not know what happened in 2025 or 2026."
          ],
          [
            "Su eventi dopo il taglio, il modello può dire di non sapere, oppure inventare una risposta che suona bene: è il rischio di allucinazione che hai visto nella lezione sui limiti. Date, prezzi e notizie recenti vanno sempre verificati.",
            "About events after the cutoff, the model may say it does not know, or invent an answer that sounds good: that is the hallucination risk you saw in the lesson on limits. Dates, prices and recent news must always be verified."
          ],
          [
            "Anche prima del taglio non c'è garanzia: il modello può ricordare male o mescolare informazioni. Il taglio dice solo da quando in poi, di sicuro, non ha visto niente.",
            "Even before the cutoff there is no guarantee: the model can misremember or mix up information. The cutoff only tells you from when on, for sure, it has seen nothing."
          ]
        ],
        "code": "# Simulazione didattica: anno dell'evento contro taglio della conoscenza\ndef puo_sapere(anno, taglio):\n    return anno <= taglio\nprint(puo_sapere(2020, 2024))\nprint(puo_sapere(2026, 2024))",
        "sim": [
          "Questa è una simulazione didattica: la funzione puo_sapere confronta l'anno dell'evento con il taglio. Il 2020 è prima del taglio 2024, quindi True; il 2026 è dopo, quindi False.",
          "This is a teaching simulation: the puo_sapere function compares the year of the event with the cutoff. 2020 is before the 2024 cutoff, so True; 2026 is after, so False."
        ],
        "simCode": "def puo_sapere(anno, taglio):\n    return anno <= taglio\nprint(puo_sapere(2026, 2024))",
        "practice": {
          "q": [
            "Il taglio della conoscenza di un modello è il 2024. Gli chiedi chi ha vinto una gara nel 2026. Che cosa devi aspettarti?",
            "A model's knowledge cutoff is 2024. You ask it who won a race in 2026. What should you expect?"
          ],
          "options": [
            [
              "La risposta giusta di sicuro, perché il modello sa tutto",
              "The right answer for sure, because the model knows everything"
            ],
            [
              "Di suo non può saperlo: può ammetterlo oppure inventare, quindi verifica con una fonte aggiornata",
              "On its own it cannot know: it may admit it or invent, so verify with an up-to-date source"
            ],
            [
              "Il modello si spegne",
              "The model switches off"
            ]
          ],
          "correct": 1,
          "why": [
            "Dopo il taglio il modello non ha visto niente: la risposta va verificata con una fonte aggiornata.",
            "After the cutoff the model has seen nothing: the answer must be verified with an up-to-date source."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "def puo_sapere(anno, taglio):\n    return anno <= taglio\nprint(puo_sapere(2025, 2024))",
          "options": [
            {
              "t": [
                "True",
                "True"
              ],
              "right": false,
              "why": [
                "2025 è dopo il taglio 2024: 2025 <= 2024 è falso.",
                "2025 is after the 2024 cutoff: 2025 <= 2024 is false."
              ]
            },
            {
              "t": [
                "False",
                "False"
              ],
              "right": true,
              "why": [
                "L'anno 2025 è maggiore del taglio 2024, quindi il confronto dà False.",
                "The year 2025 is greater than the 2024 cutoff, so the comparison gives False."
              ]
            },
            {
              "t": [
                "2025",
                "2025"
              ],
              "right": false,
              "why": [
                "La funzione restituisce True o False, non l'anno.",
                "The function returns True or False, not the year."
              ]
            }
          ],
          "hint": [
            "Confronta i due numeri: 2025 è minore o uguale a 2024?",
            "Compare the two numbers: is 2025 less than or equal to 2024?"
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che restituisce vero se l'anno è entro il taglio.",
            "Build the line that returns true if the year is within the cutoff."
          ],
          "pieces": [
            "return",
            "anno",
            "<=",
            "taglio",
            "=="
          ],
          "correct": [
            "return",
            "anno",
            "<=",
            "taglio"
          ],
          "why": [
            "<= significa «minore o uguale»: l'anno del taglio stesso è ancora entro.",
            "<= means “less than or equal”: the cutoff year itself is still within."
          ],
          "solution": "return anno <= taglio"
        },
        "write": {
          "q": [
            "Scrivi una funzione puo_sapere(anno, taglio) che restituisce anno <= taglio. Poi mostra puo_sapere(2020, 2024).",
            "Write a function puo_sapere(anno, taglio) that returns anno <= taglio. Then show puo_sapere(2020, 2024)."
          ],
          "hint": [
            "Dentro la funzione basta una riga return con il confronto. Poi la print con la chiamata e i due numeri.",
            "Inside the function one return line with the comparison is enough. Then the print with the call and the two numbers."
          ],
          "solution": "def puo_sapere(anno, taglio):\n    return anno <= taglio\nprint(puo_sapere(2020, 2024))",
          "examples": [
            "def entro(numero, limite):\n    return numero <= limite\nprint(entro(3, 5))",
            "anno = 2020\nprint(anno <= 2024)"
          ],
          "check": {
            "output": [
              "True"
            ],
            "contains": "(?=[\\s\\S]*\\bdef\\s+puo_sapere\\s*\\()(?=[\\s\\S]*\\breturn\\b)"
          }
        }
      },
      {
        "name": [
          "Da solo non cerca: servono fonti o strumenti",
          "On its own it does not search: sources or tools are needed"
        ],
        "explain": [
          [
            "Un modello da solo, senza strumenti collegati, non naviga su internet e non legge le notizie di oggi: risponde con ciò che ha imparato in addestramento e con il testo che gli dai nella conversazione.",
            "A model on its own, without connected tools, does not browse the internet and does not read today's news: it answers with what it learned in training and with the text you give it in the conversation."
          ],
          [
            "Alcuni prodotti collegano al modello strumenti di ricerca: in quel caso è lo strumento a cercare e il modello usa i risultati. Se non sai se la ricerca è attiva, non darlo per scontato: chiedi le fonti e controllale.",
            "Some products connect search tools to the model: in that case the tool searches and the model uses the results. If you do not know whether search is active, do not take it for granted: ask for the sources and check them."
          ],
          [
            "La strada sicura per le informazioni nuove è dargli tu la fonte: incolla il testo aggiornato nel prompt e chiedi di rispondere usando solo quello. Nel finto modello simulato, senza fonte la funzione lo dichiara invece di inventare.",
            "The safe way for new information is to give it the source yourself: paste the up-to-date text into the prompt and ask it to answer using only that. In the simulated fake model, without a source the function says so instead of inventing."
          ]
        ],
        "code": "# Finto modello simulato, dichiarato: senza fonte lo dichiara, non inventa\ndef rispondi(domanda, fonte):\n    if fonte == \"\":\n        return \"Non lo so: serve una fonte aggiornata.\"\n    return \"Dalla fonte: \" + fonte\nprint(rispondi(\"Chi ha vinto?\", \"\"))\nprint(rispondi(\"Chi ha vinto?\", \"Ha vinto Anna.\"))",
        "sim": [
          "Questo è un finto modello simulato, dichiarato: se la fonte è vuota, la funzione lo dichiara; se c'è una fonte, la usa. Un modello vero non sempre è così onesto: per questo le fonti si chiedono e si controllano.",
          "This is a declared simulated fake model: if the source is empty, the function says so; if there is a source, it uses it. A real model is not always this honest: that is why sources are asked for and checked."
        ],
        "simCode": "def rispondi(domanda, fonte):\n    if fonte == \"\":\n        return \"Non lo so: serve una fonte aggiornata.\"\n    return \"Dalla fonte: \" + fonte\nprint(rispondi(\"Chi ha vinto?\", \"Ha vinto Anna.\"))",
        "practice": {
          "q": [
            "Vuoi una notizia di oggi da un modello senza strumenti di ricerca collegati. Qual è la strada giusta?",
            "You want today's news from a model with no connected search tools. What is the right way?"
          ],
          "options": [
            [
              "Chiedere e fidarsi: il modello cerca da solo",
              "Ask and trust: the model searches on its own"
            ],
            [
              "Dargli tu il testo aggiornato nel prompt, o verificare la risposta su una fonte aggiornata",
              "Give it the up-to-date text yourself in the prompt, or verify the answer on an up-to-date source"
            ],
            [
              "Scrivere la domanda in maiuscolo",
              "Write the question in capital letters"
            ]
          ],
          "correct": 1,
          "why": [
            "Senza strumenti collegati il modello non cerca: la fonte aggiornata la fornisci tu o la controlli tu.",
            "Without connected tools the model does not search: you provide the up-to-date source or you check it yourself."
          ]
        },
        "choice": {
          "q": [
            "Che cosa mostra questo codice?",
            "What does this code show?"
          ],
          "code": "def rispondi(domanda, fonte):\n    if fonte == \"\":\n        return \"Non lo so: serve una fonte aggiornata.\"\n    return \"Dalla fonte: \" + fonte\nprint(rispondi(\"Chi ha vinto?\", \"\"))",
          "options": [
            {
              "t": [
                "Dalla fonte: ",
                "Dalla fonte: "
              ],
              "right": false,
              "why": [
                "Quella risposta esce solo se la fonte non è vuota. Qui è \"\", cioè vuota.",
                "That answer comes out only if the source is not empty. Here it is \"\", that is empty."
              ]
            },
            {
              "t": [
                "Non lo so: serve una fonte aggiornata.",
                "Non lo so: serve una fonte aggiornata."
              ],
              "right": true,
              "why": [
                "La fonte è vuota, quindi la condizione è vera e la funzione lo dichiara.",
                "The source is empty, so the condition is true and the function says so."
              ]
            },
            {
              "t": [
                "Chi ha vinto?",
                "Chi ha vinto?"
              ],
              "right": false,
              "why": [
                "La funzione restituisce una risposta, non ripete la domanda.",
                "The function returns an answer, it does not repeat the question."
              ]
            }
          ],
          "hint": [
            "Guarda il secondo valore passato alla funzione: che cosa contiene fonte?",
            "Look at the second value passed to the function: what does fonte contain?"
          ]
        },
        "compose": {
          "q": [
            "Componi la riga che controlla se la fonte è vuota.",
            "Build the line that checks whether the source is empty."
          ],
          "pieces": [
            "if",
            "fonte",
            "==",
            "\"\"",
            ":",
            "="
          ],
          "correct": [
            "if",
            "fonte",
            "==",
            "\"\"",
            ":"
          ],
          "why": [
            "Un testo vuoto si scrive con due virgolette senza niente in mezzo: \"\". Il confronto si fa con ==.",
            "An empty text is written with two quotes and nothing between them: \"\". The comparison is made with ==."
          ],
          "solution": "if fonte == \"\":"
        },
        "write": {
          "q": [
            "Scrivi una funzione rispondi(domanda, fonte) del finto modello simulato: se fonte è \"\" restituisce \"Non lo so: serve una fonte aggiornata.\", altrimenti restituisce \"Dalla fonte: \" + fonte. Poi mostra rispondi(\"Chi ha vinto?\", \"Ha vinto Anna.\").",
            "Write a function rispondi(domanda, fonte) of the simulated fake model: if fonte is \"\" it returns \"Non lo so: serve una fonte aggiornata.\", otherwise it returns \"Dalla fonte: \" + fonte. Then show rispondi(\"Chi ha vinto?\", \"Ha vinto Anna.\")."
          ],
          "hint": [
            "Dentro la funzione: una riga if con == \"\", un return rientrato, poi il secondo return. Alla fine la print con la chiamata.",
            "Inside the function: an if line with == \"\", an indented return, then the second return. At the end the print with the call."
          ],
          "solution": "def rispondi(domanda, fonte):\n    if fonte == \"\":\n        return \"Non lo so: serve una fonte aggiornata.\"\n    return \"Dalla fonte: \" + fonte\nprint(rispondi(\"Chi ha vinto?\", \"Ha vinto Anna.\"))",
          "examples": [
            "def saluta(nome):\n    if nome == \"\":\n        return \"Ciao!\"\n    return \"Ciao \" + nome\nprint(saluta(\"Anna\"))",
            "def etichetta(testo):\n    return \"Nota: \" + testo\nprint(etichetta(\"ciao\"))"
          ],
          "check": {
            "output": [
              "Dalla fonte: Ha vinto Anna."
            ],
            "contains": "(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*\\breturn\\b)"
          }
        }
      }
    ],
    "mini": {
      "q": [
        "Mini-progetto: crea taglio = 2024 e anno = 2026. Salva in aggiornato il confronto anno <= taglio, usando i nomi anno e taglio. Poi mostra aggiornato e mostra anche \"Serve una fonte aggiornata.\".",
        "Mini-project: create taglio = 2024 and anno = 2026. Save in aggiornato the comparison anno <= taglio, using the names anno and taglio. Then show aggiornato and also show \"Serve una fonte aggiornata.\"."
      ],
      "hint": [
        "Quattro righe per le variabili e il confronto, poi due print: prima aggiornato, poi il messaggio tra virgolette.",
        "Four lines for the variables and the comparison, then two prints: first aggiornato, then the message in quotes."
      ],
      "solution": "taglio = 2024\nanno = 2026\naggiornato = anno <= taglio\nprint(aggiornato)\nprint(\"Serve una fonte aggiornata.\")",
      "examples": [
        "taglio = 2024\nanno = 2020\naggiornato = anno <= taglio\nprint(aggiornato)\nprint(\"Entro il taglio.\")",
        "limite = 10\nnumero = 12\nprint(numero <= limite)"
      ],
      "check": {
        "env": {
          "aggiornato": false
        },
        "output": [
          "False",
          "Serve una fonte aggiornata."
        ],
        "contains": "(?=[\\s\\S]*\\banno\\b\\s*<=)(?=[\\s\\S]*aggiornato\\s*=)"
      }
    },
    "test": [
      {
        "type": "choice",
        "q": [
          "Che cos'è il taglio della conoscenza?",
          "What is the knowledge cutoff?"
        ],
        "code": "taglio = 2024\nprint(taglio)",
        "options": [
          {
            "t": [
              "La data fino alla quale arrivano i dati di addestramento",
              "The date up to which the training data goes"
            ],
            "right": true,
            "why": [
              "Dopo quella data, di suo il modello non ha visto niente.",
              "After that date, on its own the model has seen nothing."
            ]
          },
          {
            "t": [
              "Il giorno in cui il modello viene spento",
              "The day the model is switched off"
            ],
            "right": false,
            "why": [
              "Il taglio riguarda i dati, non lo spegnimento del modello.",
              "The cutoff is about the data, not about switching the model off."
            ]
          },
          {
            "t": [
              "Una garanzia che prima di quella data tutto sia vero",
              "A guarantee that before that date everything is true"
            ],
            "right": false,
            "why": [
              "Anche prima del taglio il modello può ricordare male: i fatti importanti si verificano.",
              "Even before the cutoff the model can misremember: important facts must be verified."
            ]
          }
        ]
      },
      {
        "type": "write",
        "q": [
          "Scrivi il codice che crea il dizionario conteggi con \"tetto\": 50 e \"mare\": 5, poi mostra il conteggio di \"tetto\".",
          "Write the code that creates the conteggi dictionary with \"tetto\": 50 and \"mare\": 5, then shows the count of \"tetto\"."
        ],
        "solution": "conteggi = {\"tetto\": 50, \"mare\": 5}\nprint(conteggi[\"tetto\"])",
        "check": {
          "output": [
            "50"
          ],
          "contains": "conteggi\\s*(=|\\[)"
        }
      },
      {
        "type": "choice",
        "q": [
          "Che cosa mostra questo codice?",
          "What does this code show?"
        ],
        "code": "def puo_sapere(anno, taglio):\n    return anno <= taglio\nprint(puo_sapere(2024, 2024))",
        "options": [
          {
            "t": [
              "True",
              "True"
            ],
            "right": true,
            "why": [
              "2024 <= 2024 è vero: l'anno del taglio è ancora entro i dati.",
              "2024 <= 2024 is true: the cutoff year is still within the data."
            ]
          },
          {
            "t": [
              "False",
              "False"
            ],
            "right": false,
            "why": [
              "<= include l'uguaglianza: 2024 è uguale a 2024, quindi è vero.",
              "<= includes equality: 2024 equals 2024, so it is true."
            ]
          },
          {
            "t": [
              "2024",
              "2024"
            ],
            "right": false,
            "why": [
              "La funzione restituisce True o False, non l'anno.",
              "The function returns True or False, not the year."
            ]
          }
        ]
      },
      {
        "type": "write",
        "q": [
          "Scrivi una funzione rispondi(domanda, fonte) del finto modello simulato: se fonte è \"\" restituisce \"Non lo so: serve una fonte aggiornata.\", altrimenti restituisce \"Dalla fonte: \" + fonte. Poi mostra rispondi(\"Chi ha vinto?\", \"\").",
          "Write a function rispondi(domanda, fonte) of the simulated fake model: if fonte is \"\" it returns \"Non lo so: serve una fonte aggiornata.\", otherwise it returns \"Dalla fonte: \" + fonte. Then show rispondi(\"Chi ha vinto?\", \"\")."
        ],
        "solution": "def rispondi(domanda, fonte):\n    if fonte == \"\":\n        return \"Non lo so: serve una fonte aggiornata.\"\n    return \"Dalla fonte: \" + fonte\nprint(rispondi(\"Chi ha vinto?\", \"\"))",
        "check": {
          "output": [
            "Non lo so: serve una fonte aggiornata."
          ],
          "contains": "(?=[\\s\\S]*\\bdef\\s+rispondi\\s*\\()(?=[\\s\\S]*\\breturn\\b)"
        }
      },
      {
        "type": "choice",
        "q": [
          "Un modello senza strumenti collegati ti dà il prezzo di oggi di un prodotto, con molta sicurezza. Che cosa fai?",
          "A model with no connected tools gives you today's price of a product, very confidently. What do you do?"
        ],
        "code": "fonte = \"\"\nprint(fonte == \"\")",
        "options": [
          {
            "t": [
              "Lo uso subito: se è sicuro, è vero",
              "I use it at once: if it is confident, it is true"
            ],
            "right": false,
            "why": [
              "Il tono sicuro non è una prova: senza ricerca, il prezzo può essere inventato o vecchio.",
              "A confident tone is not proof: without search, the price can be invented or old."
            ]
          },
          {
            "t": [
              "Lo verifico su una fonte aggiornata prima di usarlo",
              "I verify it on an up-to-date source before using it"
            ],
            "right": true,
            "why": [
              "Da solo il modello non cerca e la sua conoscenza ha un taglio: i dati recenti si verificano.",
              "On its own the model does not search and its knowledge has a cutoff: recent data must be verified."
            ]
          },
          {
            "t": [
              "Gli chiedo di ripeterlo più forte",
              "I ask it to repeat it louder"
            ],
            "right": false,
            "why": [
              "Ripetere non rende vera un'informazione: serve una fonte.",
              "Repeating does not make information true: a source is needed."
            ]
          }
        ]
      }
    ]
  }
];
