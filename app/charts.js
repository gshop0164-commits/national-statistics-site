// Small SVG chart helpers: horizontal bars and a line chart, drawn from
// plain data so every chart on the site is real and matches its figures.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

export function barChart(items, opts = {}) {
  const width = opts.width || 640;
  const rowH = opts.rowHeight || 30;
  const labelW = opts.labelWidth || 210;
  const max = Math.max(...items.map((i) => i.value));
  const height = items.length * rowH + 14;
  const barMax = width - labelW - 64;
  const rows = items.map((item, i) => {
    const w = Math.max(2, (item.value / max) * barMax);
    const y = 8 + i * rowH;
    const color = item.color || '#0f766e';
    return `<g>
      <text x="0" y="${y + 13}" class="chart-label">${esc(item.label)}</text>
      <rect x="${labelW}" y="${y}" width="${w}" height="18" rx="3" fill="${color}"></rect>
      <text x="${labelW + w + 8}" y="${y + 13}" class="chart-value">${esc(item.display ?? item.value)}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Bar chart">${rows}</svg>`;
}

export function lineChart(points, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 240;
  const padL = 44, padR = 16, padT = 14, padB = 30;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.15;
  max += span * 0.15;
  const x = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${height - padB} L${x(0).toFixed(1)},${height - padB} Z`;
  const dots = points.map((p, i) =>
    `<circle cx="${x(i)}" cy="${y(p.value)}" r="4" fill="#0f766e" stroke="#fff" stroke-width="2"></circle>
     <text x="${x(i)}" y="${y(p.value) - 10}" class="chart-value" text-anchor="middle">${esc(p.display ?? p.value)}</text>
     <text x="${x(i)}" y="${height - 8}" class="chart-label" text-anchor="middle">${esc(p.label)}</text>`).join('');
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const gy = padT + f * (height - padT - padB);
    return `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="#e2e8f0" stroke-width="1"></line>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Line chart">${grid}<path d="${area}" fill="#0f766e" opacity="0.12"></path><path d="${path}" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round"></path>${dots}</svg>`;
}
