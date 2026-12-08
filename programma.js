const elenco = document.getElementById('elenco-eventi');
const messaggio = document.getElementById('messaggio');
let eventi = [];
let sedi = [];

const URL_EVENTI = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQicOpbuIm2q2FLCVbr5tD0_4OPVC7o0TtASwRyfRJSful15uL54_c8LgBVQ7NWSk-y4tQ4z-pM3NhB/pub?gid=636790855&single=true&output=csv';
const URL_SEDI = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQicOpbuIm2q2FLCVbr5tD0_4OPVC7o0TtASwRyfRJSful15uL54_c8LgBVQ7NWSk-y4tQ4z-pM3NhB/pub?gid=618846670&single=true&output=csv';

function creaElemento(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo !== undefined) elemento.textContent = testo;
  return elemento;
}

function dataLeggibile(data) {
  const giorno = new Date(data + 'T12:00:00');
  return giorno.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
}

function creaScheda(evento) {
  const sede = sedi.find(sede => sede.id === evento.sede_id);
  if (!sede) console.warn('Sede inesistente per evento', evento.id, evento.sede_id);

  const scheda = creaElemento('article', 'event-card');
  const immagine = creaElemento('img');
  immagine.src = evento.immagine;
  immagine.alt = evento.immagine_alt;
  immagine.width = 900;
  immagine.height = 600;

  const corpo = creaElemento('div', 'event-body');
  const meta = creaElemento(
    'p',
    'event-meta',
    dataLeggibile(evento.data) + ' · ' + evento.orario + ' · ' + evento.categoria
  );
  const titolo = creaElemento('h3', '', evento.titolo);
  const descrizione = creaElemento('p', '', evento.descrizione);
  const luogo = creaElemento('p', 'event-place');
  const etichetta = creaElemento('strong', '', 'Sede: ');

  luogo.appendChild(etichetta);
  luogo.appendChild(document.createTextNode(sede ? sede.nome : 'Sede da definire'));
  corpo.append(meta, titolo, descrizione, luogo);
  scheda.append(immagine, corpo);

  return scheda;
}

function mostraProgramma() {
  elenco.replaceChildren();

  if (eventi.length === 0) {
    messaggio.textContent = 'Nessun evento in programma.';
    return;
  }

  messaggio.textContent = eventi.length === 1
    ? '1 evento in programma.'
    : eventi.length + ' eventi in programma.';

  for (const evento of eventi) {
    elenco.appendChild(creaScheda(evento));
  }
}

function leggiCsv(url) {
  return new Promise((resolve, reject) => {
    Papa.parse(url, {
      download: true,
      header: true,
      skipEmptyLines: 'greedy',
      complete: risultati => {
        if (risultati.errors.length > 0) {
          reject(new Error('Errore nella lettura di un CSV'));
          return;
        }

        resolve(risultati.data);
      },
      error: errore => reject(errore)
    });
  });
}

async function caricaProgramma() {
  elenco.replaceChildren();
  messaggio.textContent = 'Caricamento del programma…';

  try {
    const [datiEventi, datiSedi] = await Promise.all([
      leggiCsv(URL_EVENTI),
      leggiCsv(URL_SEDI)
    ]);

    eventi = datiEventi.filter(evento => evento.id);
    sedi = datiSedi.filter(sede => sede.id);

    mostraProgramma();
  } catch (errore) {
    elenco.replaceChildren();
    messaggio.textContent = 'Il programma non è disponibile. Riprova più tardi.';
    console.error(errore);
  }
}

caricaProgramma();