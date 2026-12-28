/**
 * A made-up household and a stand-in for the budget app's server, so the app's real screens can run
 * in a browser with nothing behind them. No real accounts, names or amounts are in here.
 *
 * Changes last until the page reloads. AI answers are written in advance.
 */
import type {
  AccountRole, AccountRow, BudgetConfig, BudgetStatus, BudgetTransaction, CashPlanResult, DebtAccount,
  NetWorthHistory, PlanSummary, RecurringSummary, RunwayResult, SnowballConfigDto, SnowballPlan,
  StatementSnapshot, TransactionsSummary,
} from '../api/types';

// Every visit opens on the same sample day, so the numbers always make sense together.
const TODAY = '2026-10-18';
const DAY = 18;
const DAYS_IN_MONTH = 31;
const RealDate = Date;
const shift = new RealDate(2026, 9, DAY, 12).getTime() - RealDate.now();
class SampleDate extends RealDate {
  constructor(...args: unknown[]) {
    if (args.length === 0) super(RealDate.now() + shift);
    else super(...(args as [number]));
  }
  static now() {
    return RealDate.now() + shift;
  }
}
window.Date = SampleDate as DateConstructor;

const showBug = new URLSearchParams(window.location.search).has('bug');
const round = (n: number) => Math.round(n * 100) / 100;
const sum = (list: number[]) => round(list.reduce((a, b) => a + b, 0));

// ------------------------------------------------------------------ the made-up household

type Account = { id: number; name: string; bank: string; mask: string; type: string; subtype: string; balance: number; role: AccountRole | null; heldBack: number; inaccessible: boolean; hidden: boolean };
const accounts: Account[] = [
  { id: 1, name: 'Everyday Checking', bank: 'Sample Bank', mask: '0001', type: 'depository', subtype: 'checking', balance: 1840.22, role: 'spending', heldBack: 0, inaccessible: false, hidden: false },
  { id: 2, name: 'Rainy Day Savings', bank: 'Sample Bank', mask: '0002', type: 'depository', subtype: 'savings', balance: 1250, role: 'savings', heldBack: 0, inaccessible: false, hidden: false },
  { id: 3, name: 'Twelve Month CD', bank: 'Example Credit Union', mask: '0003', type: 'depository', subtype: 'cd', balance: 2000, role: 'locked', heldBack: 0, inaccessible: true, hidden: false },
  { id: 4, name: 'Travel Card', bank: 'Demo Card Co', mask: '0004', type: 'credit', subtype: 'credit card', balance: 1420.18, role: null, heldBack: 0, inaccessible: false, hidden: false },
  { id: 5, name: 'Store Card', bank: 'Demo Card Co', mask: '0005', type: 'credit', subtype: 'credit card', balance: 386.4, role: null, heldBack: 0, inaccessible: false, hidden: false },
  { id: 6, name: 'Auto Loan', bank: 'Example Credit Union', mask: '0006', type: 'loan', subtype: 'auto', balance: 7850, role: null, heldBack: 0, inaccessible: false, hidden: false },
];
const defaults = new Map(accounts.map((a) => [a.id, { role: a.role, inaccessible: a.inaccessible }]));
const terms: Record<number, { apr: number; min: number; due: string }> = {
  4: { apr: 0.2499, min: 45, due: '2026-10-24' },
  5: { apr: 0.2899, min: 30, due: '2026-10-28' },
  6: { apr: 0.064, min: 265, due: '2026-11-03' },
};
let displayNames: Record<number, string> = {};

const INCOME = 3400;
let budgetConfig: BudgetConfig = {
  monthlyIncome: INCOME,
  categories: [
    { category: 'RENT_AND_UTILITIES', target: 1150 },
    { category: 'GROCERIES', target: 450 },
    { category: 'DINING_OUT', target: 140 },
    { category: 'TRANSPORTATION', target: 180 },
    { category: 'ENTERTAINMENT', target: 60 },
  ],
};
let snowballConfig: SnowballConfigDto = { monthlyBudget: 500, strategy: 'avalanche', priority: [] };
let overrides: unknown[] = [];
let visibility: unknown = { hidden: [], hideZeroBalanceAccounts: false };
let notes = 'This is a made-up household. We are saving for a trip in the spring.';

