// Page views for NusaStat. Each route renders one page of the statistics
// site from the figures in data.js; every control on a page is wired in
// main.js and changes what the page shows.

import { YEARS, HEADLINE, GDP_BY_SECTOR_2024, AGE_GROUPS_2024, INFLATION_BY_GROUP_2024, LABOUR_SERIES, PROVINCES, RELEASES, PUBLICATIONS, SOURCES_NOTE } from './data.js';
import { barChart, lineChart } from './charts.js';

export const state = {
  year: 2024,
  provinceSort: 'pop',
  provinceQuery: '',
  labourMetric: 'unemployment',
};

const fmt = (n, d = 2) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

function kpi(label, value, unit, source) {
  return `<article class="kpi"><p class="kpi-label">${label}</p><p class="kpi-value">${value}<span class="kpi-unit"> ${unit}</span></p><p class="kpi-source">${source}</p></article>`;
}

function yearPicker() {
  const options = YEARS.map((y) => `<option value="${y}"${y === state.year ? ' selected' : ''}>${y}</option>`).join('');
  return `<label class="year-picker">Year <select id="year-select" aria-label="Reference year">${options}</select></label>`;
}

function section(title, intro, body) {
  return `<section class="page-head"><h1>${title}</h1><p class="lede">${intro}</p></section>${body}`;
}

export function viewHome() {
  const h = HEADLINE[state.year];
  const growth = YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].gdpGrowth, display: fmt(HEADLINE[y].gdpGrowth, 2) + '%' }));
  const inflation = YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].inflation, display: fmt(HEADLINE[y].inflation, 2) + '%' }));
  const releases = RELEASES.map((r) =>
    `<li><span class="release-date">${r.date}</span><a href="#/publikasi">${r.title}</a><span class="tag">${r.tag}</span> <span class="source-note">${r.source}</span></li>`).join('');
  return section('Indonesia in numbers', `The headline statistics for Indonesia in ${state.year} — population, economy, prices, work and wellbeing — each with its source and year. Choose another year to compare.`, `
    <div class="toolbar">${yearPicker()}<p class="source-note">${SOURCES_NOTE}</p></div>
    <div class="kpi-grid">
      ${kpi('Population', fmt(h.pop, 1), 'million', 'BPS, ' + state.year)}
      ${kpi('GDP', 'Rp ' + fmt(h.gdp, 0), 'trillion', 'BPS, ' + state.year)}
      ${kpi('GDP growth', fmt(h.gdpGrowth, 2), '% yoy', 'BPS, ' + state.year)}
      ${kpi('Inflation', fmt(h.inflation, 2), '% yoy', 'BPS, ' + state.year)}
      ${kpi('Unemployment', fmt(h.unemployment, 2), '%', 'BPS, Aug ' + state.year)}
      ${kpi('Poverty rate', fmt(h.poverty, 2), '%', 'BPS, ' + state.year)}
      ${kpi('Human Development Index', fmt(h.hdi, 2), '', 'BPS, ' + state.year)}
      ${kpi('Life expectancy', fmt(h.lifeExpectancy, 1), 'years', 'BPS, ' + state.year)}
    </div>
    <div class="card-grid">
      <article class="card"><h2>GDP growth, 2020–${state.year}</h2><p class="card-note">Real GDP growth, percent year-on-year. Source: BPS.</p>${lineChart(growth)}</article>
      <article class="card"><h2>Inflation, 2020–${state.year}</h2><p class="card-note">Consumer price inflation, percent year-on-year. Source: BPS.</p>${lineChart(inflation)}</article>
    </div>
    <article class="card"><h2>Latest releases</h2><ul class="releases">${releases}</ul><p><a class="button" href="#/publikasi">All publications →</a></p></article>
    <p class="explore">Explore: <a href="#/penduduk">Population</a> · <a href="#/ekonomi">Economy</a> · <a href="#/harga">Prices</a> · <a href="#/tenaga-kerja">Labour</a> · <a href="#/daerah">Regions</a></p>`);
}

