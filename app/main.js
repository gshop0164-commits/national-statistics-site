// NusaStat router: renders the page for the current hash route and wires
// every control on the page (year picker, labour metric, province search
// and sort) so each one changes what the page shows.

import { ROUTES, state, viewNotFound } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

function render() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const view = ROUTES[hash] || viewNotFound;
  app.innerHTML = view();
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === hash));
  window.scrollTo(0, 0);
}

function rerender() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const view = ROUTES[hash] || viewNotFound;
  app.innerHTML = view();
  const search = document.getElementById('province-search');
  if (search) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); }
}

app.addEventListener('change', (event) => {
  const target = event.target;
  if (target.id === 'year-select') { state.year = Number(target.value); render(); }
  if (target.id === 'labour-select') { state.labourMetric = target.value; render(); }
  if (target.id === 'province-sort') { state.provinceSort = target.value; render(); }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'province-search') { state.provinceQuery = event.target.value; rerender(); }
});

window.addEventListener('hashchange', render);
render();