const buys: [number, string, number, string, number][] = [
  [1, 'Maple Street Apartments', 895, 'RENT_AND_UTILITIES', 1],
  [2, 'Corner Market', 64.18, 'GROCERIES', 1],
  [3, 'Fuel Stop', 38.5, 'TRANSPORTATION', 4],
  [5, 'Bean Cafe', 4.5, 'DINING_OUT', 4],
  [5, 'Bean Cafe', 4.5, 'DINING_OUT', 4],
  [6, 'City Power', 96.4, 'RENT_AND_UTILITIES', 1],
  [8, 'Corner Market', 81.32, 'GROCERIES', 1],
  [9, 'Noodle House', 32.75, 'DINING_OUT', 4],
  [10, 'Movie Stream', 15.99, 'ENTERTAINMENT', 4],
  [11, 'Garden Center', 42.1, 'HOME_IMPROVEMENT', 5],
  [13, 'Fuel Stop', 41.2, 'TRANSPORTATION', 4],
  [14, 'Corner Market', 72.66, 'GROCERIES', 1],
  [15, 'Taco Window', 28.4, 'DINING_OUT', 4],
  [16, 'Pizza Night', 46.85, 'DINING_OUT', 4],
  [17, 'Corner Market', 38.9, 'GROCERIES', 1],
];
const assigned = new Map<string, string>();
const nameOf = (id: number) => displayNames[id] ?? accounts.find((a) => a.id === id)!.name;

/** This month's charges. With `?bug`, the same bank was linked twice and every charge came in twice. */
function transactions(): BudgetTransaction[] {
  const links = showBug ? ['', 'second-link-'] : [''];
  return buys.flatMap(([day, name, amount, category, account], i) =>
    links.map((link) => ({
      id: `${link}charge-${i}`, accountId: `${link}account-${account}`, account: nameOf(account),
      mask: accounts.find((a) => a.id === account)!.mask, amount, name, pending: day === 17,
      category: assigned.get(name) ?? category, date: `2026-10-${String(day).padStart(2, '0')}`,
    })),
  );
}

// ------------------------------------------------------------------ what each endpoint answers

const visible = () => accounts.filter((a) => !a.hidden);

function debts(): DebtAccount[] {
  return visible().filter((a) => terms[a.id]).map((a) => ({
    name: nameOf(a.id), balance: a.balance, apr: terms[a.id].apr, minimumPayment: terms[a.id].min, mask: a.mask,
    kind: a.type === 'loan' ? 'loan' : 'credit', dueDate: terms[a.id].due, note: '', overrideMatch: '',
  }));
}

/** Pay every minimum, put the rest on the target, and roll each finished payment into the next. */
function payoff(): SnowballPlan {
  const { monthlyBudget, strategy, priority } = snowballConfig;
  const highestFirst = !/snowball|lowest/i.test(strategy);
  const rank = (name: string) => {
    const at = priority.findIndex((p) => name.toLowerCase().includes(p.toLowerCase()));
    return at < 0 ? 999 : at;
  };
  const rows = debts().map((d) => ({ ...d, left: d.balance, now: 0, months: 0 }));
  const order = <T extends { name: string; apr: number }>(list: T[], amount: (d: T) => number) =>
    [...list].sort((a, b) => rank(a.name) - rank(b.name) || (highestFirst ? b.apr - a.apr : 0) || amount(a) - amount(b));
  const minimums = sum(rows.map((d) => Math.min(d.minimumPayment, d.balance)));
  const pool = Math.max(monthlyBudget, minimums);
  for (let month = 1; month <= 600 && rows.some((d) => d.left > 0.005); month++) {
    let money = pool;
    rows.forEach((d) => { if (d.left > 0.005) d.left += (d.left * d.apr) / 12; });
    const pay = (d: (typeof rows)[number], most: number) => {
      const amount = Math.min(d.left, most, money);
      d.left -= amount; money -= amount;
      if (month === 1) d.now += amount;
      if (d.left <= 0.005 && d.months === 0) d.months = month;
    };
    rows.forEach((d) => pay(d, d.minimumPayment));
    order(rows, (d) => d.left).forEach((d) => pay(d, money));
  }
  const month = (n: number) => { const at = 9 + n; return `${2026 + Math.floor(at / 12)}-${String((at % 12) + 1).padStart(2, '0')}-01`; };
  return {
    strategy: highestFirst ? 'Avalanche (Highest APR First)' : 'Snowball (Lowest Balance First)',
    monthlyPayment: pool, totalMinimums: minimums, budgetShortfall: round(Math.max(minimums - monthlyBudget, 0)),
    stalled: rows.some((d) => d.months === 0),
    debts: order(rows, (d) => d.balance).map((d) => ({
      name: d.name, kind: d.kind, balance: d.balance, apr: d.apr, minimumPayment: d.minimumPayment,
      payThisMonth: round(d.now), monthsToPayoff: d.months, payoffDate: d.months ? month(d.months) : null,
    })),
  };
}

