# Progetto 02 — Generatore di documenti

## Obiettivo
Raccogliere dati strutturati e produrre un documento modificabile, senza lasciare all'AI l'autorità di inventare valori.

## Dati in ingresso
- Nome o riferimento del destinatario.
- Tipo di documento.
- Elementi, quantità e valori.
- Regole di calcolo configurate dall'utente.
- Note, condizioni e scadenze.

## Regole
- Calcoli e totali devono essere eseguiti con codice deterministico.
- L'AI può migliorare la descrizione, non inventare importi o condizioni.
- Evidenziare i campi mancanti.
- Richiedere conferma umana prima di inviare o pubblicare il documento.

## Test di accettazione
- Totali corretti rispetto ai dati inseriti.
- Nessun campo obbligatorio inventato.
- Documento modificabile ed esportabile.
