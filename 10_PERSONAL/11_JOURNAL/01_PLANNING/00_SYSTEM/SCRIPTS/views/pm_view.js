/*
 * pm_view.js — vue DataviewJS unique du système Personal Management.
 *
 * Appel depuis une note :
 *   ```dataviewjs
 *   await dv.view("10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "finance" })
 *   ```
 * Widgets : nav, finance, objectives, priorities, perf, routines, tasks, market,
 *           children, deadlines, reviews, home.
 * La période est déduite des propriétés de la note courante (type, date, week_start,
 * month, year) ; `input.scope` / `input.key` permettent de la forcer.
 *
 * Toute la logique est dans core/pm_core.js : cette vue ne fait que lire et afficher.
 * Elle ne modifie jamais aucun fichier.
 */
const PM_ROOT = "10_PERSONAL/11_JOURNAL/01_PLANNING";
const coreSrc = await dv.io.load(`${PM_ROOT}/00_SYSTEM/SCRIPTS/core/pm_core.js`);
if (!coreSrc) { dv.paragraph("⚠️ Moteur introuvable : `00_SYSTEM/SCRIPTS/core/pm_core.js`."); return; }
const coreModule = { exports: {} };
new Function("module", "exports", coreSrc)(coreModule, coreModule.exports);
const pm = coreModule.exports();
const obsidianApp = (typeof app !== "undefined") ? app : dv.app;
const adapter = pm.obsidianAdapter(obsidianApp);

let cfg;
try { cfg = await pm.loadConfig(adapter, PM_ROOT); }
catch (e) { dv.paragraph(`⚠️ Configuration invalide : ${e.message}`); return; }

const P = pm.makePaths(cfg);
const CUR = cfg.currency || "XOF";
const money = (c) => pm.formatMoney(c, CUR);
const today = pm.todayLocal();
const opts = input || {};
const W = opts.widget || "nav";

// ------------------------------------------------------------ période courante
const currentPath = dv.current() ? dv.current().file.path : null;
const currentText = currentPath ? (await dv.io.load(currentPath)) || "" : "";
const fm = pm.parseFrontmatter(currentText).data;

function periodOf() {
  if (opts.scope && opts.key) return { scope: opts.scope, key: String(opts.key) };
  const t = fm.type || "";
  if (t === "daily-plan") return { scope: "day", key: fm.date };
  if (t.startsWith("weekly")) return { scope: "week", key: fm.week_start };
  if (t.startsWith("monthly")) return { scope: "month", key: fm.month };
  if (t.startsWith("yearly")) return { scope: "year", key: String(fm.year) };
  return { scope: opts.scope || "day", key: opts.key || today };
}
const period = periodOf();

function folderOf(scope, key) {
  if (scope === "year") return P.yearDir(Number(key));
  if (scope === "month") return P.monthDir(Number(key.slice(0, 4)), Number(key.slice(5, 7)));
  if (scope === "week") return P.weekDir(key);
  return null;
}
function filePath(scope, key, kind) {
  if (scope === "day") return P.dayFile(key);
  const prefix = { year: "YEAR", month: "MONTH", week: "WEEK" }[scope];
  return `${folderOf(scope, key)}/${prefix}_${kind}.md`;
}
const lk = (path, alias) => pm.link(path, alias);
const exists = (p) => adapter.exists(p);
const readIf = async (p) => ((await exists(p)) ? adapter.read(p) : null);
const pct = (d, t) => (t ? `${pm.rate(d, t)} % (${d}/${t})` : "—");

let daysCache = null;
async function days() { if (!daysCache) daysCache = await pm.collectDays(adapter, cfg); return daysCache; }

