// HearthBudget charts: small SVG builders, no library.
// donutChart renders a spending-by-category ring; monthBars renders the
// six-month income-vs-spending comparison. Both return an SVG string.

export function donutChart(parts, total) {
  const size = 190;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 78;
  const thickness = 30;
  const inner = radius - thickness / 2;
  let angle = -Math.PI / 2;
  let arcs = "";
  for (const part of parts) {
    if (part.value <= 0) continue;
    const frac = part.value / total;
    const sweep = frac * Math.PI * 2;
    const a0 = angle;
    const a1 = angle + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const x0 = cx + radius * Math.cos(a0);
    const y0 = cy + radius * Math.sin(a0);
    const x1 = cx + radius * Math.cos(a1);
    const y1 = cy + radius * Math.sin(a1);
    arcs += `<path d="M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${radius} ${radius} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}" fill="none" stroke="${part.color}" stroke-width="${thickness}" />`;
    angle = a1;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart of spending by category">`
    + `<circle cx="${cx}" cy="${cy}" r="${inner}" fill="none" stroke="#efe9da" stroke-width="${thickness}" />`
    + arcs
    + `<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-center">${moneyShort(total)}</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-center-sub">spent in Nov</text>`
    + `</svg>`;
}

function moneyShort(n) {
  if (n >= 1000) return "$" + (n / 1000).toFixed(2) + "k";
  return "$" + n.toFixed(0);
}

export function monthBars(history) {
  const width = 520;
  const height = 260;
  const padLeft = 44;
  const padBottom = 26;
  const padTop = 14;
  const maxVal = Math.max(...history.flatMap((h) => [h.income, h.spent])) * 1.08;
  const plotW = width - padLeft - 8;
  const plotH = height - padTop - padBottom;
  const groupW = plotW / history.length;
  const barW = Math.min(22, (groupW - 18) / 2);
  const y = (v) => padTop + plotH - (v / maxVal) * plotH;
  let bars = "";
  let labels = "";
  history.forEach((h, i) => {
    const gx = padLeft + i * groupW + groupW / 2;
    bars += `<rect x="${(gx - barW - 2).toFixed(1)}" y="${y(h.income).toFixed(1)}" width="${barW}" height="${(padTop + plotH - y(h.income)).toFixed(1)}" rx="3" fill="#1e4d3b"><title>${h.month} income $${h.income}</title></rect>`;
    bars += `<rect x="${(gx + 2).toFixed(1)}" y="${y(h.spent).toFixed(1)}" width="${barW}" height="${(padTop + plotH - y(h.spent)).toFixed(1)}" rx="3" fill="#c96f3f"><title>${h.month} spending $${h.spent}</title></rect>`;
    labels += `<text x="${gx.toFixed(1)}" y="${(height - 8).toFixed(0)}" text-anchor="middle">${h.month}</text>`;
  });
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padTop + plotH - f * plotH;
    const val = Math.round((maxVal * f) / 100) * 100;
    return `<line x1="${padLeft}" y1="${gy.toFixed(1)}" x2="${width - 8}" y2="${gy.toFixed(1)}" class="axis" stroke-width="1" />`
      + `<text x="${padLeft - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end">$${(val / 1000).toFixed(0)}k</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${height}" class="month-chart" role="img" aria-label="Bar chart of income versus spending, June to November 2026">`
    + grid + bars + labels
    + `<g font-size="11"><text x="${padLeft}" y="12" fill="#1e4d3b">&#9632; Income</text>`
    + `<text x="${padLeft + 64}" y="12" fill="#c96f3f">&#9632; Spending</text></g>`
    + `</svg>`;
}
