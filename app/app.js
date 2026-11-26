// HearthBudget app: hash routing, rendering and every control on the site.
// Data lives in data.js; charts in charts.js. State is kept in localStorage
// (see loadState/saveState), so the site works fully offline.

import {
  CATEGORIES, HISTORY, MONTH_LABEL, SEED_BILLS,
  loadState, saveState, resetState,
  categoryOf, spentByCategory, monthTotals, totalBudget,
  money, shortDate, nextTxId,
} from "./data.js";
import { donutChart, monthBars } from "./charts.js";

let state = loadState();

const PAGES = ["dashboard", "transactions", "budgets", "goals", "insights"];

function route() {
  const hash = location.hash.replace(/^#\/?/, "") || "dashboard";
  const page = PAGES.includes(hash) ? hash : "dashboard";
  for (const p of PAGES) {
    const el = document.getElementById("page-" + p);
    if (el) el.hidden = p !== page;
  }
  for (const link of document.querySelectorAll("[data-nav]")) {
    link.classList.toggle("active", link.dataset.nav === page);
  }
  renderPage(page);
  window.scrollTo(0, 0);
}

function renderPage(page) {
  if (page === "dashboard") renderDashboard();
  else if (page === "transactions") renderTransactions();
  else if (page === "budgets") renderBudgets();
  else if (page === "goals") renderGoals();
  else if (page === "insights") renderInsights();
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

// ---------------- dashboard ----------------

function renderDashboard() {
  const totals = monthTotals(state);
  const spent = spentByCategory(state);
  const budgetTotal = totalBudget(state);
  const saved = spent.savings || 0;

  document.getElementById("stat-income").textContent = money(totals.income);
  document.getElementById("stat-spent").textContent = money(totals.spent);
  document.getElementById("stat-spent-note").textContent = "of " + money(budgetTotal) + " budgeted";
  document.getElementById("stat-left").textContent = money(Math.max(0, budgetTotal - totals.spent));
  document.getElementById("stat-saved").textContent = money(saved);
  document.getElementById("stat-rate").textContent =
    (totals.income ? ((saved / totals.income) * 100).toFixed(1) : "0.0") + "% of income";

  const parts = CATEGORIES
    .map((c) => ({ name: c.name, color: c.color, value: spent[c.id] || 0 }))
    .filter((p) => p.value > 0)
    .sort((a, b) => b.value - a.value);
  document.getElementById("donut-wrap").innerHTML = donutChart(parts, totals.spent);
  document.getElementById("donut-legend").innerHTML = parts.map((p) =>
    `<li><span class="swatch" style="background:${p.color}"></span>`
    + `<span class="lg-name">${escapeHtml(p.name)}</span>`
    + `<span class="lg-val">${money(p.value)}</span>`
    + `<span class="lg-pct">${((p.value / totals.spent) * 100).toFixed(0)}%</span></li>`
  ).join("");

  const rows = CATEGORIES
    .map((c) => ({ cat: c, spent: spent[c.id] || 0, budget: state.budgets[c.id] }))
    .sort((a, b) => (b.spent / b.budget) - (a.spent / a.budget))
    .slice(0, 5);
  document.getElementById("budget-snapshot").innerHTML = rows.map((r) => budgetBar(r.cat, r.spent, r.budget)).join("");

  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  document.getElementById("recent-list").innerHTML = recent.map((t) =>
    `<li><span class="tx-date">${shortDate(t.date)}</span>`
    + `<span class="tx-desc">${escapeHtml(t.desc)}</span>`
    + `<span class="tx-cat">${escapeHtml(categoryOf(state, t.cat).name)}</span>`
    + `<span class="tx-amt ${t.type}">${t.type === "income" ? "+" : "−"}${money(t.amount)}</span></li>`
  ).join("");

  document.getElementById("bills-list").innerHTML = SEED_BILLS.map((b) =>
    `<li><span class="bill-name">${escapeHtml(b.name)}</span>`
    + `<span class="bill-due">Due ${escapeHtml(b.due)}</span>`
    + `<span class="bill-amt">${money(b.amount)}</span></li>`
  ).join("");
}

function budgetBar(cat, spent, budget) {
  const pct = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;
  const cls = spent > budget ? "over" : pct >= 85 ? "near" : "";
  const note = spent > budget
    ? `<p class="bar-note over">Over by ${money(spent - budget)} — review this category</p>`
    : `<p class="bar-note left">${money(Math.max(0, budget - spent))} left of ${money(budget)}</p>`;
  return `<div class="bar-row"><div class="bar-head">`
    + `<span class="bar-name">${escapeHtml(cat.name)}</span>`
    + `<span class="bar-nums">${money(spent)} / ${money(budget)} &middot; ${pct.toFixed(0)}%</span></div>`
    + budgetTrack(spent, budget, pct, cls) + note + `</div>`;
}

// Track + note only: the budget cards already name the category in their
// heading, so they use this instead of budgetBar to avoid repeating it.
function budgetTrack(spent, budget, pct, cls) {
  return `<div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct.toFixed(1)}%"></div></div>`;
}

// ---------------- transactions ----------------

function filteredTransactions() {
  const q = document.getElementById("filter-search").value.trim().toLowerCase();
  const cat = document.getElementById("filter-category").value;
  const type = document.getElementById("filter-type").value;
  return [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .filter((t) =>
      (!cat || t.cat === cat) &&
      (!type || t.type === type) &&
      (!q || t.desc.toLowerCase().includes(q) || categoryOf(state, t.cat).name.toLowerCase().includes(q))
    );
}

function renderTransactions() {
  const rows = filteredTransactions();
  const body = document.getElementById("tx-body");
  body.innerHTML = rows.map((t) =>
    `<tr><td>${shortDate(t.date)}</td><td>${escapeHtml(t.desc)}</td>`
    + `<td>${escapeHtml(categoryOf(state, t.cat).name)}</td>`
    + `<td class="num ${t.type}">${t.type === "income" ? "+" : "−"}${money(t.amount)}</td>`
    + `<td class="row-actions"><button type="button" class="btn-mini" data-edit="${t.id}">Edit</button>`
    + `<button type="button" class="btn-mini danger" data-del="${t.id}">Delete</button></td></tr>`
  ).join("");
  document.getElementById("tx-empty").hidden = rows.length > 0;
  const totals = monthTotals(state);
  const net = totals.income - totals.spent;
  document.getElementById("tx-count").textContent =
    rows.length + (rows.length === 1 ? " transaction" : " transactions");
  document.getElementById("tx-total").textContent =
    "Net: " + (net >= 0 ? "+" : "−") + money(Math.abs(net)) + " this month";
  for (const btn of body.querySelectorAll("[data-edit]")) {
    btn.addEventListener("click", () => startEdit(btn.dataset.edit));
  }
  for (const btn of body.querySelectorAll("[data-del]")) {
    btn.addEventListener("click", () => deleteTx(btn.dataset.del));
  }
}

function startEdit(id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return;
  document.getElementById("tx-id").value = t.id;
  document.getElementById("tx-date").value = t.date;
  document.getElementById("tx-desc").value = t.desc;
  document.getElementById("tx-category").value = t.cat;
  document.getElementById("tx-type").value = t.type;
  document.getElementById("tx-amount").value = t.amount.toFixed(2);
  document.getElementById("tx-form-title").textContent = "Edit transaction";
  document.getElementById("tx-submit").textContent = "Save changes";
  document.getElementById("tx-cancel").hidden = false;
  document.getElementById("tx-form").scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelEdit() {
  document.getElementById("tx-id").value = "";
  document.getElementById("tx-form").reset();
  document.getElementById("tx-date").value = "2026-11-26";
  document.getElementById("tx-form-title").textContent = "Add a transaction";
  document.getElementById("tx-submit").textContent = "Add transaction";
  document.getElementById("tx-cancel").hidden = true;
}

function deleteTx(id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return;
  if (!window.confirm(`Delete "${t.desc}" (${money(t.amount)})?`)) return;
  state.transactions = state.transactions.filter((x) => x.id !== id);
  saveState(state);
  renderTransactions();
}

function submitTx(event) {
  event.preventDefault();
  const id = document.getElementById("tx-id").value;
  const tx = {
    id: id || nextTxId(state),
    date: document.getElementById("tx-date").value,
    desc: document.getElementById("tx-desc").value.trim(),
    cat: document.getElementById("tx-category").value,
    type: document.getElementById("tx-type").value,
    amount: Math.round(Number(document.getElementById("tx-amount").value) * 100) / 100,
  };
  if (!tx.desc || !(tx.amount > 0) || !tx.date) return;
  if (id) {
    const i = state.transactions.findIndex((x) => x.id === id);
    if (i >= 0) state.transactions[i] = tx;
  } else {
    state.transactions.push(tx);
  }
  saveState(state);
  cancelEdit();
  renderTransactions();
  document.getElementById("tx-hint").textContent =
    `Saved: ${tx.desc} — ${tx.type === "income" ? "+" : "−"}${money(tx.amount)}. Totals updated everywhere.`;
}

// ---------------- budgets ----------------

function renderBudgets() {
  const spent = spentByCategory(state);
  const budgetTotal = totalBudget(state);
  const totals = monthTotals(state);
  document.getElementById("budget-total-line").innerHTML =
    `Planned <strong>${money(budgetTotal)}</strong> of ${money(totals.income)} income`
    + ` &middot; <strong>${money(Math.max(0, totals.income - budgetTotal))}</strong> unassigned`;
  document.getElementById("budget-list").innerHTML = CATEGORIES.map((c) => {
    const s = spent[c.id] || 0;
    const b = state.budgets[c.id];
    const over = s > b;
    const pct = b > 0 ? Math.min(100, (s / b) * 100) : 0;
    const cls = over ? "over" : pct >= 85 ? "near" : "";
    const note = over
      ? `<p class="bar-note over">Over by ${money(s - b)} — review this category</p>`
      : `<p class="bar-note left">${money(Math.max(0, b - s))} left of ${money(b)} &middot; ${pct.toFixed(0)}% used</p>`;
    return `<article class="budget-card${over ? " over" : ""}">`
      + `<div class="budget-head"><h2><span class="cat-color" style="background:${c.color}"></span>${escapeHtml(c.name)}</h2>`
      + `<span class="budget-nums"><strong>${money(s)}</strong> of ${money(b)}</span></div>`
      + budgetTrack(s, b, pct, cls) + note
      + `<div class="budget-edit"><label>Monthly limit ($)`
      + `<input type="number" min="0" step="1" value="${b}" data-budget="${c.id}" aria-label="Monthly limit for ${escapeHtml(c.name)}"></label>`
      + `<button type="button" class="btn-mini" data-save-budget="${c.id}">Save limit</button></div>`
      + `</article>`;
  }).join("");
  for (const btn of document.querySelectorAll("[data-save-budget]")) {
    btn.addEventListener("click", () => {
      const input = document.querySelector(`[data-budget="${btn.dataset.saveBudget}"]`);
      const v = Math.round(Number(input.value));
      if (!(v >= 0)) return;
      state.budgets[btn.dataset.saveBudget] = v;
      saveState(state);
      renderBudgets();
    });
  }
}

// ---------------- goals ----------------

function renderGoals() {
  document.getElementById("goal-list").innerHTML = state.goals.map((g) => {
    const pct = Math.min(100, (g.saved / g.target) * 100);
    const left = Math.max(0, g.target - g.saved);
    return `<article class="goal-card"><h2>${escapeHtml(g.name)}</h2>`
      + `<p class="goal-target"><strong>${money(g.saved)}</strong> saved of ${money(g.target)}`
      + (left > 0 ? ` &middot; ${money(left)} to go` : ` &middot; reached!`) + `</p>`
      + `<p class="goal-pct">${pct.toFixed(0)}%</p>`
      + `<div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%"></div></div>`
      + `<p class="goal-note">${escapeHtml(g.note)}</p>`
      + `<div class="goal-add"><input type="number" min="0.01" step="0.01" placeholder="Add $&hellip;" data-goal-amt="${g.id}" aria-label="Amount to add to ${escapeHtml(g.name)}">`
      + `<button type="button" class="btn-primary" data-goal-add="${g.id}">Add funds</button></div>`
      + `</article>`;
  }).join("");
  for (const btn of document.querySelectorAll("[data-goal-add]")) {
    btn.addEventListener("click", () => {
      const input = document.querySelector(`[data-goal-amt="${btn.dataset.goalAdd}"]`);
      const v = Math.round(Number(input.value) * 100) / 100;
      if (!(v > 0)) return;
      const goal = state.goals.find((g) => g.id === btn.dataset.goalAdd);
      if (!goal) return;
      goal.saved = Math.round((goal.saved + v) * 100) / 100;
      saveState(state);
      renderGoals();
    });
  }
}

// ---------------- insights ----------------

function renderInsights() {
  const totals = monthTotals(state);
  const spent = spentByCategory(state);
  const budgetTotal = totalBudget(state);
  const top = CATEGORIES
    .map((c) => ({ cat: c, spent: spent[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent)[0];
  const over = CATEGORIES.filter((c) => (spent[c.id] || 0) > state.budgets[c.id]);
  const under = CATEGORIES.filter((c) => (spent[c.id] || 0) < state.budgets[c.id] * 0.8);
  const net = totals.income - totals.spent;
  const avgDay = totals.spent / 26;
  document.getElementById("report").innerHTML =
    `<p>In <strong>${MONTH_LABEL}</strong> the household brought in <strong>${money(totals.income)}</strong> `
    + `and spent <strong>${money(totals.spent)}</strong>, leaving <strong>${money(net)}</strong> unspent — `
    + `about <strong>${money(avgDay)}</strong> a day across the 26 days so far.</p>`
    + `<p>The biggest slice is <strong>${escapeHtml(top.cat.name)}</strong> at <strong>${money(top.spent)}</strong>, `
    + `${((top.spent / totals.spent) * 100).toFixed(0)}% of all spending. `
    + (over.length
      ? `One category is over its limit: <strong>${escapeHtml(over.map((c) => c.name).join(", "))}</strong> `
        + `— worth a look before December's plan is set.`
      : `Every category is inside its limit this month.`)
    + `</p>`
    + `<p><strong>${under.length} categor${under.length === 1 ? "y is" : "ies are"}</strong> running at under 80% of their limit: `
    + `${under.map((c) => escapeHtml(c.name)).join(", ") || "none"}. `
    + `That slack — <strong>${money(Math.max(0, budgetTotal - totals.spent))}</strong> of budget unspent — `
    + `can move straight into the emergency fund, which sits at ${money(state.goals[0].saved)} of ${money(state.goals[0].target)}.</p>`
    + `<p>Against the last six months, November is the cheapest month since June: spending of ${money(totals.spent)} `
    + `against a six-month average of about $4,700. The household saved ${money(spent.savings || 0)} on payday `
    + `and kept ${((totals.spent / totals.income) * 100).toFixed(0)}% of income as spending — inside the 80% ceiling the family set for itself.</p>`;
  document.getElementById("history-chart").innerHTML = monthBars(HISTORY);
}

// ---------------- boot ----------------

function fillSelects() {
  const catSelect = document.getElementById("tx-category");
  catSelect.innerHTML = CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("");
  const filterCat = document.getElementById("filter-category");
  filterCat.innerHTML = `<option value="">All categories</option>`
    + CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("");
}

fillSelects();
document.getElementById("tx-form").addEventListener("submit", submitTx);
document.getElementById("tx-cancel").addEventListener("click", cancelEdit);
for (const id of ["filter-search", "filter-category", "filter-type"]) {
  document.getElementById(id).addEventListener("input", renderTransactions);
}
document.getElementById("reset-data").addEventListener("click", () => {
  if (!window.confirm("Reset all transactions, budgets and goals to the November demo data?")) return;
  state = resetState();
  saveState(state);
  cancelEdit();
  route();
});
window.addEventListener("hashchange", route);
route();