// ------------------------------------------------------------ widgets
async function wNav() {
  const { scope, key } = period;
  const crumbs = [lk(`${P.root}/DASHBOARD`, "🏠 Dashboard")];
  const d = scope === "day" ? key : null;
  const ws = scope === "week" ? key : d ? pm.weekStart(d) : null;
  const y = scope === "year" ? Number(key) : scope === "month" ? Number(key.slice(0, 4)) : ws ? Number(ws.slice(0, 4)) : null;
  const mk = scope === "month" ? key : ws ? ws.slice(0, 7) : null;
  if (y) crumbs.push(lk(`${P.yearDir(y)}/YEAR_DASHBOARD`, String(y)));
  if (mk) crumbs.push(lk(`${P.monthDir(Number(mk.slice(0, 4)), Number(mk.slice(5, 7)))}/MONTH_DASHBOARD`, pm.monthName(Number(mk.slice(5, 7)))));
  if (ws) crumbs.push(lk(`${P.weekDir(ws)}/WEEK_DASHBOARD`, `Week ${ws}`));
  if (d) crumbs.push(`**${pm.dayName(d)} ${d}**`);
  const prevKey = pm.previousKey(scope, key);
  const nextKey = scope === "day" ? pm.addDays(key, 1) : scope === "week" ? pm.addDays(key, 7)
    : scope === "month" ? (Number(key.slice(5, 7)) === 12 ? `${Number(key.slice(0, 4)) + 1}-01` : `${key.slice(0, 4)}-${String(Number(key.slice(5, 7)) + 1).padStart(2, "0")}`)
    : String(Number(key) + 1);
  const kind = scope === "day" ? null : (currentPath || "").split("/").pop().replace(/\.md$/, "").replace(/^(YEAR|MONTH|WEEK)_/, "");
  const sib = async (k, label) => { const p = filePath(scope, k, kind || "DASHBOARD"); return (await exists(p)) ? lk(p, label) : `<span style="opacity:.5">${label}</span>`; };
  let line = crumbs.join(" › ") + " · " + (await sib(prevKey, "◀ précédent")) + " | " + (await sib(nextKey, "suivant ▶"));
  if (scope !== "day") {
    const files = ["DASHBOARD", "PLAN", "EISENHOWER", "REVIEW"].map((k) => lk(filePath(scope, key, k), k.replace("_", " ").toLowerCase()));
    line += "<br>" + files.join(" · ");
  } else if (ws) {
    line += "<br>" + ["PLAN", "EISENHOWER", "REVIEW"].map((k) => lk(`${P.weekDir(ws)}/WEEK_${k}.md`, "week " + k.replace("_", " ").toLowerCase())).join(" · ");
  }
  dv.paragraph(line);
}