export function viewPopulation() {
  const h = HEADLINE[state.year];
  const ages = AGE_GROUPS_2024.map((a) => ({ label: a.group + ' years', value: a.share, display: fmt(a.share, 1) + '%' }));
  const popSeries = YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].pop, display: fmt(HEADLINE[y].pop, 1) + 'm' }));
  return section('Population', `Indonesia had ${fmt(h.pop, 1)} million people in ${state.year}, growing ${fmt(h.popGrowth, 2)}% a year. The age structure below is from the 2024 population estimates.`, `
    <div class="toolbar">${yearPicker()}</div>
    <div class="kpi-grid">
      ${kpi('Population', fmt(h.pop, 1), 'million', 'BPS, ' + state.year)}
      ${kpi('Annual growth', fmt(h.popGrowth, 2), '%', 'BPS, ' + state.year)}
      ${kpi('Median age', '30.5', 'years', 'BPS, 2024')}
      ${kpi('Urban share', '58.6', '%', 'BPS, 2024')}
    </div>
    <div class="card-grid">
      <article class="card"><h2>Population, 2020–2024</h2><p class="card-note">Mid-year population, millions. Source: BPS.</p>${lineChart(popSeries)}</article>
      <article class="card"><h2>Age structure, 2024</h2><p class="card-note">Share of the population by age group. Source: BPS.</p>${barChart(ages)}</article>
    </div>
    <article class="card"><h2>What this means</h2><p>Almost a quarter of Indonesians are under 15 and two in three are of working age — a demographic dividend that lasts into the 2030s. The urban share keeps rising as people move to cities on Java and Sumatra for work; see <a href="#/daerah">Regions</a> for the province breakdown.</p></article>`);
}

export function viewEconomy() {
  const h = HEADLINE[state.year];
  const sectors = GDP_BY_SECTOR_2024.map((s) => ({ label: s.name, value: s.share, display: fmt(s.share, 1) + '%' }));
  const trade = YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].exports, display: 'US$' + fmt(HEADLINE[y].exports, 0) + 'b' }));
  return section('Economy', `GDP reached Rp ${fmt(h.gdp, 0)} trillion in ${state.year}, growing ${fmt(h.gdpGrowth, 2)}%. Manufacturing is still the largest sector; exports outpaced imports by US$ ${fmt(h.exports - h.imports, 1)} billion.`, `
    <div class="toolbar">${yearPicker()}</div>
    <div class="kpi-grid">
      ${kpi('GDP', 'Rp ' + fmt(h.gdp, 0), 'trillion', 'BPS, ' + state.year)}
      ${kpi('GDP growth', fmt(h.gdpGrowth, 2), '% yoy', 'BPS, ' + state.year)}
      ${kpi('GDP per capita', 'Rp ' + fmt(h.gdpPerCapita, 1), 'million', 'BPS, ' + state.year)}
      ${kpi('Exports', 'US$ ' + fmt(h.exports, 1), 'billion', 'BPS, ' + state.year)}
      ${kpi('Imports', 'US$ ' + fmt(h.imports, 1), 'billion', 'BPS, ' + state.year)}
      ${kpi('Trade balance', 'US$ ' + fmt(h.exports - h.imports, 1), 'billion', 'BPS, ' + state.year)}
    </div>
    <div class="card-grid">
      <article class="card"><h2>GDP by sector, 2024</h2><p class="card-note">Share of GDP at current prices. Source: BPS.</p>${barChart(sectors)}</article>
      <article class="card"><h2>Exports, 2020–2024</h2><p class="card-note">Exports of goods, US$ billion. Source: BPS.</p>${lineChart(trade)}</article>
    </div>
    <article class="card"><h2>Reading the economy</h2><p>Growth held above 5% in ${state.year} on household consumption and investment, while the export boom of 2022 — coal and palm oil at record prices — faded. The trade surplus narrowed but stayed positive for a fifth straight year.</p></article>`);
}

