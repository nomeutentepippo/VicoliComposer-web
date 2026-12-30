'use strict';

(() => {
  const film = $('#film');
  const start = $('.play-film');
  const clips = document.querySelectorAll('.playlist a');
  const status = $('#film-status');
  const openFilm = $('#open-film');

  // Mantieni utilizzabili i collegamenti ai file anche senza il lettore integrato.
  function play() {
    start.hidden = true;
    film.controls = true;
    status.textContent = '';
    film.play().catch(error => {
      if (error.name === 'AbortError') return;
      status.textContent = 'Usa il comando di riproduzione nel lettore oppure scegli «Apri video».';
    });
  }
  if (film.canPlayType('video/mp4')) {
    film.controls = false;
    start.hidden = false;
    start.addEventListener('click', () => {
      play();
      film.focus({preventScroll: true});
    });
    clips.forEach(link => link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.href !== film.src) {
        film.pause();
        clips.forEach(item => item.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
        const title = link.querySelector('strong').textContent + ' · ' + link.querySelector('small').textContent;
        $('#film-description').textContent = title;
        film.setAttribute('aria-label', title);
        openFilm.href = link.href;
        film.poster = link.href.replace(/\.mp4$/, '.jpg');
        film.src = link.href;
      }
      play();
    }));
    film.addEventListener('error', () => {
      status.textContent = 'Riproduzione non disponibile. Prova con «Apri video».';
    });
  }

  const reader = $('#reader');
  const picture = $('#page-image');
  const scroll = $('.page-scroll');
  const zoom = $('#zoom-page');
  const previous = $('#reader .back');
  const next = $('#reader .next');
  const common = [
    'Come si trova il prossimo tratto. Scelta della foto, della scala, dell’angolo e della posizione.',
    'Come si decide se un tratto è utile. Il confronto tra la guida e la luce già composta.'
  ];
  const pages = {
    classica: ['Dai vicoli al soggetto. Le sei fasi della composizione classica.', ...common],
    focus: [
      'La precisione, dove serve. Le sei fasi di Focus dettagli.', ...common,
      'Dare priorità ai dettagli riconoscibili. Pesi e rifiniture locali nel ritratto di De André.',
      'Le mappe di Fabrizio De André, Paolo Villaggio, Lanterna e Porto Antico.',
      'Le mappe di San Lorenzo, Porta Soprana, Piazza Banchi e del leone di San Lorenzo.',
      'Le mappe di Piazza San Giorgio, Piazza San Matteo, Via XX Settembre e Genova dall’alto.',
      'Le mappe di Boccadasse e Piazza De Ferrari. Come scegliere i dettagli di un nuovo soggetto.'
    ]
  };
  let book, page;

  function setZoom(active) {
    scroll.classList.toggle('zoomed', active);
    zoom.setAttribute('aria-pressed', String(active));
    zoom.title = active ? 'Mostra la pagina intera' : 'Ingrandisci pagina';
    zoom.setAttribute('aria-label', zoom.title);
    scroll.scrollTo(0, 0);
  }
  function showPage(index) {
    const titles = pages[book.dataset.guide];
    if (index < 0 || index >= titles.length) return;
    page = index;
    picture.alt = titles[index];
    picture.src = book.href.replace(/\.pdf$/, '-' + (page + 1) + '.png');
    $('#page-count').textContent = 'Pagina ' + (page + 1) + ' di ' + titles.length;
    previous.disabled = page === 0;
    next.disabled = page === titles.length - 1;
    scroll.scrollTo(0, 0);
  }
  document.querySelectorAll('.sheet').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !reader.showModal) return;
    event.preventDefault();
    book = link;
    $('#guide-title').textContent = link.closest('article').querySelector('h4').textContent;
    $('#reader-download').href = link.href;
    reader.showModal();
    setZoom(false);
    showPage(0);
  }));
  function toggleZoom() {
    setZoom(!scroll.classList.contains('zoomed'));
  }
  picture.addEventListener('click', toggleZoom);
  zoom.addEventListener('click', toggleZoom);
  $('#close-reader').addEventListener('click', () => reader.close());
  arrows('#reader', delta => showPage(page + delta));
  reader.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.target === scroll && scroll.classList.contains('zoomed')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPage(page + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('beforetoggle', event => {
      if (event.newState === 'open') film.pause();
    });
  });
})();