async function wFinance() {
  const scope = opts.scope || period.scope; const key = opts.key || period.key;
  const range = pm.periodRange(scope, key);
  const all = await days();
  const agg = pm.aggregateFinance(all, range, cfg.finance);
  if (!agg.ok) {
    dv.paragraph(`⚠️ **Totaux non affichés** : ${agg.errors.length} ligne(s) à corriger (voir [[${PM_ROOT}/00_SYSTEM/REFERENCES/FINANCIAL_CATEGORIES|règles]]).`);
    dv.table(["Page", "Ligne", "Problème"], agg.errors.map((e) => [lk(e.path, e.path.split("/").pop().replace(".md", "")), e.line, e.reason]));
    return;
  }
  if (opts.compact) {
    dv.paragraph(`Income **${money(agg.income)}** · Expenses **${money(agg.expenses)}** · Net **${money(agg.net)}** _(${agg.days} jour(s) avec page, ${agg.rows} transaction(s))_`);
    return;
  }
  const rows = [["Total Income", money(agg.income)], ["Total Expenses", money(agg.expenses)], ["**Net Cash Flow**", `**${money(agg.net)}**`]];
  if (agg.debt) rows.push(["dont remboursements de dette (Debt)", money(agg.debt)]);
  if (agg.non_income) rows.push(["Non-income inflows (non comptés)", money(agg.non_income)]);
  dv.table(["Indicateur", `${range.start} → ${range.end}`], rows);
  if (!agg.rows) dv.paragraph(`_Aucune transaction enregistrée sur la période (${agg.days} page(s) quotidienne(s) trouvée(s))._`);
  if (scope === "day") return;
  const brk = (obj, total) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, money(v), total ? `${Math.round((v / total) * 100)} %` : ""]);
  if (Object.keys(agg.byIncome).length) { dv.header(4, "Income Breakdown"); dv.table(["Category", "Amount", "%"], brk(agg.byIncome, agg.income)); }
  if (Object.keys(agg.byExpense).length) { dv.header(4, "Expense Breakdown"); dv.table(["Category", "Amount", "%"], brk(agg.byExpense, agg.expenses)); }
  if (scope === "year") {
    dv.header(4, "Monthly Evolution");
    const rowsM = [];
    for (let m = 1; m <= 12; m++) {
      const k = `${key}-${String(m).padStart(2, "0")}`; const v = agg.byMonth[k];
      rowsM.push([pm.monthName(m), v ? money(v.income) : "—", v ? money(v.expenses) : "—", v ? money(v.income - v.expenses) : "—"]);
    }
    dv.table(["Month", "Income", "Expenses", "Net"], rowsM);
  }
  const pk = pm.previousKey(scope, key);
  const prev = pm.aggregateFinance(all, pm.periodRange(scope, pk), cfg.finance);
  const label = { week: "Previous Week", month: "Previous Month", year: "Previous Year" }[scope];
  dv.header(4, `Comparison with ${label}`);
  if (!prev.days) { dv.paragraph(`_Aucune donnée pour la période précédente (${pk})._`); return; }
  if (!prev.ok) { dv.paragraph(`_Période précédente (${pk}) : données invalides, comparaison impossible._`); return; }
  const diff = (a, b) => `${a - b >= 0 ? "+" : ""}${money(a - b)}`;
  dv.table(["Indicateur", pk, `${key}`, "Écart"], [
    ["Income", money(prev.income), money(agg.income), diff(agg.income, prev.income)],
    ["Expenses", money(prev.expenses), money(agg.expenses), diff(agg.expenses, prev.expenses)],
    ["Net", money(prev.net), money(agg.net), diff(agg.net, prev.net)],
  ]);
}

async function wObjectives() {
  const path = opts.file || (period.scope === "day" ? currentPath : filePath(period.scope, period.key, "PLAN"));
  const text = await readIf(path);
  if (text === null) { dv.paragraph(`_Plan introuvable : ${path}_`); return; }
  const objs = pm.planObjectives(text).filter((o) => o.filled);
  if (!objs.length) { dv.paragraph(`_Aucun objectif défini dans ${lk(path, "le plan")}._`); return; }
  dv.table(["ID", "Objective", "Status", "Due", "Parent"], objs.map((o) => [o.id, o.text, o.checked ? "✅ Achieved" : o.status, o.due, o.parent]));
  const done = objs.filter((o) => o.status === "Achieved").length;
  dv.paragraph(`Achievement rate : **${pct(done, objs.length)}**${objs.length > cfg.max_objectives ? ` · ⚠️ ${objs.length} objectifs (max ${cfg.max_objectives})` : ""}`);
}

async function wPriorities() {
  const path = opts.file || filePath(period.scope, period.key, "EISENHOWER");
  const text = await readIf(path);
  if (text === null) { dv.paragraph(`_Matrice introuvable : ${path}_`); return; }
  const q = pm.eisenhowerItems(text);
  const quads = opts.quadrants || ["Q1", "Q2"];
  const names = { Q1: "Q1 — DO", Q2: "Q2 — SCHEDULE", Q3: "Q3 — DELEGATE", Q4: "Q4 — ELIMINATE" };
  const rows = [];
  for (const k of quads) for (const it of q[k].filter((x) => !x.done)) rows.push([names[k], it.text, it.due, it.obj, it.status]);
  if (!rows.length) { dv.paragraph(`_Aucune priorité ouverte (${quads.join(", ")}) dans ${lk(path, "la matrice")}._`); return; }
  dv.table(["Quadrant", "Item", "Due", "Objective", "Status"], rows);
}

