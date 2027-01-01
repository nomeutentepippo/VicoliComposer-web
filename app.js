'use strict';

const $ = selector => document.querySelector(selector);
const finishes = {
  luce: 'Luce',
  carta: 'Carta e inchiostro',
  rame: 'Rame',
  cianotipia: 'Cianotipia',
  notturno: 'Notturno'
};

// Una finitura iniziale per soggetto, indipendente dalle scelte nel visore.
const subjects = [
  ['lanterna', 'La Lanterna', 'cianotipia', 'La torre del faro sul porto di Genova'],
  ['de_andre', 'Fabrizio De André', 'luce', 'Il ritratto di Fabrizio De André ricomposto con frammenti di cielo'],
  ['de_ferrari', 'Piazza De Ferrari', 'rame', 'La fontana di Piazza De Ferrari'],
  ['boccadasse', 'Boccadasse', 'notturno', 'Le case di Boccadasse sulla baia'],
  ['piazza_san_giorgio', 'Piazza San Giorgio', 'carta', 'I tetti e il campanile di Piazza San Giorgio visti dal basso'],
  ['san_lorenzo', 'San Lorenzo', 'luce', 'La facciata della cattedrale di San Lorenzo'],
  ['porto_antico', 'Porto Antico', 'cianotipia', 'I bracci del Bigo al Porto Antico'],
  ['paolo_villaggio', 'Paolo Villaggio', 'rame', 'Il volto di Paolo Villaggio disegnato dalle luci dei vicoli'],
  ['porta_soprana', 'Porta Soprana', 'carta', 'Le due torri e l’arco di Porta Soprana'],
  ['via_xx', 'Via XX Settembre', 'notturno', 'Le arcate dei portici di Via XX Settembre'],
  ['piazza_banchi', 'Piazza Banchi', 'luce', 'La facciata di San Pietro in Banchi'],
  ['leone_san_lorenzo', 'Il leone di San Lorenzo', 'rame', 'Il leone in pietra davanti alla cattedrale'],
  ['san_matteo', 'Piazza San Matteo', 'cianotipia', 'Il prospetto della chiesa di San Matteo'],
  ['genova_dall_alto', 'Genova dall’alto', 'notturno', 'Un panorama della città e del porto dall’alto'],
  ['gru', 'La vecchia gru', 'rame', 'Il braccio a traliccio e il gancio della gru del Porto Antico'],
  ['staglieno', 'L’angelo di Staglieno', 'luce', 'L’angelo di Giulio Monteverde sulla tomba Oneto, con le braccia incrociate'],
  ['mortaio', 'Il mortaio', 'carta', 'Il pestello nel mortaio di marmo visto dall’alto'],
  ['san_fruttuoso', 'San Fruttuoso di notte', 'notturno', 'L’abbazia di San Fruttuoso illuminata e i riflessi sull’acqua'],
  ['paganini', 'Niccolò Paganini', 'luce', 'Il volto di Niccolò Paganini di tre quarti'],
  ['diamante', 'Forte Diamante', 'cianotipia', 'Il Forte Diamante e i suoi bastioni in una vista obliqua dall’alto'],
  ['castelletto', 'L’ascensore di Castelletto', 'rame', 'Il belvedere vetrato dell’ascensore di Castelletto'],
  ['camogli', 'Le barche di Camogli', 'carta', 'Le barche ormeggiate davanti alle case del porticciolo di Camogli'],
  ['cristo_degli_abissi', 'Il Cristo degli Abissi', 'cianotipia', 'La statua del Cristo degli Abissi con le mani alzate verso la superficie']
].map(([id, title, initial, description]) => ({id, title, initial, description}));

const pathFor = (subject, finish, mode, format = 'opere') =>
  'opere/' + mode + '/' + finish + '/' + subject.id + '-' + format + '.jpg';
const step = (index, delta, length) => (index + delta + length) % length;
const pad = n => String(n).padStart(2, '0');

function arrows(container, move) {
  $(container + ' .back').addEventListener('click', () => move(-1));
  $(container + ' .next').addEventListener('click', () => move(1));
}

const coverWorks = ['via_xx', 'piazza_san_giorgio', 'porto_antico', 'boccadasse', 'san_lorenzo']
  .map(id => subjects.findIndex(subject => subject.id === id));
