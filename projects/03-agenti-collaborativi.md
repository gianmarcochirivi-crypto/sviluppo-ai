# Progetto 03 — Agenti collaborativi

## Obiettivo
Realizzare un flusso multi-step con ruoli distinti, evitando complessità non necessaria.

## Esempio di ruoli
1. Agente di intake: estrae i dati da una richiesta.
2. Agente di ricerca: consulta soltanto fonti autorizzate.
3. Agente verificatore: controlla completezza e coerenza.
4. Agente redattore: prepara una bozza per approvazione.

## Regole di progettazione
- Iniziare con un workflow deterministico.
- Definire input e output strutturati.
- Limitare strumenti e permessi.
- Registrare errori e decisioni.
- Richiedere approvazione umana per azioni esterne o irreversibili.

## Domanda guida
Un singolo workflow con passaggi espliciti sarebbe più semplice e affidabile di più agenti? Se sì, usare il workflow.