async function analysis() {
  const range = pm.periodRange(period.scope, period.key);
  return pm.analyzeDays(await days(), range, cfg.routines, today);
}

async function wPerf() {
  const a = await analysis();
  const r = Object.values(a.routines).reduce((s, x) => ({ sch: s.sch + x.scheduled, ok: s.ok + x.completed, part: s.part + x.partial }), { sch: 0, ok: 0, part: 0 });
  const rows = [
    ["Pages quotidiennes", `${a.days.length}`],
    ["Daily objectives achieved", pct(a.objectives.done, a.objectives.total)],
    ["Tasks completed", pct(a.tasks.done, a.tasks.total)],
    ["Routines completed", pct(r.ok, r.sch) + (r.part ? ` · ${r.part} partielle(s)` : "")],
  ];
  if (period.scope !== "day") {
    const plan = await readIf(filePath(period.scope, period.key, "PLAN"));
    if (plan) { const o = pm.planObjectives(plan).filter((x) => x.filled); rows.splice(1, 0, [`${{ week: "Weekly", month: "Monthly", year: "Annual" }[period.scope]} objectives achieved`, pct(o.filter((x) => x.status === "Achieved").length, o.length)]); }
  }
  dv.table(["Indicateur", "Valeur"], rows);
}

async function wRoutines() {
  const a = await analysis();
  if (period.scope === "day") {
    const d = a.days[0];
    if (!d || !d.routines.length) { dv.paragraph("_Aucune routine trouvée pour ce jour._"); return; }
    dv.table(["Routine", "Status"], d.routines.map((x) => [`${(a.routines[x.id] || {}).name || x.id} (${x.id})`, x.status]));
    return;
  }
  const rows = Object.entries(a.routines).filter(([, s]) => s.scheduled).map(([id, s]) =>
    [`${s.name} (${id})`, s.scheduled, s.completed, s.partial, s.missed, s.pending, pct(s.completed, s.scheduled - s.pending)]);
  if (!rows.length) { dv.paragraph("_Aucune routine sur la période._"); return; }
  dv.table(["Routine", "Prévues", "Completed", "Partial", "Missed", "À venir", "Taux"], rows);
}

async function wTasks() {
  const a = await analysis();
  const list = opts.done ? a.tasks.doneList : a.tasks.openList;
  if (!list.length) { dv.paragraph(opts.done ? "_Aucune tâche terminée._" : "_Aucune tâche ouverte._"); return; }
  dv.table(["Date", "Task", "Section"], list.map((t) => [lk(t.path, t.date), t.text, t.section]));
}

async function wMarket() {
  const a = await analysis();
  const m = a.market;
  const rows = [["Daily Market Analysis", pct(m.analysisDone, m.analysisDue)]];
  if (period.scope !== "day") rows.push(["Weekend Market Review", pct(m.reviewDone, m.reviewDue)]);
  dv.table(["Activité", "Réalisé / dû à ce jour"], rows);
}

async function wChildren() {
  const { scope, key } = period;
  const rows = [];
  if (scope === "year") {
    for (let m = 1; m <= 12; m++) { const p = `${P.monthDir(Number(key), m)}/MONTH_DASHBOARD.md`; rows.push([pm.monthName(m), (await exists(p)) ? lk(p, "Dashboard") : "_non généré_"]); }
    dv.table(["Month", "Dashboard"], rows);
  } else if (scope === "month") {
    const y = Number(key.slice(0, 4)); const m = Number(key.slice(5, 7));
    for (const ws of pm.sundaysOfMonth(y, m)) { const p = `${P.weekDir(ws)}/WEEK_DASHBOARD.md`; rows.push([`${ws} → ${pm.addDays(ws, 6)}`, (await exists(p)) ? lk(p, "Dashboard") : "_non générée_"]); }
    dv.table(["Week (dimanche → samedi)", "Dashboard"], rows);
  } else if (scope === "week") {
    for (const d of pm.weekDates(key)) { const p = P.dayFile(d); rows.push([`${pm.dayName(d)} ${d}`, (await exists(p)) ? lk(p, "Note") : "⚠️ manquante"]); }
    dv.table(["Day", "Note"], rows);
  }
}

