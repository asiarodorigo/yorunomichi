# Project memory

## Product intent & audience

- Sito/app web con tema visivo legato a un tempio e petali di fiori che cadono (animazione decorativa). Audience non ancora specificata.

## Brand personality & voice

- Estetica suggestiva/serena legata a motivi floreali e architettura del tempio; tono da definire.

## Visual design & UX direction

- Homepage include un tempio illustrato/rappresentato e petali di fiori animati in caduta (elemento interattivo o decorativo chiave).

## Decisions, constraints & rationale

- Framework: Vite + React.
- L'installazione standard delle dipendenze fallisce perché npm si blocca nella risoluzione dei peer di vitest (limite interno a npm). Soluzione: reinstallare con opzione di compatibilità (`legacy peer deps`), senza modifiche al progetto.
- In Bolt il server di sviluppo viene eseguito automaticamente: non avviare l'anteprima manualmente; per problemi di caricamento, ricaricare l'anteprima o riaprire il progetto.
- La build è verificata e funzionante dopo l'installazione delle dipendenze.

## Open questions & assumptions

- Scopo/funzionalità dell'app oltre alla homepage attuale non ancora chiariti.
- Stack di test con vitest presente: copertura dei test e PR da definire.
- Nessun riferimento ad autenticazione o storage sicuro finora.