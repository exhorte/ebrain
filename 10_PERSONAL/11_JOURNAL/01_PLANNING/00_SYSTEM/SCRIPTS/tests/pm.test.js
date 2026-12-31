/*
 * pm.test.js — tests du système Personal Management.
 *   node --test 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/tests/
 *
 * Chaque test travaille dans un VAULT TEMPORAIRE (dossier système temporaire) :
 * copie de 01_PLANNING sans 01_PLANNING + notes cibles factices hors système.
 * Les transactions fictives n'existent que dans ce vault temporaire, supprimé à la fin.
 * Le vrai vault n'est jamais modifié.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const pm = require("../core/pm_core.js")();
const { nodeAdapter } = require("../cli/pm.js");

const REAL_ROOT = path.resolve(__dirname, "..", "..", "..");      // .../10_PERSONAL/11_JOURNAL/01_PLANNING
const ROOT = "10_PERSONAL/11_JOURNAL/01_PLANNING";
const EXTERNAL_TARGETS = [
  "01_DASHBOARD/📈 Trading.md", "30_INCOME_SOURCE/TRADING/53_STRATEGIES/STRATEGIES.md", "30_INCOME_SOURCE/TRADING/56_RISK/Risk-Management.md",
  ...["XAUUSD", "BTCUSD", "EURUSD", "GBPUSD", "GBPJPY"].map((p) => `30_INCOME_SOURCE/TRADING/51_MARKETS/${p}/${p}.md`),
  "10_PERSONAL/11_JOURNAL/16_ROUTINES/Weekly-Review/Weekly-Review-Checklist.md", "10_PERSONAL/11_JOURNAL/16_ROUTINES/Monthly-Review/Monthly-Review-Checklist.md",
  "50_INBOX/To-Process/2026-12-06 Personal Management - rapport final.md",
  "00_SYSTEM/CONTEXT/NOW.md", "AGENTS.md",
];
// Cibles hors système citées par la documentation (rapports d'agent dans 70_INBOX…) : ajoutées dynamiquement.
function externalLinkTargets() {
  const out = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== "01_PLANNING") walk(p); }
    else if (e.name.endsWith(".md")) for (const m of fs.readFileSync(p, "utf8").matchAll(/\[\[((?:70_INBOX|00_SYSTEM\/CONTEXT)\/[^\]|#\\]+)/g)) out.push(`${m[1]}.md`);
  } };
  walk(REAL_ROOT);
  return out;
}

function makeVault() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pm-test-"));
  const dst = path.join(dir, ...ROOT.split("/"));
  fs.cpSync(REAL_ROOT, dst, { recursive: true, filter: (src) => {
    const rel = path.relative(REAL_ROOT, src);
    if (!rel) return true;
    const top = rel.split(path.sep)[0];
    return !/^\d{4}$/.test(top) && top !== "01_PLANNING";
  } });
  for (const t of [...EXTERNAL_TARGETS, ...externalLinkTargets()]) { const f = path.join(dir, ...t.split("/")); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, "# stub\n"); }
  // 10_PERSONAL/LIFE_VISION.md : ciblé par anchor depuis YEAR_TEMPLATE — stub avec les titres attendus.
  const lifeVision = path.join(dir, "10_PERSONAL", "LIFE_VISION.md");
  fs.mkdirSync(path.dirname(lifeVision), { recursive: true });
  fs.writeFileSync(lifeVision, "# stub\n\n## Life Vision\n\n### À 1 an (octobre 2026 → septembre 2027)\n\n### À 3 ans (→ 2029-09-30)\n");
  const adapter = nodeAdapter(dir);
  return { dir, adapter, abs: (p) => path.join(dir, ...p.split("/")), cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
}
const read = (v, p) => fs.readFileSync(v.abs(p), "utf8");
const write = (v, p, c) => fs.writeFileSync(v.abs(p), c);
const errorsOf = (issues, code) => issues.filter((i) => i.level === "error" && (!code || i.code === code));
async function setup() { const v = makeVault(); v.cfg = await pm.loadConfig(v.adapter, ROOT); v.P = pm.makePaths(v.cfg); return v; }

function setTask(text, needle, newLine) {
  const lines = text.split("\n"); const i = lines.findIndex((l) => l.includes(needle));
  assert.ok(i >= 0, `ligne « ${needle} » absente`); lines[i] = newLine; return lines.join("\n");
}

// ------------------------------------------------------------------ logique de dates
test("dates : semaine dimanche → samedi bornée aux limites du mois (pas de débordement)", () => {
  assert.equal(pm.weekStart("2027-01-06"), "2027-01-03");
  assert.equal(pm.weekStart("2027-01-03"), "2027-01-03");          // dimanche
  assert.equal(pm.weekEnd("2027-01-03"), "2027-01-09");            // samedi
  // Dernière semaine de décembre 2026 : 5 jours (27 → 31), sans 1er-2 janvier 2027
  assert.equal(pm.weekStart("2026-12-29"), "2026-12-27");
  assert.equal(pm.weekEnd("2026-12-29"), "2026-12-31");
  assert.deepEqual(pm.weekDates("2026-12-27"), ["2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31"]);
  // Première semaine de janvier 2027 : 2 jours restants (1er → 2)
  assert.equal(pm.weekStart("2027-01-01"), "2027-01-01");
  assert.equal(pm.weekEnd("2027-01-01"), "2027-01-02");
  assert.deepEqual(pm.weekDates("2027-01-01"), ["2027-01-01", "2027-01-02"]);
  // Dernière semaine de janvier 2027 : 1 jour (dimanche 31) ; 1re de février : 6 jours (1er → 6)
  assert.deepEqual(pm.weekDates("2027-01-31"), ["2027-01-31"]);
  assert.deepEqual(pm.weekDates("2027-02-01"), ["2027-02-01", "2027-02-02", "2027-02-03", "2027-02-04", "2027-02-05", "2027-02-06"]);
  // Année bissextile : février 2028 s'arrête au 29, mars reprend au 1er
  assert.deepEqual(pm.weekDates("2028-02-29"), ["2028-02-27", "2028-02-28", "2028-02-29"]);
  assert.deepEqual(pm.weekDates("2028-03-01"), ["2028-03-01", "2028-03-02", "2028-03-03", "2028-03-04"]);
  // Navigation précédent / suivant entre semaines bornées
  assert.equal(pm.previousKey("week", "2027-01-03"), "2027-01-01");
  assert.equal(pm.previousKey("week", "2027-01-01"), "2026-12-27");
  assert.equal(pm.dayName("2026-12-06"), "Sunday");
  const P = pm.makePaths({ root: ROOT });
  assert.equal(P.weekDir("2026-01-01"), `${ROOT}/01_PLANNING/2026/01_JANUARY/WEEK_2026-01-01_TO_2026-01-03`);
  assert.equal(P.dayFile("2026-01-01"), `${ROOT}/01_PLANNING/2026/01_JANUARY/WEEK_2026-01-01_TO_2026-01-03/2026-01-01_THURSDAY.md`);
  assert.deepEqual(pm.weeksOfMonth(2026, 12), ["2026-12-01", "2026-12-06", "2026-12-13", "2026-12-20", "2026-12-27"]);
  assert.deepEqual(pm.weeksOfMonth(2027, 1), ["2027-01-01", "2027-01-03", "2027-01-10", "2027-01-17", "2027-01-24", "2027-01-31"]);
  assert.deepEqual(pm.weeksOfMonth(2026, 11), ["2026-11-01", "2026-11-08", "2026-11-15", "2026-11-22", "2026-11-29"]);
  assert.deepEqual(pm.periodRange("month", "2028-02"), { start: "2028-02-01", end: "2028-02-29" });
  assert.equal(pm.previousKey("month", "2027-01"), "2026-12");
  assert.throws(() => pm.parseISO("2026-02-30"));
});

// ------------------------------------------------------------------ tests 1 à 6 et 13
test("T1-T6, T13 : génération année / mois / semaine / jours, routines, liens, idempotence", async () => {
  const v = await setup();
  try {
    // T1 année
    const ry = await pm.generate(v.adapter, "year", "2027", { config: v.cfg });
    assert.equal(ry.created.length, 4);
    for (const f of ["YEAR_DASHBOARD", "YEAR_PLAN", "YEAR_EISENHOWER", "YEAR_REVIEW"]) {
      const fm = pm.parseFrontmatter(read(v, `${ROOT}/2027/${f}.md`)).data;
      assert.equal(fm.type, pm.FILE_TYPES[f]); assert.equal(fm.year, "2027");
    }
    // T2 mois
    const rm = await pm.generate(v.adapter, "month", "2027-01", { config: v.cfg });
    assert.equal(rm.created.length, 4);
    assert.equal(pm.parseFrontmatter(read(v, `${ROOT}/2027/01_JANUARY/MONTH_PLAN.md`)).data.month, "2027-01");
    // T3 semaine dimanche-samedi (à partir d'un mercredi)
    const rw = await pm.generate(v.adapter, "week", "2027-01-06", { config: v.cfg });
    const wd = `${ROOT}/2027/01_JANUARY/WEEK_2027-01-03_TO_2027-01-09`;
    assert.ok(fs.existsSync(v.abs(wd)));
    const wfm = pm.parseFrontmatter(read(v, `${wd}/WEEK_PLAN.md`)).data;
    assert.equal(wfm.week_start, "2027-01-03"); assert.equal(wfm.week_end, "2027-01-09");
    // T4 sept pages quotidiennes
    const days = fs.readdirSync(v.abs(wd)).filter((f) => /^\d{4}/.test(f)).sort();
    assert.deepEqual(days, ["2027-01-03_SUNDAY.md", "2027-01-04_MONDAY.md", "2027-01-05_TUESDAY.md", "2027-01-06_WEDNESDAY.md",
      "2027-01-07_THURSDAY.md", "2027-01-08_FRIDAY.md", "2027-01-09_SATURDAY.md"]);
    assert.equal(rw.created.length, 11);
    for (const f of days) {
      const t = read(v, `${wd}/${f}`);
      assert.ok(!/\{\{[a-z_]+\}\}/.test(t), `variable non rendue dans ${f}`);
      const fm = pm.parseFrontmatter(t).data;
      assert.equal(fm.type, "daily-plan"); assert.equal(fm.date, f.slice(0, 10)); assert.equal(fm.week_start, "2027-01-03");
    }
    // T5 routines selon le jour
    const ids = (f) => pm.parseTasks(read(v, `${wd}/${f}`)).filter((t) => t.fields.routine).map((t) => t.fields.routine).sort();
    const daily = ["RT-CAPTURE-SKY", "RT-ENGLISH", "RT-EXPENSE-REVIEW", "RT-FOLLOW-MARKET", "RT-LISTEN-UNIVERSE", "RT-NEXT-DAY-PLAN", "RT-THE-PUSH"];
    const withDeep = [...daily, "RT-DEEP-WEEKDAY"].sort();
    assert.deepEqual(ids("2027-01-04_MONDAY.md"), withDeep);
    assert.deepEqual(ids("2027-01-07_THURSDAY.md"), withDeep);
    assert.deepEqual(ids("2027-01-08_FRIDAY.md"), daily);
    assert.deepEqual(ids("2027-01-03_SUNDAY.md"), [...daily, "RT-DEEP-WEEKEND"].sort());
    assert.deepEqual(ids("2027-01-09_SATURDAY.md"), [...daily, "RT-DEEP-WEEKEND", "RT-PLAN-NEXT-WEEK", "RT-WORKOUT"].sort());
    // Plan Next Month : dernier samedi du mois seulement (y compris février bissextile et décembre)
    const monthly = (d) => pm.routinesForDay(v.cfg.routines, d).some((r) => r.id === "RT-PLAN-NEXT-MONTH");
    for (const d of ["2026-12-26", "2027-01-30", "2028-02-26"]) assert.ok(monthly(d), `${d} : dernier samedi`);
    for (const d of ["2026-12-12", "2026-12-19", "2027-01-23", "2026-12-31"]) assert.ok(!monthly(d), `${d} : pas le dernier samedi`);
    assert.ok(read(v, `${wd}/2027-01-09_SATURDAY.md`).includes("06:00 · 30 min de corde à sauter"));
    assert.deepEqual([...read(v, `${wd}/2027-01-04_MONDAY.md`).matchAll(/^## (.+?)\r?$/gm)].map((m) => m[1]),
      ["Main Objectives", "Morning Routine", "Daily Tasks", "Night Routine", "Notes & Reflections"]);
    assert.ok(read(v, `${wd}/2027-01-04_MONDAY.md`).includes("**Deep** — 30 min"));
    assert.ok(read(v, `${wd}/2027-01-04_MONDAY.md`).includes("    - Income : \n    - Outcome : "), "champs de saisie de Daily Expense Review");
    // T6 liens entre périodes + cohérence globale
    const issues = await pm.check(v.adapter, v.cfg, { vaultFiles: v.adapter.listAll() });
    assert.deepEqual(errorsOf(issues), [], JSON.stringify(errorsOf(issues), null, 1));
    const day = read(v, `${wd}/2027-01-05_TUESDAY.md`);
    assert.ok(day.includes(`week_plan: "[[${wd}/WEEK_PLAN|Week 2027-01-03]]"`));
    assert.ok(day.includes(`month_plan: "[[${ROOT}/2027/01_JANUARY/MONTH_PLAN|January 2027]]"`));
    // T13 seconde génération : aucun doublon, aucun contenu modifié
    write(v, `${wd}/2027-01-05_TUESDAY.md`, day + "\nNOTE PERSONNELLE\n");
    const before = v.adapter.listAll().length;
    const again = await pm.generate(v.adapter, "week", "2027-01-08", { config: v.cfg });
    assert.equal(again.created.length, 0); assert.equal(again.dirs.length, 0);
    assert.equal(v.adapter.listAll().length, before);
    assert.ok(read(v, `${wd}/2027-01-05_TUESDAY.md`).endsWith("NOTE PERSONNELLE\n"));
    assert.equal((await pm.generate(v.adapter, "year", "2027", { config: v.cfg })).created.length, 0);
  } finally { v.cleanup(); }
});

// ------------------------------------------------------------------ test 7 + détections du check
test("T7 : détection d'une page manquante et des incohérences", async () => {
  const v = await setup();
  try {
    await pm.generate(v.adapter, "week", "2027-01-03", { config: v.cfg });
    const wd = `${ROOT}/2027/01_JANUARY/WEEK_2027-01-03_TO_2027-01-09`;
    fs.rmSync(v.abs(`${wd}/2027-01-07_THURSDAY.md`));
    // routine affichée le mauvais jour (Deep un dimanche)
    const sun = `${wd}/2027-01-03_SUNDAY.md`;
    write(v, sun, read(v, sun).replace("## Morning Routine\n", "## Morning Routine\n- [ ] **Deep** — test [routine:: RT-DEEP-WEEKDAY] [rt_status:: ]\n"));
    // 4 objectifs principaux
    const plan = `${wd}/WEEK_PLAN.md`;
    let t = read(v, plan).replace(/- \[ \]  \[obj_id:: (OBJ-[^\]]+)\]/g, "- [ ] Objectif $1 [obj_id:: $1]");
    t = t.replace("## Top 3 Priorities", "- [ ] Objectif 4 [obj_id:: OBJ-2027-01-03-W4]\n\n## Top 3 Priorities");
    write(v, plan, t);
    // date incohérente
    const tue = `${wd}/2027-01-05_TUESDAY.md`;
    write(v, tue, read(v, tue).replace("date: 2027-01-05", "date: 2027-01-15"));
    // semaine mal construite (ne commence pas un dimanche)
    const bad = `${ROOT}/2027/01_JANUARY/WEEK_2027-01-04_TO_2027-01-10`;
    fs.mkdirSync(v.abs(bad), { recursive: true }); write(v, `${bad}/2027-01-04_MONDAY.md`, "---\ntype: daily-plan\n---\n");
    // propriété manquante + lien cassé
    const fri = `${wd}/2027-01-08_FRIDAY.md`;
    write(v, fri, read(v, fri).replace("week_start: 2027-01-03\n", "").replace("## Notes & Reflections", "[[Note Inexistante 123]]\n\n## Notes & Reflections"));

    const issues = await pm.check(v.adapter, v.cfg, { vaultFiles: v.adapter.listAll() });
    const codes = new Set(errorsOf(issues).map((i) => i.code));
    for (const c of ["missing-day", "routine-wrong-day", "too-many-objectives", "date-mismatch", "week-bad-start", "missing-property", "broken-link"])
      assert.ok(codes.has(c), `code ${c} non détecté — ${[...codes].join(", ")}`);
    assert.ok(errorsOf(issues, "missing-day").some((i) => i.path.endsWith("2027-01-07_THURSDAY.md")));
  } finally { v.cleanup(); }
});

// ------------------------------------------------------------------ test 12 : dashboards (vue DataviewJS simulée)
function fakeDataview(v, currentPath, input, out) {
  const ad = v.adapter;
  const app = { vault: {
    adapter: { exists: ad.exists, read: ad.read, mkdir: ad.mkdir },
    create: ad.write,
    getMarkdownFiles: () => ad.listAll().filter((p) => p.endsWith(".md")).map((p) => ({ path: p })),
  } };
  const dv = {
    app,
    current: () => (currentPath ? { file: { path: currentPath } } : null),
    io: { load: async (p) => ((await ad.exists(p)) ? ad.read(p) : undefined) },
    paragraph: (s) => out.push(String(s)),
    header: (l, s) => out.push(`#${l} ${s}`),
    table: (h, rows) => { out.push(h.join(" | ")); for (const r of rows) out.push(r.join(" | ")); },
    list: (xs) => out.push(...xs),
  };
  return { dv, app, input };
}
async function runView(v, currentPath, input) {
  const src = read(v, `${ROOT}/00_SYSTEM/SCRIPTS/views/pm_view.js`);
  const out = [];
  const { dv, app } = fakeDataview(v, currentPath, input, out);
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  await new AsyncFunction("dv", "input", "app", src)(dv, input, app);
  return out.join("\n");
}

test("T12 : dashboards — chaque widget s'exécute et affiche les données des pages sources", async () => {
  const v = await setup();
  try {
    const today = pm.todayLocal();
    await pm.generate(v.adapter, "today", null, { config: v.cfg });
    await pm.generate(v.adapter, "week", pm.addDays(today, -7), { config: v.cfg });
    const P = v.P;
    const dp = P.dayFile(today);
    let t = read(v, dp).replace(/\r\n/g, "\n");
    t = t.replace(/- \[ \]  \[obj_id:: (OBJ-[^\]]+-D1)\]/, "- [x] Objectif test [obj_id:: $1]");
    t = setTask(t, "[routine:: RT-THE-PUSH]", "- [x] **20 Tractions** — 20 tractions [routine:: RT-THE-PUSH] [rt_status:: ]");
    t = t.replace("## Daily Tasks\n\n- [ ] ", "## Daily Tasks\n\n- [x] Tâche faite\n- [ ] Tâche ouverte [due:: " + pm.addDays(today, 2) + "]");
    write(v, dp, t);
    const ws = pm.weekStart(today);
    const y = today.slice(0, 4); const mk = today.slice(0, 7);
    const yd = P.yearDir(Number(y)); const md = P.monthDir(Number(y), Number(mk.slice(5)));
    const plan = `${yd}/YEAR_PLAN.md`;
    write(v, plan, read(v, plan).replace(`- [ ]  [obj_id:: OBJ-${y}-001]`, `- [ ] Objectif annuel test [obj_id:: OBJ-${y}-001]`));

    const home = await runView(v, `${ROOT}/DASHBOARD.md`, { widget: "home" });
    assert.ok(!home.includes("⚠️ Personal Management"), home);
    assert.ok(home.includes("Objectif annuel test") && home.includes("Objectif test"), "objectifs annuels et quotidiens");
    assert.ok(home.includes("Tâche ouverte"), "tâche ouverte de la semaine");
    assert.ok(home.includes("RT-THE-PUSH) | Completed"), "routine du jour");

    const widgets = [
      [dp, { widget: "nav" }], [dp, { widget: "perf" }], [dp, { widget: "routines" }],
      [dp, { widget: "tasks", done: true }], [dp, { widget: "tasks", done: false }],
      [`${P.weekDir(today)}/WEEK_DASHBOARD.md`, { widget: "children" }], [`${md}/MONTH_DASHBOARD.md`, { widget: "priorities" }],
      [`${yd}/YEAR_DASHBOARD.md`, { widget: "objectives" }], [`${yd}/YEAR_DASHBOARD.md`, { widget: "children" }],
      [`${ROOT}/DASHBOARD.md`, { widget: "deadlines" }], [`${ROOT}/DASHBOARD.md`, { widget: "reviews" }], [`${ROOT}/DASHBOARD.md`, { widget: "check" }],
    ];
    for (const [p, inp] of widgets) {
      const out = await runView(v, p, inp);
      assert.ok(!out.includes("⚠️ Personal Management"), `${inp.widget} @ ${p}\n${out}`);
    }
    assert.ok((await runView(v, dp, { widget: "perf" })).includes("50 % (1/2)"), "taux de tâches du jour (2 Daily Tasks)");
    assert.ok((await runView(v, `${yd}/YEAR_DASHBOARD.md`, { widget: "objectives" })).includes("Objectif annuel test"));
    assert.ok((await runView(v, `${ROOT}/DASHBOARD.md`, { widget: "deadlines" })).includes("Tâche ouverte"));
  } finally { v.cleanup(); }
});