async function wDeadlines() {
  const horizon = opts.days || cfg.deadline_horizon_days || 14;
  const files = await pm.collectFiles(adapter, P.planning);
  const list = pm.deadlines(files, opts.from || today, pm.addDays(today, horizon));
  if (!list.length) { dv.paragraph(`_Aucune échéance ouverte d'ici ${horizon} jours._`); return; }
  dv.table(["Due", "Item", "Source"], list.map((x) => [x.due, x.text, lk(x.path, x.path.split("/").pop().replace(".md", ""))]));
}

async function wReviews() {
  const files = (await adapter.list(P.planning)).filter((p) => /_REVIEW\.md$/.test(p));
  const items = [];
  for (const p of files) {
    const f = pm.parseFrontmatter(await adapter.read(p)).data;
    const end = f.week_end || (f.month ? pm.periodRange("month", f.month).end : f.year ? `${f.year}-12-31` : "");
    if (end && end < today) items.push({ p, end, status: f.status || "" });
  }
  items.sort((a, b) => (a.end < b.end ? 1 : -1));
  const top = items.slice(0, opts.limit || 6);
  if (!top.length) { dv.paragraph("_Aucune revue de période terminée pour l'instant._"); return; }
  dv.table(["Review", "Fin de période", "Status"], top.map((x) => [lk(x.p, x.p.split("/").slice(-2).join(" / ").replace(".md", "")), x.end, x.status]));
}