function snapshot(): StatementSnapshot {
  const cash = visible().filter((a) => a.type === 'depository').map((a) => ({
    name: nameOf(a.id), balance: a.balance, asOf: TODAY, mask: a.mask, kind: a.subtype, fingerprint: `account-${a.id}`,
  }));
  const owed = debts();
  const totalCash = sum(cash.map((a) => a.balance));
  const totalDebt = sum(owed.map((d) => d.balance));
  return {
    asOf: TODAY, accounts: cash, investments: [], debts: owed, monthlyDebtBudget: snowballConfig.monthlyBudget,
    totalCash, totalDebt, totalInvestments: 0, netPosition: round(totalCash - totalDebt),
    netWorth: round(totalCash - totalDebt), snowball: payoff(),
  };
}

function spending(): TransactionsSummary {
  const all = transactions();
  const by = new Map<string, number>();
  all.forEach((t) => by.set(t.category, round((by.get(t.category) ?? 0) + t.amount)));
  const pay = { id: 'pay', accountId: 'account-1', account: nameOf(1), mask: '0001', amount: -1700, name: 'Sample Employer', pending: false, category: 'INCOME', date: '2026-10-09' };
  return {
    month: '2026-10', nonSpending: 0, totalSpending: sum(all.map((t) => t.amount)),
    byCategory: [...by].map(([category, amount]) => ({ category, amount })).sort((a, b) => b.amount - a.amount),
    recent: [...all, pay].sort((a, b) => b.date.localeCompare(a.date)),
  };
}

function budget(): BudgetStatus {
  const all = transactions();
  const project = (spent: number) => round((spent * DAYS_IN_MONTH) / DAY);
  const line = (category: string, target: number, rows: BudgetTransaction[], rollup = false) => {
    const spent = sum(rows.map((t) => t.amount));
    return { category, target, spent, projected: project(spent), rollup, transactions: [...rows].reverse() };
  };
  const named = budgetConfig.categories.map((c) => c.category);
  const other = all.filter((t) => !named.includes(t.category));
  const lines = budgetConfig.categories.map((c) => line(c.category, c.target, all.filter((t) => t.category === c.category)));
  if (other.length) lines.push(line('OTHER', 0, other, true));
  const totalSpent = sum(all.map((t) => t.amount));
  return {
    month: '2026-10', daysLeft: DAYS_IN_MONTH - DAY, monthlyIncome: budgetConfig.monthlyIncome, lines, totalSpent,
    totalTarget: sum(budgetConfig.categories.map((c) => c.target)), totalProjected: project(totalSpent),
  };
}

function recurring(): RecurringSummary {
  const bill = (name: string, amount: number, dueDay: number, paid: boolean, nextDate: string) => ({
    name, amount, dueDay, frequency: 'MONTHLY', account: nameOf(1), mask: '0001', paidThisMonth: paid,
    lastDate: paid ? `2026-10-${String(dueDay).padStart(2, '0')}` : null, nextDate,
  });
  const expected = [
    bill('Maple Street Apartments', 895, 1, true, '2026-11-01'),
    bill('City Power', 96.4, 6, true, '2026-11-06'),
    bill('Phone plan', 55, 21, false, '2026-10-21'),
    bill('Travel Card minimum', 45, 24, false, '2026-10-24'),
    bill('Internet', 60, 26, false, '2026-10-26'),
    bill('Store Card minimum', 30, 28, false, '2026-10-28'),
    bill('Auto Loan', 265, 30, false, '2026-10-30'),
  ];
  const of = (paid: boolean) => sum(expected.filter((e) => e.paidThisMonth === paid).map((e) => e.amount));
  return { expected, paidSoFar: of(true), remaining: of(false), totalExpected: round(of(true) + of(false)) };
}

