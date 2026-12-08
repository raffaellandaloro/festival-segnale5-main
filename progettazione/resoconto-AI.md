# Resoconto delle sessioni AI

## Sessione 1

- Convertiti `dati/eventi.json` e `dati/sedi.json` in CSV.
- Importati i dati in un foglio Google e pubblicate le schede `eventi` e `sedi` in formato CSV.
- Modificato `programma.js` per leggere i dati dal foglio pubblicato con Papa Parse.
- Aggiornato `dati/SCHEMA.md` per descrivere la nuova gestione dei dati.
- Verificato che il Programma mostri eventi e sedi.

## Sessione 2

**Strumento:** Claude (chatbot). Le modifiche al codice le ho fatte io in VS Code, un file alla volta, verificando ogni passaggio con Live Preview.
**Obiettivo:** spostare eventi e sedi dal foglio Google a due tabelle collegate su Supabase e far leggere i dati a Programma e Info e luoghi.

### Che cosa ho fornito
La consegna, i CSV di eventi e sedi, `programma.html`, `programma.js`, `info.html`, `galleria.js`, `dati/SCHEMA.md`, l'indirizzo del progetto e la publishable key. Non ho mai fornito la secret key.

### Che cosa ho chiesto, una modifica alla volta
1. Una guida per creare le tabelle `sedi` ed `eventi`: tipi dei campi (`int8`, `text`, `float8`), chiave primaria `id` e chiave esterna `eventi.sede_id` → `sedi.id`.
2. Le regole RLS di sola lettura e il permesso `grant select ... to anon` per le due tabelle.
3. Un file `supabase-config.js` con indirizzo e publishable key, usato da entrambe le pagine. Il client si chiama `db`, perché `supabase` è già il nome della libreria.
4. `programma.js`: sostituire la lettura dei CSV con PapaParse con `db.from(nome).select('*')`, lasciando uguali schede, messaggi e «Sede da definire».
5. `info.html` e un nuovo `sedi.js`: la galleria e le schede delle sedi vengono generate dai dati, con gli eventi ospitati da ogni sede. `galleria.js` è diventato la funzione `avviaGalleria()`, chiamata solo dopo che le fotografie sono nella pagina.
6. L'aggiornamento di `dati/SCHEMA.md` con tabelle, tipi, chiave esterna, regola di sola lettura e nuovi campi di `sedi`.

### Problemi incontrati e come li ho risolti
- **Import di `eventi` rifiutato** (`eventi_id_fkey`, `Key (id)=(4)`): nella finestra Foreign keys avevo collegato la colonna `id` invece di `sede_id`. Ho rifatto il collegamento `sede_id` → `sedi.id`.
- **`relation "sedi" does not exist`** quando ho lanciato i `grant`: avevo creato le tabelle con l'iniziale maiuscola. Le ho rinominate con `alter table "Sedi" rename to sedi;` (e lo stesso per `Eventi`).
- **La prova del cambio nome non funzionava:** stavo guardando la Home, dove i nomi delle sedi sono scritti a mano nell'HTML, e non avevo ancora collegato il Programma a Supabase.
- **`ReferenceError: db is not defined`:** nell'URL del progetto avevo incollato anche `/rest/v1/`, e il client non veniva creato. Ho lasciato solo `https://….supabase.co`.
- **Nel Table Editor non riuscivo a modificare `sede_id`:** ho controllato che la chiave primaria ci fosse (`multiple primary keys ... are not allowed`) e ho fatto la prova della chiave esterna dal SQL Editor con un `update`.

### Verifiche fatte
- Ho cambiato il nome di una sede dal pannello: ricaricando, il nome nuovo compare nel Programma e in Info e luoghi, senza commit.
- `update eventi set sede_id = 99 where id = 1;` viene rifiutato con `violates foreign key constraint "eventi_sede_id_fkey"`.
- Senza la regola di lettura di `eventi`, il Programma mostra «Nessun evento in programma.». Dopo ho ricreato la regola.
- Con una lettera sbagliata nella publishable key compaiono i messaggi d'errore del Programma e delle sedi, e il meteo continua a funzionare. Dopo ho rimesso la chiave giusta.
- In Info e luoghi la galleria mostra tutte le sedi e i pulsanti funzionano.
- A larghezza di telefono e di computer il resto del sito funziona come prima: menu, schede, galleria e meteo.