async function wHome() {
  const d = today; const ws = pm.weekStart(d); const y = Number(d.slice(0, 4)); const m = Number(d.slice(5, 7)); const mk = d.slice(0, 7);
  const yP = `${P.yearDir(y)}/YEAR_DASHBOARD.md`; const mP = `${P.monthDir(y, m)}/MONTH_DASHBOARD.md`;
  const wP = `${P.weekDir(ws)}/WEEK_DASHBOARD.md`; const dP = P.dayFile(d);
  const missing = "⚠️ non générée — lancer `PM_TODAY` (Templater) ou `node …/cli/pm.js today`";
  dv.header(2, "Current Planning");
  dv.table(["Niveau", "Période", "Page"], [
    ["Year", String(y), (await exists(yP)) ? lk(yP, "Year Dashboard") : missing],
    ["Month", mk, (await exists(mP)) ? lk(mP, "Month Dashboard") : missing],
    ["Week", `${ws} → ${pm.addDays(ws, 6)}`, (await exists(wP)) ? lk(wP, "Week Dashboard") : missing],
    ["Day", `${pm.dayName(d)} ${d}`, (await exists(dP)) ? lk(dP, "Today's Note") : missing],
  ]);

  dv.header(2, "Current Objectives");
  const rows = [];
  const add = async (lvl, path) => {
    const t = await readIf(path);
    if (t === null) { rows.push([lvl, "_page absente_", "", ""]); return; }
    const objs = pm.planObjectives(t).filter((o) => o.filled);
    if (!objs.length) rows.push([lvl, `_à définir dans ${lk(path, "le plan")}_`, "", ""]);
    for (const o of objs) rows.push([lvl, o.text, o.checked ? "✅ Achieved" : o.status, o.id]);
  };
  await add("Annual", `${P.yearDir(y)}/YEAR_PLAN.md`);
  await add("Monthly", `${P.monthDir(y, m)}/MONTH_PLAN.md`);
  await add("Weekly", `${P.weekDir(ws)}/WEEK_PLAN.md`);
  await add("Daily", dP);
  dv.table(["Niveau", "Objective", "Status", "ID"], rows);

  dv.header(2, "Current Priorities");
  const pr = [];
  const names = { Q1: "Q1 — DO", Q2: "Q2 — SCHEDULE" };
  for (const [lvl, p] of [["Today", dP], ["Week", `${P.weekDir(ws)}/WEEK_EISENHOWER.md`], ["Month", `${P.monthDir(y, m)}/MONTH_EISENHOWER.md`]]) {
    const t = await readIf(p); if (t === null) continue;
    const q = pm.eisenhowerItems(t);
    for (const k of ["Q1", "Q2"]) for (const it of q[k].filter((x) => !x.done)) pr.push([lvl, names[k], it.text, it.due]);
  }
  if (pr.length) dv.table(["Source", "Quadrant", "Item", "Due"], pr); else dv.paragraph("_Aucune priorité Q1/Q2 ouverte._");
  dv.header(3, `Échéances proches (${cfg.deadline_horizon_days || 14} jours)`);
  await wDeadlines();
  dv.header(3, "Tâches ouvertes de la semaine");
  period.scope = "week"; period.key = ws;
  const aw = pm.analyzeDays(await days(), pm.periodRange("week", ws), cfg.routines, today);
  const open = aw.tasks.openList.slice(0, 10);
  if (open.length) dv.table(["Date", "Task", "Section"], open.map((t) => [lk(t.path, t.date), t.text, t.section])); else dv.paragraph("_Aucune tâche ouverte cette semaine._");

  const all = await days();
  dv.header(2, "Routine Overview");
  const ad = pm.analyzeDays(all, { start: d, end: d }, cfg.routines, today);
  if (ad.days[0] && ad.days[0].routines.length) dv.table(["Routine", "Status"], ad.days[0].routines.map((x) => [`${(cfg.routines.find((r) => r.id === x.id) || {}).name || x.id} (${x.id})`, x.status]));
  else dv.paragraph("_Note du jour absente : routines non suivies._");
  const push = aw.routines["RT-THE-PUSH"];
  if (push) dv.paragraph(`Discipline (The Push, semaine) : ${push.completed}/${push.scheduled - push.pending} jour(s) réalisés à ce jour.`);

  dv.header(2, "Recent Reviews");
  await wReviews();
}

async function wCheck() {
  const v = obsidianApp.vault;
  const vaultFiles = (v.getFiles ? v.getFiles() : v.getMarkdownFiles()).map((f) => f.path);
  const issues = await pm.check(adapter, cfg, { vaultFiles });
  const errors = issues.filter((i) => i.level === "error");
  if (!issues.length) { dv.paragraph("✅ Aucun problème détecté (structure, dates, propriétés, liens, routines, transactions, objectifs)."); return; }
  dv.paragraph(`${errors.length ? "❌" : "✅"} ${errors.length} erreur(s), ${issues.length - errors.length} avertissement(s).`);
  dv.table(["Niveau", "Code", "Fichier", "Détail"], issues.map((i) => [i.level, i.code, lk(i.path.replace(/\/$/, ""), i.path.split("/").pop()), i.msg]));
}

const widgets = { check: wCheck, nav: wNav, finance: wFinance, objectives: wObjectives, priorities: wPriorities, perf: wPerf,
  routines: wRoutines, tasks: wTasks, market: wMarket, children: wChildren, deadlines: wDeadlines, reviews: wReviews, home: wHome };
try {
  if (!widgets[W]) throw new Error(`widget inconnu « ${W} »`);
  if (!period.key && !["home", "deadlines", "reviews", "check"].includes(W)) throw new Error("période introuvable : propriétés de la note incomplètes");
  await widgets[W]();
} catch (e) {
  dv.paragraph(`⚠️ Personal Management (${W}) : ${e.message}`);
}