const PER_DAY = 74.5;
function runway(): RunwayResult {
  const rows = visible().map((a) => {
    const out = a.role === null || a.role === 'locked' || a.inaccessible;
    const base = defaults.get(a.id)!;
    return {
      accountId: a.id, name: nameOf(a.id), role: a.role, balance: a.role === null ? -a.balance : a.balance,
      heldBack: a.heldBack, inaccessible: a.inaccessible, counted: out ? 0 : round(Math.max(a.balance - a.heldBack, 0)),
      isDefault: a.role === base.role && a.inaccessible === base.inaccessible && a.heldBack === 0,
      reason: a.role === null ? 'a card or loan is a debt, not cash' : out ? 'locked away' : a.heldBack ? 'counted, less what is held back' : 'counted',
    };
  });
  const total = sum(rows.map((a) => a.counted));
  const perDay = PER_DAY * (showBug ? 2 : 1);
  const days = Math.floor(total / perDay);
  const end = new RealDate(RealDate.UTC(2026, 9, DAY + days)).toISOString().slice(0, 10);
  return {
    status: total > 0 ? 'ok' : 'nothing_spendable', spendable: { total, accounts: rows },
    burn: { perDay, basis: 'actuals', actualPerDay: perDay, budgetPerDay: 65.05, debtMinimumsPerDay: 11.17, historyDays: 62 },
    runway: { days, depletesOn: end, unbounded: false },
  };
}

function netWorth(): NetWorthHistory {
  const now = snapshot();
  const points = Array.from({ length: 56 }, (_, i) => {
    const back = (55 - i) * 7;
    const wave = Math.sin(i / 3) * 90;
    const assets = back === 0 ? now.totalCash : round(now.totalCash - back * 3.1 + wave);
    const liabilities = back === 0 ? now.totalDebt : round(now.totalDebt + back * 7.4);
    return { observedOn: new RealDate(RealDate.UTC(2026, 9, DAY - back)).toISOString().slice(0, 10), assets, liabilities, net: round(assets - liabilities) };
  });
  return { points, current: points[points.length - 1] };
}

function cashPlan(): CashPlanResult {
  const checking = accounts[0];
  const due = recurring().expected.filter((e) => !e.paidThisMonth && e.nextDate! <= '2026-10-23');
  const drafts = sum(due.map((e) => e.amount));
  const buffer = 300;
  const available = round(Math.max(checking.balance - drafts - buffer, 0));
  const target = payoff().debts[0];
  const amount = target ? Math.min(available, target.balance) : 0;
  return {
    asOf: TODAY, available, buffer, nextIncome: '2026-10-23', savedThisMonth: 150, warnings: [],
    accounts: [{ name: nameOf(1), mask: '0001', role: 'spending', balance: checking.balance, draftsBeforeIncome: drafts, predictedBeforeIncome: 0, heldBack: buffer, freeAfterDrafts: available, inaccessible: false }],
    predictedDrafts: [],
    suggestions: target && amount > 0 ? [{ target: target.name, amount, apr: target.apr, balance: target.balance, preferred: true, reason: 'First in your payoff plan, so extra money does the most here.' }] : [],
  };
}

const plan: PlanSummary = {
  hasPlan: true, strategy: 'Use the extra paycheck to finish off a card.', lumpSum: null, promos: [],
  extraPaycheck: { amount: 1700, daysAway: 74, monthsAway: 3, nextMonth: '2027-01', nextMonthLabel: 'January 2027', note: '', target: 'Travel Card', upcoming: ['2027-01', '2027-07'] },
};

const rowsForAccounts = (): AccountRow[] => accounts.map((a) => ({
  id: a.id, name: a.name, displayName: displayNames[a.id] ?? null, institutionName: a.bank, mask: a.mask, type: a.type, subtype: a.subtype,
  hidden: a.hidden, fingerprint: `account-${a.id}`, averageBalance: a.balance, observations: 62, firstSeen: '2026-08-17', lastSeen: TODAY,
  firstTransaction: '2026-08-17', lastTransaction: '2026-10-17', transactions: buys.filter((b) => b[4] === a.id).length * 3,
}));

// ------------------------------------------------------------------ the AI, written in advance

const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

function checkin(): string {
  const b = budget();
  if (showBug) {
    return `You have spent **${usd(b.totalSpent)}** this month, which is well over your ${usd(b.totalTarget)} budget.\n\n- Many charges appear twice on the same day for the same amount.\n- Check those before trusting this total.`;
  }
  const over = b.lines.filter((l) => l.target > 0 && l.projected > l.target).map((l) => l.category.toLowerCase().replace(/_/g, ' '));
  return `You have spent **${usd(b.totalSpent)}** of ${usd(b.totalTarget)} with ${b.daysLeft} days left.\n\n- ${over.length ? `On pace to go over: ${over.join(', ')}.` : 'Every category is on pace.'}\n- Extra money does the most on the ${payoff().debts[0]?.name ?? 'savings account'}.`;
}

