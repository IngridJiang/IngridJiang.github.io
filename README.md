# IngridJiang.github.io

Personal academic site of Bowen Jiang (KIT, KASTEL). Plain HTML/CSS/JS, no build step.

## Update publications
Edit `assets/js/publications.js`. Each paper is one object; `album` picks which of the four albums it belongs to,
`type` is `journal` / `conference` / `workshop` / `preprint`, and `links` can hold `doi`, `arxiv`, `repo`, `pdf`, `code`, `artifact`, `slides`.
BibTeX for the "Cite" button is generated automatically.

`index.html#by-year` opens the chronological list directly.

## Deploy
Push to a repository named `IngridJiang.github.io`; GitHub Pages serves `index.html` from the default branch.