let coverIndex = 0;
arrows('.featured', delta => {
  coverIndex = step(coverIndex, delta, coverWorks.length);
  const subject = subjects[coverWorks[coverIndex]];
  $('#featured-img').src = pathFor(subject, 'notturno', 'classica');
  $('#featured-img').alt = subject.description;
  $('.cover').setAttribute('aria-label', 'Apri ' + subject.title);
  $('.cover-name strong').textContent = subject.title;
});
$('.cover').addEventListener('click', () => openWork(coverWorks[coverIndex], 'notturno', 'classica'));

const finish = $('#finish');
const mode = $('#mode');
const singleFinish = $('#single-finish');
const singleMode = $('#single-mode');
for (const [value, title] of Object.entries(finishes)) {
  finish.add(new Option(title, value));
  singleFinish.add(new Option(title, value));
}

// A parità di altezza, la larghezza di ogni immagine è proporzionale al suo formato.
const ratios = [623/900, 750/791, 750/900, 750/519, 750/513, 750/900, 750/900,
  750/900, 694/900, 750/769, 750/900, 750/653, 750/417, 750/397,
  ...Array(9).fill(750/900)];
const compact = window.matchMedia('(max-width: 930px)');
function gallery() {
  const tiles = subjects.map((subject, index) => {
    const treatment = finish.value || subject.initial;
    const button = document.createElement('button');
    button.className = 'tile';
    if (subject.id === 'gru') button.id = 'novita';
    button.style.setProperty('--ratio', ratios[index]);
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = '<span class="preview"><img alt="" loading="lazy"></span>' +
      '<span class="label"><span><strong></strong><small></small></span>' +
      '<svg aria-hidden="true"><use href="#expand"/></svg></span>';
    button.querySelector('img').src = pathFor(subject, treatment, mode.value);
    button.querySelector('strong').textContent = subject.title;
    button.querySelector('small').textContent = finishes[treatment] + ' · ' + mode.selectedOptions[0].text;
    button.addEventListener('click', () => openWork(index, treatment, mode.value));
    return button;
  });
  const starts = compact.matches ? [0, 2, 4, 6, 8, 10, 12, 14, 17, 19, 21] : [0, 3, 5, 8, 12, 14, 17, 20];
  const rows = starts.map((start, index) => {
    const row = document.createElement('div');
    row.className = 'row';
    row.append(...tiles.slice(start, starts[index + 1]));
    return row;
  });
  $('#grid').replaceChildren(...rows);
  $('#count').textContent = tiles.length + ' soggetti. ' + finish.selectedOptions[0].text +
    ', composizione ' + mode.selectedOptions[0].text;
}
finish.addEventListener('change', gallery);
mode.addEventListener('change', gallery);
compact.addEventListener('change', gallery);
gallery();

const viewer = $('#viewer');
const formats = document.querySelectorAll('.switch button');
let current;
let format;
function openWork(index, treatment, composition) {
  current = index;
  singleFinish.value = treatment;
  singleMode.value = composition;
  format = 'opere';
  displayWork();
  viewer.showModal();
}
function displayWork() {
  const subject = subjects[current];
  const src = pathFor(subject, singleFinish.value, singleMode.value, format);
  $('#number').textContent = pad(current + 1) + ' / ' + subjects.length;
  $('#work-title').textContent = subject.title;
  $('#big').alt = (format === 'poster' ? 'Poster. ' : '') + subject.description + ', ' +
    finishes[singleFinish.value] + ', ' + singleMode.selectedOptions[0].text;
  $('#big').src = src;
  $('#full').href = src;
  formats.forEach(button => button.setAttribute('aria-pressed', button.value === format));
}
function changeSubject(delta) {
  current = step(current, delta, subjects.length);
  displayWork();
}
singleFinish.addEventListener('change', displayWork);
singleMode.addEventListener('change', displayWork);
formats.forEach(button => button.addEventListener('click', () => {
  format = button.value;
  displayWork();
}));
arrows('.picture', changeSubject);
$('#dismiss').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', event => {
  if (event.target.tagName === 'SELECT' || event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    changeSubject(event.key === 'ArrowRight' ? 1 : -1);
  }
});
