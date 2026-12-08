# Segnale — Scheda dati e schema

1. **Entità:** Sede ed Evento.
2. **Campi e significato:** sono descritti nelle tabelle seguenti. Nel foglio CSV tutti i valori sono memorizzati come testo.
3. **Chiavi primarie:** `id` identifica in modo univoco e stabile un record nella propria entità. Sede 1 ed Evento 1 sono record diversi: gli identificativi sono univoci all’interno della rispettiva entità.
4. **Relazione:** una sede può ospitare zero o più eventi; ogni evento del Programma dovrebbe riferirsi a una sede. `Evento.sede_id` corrisponde a `Sede.id`.
5. **Quantità:** la versione finale ha sei eventi e tre sedi. La base iniziale fornisce due eventi (id 1 e 4) e una sede (id 1).
6. **Aggiornamento:** la redazione modifica le schede `eventi` e `sedi` del foglio Google pubblicato. I file JSON nella repository restano copie di riferimento; il Programma non li legge.
7. **Pagina:** il Programma mostra gli eventi in schede, insieme al nome della sede.

| Campo Sede | Tipo nel CSV | Esempio |
| --- | --- | --- |
| id | testo (identificativo) | 1 |
| nome | testo | Officina Nord — Sede centrale |
| indirizzo | testo | Corso Duca degli Abruzzi 24, Torino |

| Campo Evento | Tipo nel CSV | Esempio |
| --- | --- | --- |
| id | testo (identificativo) | 1 |
| titolo | testo | Lettere in movimento |
| data | testo, formato YYYY-MM-DD | 2026-06-12 |
| orario | testo, formato HH:MM | 10:00 |
| categoria | testo | Incontro |
| descrizione | testo | Come cambia un messaggio quando cambiano le lettere? |
| immagine | testo con percorso | assets/lettere-in-movimento.svg |
| immagine_alt | testo | Lettere geometriche disposte su una griglia |
| sede_id | testo, riferimento a `Sede.id` | 1 |

```mermaid
erDiagram
  SEDE ||--o{ EVENTO : ospita
  SEDE {
    string id PK
    string nome
    string indirizzo
  }
  EVENTO {
    string id PK
    string titolo
    string data
    string orario
    string categoria
    string descrizione
    string immagine
    string immagine\_alt
    string sede\_id FK
  }