// HearthBudget data: the household's categories, budgets, seed transactions,
// savings goals, upcoming bills and six months of history.
// Everything is plain data. The app reads it through loadState() and writes
// changes back to localStorage, so the site works with no server at all.

export const STORAGE_KEY = "hearthbudget-v1";

export const MONTH_LABEL = "November 2026";

export const CATEGORIES = [
  { id: "housing", name: "Housing", color: "#1e4d3b", budget: 1450 },
  { id: "groceries", name: "Groceries", color: "#c96f3f", budget: 680 },
  { id: "utilities", name: "Utilities", color: "#d9a441", budget: 360 },
  { id: "transport", name: "Transport", color: "#4a7a96", budget: 420 },
  { id: "dining", name: "Dining Out", color: "#a8517a", budget: 240 },
  { id: "entertainment", name: "Entertainment", color: "#7a5fa8", budget: 180 },
  { id: "health", name: "Health", color: "#2e7d4f", budget: 260 },
  { id: "kids", name: "Kids & School", color: "#8a6d3b", budget: 350 },
  { id: "savings", name: "Savings", color: "#3f7d6b", budget: 600 },
  { id: "misc", name: "Everyday Misc", color: "#8b8f98", budget: 170 },
];

// Seeded November 2026 transactions for the Alvarez household.
// Amounts are dollars. Income rows carry type "income"; the rest "expense".
export const SEED_TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", desc: "Salary — Daniel Alvarez", cat: "savings", type: "income", amount: 3200 },
  { id: "t02", date: "2026-11-01", desc: "Salary — Maria Alvarez", cat: "savings", type: "income", amount: 2200 },
  { id: "t03", date: "2026-11-01", desc: "Monthly rent — Maple Court Apt 4B", cat: "housing", type: "expense", amount: 1450 },
  { id: "t04", date: "2026-11-01", desc: "Transfer to savings account", cat: "savings", type: "expense", amount: 600 },
  { id: "t05", date: "2026-11-02", desc: "Monthly bus pass — Maria", cat: "transport", type: "expense", amount: 65 },
  { id: "t06", date: "2026-11-03", desc: "Weekly shop at GreenMart", cat: "groceries", type: "expense", amount: 132.40 },
  { id: "t07", date: "2026-11-03", desc: "School lunch money — Sofia", cat: "kids", type: "expense", amount: 45 },
  { id: "t08", date: "2026-11-04", desc: "Fuel — Shell on 5th Ave", cat: "transport", type: "expense", amount: 48 },
  { id: "t09", date: "2026-11-05", desc: "Electric bill — City Power", cat: "utilities", type: "expense", amount: 96.40 },
  { id: "t10", date: "2026-11-05", desc: "Pharmacy — cold medicine", cat: "health", type: "expense", amount: 34.20 },
  { id: "t11", date: "2026-11-06", desc: "Internet — NorthLink 200 Mbps", cat: "utilities", type: "expense", amount: 79 },
  { id: "t12", date: "2026-11-06", desc: "Dinner at Luna's Taqueria", cat: "dining", type: "expense", amount: 42.60 },
  { id: "t13", date: "2026-11-07", desc: "Weekly shop at FreshCorner", cat: "groceries", type: "expense", amount: 86.75 },
  { id: "t14", date: "2026-11-07", desc: "Movie night — family of four", cat: "entertainment", type: "expense", amount: 32 },
  { id: "t15", date: "2026-11-08", desc: "Car insurance — monthly premium", cat: "transport", type: "expense", amount: 120 },
  { id: "t16", date: "2026-11-08", desc: "Hardware store — light bulbs", cat: "misc", type: "expense", amount: 28.50 },
  { id: "t17", date: "2026-11-09", desc: "Water bill — City Water", cat: "utilities", type: "expense", amount: 42.15 },
  { id: "t18", date: "2026-11-09", desc: "Streaming — RiverView monthly", cat: "entertainment", type: "expense", amount: 15.99 },
  { id: "t19", date: "2026-11-10", desc: "Fuel — Shell on 5th Ave", cat: "transport", type: "expense", amount: 52.50 },
  { id: "t20", date: "2026-11-10", desc: "Lunch at Noodle House", cat: "dining", type: "expense", amount: 36.80 },
  { id: "t21", date: "2026-11-11", desc: "Weekly shop at GreenMart", cat: "groceries", type: "expense", amount: 154.20 },
  { id: "t22", date: "2026-11-11", desc: "School books — Sofia", cat: "kids", type: "expense", amount: 62.40 },
  { id: "t23", date: "2026-11-12", desc: "Gas bill — HomeGas", cat: "utilities", type: "expense", amount: 54.80 },
  { id: "t24", date: "2026-11-12", desc: "Dentist check-up — Daniel", cat: "health", type: "expense", amount: 120 },
  { id: "t25", date: "2026-11-13", desc: "Art class — Sofia, November", cat: "kids", type: "expense", amount: 85 },
  { id: "t26", date: "2026-11-14", desc: "Phone plan — two lines", cat: "utilities", type: "expense", amount: 68 },
  { id: "t27", date: "2026-11-14", desc: "Pizza night — Tony's Pizzeria", cat: "dining", type: "expense", amount: 58.40 },
  { id: "t28", date: "2026-11-15", desc: "Corner Market — top-up shop", cat: "groceries", type: "expense", amount: 98.30 },
  { id: "t29", date: "2026-11-15", desc: "Stationery and printer paper", cat: "misc", type: "expense", amount: 41.20 },
  { id: "t30", date: "2026-11-16", desc: "Board game — Family Game Night", cat: "entertainment", type: "expense", amount: 27.50 },
  { id: "t31", date: "2026-11-17", desc: "Fuel — Shell on 5th Ave", cat: "transport", type: "expense", amount: 45.75 },
  { id: "t32", date: "2026-11-18", desc: "Vitamins and supplements", cat: "health", type: "expense", amount: 18.75 },
  { id: "t33", date: "2026-11-18", desc: "Breakfast at Sunny Side Cafe", cat: "dining", type: "expense", amount: 28.90 },
  { id: "t34", date: "2026-11-19", desc: "Weekly shop at GreenMart", cat: "groceries", type: "expense", amount: 141.10 },
  { id: "t35", date: "2026-11-19", desc: "Concert tickets — school band", cat: "entertainment", type: "expense", amount: 68 },
  { id: "t36", date: "2026-11-20", desc: "Car wash and vacuum", cat: "transport", type: "expense", amount: 18 },
  { id: "t37", date: "2026-11-21", desc: "Parking — downtown garage", cat: "transport", type: "expense", amount: 24 },
  { id: "t38", date: "2026-11-21", desc: "School shoes — Sofia", cat: "kids", type: "expense", amount: 74.99 },
  { id: "t39", date: "2026-11-22", desc: "Takeaway — Green Bowl", cat: "dining", type: "expense", amount: 44.25 },
  { id: "t40", date: "2026-11-23", desc: "Weekly shop at FreshCorner", cat: "groceries", type: "expense", amount: 87.45 },
  { id: "t41", date: "2026-11-24", desc: "Gift wrap and birthday card", cat: "misc", type: "expense", amount: 19.95 },
];

