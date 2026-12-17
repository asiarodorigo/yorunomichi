# Project memory

## Product intent & audience

- Sito web con tema di un tempio giapponese notturno: scena di apertura con tempio e luna, petali di fiori che cadono (animazione), sezioni narrative con fotografie (portale rosso/torii, lanterna di pietra con muschio, foglie d'acero, sala finale con lanterne di carta). Audience non specificata.

## Brand personality & voice

- Estetica suggestiva e serena, tema notturno giapponese; tono ancora da definire.

## Visual design & UX direction

- Homepage articolata in sezioni illustrative con immagini fotografiche a tema (tempio nella nebbia, torii, lanterna, acero, lanterne di carta) e canvas animato per i petali (`Petals.tsx`); altri componenti decorativi: `Lanterns.tsx`, animazioni hero (es. `hero-letter`).
- Le immagini devono puntare a sorgenti reali e raggiungibili, non a servizi interni non serviti in anteprima.

## Decisions, constraints & rationale

- Framework: Vite + React (con TanStack Start/routing; React 19).
- npm si blocca nella risoluzione dei peer di vitest: reinstallare con `legacy peer deps`, senza modifiche al progetto.
- In Bolt il dev server gira automaticamente: non avviare l'anteprima manualmente; per problemi di caricamento, ricaricare l'anteprima o riaprire il progetto.
- Bug risolto: le immagini puntavano a URL di un servizio interno (`/__l5e/assets-v1/...`) non raggiungibile in anteprima → pagina senza tempio né foto. Sostituite con foto esterne raggiungibili; build e test verificati e superati.
- Errore di idratazione segnalato in dev, probabilmente causato dall'attributo `data-tsd-source` iniettato dai devtools di TanStack (non disattivabile dalla configurazione); non dipende dal codice app (nessun valore casuale nel rendering) e in genere sparisce ricaricando l'anteprima.
- Stack di test con vitest presente; build verificata funzionante.

## Open questions & assumptions

- Scopo/funzionalità oltre la homepage attuale non ancora chiariti.
- Copertura dei test e PR da definire.
- Confermare che l'errore di idratazione scompaia dopo il reload e non richieda intervento.
- Nessun riferimento ad autenticazione o storage sicuro finora.