export function viewPrices() {
  const h = HEADLINE[state.year];
  const groups = INFLATION_BY_GROUP_2024.map((g) => ({ label: g.name, value: g.rate, display: fmt(g.rate, 2) + '%' }));
  const series = YEARS.map((y) => ({ label: String(y), value: HEADLINE[y].inflation, display: fmt(HEADLINE[y].inflation, 2) + '%' }));
  return section('Prices & inflation', `Consumer prices rose ${fmt(h.inflation, 2)}% in ${state.year} — inside Bank Indonesia's 1.5–3.5% target range. Food and personal care rose fastest; housing and transport rose slowest.`, `
    <div class="toolbar">${yearPicker()}</div>
    <div class="kpi-grid">
      ${kpi('Inflation', fmt(h.inflation, 2), '% yoy', 'BPS, ' + state.year)}
      ${kpi('Target range', '1.5–3.5', '%', 'Bank Indonesia, ' + state.year)}
      ${kpi('Food inflation', '2.14', '% yoy', 'BPS, Dec 2024')}
      ${kpi('Core inflation', '2.26', '% yoy', 'BPS, Dec 2024')}
    </div>
    <div class="card-grid">
      <article class="card"><h2>Inflation by group, Dec 2024</h2><p class="card-note">Year-on-year change by expenditure group. Source: BPS.</p>${barChart(groups)}</article>
      <article class="card"><h2>Inflation, 2020–2024</h2><p class="card-note">December year-on-year CPI inflation. Source: BPS.</p>${lineChart(series)}</article>
    </div>
    <article class="card"><h2>Why prices moved</h2><p>The 2022 spike to 5.51% followed the September fuel-price adjustment; as that base effect faded and food supply improved, inflation fell back to 1.57% by December 2024 — the lowest December reading in years.</p></article>`);
}

export function viewLabour() {
  const h = HEADLINE[state.year];
  const metric = state.labourMetric;
  const labels = { unemployment: 'Open unemployment rate', participation: 'Labour force participation', informal: 'Informal employment share' };
  const series = LABOUR_SERIES.map((r) => ({ label: String(r.year), value: r[metric], display: fmt(r[metric], 2) + '%' }));
  const row = LABOUR_SERIES.find((r) => r.year === state.year) || LABOUR_SERIES[4];
  return section('Labour', `The open unemployment rate was ${fmt(h.unemployment, 2)}% in August ${state.year}, the lowest since the pandemic, while ${fmt(row.participation, 2)}% of working-age people were in the labour force.`, `
    <div class="toolbar">${yearPicker()}
      <label class="year-picker">Show <select id="labour-select" aria-label="Labour indicator">
        <option value="unemployment"${metric === 'unemployment' ? ' selected' : ''}>Unemployment rate</option>
        <option value="participation"${metric === 'participation' ? ' selected' : ''}>Labour force participation</option>
        <option value="informal"${metric === 'informal' ? ' selected' : ''}>Informal employment share</option>
      </select></label>
    </div>
    <div class="kpi-grid">
      ${kpi('Unemployment', fmt(h.unemployment, 2), '%', 'BPS, Aug ' + state.year)}
      ${kpi('Participation', fmt(row.participation, 2), '%', 'BPS, Aug ' + state.year)}
      ${kpi('Informal share', fmt(row.informal, 2), '%', 'BPS, Aug ' + state.year)}
      ${kpi('Working population', '144.6', 'million', 'BPS, Aug 2024')}
    </div>
    <article class="card"><h2>${labels[metric]}, 2020–2024</h2><p class="card-note">Percent. Source: BPS, National Labour Force Survey.</p>${lineChart(series)}</article>
    <article class="card"><h2>Reading the labour market</h2><p>Unemployment spiked to 7.07% in 2020 as the pandemic hit, then fell every year as the economy reopened. The informal share — workers without a formal contract or social security — stays near 59%, so most new jobs are still informal.</p></article>`);
}

