# IngridJiang.github.io

Personal academic site of Bowen Jiang (KIT, KASTEL). Plain HTML/CSS/JS, no build step.

## Structure
- `index.html`: the page. Under the poster, the sections become pages of a tabbed book (`assets/js/layouts.js`, `assets/css/layouts.css`); without JavaScript it reads as one long page.
- `assets/js/site.js`: drawings (poster flora, rose window, seal, stamp, garland) and the publication views.
- `assets/js/publications.js`: research lines, papers and news.

## Update publications
Edit `assets/js/publications.js`. Each paper is one object: `album` picks its research line,
`type` is `journal` / `conference` / `workshop` / `preprint`, `tags` lists its topics, and `links` can hold `doi`, `arxiv`, `repo`, `pdf`, `code`, `artifact`, `slides`.
BibTeX for the "Cite" button is generated automatically. News items live in `NEWS` in the same file.

`index.html#by-year` opens the chronological list directly.

## Deploy
Push to the repository `IngridJiang/IngridJiang.github.io`; GitHub Pages serves `index.html` from the default branch.
