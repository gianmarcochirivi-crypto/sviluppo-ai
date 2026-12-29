# Progetto 01 — Assistente documentale

## Obiettivo
Creare un assistente che risponda a domande su documenti e knowledge base, indicando sempre le fonti utilizzate.

## Funzioni minime
- Importazione di PDF e documenti autorizzati.
- Indicizzazione dei contenuti.
- Ricerca per significato, non soltanto per parola esatta.
- Risposta sintetica con nome del documento e pagina o sezione.
- Messaggio esplicito quando non trova una fonte sufficiente.

## Fasi
1. Raccogli 5–10 documenti pubblici o autorizzati.
2. Estrai e pulisci il testo.
3. Dividi il testo in sezioni.
4. Crea embedding e archivio vettoriale.
5. Recupera i passaggi pertinenti.
6. Invia al modello domanda e contesto.
7. Mostra risposta e fonti.
8. Prova domande ambigue e casi senza risposta.

## Test di accettazione
- Le fonti citate esistono davvero.
- Se il documento non contiene la risposta, l'assistente lo dichiara.
- Non inventa dati o citazioni.
- I documenti sono accessibili soltanto agli utenti autorizzati.

## Nota
Non usare le risposte dell'assistente come sostituto della verifica delle fonti originali.