export function viewRegions() {
  const q = state.provinceQuery.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const sort = state.provinceSort;
  rows = [...rows].sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : b[sort] - a[sort]);
  const body = rows.map((p) => `<tr><td>${p.name}</td><td>${fmt(p.pop, 2)}</td><td>${fmt(p.poverty, 2)}%</td><td>${fmt(p.unemployment, 2)}%</td></tr>`).join('');
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8)
    .map((p) => ({ label: p.name, value: p.pop, display: fmt(p.pop, 1) + 'm' }));
  return section('Regions', 'All 38 provinces at a glance. Search by name or sort the table — population, poverty and unemployment, 2024. Full figures for every province are in the Statistical Yearbook.', `
    <div class="toolbar">
      <label class="year-picker">Search <input id="province-search" type="search" placeholder="Province name…" value="${state.provinceQuery}" aria-label="Search provinces"></label>
      <label class="year-picker">Sort by <select id="province-sort" aria-label="Sort provinces">
        <option value="pop"${sort === 'pop' ? ' selected' : ''}>Population (largest first)</option>
        <option value="poverty"${sort === 'poverty' ? ' selected' : ''}>Poverty rate (highest first)</option>
        <option value="unemployment"${sort === 'unemployment' ? ' selected' : ''}>Unemployment (highest first)</option>
        <option value="name"${sort === 'name' ? ' selected' : ''}>Name (A–Z)</option>
      </select></label>
    </div>
    <article class="card"><h2>Largest provinces by population, 2024</h2><p class="card-note">Mid-year population, millions. Source: BPS.</p>${barChart(top)}</article>
    <article class="card"><h2>Provinces <span class="source-note">(${rows.length} of ${PROVINCES.length} shown)</span></h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Province</th><th>Population (million)</th><th>Poverty (%)</th><th>Unemployment (%)</th></tr></thead>
        <tbody>${body || '<tr><td colspan="4">No province matches that search.</td></tr>'}</tbody>
      </table></div>
      <p class="source-note">Sources: BPS, 2024 — population estimates; National Socioeconomic Survey for poverty; National Labour Force Survey for unemployment.</p>
    </article>`);
}

export function viewPublications() {
  const pubs = PUBLICATIONS.map((p) =>
    `<article class="pub"><h3>${p.title}</h3><p class="pub-meta">${p.year} · ${p.pages} pages</p><p>${p.desc}</p><p><a class="button" href="#/">View the headline figures →</a></p></article>`).join('');
  return section('Publications & method', 'The reports behind the figures on this site — what each one covers, and how the numbers are made.', `
    <div class="card-grid pubs">${pubs}</div>
    <article class="card"><h2>How the figures are made</h2>
      <p>Population figures come from the census and intercensal surveys, updated with administrative records. GDP is compiled from production, expenditure and income data and benchmarked to the national accounts. Inflation is measured from the Consumer Price Index, priced monthly in 90 cities. Poverty is measured against a poverty line built from a food basket of 2,100 kcal per person per day plus essential non-food spending.</p>
      <p>Every figure on this site names its source and year. Figures are rounded for display; the publications above carry the full precision and the method notes.</p>
    </article>`);
}

export function viewNotFound() {
  return section('Page not found', 'That section does not exist on this site.', `
    <article class="card"><p>Try one of the sections above: <a href="#/">Overview</a>, <a href="#/penduduk">Population</a>, <a href="#/ekonomi">Economy</a>, <a href="#/harga">Prices</a>, <a href="#/tenaga-kerja">Labour</a>, <a href="#/daerah">Regions</a> or <a href="#/publikasi">Publications</a>.</p></article>`);
}

export const ROUTES = {
  '': viewHome,
  '/': viewHome,
  '/penduduk': viewPopulation,
  '/ekonomi': viewEconomy,
  '/harga': viewPrices,
  '/tenaga-kerja': viewLabour,
  '/daerah': viewRegions,
  '/publikasi': viewPublications,
};