export const SEED_GOALS = [
  { id: "g1", name: "Emergency fund", note: "Six months of essentials, for the unexpected.", target: 10000, saved: 6450 },
  { id: "g2", name: "Summer family trip", note: "A week by the lake next July — cabin, fuel, food.", target: 2400, saved: 1150 },
  { id: "g3", name: "New living-room sofa", note: "Replace the sagging one before the holidays.", target: 1200, saved: 480 },
];

export const SEED_BILLS = [
  { name: "Rent — Maple Court Apt 4B", due: "Dec 1", amount: 1450 },
  { name: "Electric bill — City Power", due: "Dec 5", amount: 98 },
  { name: "Internet — NorthLink 200 Mbps", due: "Dec 6", amount: 79 },
  { name: "Car insurance — monthly premium", due: "Dec 8", amount: 120 },
  { name: "Streaming — RiverView monthly", due: "Dec 9", amount: 15.99 },
];

// Income vs spending, June to November 2026, for the history chart.
export const HISTORY = [
  { month: "Jun", income: 5200, spent: 4780 },
  { month: "Jul", income: 5300, spent: 4920 },
  { month: "Aug", income: 5400, spent: 4650 },
  { month: "Sep", income: 5350, spent: 4890 },
  { month: "Oct", income: 5400, spent: 4520 },
  { month: "Nov", income: 5400, spent: 4348 },
];

function seedState() {
  return {
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

// Load the household state. First visit seeds it from the data above;
// later visits read what the household saved in this browser.
export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || !parsed.budgets) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return seedState();
}

// --- sums the app needs, computed from the state so every page agrees ---

export function categoryOf(state, id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

export function spentByCategory(state) {
  const spent = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (t.type === "expense" && spent[t.cat] !== undefined) spent[t.cat] += t.amount;
  }
  return spent;
}

export function monthTotals(state) {
  let income = 0;
  let spent = 0;
  for (const t of state.transactions) {
    if (t.type === "income") income += t.amount;
    else spent += t.amount;
  }
  return { income, spent };
}

export function totalBudget(state) {
  return Object.values(state.budgets).reduce((a, b) => a + b, 0);
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function shortDate(iso) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const parts = iso.split("-");
  return months[Number(parts[1]) - 1] + " " + Number(parts[2]);
}

export function nextTxId(state) {
  let n = state.transactions.length + 1;
  let id = "t" + String(n).padStart(2, "0");
  while (state.transactions.some((t) => t.id === id)) {
    n += 1;
    id = "t" + String(n).padStart(2, "0");
  }
  return id;
}
