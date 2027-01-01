# Cieli di vicoli

[Visita la galleria di Vicoli Composer](https://nomeutentepippo.github.io/VicoliComposer-web/)

Vicoli Composer ricompone luoghi e volti di Genova con gli spicchi di cielo fotografati dal basso nei vicoli della città. Il progetto parte da un archivio di 262 fotografie.

La galleria raccoglie **230 opere**. Per ciascuno dei 23 soggetti si possono confrontare cinque finiture e due modalità di composizione. Nel visore, **Opera** mostra l’immagine intera e **Poster** la presenta con la sua impaginazione tipografica. Le frecce della tastiera cambiano soggetto mantenendo le impostazioni del visore. Esc riporta alla pagina.

[I nove nuovi soggetti](https://nomeutentepippo.github.io/VicoliComposer-web/#novita) comprendono la vecchia gru, l’angelo di Staglieno, il mortaio, San Fruttuoso di notte, Niccolò Paganini, il Forte Diamante visto dall’alto, l’ascensore di Castelletto, le barche di Camogli e il Cristo degli Abissi.

[![Via XX Settembre, finitura Notturno](opere/classica/notturno/via_xx-opere.jpg)](https://nomeutentepippo.github.io/VicoliComposer-web/#galleria)

## [Come nasce un’opera](https://nomeutentepippo.github.io/VicoliComposer-web/#processo)

Quattro filmati Full HD senza audio mostrano come le fotografie si sovrappongono fino a formare la Lanterna e il ritratto di Fabrizio De André. Ogni filmato riproduce la sequenza finale dell’opera nella finitura Luce.

| Composizione | La Lanterna | Fabrizio De André | Infografica |
| --- | --- | --- | --- |
| Classica | [0:50](processo/classica/lanterna.mp4) | [1:23](processo/classica/de-andre.mp4) | [PDF di 3 pagine](processo/classica/metodo-classica.pdf) |
| Focus dettagli | [0:58](processo/focus/lanterna.mp4) | [1:17](processo/focus/de-andre.mp4) | [PDF di 8 pagine](processo/focus/metodo-focus.pdf) |

Le [infografiche](https://nomeutentepippo.github.io/VicoliComposer-web/#infografiche) si possono anche sfogliare sul sito. Usa le frecce per cambiare pagina, la lente per ingrandire e il tasto Esc per tornare alla galleria.

## Il sito

GitHub Pages pubblica la radice del ramo `main`. Il sito è statico e si può aprire anche in locale tramite `index.html`. Le immagini di consultazione, gli stili, i caratteri e gli script sono inclusi nella repository.

- `index.html` contiene la pagina, il racconto del processo e i crediti.
- `app.js` elenca i soggetti, le finiture iniziali e la selezione di copertina.
- `processo.js` gestisce il lettore video e le infografiche. I file sono organizzati per modalità in `processo/`.
- `opere/<modalità>/<finitura>/` contiene le anteprime in versione opera e poster.
- `fonts/` contiene Instrument Serif e DM Sans con le rispettive licenze SIL Open Font License.

[Crediti e immagini di riferimento](https://nomeutentepippo.github.io/VicoliComposer-web/#crediti)