function reply(question: string): string {
  const q = question.toLowerCase();
  const b = budget();
  const r = runway();
  if (/owe|debt|loan|card|payoff|pay off/.test(q)) return `You owe **${usd(snapshot().totalDebt)}** in total. The plan pays the ${payoff().debts[0]?.name} first.`;
  if (/last|runway|run out|long/.test(q)) return `About **${r.runway!.days} days**, if no money comes in and spending stays at ${usd(r.burn.perDay)} a day.`;
  if (/splurge|afford|spare|extra|free/.test(q)) return `After upcoming bills and a ${usd(cashPlan().buffer)} cushion, about **${usd(cashPlan().available)}** is free before your next paycheck.`;
  if (/spen[dt]|budget|dining|food|grocer/.test(q)) return `You have spent **${usd(b.totalSpent)}** of your ${usd(b.totalTarget)} budget this month.`;
  return 'This demo only has answers ready about **debts**, **spending**, **how long your money lasts** and **what you can splurge on**. The real app sends your question to Claude.';
}

// ------------------------------------------------------------------ routes

let locked = false;
type Body = Record<string, any>;

function route(method: string, path: string, body: Body): unknown {
  const account = path.match(/^\/api\/settings\/accounts\/(\d+)$/);
  if (account) {
    const row = accounts.find((a) => a.id === Number(account[1]))!;
    const base = defaults.get(row.id)!;
    Object.assign(row, method === 'DELETE' ? { ...base, heldBack: 0 } : { role: body.role, heldBack: Number(body.heldBack) || 0, inaccessible: body.inaccessible });
    return {};
  }
  const rename = path.match(/^\/api\/accounts\/(\d+)\/name$/);
  if (rename) {
    displayNames = { ...displayNames, [rename[1]]: body.displayName };
    if (!body.displayName) delete displayNames[Number(rename[1])];
    return {};
  }
  const put = method === 'PUT';
  switch (path) {
    case '/api/auth/status': return { configured: true, unlocked: !locked };
    case '/api/auth/unlock': locked = false; return {};
    case '/api/auth/lock': locked = true; return {};
    case '/api/snapshot': return snapshot();
    case '/api/plaid/status': return { configured: true, environment: 'demo', linkedItems: 3 };
    case '/api/plaid/items': return [];
    case '/api/plaid/link-token': return { linkToken: 'demo' }; // the build swaps Plaid's script for a message
    case '/api/transactions': return spending();
    case '/api/budgetgoal': return budget();
    case '/api/plan': return plan;
    case '/api/recurring': return recurring();
    case '/api/accounts': return rowsForAccounts();
    case '/api/runway': return runway();
    case '/api/net-worth': return netWorth();
    case '/api/cash-plan': return cashPlan();
    case '/api/categories/assign': assigned.set(body.merchant ?? body.name, body.category); return {};
    case '/api/settings/budget': if (put) budgetConfig = body as BudgetConfig; return budgetConfig;
    case '/api/settings/snowball': if (put) snowballConfig = body as SnowballConfigDto; return snowballConfig;
    case '/api/settings/debts': if (put) overrides = body as unknown as unknown[]; return overrides;
    case '/api/settings/household': if (put) notes = body.notes; return { notes };
    case '/api/settings/visibility':
      if (put) {
        visibility = body;
        accounts.forEach((a) => { a.hidden = body.hidden.some((h: { mask: string }) => h.mask === a.mask); });
      }
      return visibility;
    case '/api/insights/latest': case '/api/insights': return { configured: true, analysis: checkin() };
    case '/api/insights/ask': return { configured: true, answer: reply(String(body.question)) };
    case '/api/sync': case '/api/snapshot/refresh': return {};
    default: return undefined; // connecting a bank, mostly: there is no bank here
  }
}

const slow = new Set(['/api/insights', '/api/insights/ask', '/api/cash-plan']);
const realFetch = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const url = new URL(typeof input === 'string' ? input : input instanceof URL ? input.href : input.url, window.location.href);
  if (!url.pathname.startsWith('/api/')) return realFetch(input, init);
  await new Promise((done) => setTimeout(done, slow.has(url.pathname) ? 700 : 60));
  const body = typeof init?.body === 'string' ? JSON.parse(init.body) : {};
  const answer = route(init?.method ?? 'GET', url.pathname, body);
  if (answer === undefined) return new Response(JSON.stringify({ message: 'Not part of this demo.' }), { status: 501 });
  return new Response(JSON.stringify(answer), { status: 200, headers: { 'Content-Type': 'application/json' } });
};
