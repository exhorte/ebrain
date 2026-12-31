/*
 * pm_core.js — moteur unique du système Personal Management.
 *
 * Utilisé par :
 *   - Templater (script utilisateur : tp.user.pm_core() renvoie l'API) ;
 *   - la CLI Node  (00_SYSTEM/SCRIPTS/cli/pm.js) ;
 *   - la vue DataviewJS (00_SYSTEM/SCRIPTS/views/pm_view.js).
 *
 * Aucune dépendance. Toute la logique (dates, chemins, rendu des templates,
 * routines, finances, analyses, contrôles) vit ici : une seule source de vérité.
 *
 * Convention de dates : chaînes ISO "YYYY-MM-DD", arithmétique en UTC pour
 * éviter les décalages de fuseau. "Aujourd'hui" = date locale de la machine.
 */
module.exports = function pm_core() {
  "use strict";

  // Racine d'amorçage : le seul chemin codé en dur. Les autres paramètres
  // viennent de 00_SYSTEM/CONFIG/SYSTEM_CONFIG.md (bloc JSON).
  const DEFAULT_ROOT = "10_PERSONAL/11_JOURNAL/01_PLANNING";
  const CONFIG_FILE = "00_SYSTEM/CONFIG/SYSTEM_CONFIG.md";
  const ROUTINES_FILE = "00_SYSTEM/REFERENCES/ROUTINE_LIBRARY.md";
  const FINANCE_FILE = "00_SYSTEM/REFERENCES/FINANCIAL_CATEGORIES.md";

  const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY",
    "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
  const DAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
  const DAY_CODES = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  // Fichiers de chaque niveau : nom du fichier -> template source.
  const LEVEL_FILES = {
    year: [
      ["YEAR_DASHBOARD.md", "YEAR_DASHBOARD_TEMPLATE.md"],
      ["YEAR_PLAN.md", "YEAR_TEMPLATE.md"],
      ["YEAR_EISENHOWER.md", "YEAR_EISENHOWER_TEMPLATE.md"],
      ["YEAR_REVIEW.md", "YEAR_REVIEW_TEMPLATE.md"],
    ],
    month: [
      ["MONTH_DASHBOARD.md", "MONTH_DASHBOARD_TEMPLATE.md"],
      ["MONTH_PLAN.md", "MONTH_TEMPLATE.md"],
      ["MONTH_EISENHOWER.md", "MONTH_EISENHOWER_TEMPLATE.md"],
      ["MONTH_REVIEW.md", "MONTH_REVIEW_TEMPLATE.md"],
    ],
    week: [
      ["WEEK_DASHBOARD.md", "WEEK_DASHBOARD_TEMPLATE.md"],
      ["WEEK_PLAN.md", "WEEK_TEMPLATE.md"],
      ["WEEK_EISENHOWER.md", "WEEK_EISENHOWER_TEMPLATE.md"],
      ["WEEK_REVIEW.md", "WEEK_REVIEW_TEMPLATE.md"],
    ],
  };

  // type YAML attendu pour chaque fichier de période.
  const FILE_TYPES = {
    YEAR_DASHBOARD: "yearly-dashboard", YEAR_PLAN: "yearly-plan", YEAR_EISENHOWER: "yearly-eisenhower",
    YEAR_REVIEW: "yearly-review", YEAR_FINANCIAL_REVIEW: "yearly-financial-review",
    MONTH_DASHBOARD: "monthly-dashboard", MONTH_PLAN: "monthly-plan", MONTH_EISENHOWER: "monthly-eisenhower",
    MONTH_REVIEW: "monthly-review", MONTH_FINANCIAL_REVIEW: "monthly-financial-review",
    WEEK_DASHBOARD: "weekly-dashboard", WEEK_PLAN: "weekly-plan", WEEK_EISENHOWER: "weekly-eisenhower",
    WEEK_REVIEW: "weekly-review", WEEK_FINANCIAL_REVIEW: "weekly-financial-review",
  };

  // Propriétés obligatoires par niveau.
  const REQUIRED_PROPS = {
    year: ["type", "year", "status", "tags"],
    month: ["type", "year", "month", "status", "tags"],
    week: ["type", "week_start", "week_end", "month", "status", "tags"],
    day: ["type", "date", "day", "week_start", "status", "tags"],
  };

  const ROUTINE_STATUSES = ["Completed", "Partially Completed", "Missed"];
  const OBJECTIVE_STATUSES = ["Not Started", "In Progress", "Achieved", "Partially Achieved", "Not Achieved", "Dropped"];

  // ---------------------------------------------------------------- dates
  const pad = (n) => String(n).padStart(2, "0");

  function isISODate(s) {
    if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const [y, m, d] = s.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }
  function parseISO(s) {
    if (!isISODate(s)) throw new Error(`Date invalide (attendu YYYY-MM-DD) : ${s}`);
    const [y, m, d] = s.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  }
  const fmt = (dt) => dt.toISOString().slice(0, 10);
  function addDays(s, n) { const dt = parseISO(s); dt.setUTCDate(dt.getUTCDate() + n); return fmt(dt); }
  const weekday = (s) => parseISO(s).getUTCDay(); // 0 = dimanche
  const rawWeekStart = (s) => addDays(s, -weekday(s));
  /** Début de semaine borné au mois : dimanche, ou le 1er du mois si la semaine est déjà entamée. */
  function weekStart(s) {
    const raw = rawWeekStart(s);
    const first = `${s.slice(0, 7)}-01`;
    return raw < first ? first : raw;
  }
  /** Fin de semaine bornée au mois : samedi, ou le dernier jour du mois si la semaine déborde. */
  function weekEnd(s) {
    const raw = addDays(rawWeekStart(s), 6);
    const last = lastDayOfMonth(yearOf(s), monthOf(s));
    return raw > last ? last : raw;
  }
  function weekDates(s) {
    const start = weekStart(s);
    const end = weekEnd(s);
    const out = [];
    for (let d = start; d <= end; d = addDays(d, 1)) out.push(d);
    return out;
  }
  const yearOf = (s) => Number(s.slice(0, 4));
  const monthOf = (s) => Number(s.slice(5, 7));
  const monthKey = (s) => s.slice(0, 7);
  function lastDayOfMonth(y, m) { return fmt(new Date(Date.UTC(y, m, 0))); }
  function todayLocal(now) {
    const n = now || new Date();
    return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`;
  }
  const title = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const dayName = (s) => title(DAYS[weekday(s)]);
  const monthName = (m) => title(MONTHS[m - 1]);

  /** Dimanches du mois (conservé pour compatibilité). */
  function sundaysOfMonth(y, m) {
    const out = [];
    let d = `${y}-${pad(m)}-01`;
    d = addDays(d, (7 - weekday(d)) % 7);
    while (monthOf(d) === m && yearOf(d) === y) { out.push(d); d = addDays(d, 7); }
    return out;
  }

  /** Débuts de semaine du mois : la 1re commence le 1er (même en cours de semaine), puis chaque dimanche. */
  function weeksOfMonth(y, m) {
    const out = [];
    const last = lastDayOfMonth(y, m);
    let d = `${y}-${pad(m)}-01`;
    while (d <= last) { out.push(d); d = addDays(weekEnd(d), 1); }
    return out;
  }

  /** Intervalle [start, end] d'une période. key : date (day/week), YYYY-MM (month), YYYY (year). */
  function periodRange(scope, key) {
    key = String(key);
    if (scope === "day") { parseISO(key); return { start: key, end: key }; }
    if (scope === "week") { return { start: weekStart(key), end: weekEnd(key) }; }
    if (scope === "month") {
      if (!/^\d{4}-\d{2}$/.test(key)) throw new Error(`Mois invalide (YYYY-MM) : ${key}`);
      const y = Number(key.slice(0, 4)); const m = Number(key.slice(5, 7));
      return { start: `${key}-01`, end: lastDayOfMonth(y, m) };
    }
    if (scope === "year") {
      if (!/^\d{4}$/.test(key)) throw new Error(`Année invalide (YYYY) : ${key}`);
      return { start: `${key}-01-01`, end: `${key}-12-31` };
    }
    throw new Error(`Portée inconnue : ${scope}`);
  }
  function previousKey(scope, key) {
    key = String(key);
    if (scope === "day") return addDays(key, -1);
    if (scope === "week") return weekStart(addDays(weekStart(key), -1));
    if (scope === "month") {
      let y = Number(key.slice(0, 4)); let m = Number(key.slice(5, 7)) - 1;
      if (m === 0) { m = 12; y -= 1; }
      return `${y}-${pad(m)}`;
    }
    if (scope === "year") return String(Number(key) - 1);
    throw new Error(`Portée inconnue : ${scope}`);
  }
  const inRange = (d, r) => d >= r.start && d <= r.end;

  // ---------------------------------------------------------------- chemins
  function makePaths(cfg) {
    const root = (cfg && cfg.root) || DEFAULT_ROOT;
    const planningDir = (cfg && cfg.planning_dir) ?? "01_PLANNING";
    const planning = planningDir ? `${root}/${planningDir}` : root;
    const templates = `${root}/${(cfg && cfg.templates_dir) || "00_SYSTEM/TEMPLATES"}`;
    const yearDir = (y) => `${planning}/${y}`;
    const monthDir = (y, m) => `${yearDir(y)}/${pad(m)}_${MONTHS[m - 1]}`;
    const weekFolderName = (s) => `WEEK_${weekStart(s)}_TO_${weekEnd(s)}`;
    const weekDir = (s) => { const ws = weekStart(s); return `${monthDir(yearOf(ws), monthOf(ws))}/${weekFolderName(ws)}`; };
    const dayFileName = (d) => `${d}_${DAYS[weekday(d)]}.md`;
    const dayFile = (d) => `${weekDir(d)}/${dayFileName(d)}`;
    return { root, planning, templates, yearDir, monthDir, weekDir, weekFolderName, dayFileName, dayFile };
  }
  const noExt = (p) => p.replace(/\.md$/, "");
  const link = (p, alias) => `[[${noExt(p)}${alias ? "|" + alias : ""}]]`;
  /** Lien utilisable dans une cellule de tableau Markdown (« | » échappé). */
  const tlink = (p, alias) => `[[${noExt(p)}${alias ? "\\|" + alias : ""}]]`;

  // ---------------------------------------------------------------- blocs JSON de configuration
  function extractJsonBlock(text, file) {
    const m = /```json\s*\n([\s\S]*?)\n```/.exec(text || "");
    if (!m) throw new Error(`Bloc \`\`\`json introuvable dans ${file}`);
    try { return JSON.parse(m[1]); } catch (e) { throw new Error(`JSON invalide dans ${file} : ${e.message}`); }
  }

  async function loadConfig(adapter, root) {
    root = root || DEFAULT_ROOT;
    const read = async (rel) => {
      const p = `${root}/${rel}`;
      if (!(await adapter.exists(p))) throw new Error(`Fichier de configuration manquant : ${p}`);
      return extractJsonBlock(await adapter.read(p), p);
    };
    const cfg = await read(CONFIG_FILE);
    cfg.root = cfg.root || root;
    cfg.routines = await read(ROUTINES_FILE);
    cfg.finance = await read(FINANCE_FILE);
    validateConfig(cfg);
    return cfg;
  }

  function validateConfig(cfg) {
    if (!Array.isArray(cfg.routines)) throw new Error("ROUTINE_LIBRARY : le bloc JSON doit être une liste");
    for (const r of cfg.routines) {
      if (!r.id || !r.name || !r.group || !Array.isArray(r.days)) throw new Error(`Routine incomplète : ${JSON.stringify(r)}`);
      for (const d of r.days) if (!DAY_CODES.includes(d)) throw new Error(`Jour inconnu ${d} dans ${r.id}`);
      if (r.monthly !== undefined && r.monthly !== "last") throw new Error(`monthly doit valoir "last" dans ${r.id}`);
    }
    const f = cfg.finance;
    if (!f || !Array.isArray(f.income) || !Array.isArray(f.expenses)) throw new Error("FINANCIAL_CATEGORIES : income/expenses manquants");
  }

  // ---------------------------------------------------------------- routines
  // monthly "last" : uniquement le dernier de ces jours dans le mois (7 jours plus tard = mois suivant)
  function runsOn(r, date) {
    if (!r.days.includes(DAY_CODES[weekday(date)])) return false;
    return r.monthly !== "last" || addDays(date, 7).slice(0, 7) !== date.slice(0, 7);
  }
  function routinesForDay(routines, date) {
    return routines.filter((r) => runsOn(r, date));
  }
  function isRoutineScheduled(routines, id, date) {
    const r = routines.find((x) => x.id === id);
    return !!r && runsOn(r, date);
  }
  function routineLine(r) {
    const time = r.time ? `${r.time} · ` : "";
    let s = `- [ ] **${r.name}** — ${time}${r.target} [routine:: ${r.id}] [rt_status:: ]`;
    // une sous-étape terminée par ":" est un champ de saisie (puce), sinon une case à cocher
    if (Array.isArray(r.steps)) for (const st of r.steps) s += st.endsWith(":") ? `\n    - ${st} ` : `\n    - [ ] ${st}`;
    return s;
  }
  function routineBlock(routines, date, group, emptyText) {
    const list = routinesForDay(routines, date).filter((r) => r.group === group);
    return list.length ? list.map(routineLine).join("\n") : emptyText;
  }

  // ---------------------------------------------------------------- rendu des templates
  function render(template, ctx) {
    const missing = new Set();
    const out = template.replace(/\{\{([a-z0-9_]+)\}\}/g, (m, k) => {
      if (Object.prototype.hasOwnProperty.call(ctx, k)) return String(ctx[k]);
      missing.add(k); return m;
    });
    if (missing.size) throw new Error(`Variables de template inconnues : ${[...missing].join(", ")}`);
    return out;
  }

  function yearCtx(cfg, P, y) {
    const yd = P.yearDir(y);
    const months = MONTHS.map((n, i) => `| ${pad(i + 1)} ${title(n)} |  |  |`).join("\n");
    return {
      root: P.root, year: y, prev_year: y - 1, next_year: y + 1,
      year_dashboard: link(`${yd}/YEAR_DASHBOARD`, `Dashboard ${y}`),
      year_plan: link(`${yd}/YEAR_PLAN`, `Plan ${y}`),
      year_eisenhower: link(`${yd}/YEAR_EISENHOWER`, `Eisenhower ${y}`),
      year_review: link(`${yd}/YEAR_REVIEW`, `Review ${y}`),
      year_financial_review: link(`${yd}/YEAR_FINANCIAL_REVIEW`, `Finances ${y}`),
      year_plan_path: noExt(`${yd}/YEAR_PLAN`),
      year_eisenhower_path: noExt(`${yd}/YEAR_EISENHOWER`),
      year_review_path: noExt(`${yd}/YEAR_REVIEW`),
      monthly_distribution_rows: months,
      general_dashboard: link(`${P.root}/DASHBOARD`, "Dashboard général"),
    };
  }

  function monthCtx(cfg, P, y, m) {
    const md = P.monthDir(y, m);
    const key = `${y}-${pad(m)}`;
    const weeks = weeksOfMonth(y, m).map((ws, i) => `| W${i + 1} | ${ws} → ${weekEnd(ws)} |  |`).join("\n");
    return Object.assign(yearCtx(cfg, P, y), {
      month: key, month_name: monthName(m), month_num: pad(m),
      month_dashboard: link(`${md}/MONTH_DASHBOARD`, `Dashboard ${monthName(m)} ${y}`),
      month_plan: link(`${md}/MONTH_PLAN`, `Plan ${monthName(m)} ${y}`),
      month_eisenhower: link(`${md}/MONTH_EISENHOWER`, `Eisenhower ${monthName(m)}`),
      month_review: link(`${md}/MONTH_REVIEW`, `Review ${monthName(m)}`),
      month_financial_review: link(`${md}/MONTH_FINANCIAL_REVIEW`, `Finances ${monthName(m)}`),
      month_plan_path: noExt(`${md}/MONTH_PLAN`),
      month_eisenhower_path: noExt(`${md}/MONTH_EISENHOWER`),
      weekly_distribution_rows: weeks,
    });
  }

  function tradingLinks(cfg) {
    const t = cfg.trading || {};
    const parts = [];
    if (t.dashboard) parts.push(link(t.dashboard, "Trading Workspace"));
    if (t.analysis_dir) parts.push(`Analyses : \`${t.analysis_dir}/\``);
    if (t.strategies) parts.push(link(t.strategies, "Stratégies"));
    if (t.risk) parts.push(link(t.risk, "Risk Management"));
    return parts.join(" · ");
  }
  function pairLink(cfg, pair) {
    const pat = cfg.trading && cfg.trading.market_note_pattern;
    return pat ? tlink(pat.split("{pair}").join(pair), pair) : pair; // utilisé dans des tableaux
  }
  function patternLink(pattern, date, alias) {
    if (!pattern) return null;
    return link(pattern.split("{date}").join(date).split("{week_start}").join(weekStart(date)), alias);
  }

  function weekCtx(cfg, P, ws) {
    const start = weekStart(ws);
    const end = weekEnd(start);
    const y = yearOf(start); const m = monthOf(start);
    const wd = P.weekDir(start);
    const dates = weekDates(start);
    const distribution = dates.map((d) => `| ${tlink(P.dayFile(d), `${dayName(d)} ${d.slice(5)}`)} |  |  |`).join("\n");
    const dayLinks = dates.map((d) => `- ${link(P.dayFile(d), `${dayName(d)} ${d}`)}`).join("\n");
    const levels = (cfg.followed_pairs || []).map((p) => `| ${pairLink(cfg, p)} |  |  |  |`).join("\n");
    const t = cfg.trading || {};
    const weeklyAnalysis = patternLink(t.weekly_review_note_pattern, start, "Weekly market analysis")
      || "_Modèle de note non configuré : renseigner `trading.weekly_review_note_pattern` dans SYSTEM_CONFIG, ou coller le lien ci-dessous._";
    return Object.assign(monthCtx(cfg, P, y, m), {
      week_start: start, week_end: end, week_label: `${start} → ${end}`,
      week_dashboard: link(`${wd}/WEEK_DASHBOARD`, "Week Dashboard"),
      week_plan: link(`${wd}/WEEK_PLAN`, `Week ${start}`),
      week_eisenhower: link(`${wd}/WEEK_EISENHOWER`, "Week Eisenhower"),
      week_review: link(`${wd}/WEEK_REVIEW`, "Week Review"),
      week_financial_review: link(`${wd}/WEEK_FINANCIAL_REVIEW`, "Week Finances"),
      week_plan_path: noExt(`${wd}/WEEK_PLAN`),
      week_eisenhower_path: noExt(`${wd}/WEEK_EISENHOWER`),
      week_review_path: noExt(`${wd}/WEEK_REVIEW`),
      week_day_links: dayLinks,
      week_distribution_rows: distribution,
      market_levels_rows: levels,
      trading_links: tradingLinks(cfg),
      weekly_analysis_link: weeklyAnalysis,
      economic_calendar: t.economic_calendar_url ? `[Economic Calendar](${t.economic_calendar_url})` : "Economic Calendar",
    });
  }

  function dayCtx(cfg, P, d) {
    const ws = weekStart(d);
    const base = weekCtx(cfg, P, ws);
    // Le mois et l'année « réels » du jour (peuvent différer de ceux du dossier de la semaine).
    const ry = yearOf(d); const rm = monthOf(d);
    const rmd = P.monthDir(ry, rm);
    const R = cfg.routines;
    return Object.assign(base, {
      date: d, day: dayName(d), day_upper: DAYS[weekday(d)],
      real_month: `${ry}-${pad(rm)}`, real_year: ry,
      real_month_plan: link(`${rmd}/MONTH_PLAN`, `${monthName(rm)} ${ry}`),
      real_year_plan: link(`${P.yearDir(ry)}/YEAR_PLAN`, `${ry}`),
      obj_prefix: `OBJ-${d}`,
      morning_block: routineBlock(R, d, "morning", "_Aucune routine du matin programmée._"),
      night_block: routineBlock(R, d, "night", "_Aucune routine du soir programmée._"),
    });
  }

  // ---------------------------------------------------------------- génération (idempotente)
  async function writeIfAbsent(adapter, cfg, P, path, templateName, ctx, report, dryRun) {
    if (await adapter.exists(path)) { report.skipped.push(path); return; }
    const tplPath = `${P.templates}/${templateName}`;
    if (!(await adapter.exists(tplPath))) throw new Error(`Template manquant : ${tplPath}`);
    const content = render(await adapter.read(tplPath), ctx);
    if (!dryRun) await adapter.write(path, content);
    report.created.push(path);
  }
  async function ensureDir(adapter, p, report, dryRun) {
    if (await adapter.exists(p)) return;
    if (!dryRun) await adapter.mkdir(p);
    report.dirs.push(p);
  }

  async function ensureYear(adapter, cfg, P, y, report, dryRun) {
    const yd = P.yearDir(y);
    await ensureDir(adapter, yd, report, dryRun);
    const ctx = yearCtx(cfg, P, y);
    for (const [f, t] of LEVEL_FILES.year) await writeIfAbsent(adapter, cfg, P, `${yd}/${f}`, t, ctx, report, dryRun);
  }
  async function ensureMonth(adapter, cfg, P, y, m, report, dryRun) {
    await ensureYear(adapter, cfg, P, y, report, dryRun);
    const md = P.monthDir(y, m);
    await ensureDir(adapter, md, report, dryRun);
    const ctx = monthCtx(cfg, P, y, m);
    for (const [f, t] of LEVEL_FILES.month) await writeIfAbsent(adapter, cfg, P, `${md}/${f}`, t, ctx, report, dryRun);
  }
  async function ensureWeek(adapter, cfg, P, anyDate, report, dryRun) {
    const ws = weekStart(anyDate);
    const dates = weekDates(ws);
    // Chaque semaine reste strictement dans les limites de son mois.
    await ensureMonth(adapter, cfg, P, yearOf(ws), monthOf(ws), report, dryRun);
    const wd = P.weekDir(ws);
    await ensureDir(adapter, wd, report, dryRun);
    const ctx = weekCtx(cfg, P, ws);
    for (const [f, t] of LEVEL_FILES.week) await writeIfAbsent(adapter, cfg, P, `${wd}/${f}`, t, ctx, report, dryRun);
    for (const d of dates) await writeIfAbsent(adapter, cfg, P, P.dayFile(d), "DAY_TEMPLATE.md", dayCtx(cfg, P, d), report, dryRun);
  }

  /**
   * generate(adapter, level, key, {dryRun, root})
   *   level : "year" (key YYYY) | "month" (YYYY-MM) | "week" | "day" (YYYY-MM-DD) | "today"
   * "day" et "today" génèrent la semaine complète (7 pages) contenant la date.
   * Ne remplace JAMAIS un fichier existant.
   */
  async function generate(adapter, level, key, opts) {
    opts = opts || {};
    const cfg = opts.config || (await loadConfig(adapter, opts.root));
    const P = makePaths(cfg);
    const report = { created: [], skipped: [], dirs: [], target: null };
    const dry = !!opts.dryRun;
    if (level === "today") { key = todayLocal(opts.now); level = "day"; }
    if (level === "year") {
      if (!/^\d{4}$/.test(String(key))) throw new Error(`Année invalide : ${key}`);
      await ensureYear(adapter, cfg, P, Number(key), report, dry);
      report.target = `${P.yearDir(Number(key))}/YEAR_DASHBOARD.md`;
    } else if (level === "month") {
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(String(key))) throw new Error(`Mois invalide : ${key}`);
      await ensureMonth(adapter, cfg, P, Number(key.slice(0, 4)), Number(key.slice(5, 7)), report, dry);
      report.target = `${P.monthDir(Number(key.slice(0, 4)), Number(key.slice(5, 7)))}/MONTH_DASHBOARD.md`;
    } else if (level === "week" || level === "day") {
      parseISO(key);
      await ensureWeek(adapter, cfg, P, key, report, dry);
      report.target = level === "day" ? P.dayFile(key) : `${P.weekDir(key)}/WEEK_DASHBOARD.md`;
    } else throw new Error(`Niveau inconnu : ${level}`);
    return report;
  }

  // ---------------------------------------------------------------- parsing Markdown
  function parseFrontmatter(text) {
    const fm = {};
    if (!text || !text.startsWith("---")) return { data: fm, ok: false };
    const end = text.indexOf("\n---", 3);
    if (end < 0) return { data: fm, ok: false };
    const lines = text.slice(text.indexOf("\n") + 1, end).split(/\r?\n/);
    let currentList = null;
    for (const raw of lines) {
      if (!raw.trim() || raw.trim().startsWith("#")) continue;
      const li = /^\s+-\s*(.*)$/.exec(raw);
      if (li && currentList) { fm[currentList].push(unquote(li[1])); continue; }
      const kv = /^([A-Za-z0-9_\-]+):\s*(.*)$/.exec(raw);
      if (!kv) continue;
      if (kv[2] === "") { fm[kv[1]] = []; currentList = kv[1]; }
      else { fm[kv[1]] = unquote(kv[2]); currentList = null; }
    }
    return { data: fm, ok: true };
  }
  function unquote(v) {
    v = String(v).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    return v;
  }

  /** Titre sans emoji ni symbole de tête : "✅ Tasks & Activities" -> "Tasks & Activities". */
  const normHeading = (s) => String(s).replace(/^[^A-Za-z0-9]+/, "").trim();

  const FIELD_RE = /\[([A-Za-z_][A-Za-z0-9_]*)::\s*([^\]]*?)\s*\]/g;
  function fieldsOf(s) {
    const f = {}; let m; FIELD_RE.lastIndex = 0;
    while ((m = FIELD_RE.exec(s))) f[m[1].toLowerCase()] = m[2];
    return f;
  }
  const stripFields = (s) => s.replace(FIELD_RE, "").replace(/\s+/g, " ").trim();

  /** Lignes de tâches avec leur section (titres H2/H3 courants), hors blocs de code. */
  function parseTasks(text) {
    const out = []; let h2 = ""; let h3 = ""; let inCode = false;
    const lines = (text || "").split(/\r?\n/);
    lines.forEach((line, i) => {
      if (/^\s*```/.test(line)) { inCode = !inCode; return; }
      if (inCode) return;
      const h = /^(#{1,6})\s+(.*)$/.exec(line);
      if (h) { if (h[1].length <= 2) { h2 = normHeading(h[2]); h3 = ""; } else if (h[1].length === 3) h3 = normHeading(h[2]); return; }
      const t = /^(\s*)[-*+] \[(.)\]\s?(.*)$/.exec(line);
      if (!t) return;
      const body = t[3];
      out.push({
        line: i + 1, indent: t[1].replace(/\t/g, "    ").length, mark: t[2],
        checked: t[2] !== " ", fields: fieldsOf(body), text: stripFields(body), h2, h3,
      });
    });
    return out;
  }

  /** Champ inline hors tâche, ex. [productivity:: 4]. */
  function pageField(text, name) {
    const re = new RegExp(`\\[${name}::\\s*([^\\]]*?)\\s*\\]`, "i");
    const m = re.exec(text || "");
    return m ? m[1] : null;
  }

  function headings(text) {
    const out = []; let inCode = false;
    for (const line of (text || "").split(/\r?\n/)) {
      if (/^\s*```/.test(line)) { inCode = !inCode; continue; }
      if (inCode) continue;
      const h = /^(#{1,6})\s+(.*)$/.exec(line);
      if (h) out.push(h[2].trim());
    }
    return out;
  }

  // ---------------------------------------------------------------- finances
  const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;
  function parseAmount(raw) {
    const s = String(raw || "").replace(/[\s  ]/g, "");
    if (!s) return { ok: false, reason: "montant vide" };
    if (s.startsWith("-")) return { ok: false, reason: "montant négatif (saisir en positif)" };
    if (!AMOUNT_RE.test(s)) return { ok: false, reason: `montant mal formaté « ${raw} » (chiffres, espaces de milliers, point décimal)` };
    const [ent, dec] = s.split(".");
    const cents = Number(ent) * 100 + (dec ? Number(dec.padEnd(2, "0")) : 0);
    if (cents <= 0) return { ok: false, reason: "montant nul" };
    return { ok: true, cents };
  }

  /** Sections financières reconnues (titres H3 de la page quotidienne). */
  const FIN_SECTIONS = [
    { key: "income", heading: /^income\b/i, required: true },
    { key: "expenses", heading: /^expenses\b/i, required: true },
    { key: "non_income", heading: /^non-income inflows\b/i, required: false },
  ];

  function parseFinance(text, finCfg, path) {
    const res = { income: [], expenses: [], non_income: [], errors: [] };
    const lines = (text || "").split(/\r?\n/);
    const found = {};
    let current = null; let inCode = false; let tableLine = 0;
    const catList = { income: finCfg.income, expenses: finCfg.expenses, non_income: finCfg.non_income || [] };
    lines.forEach((line, i) => {
      if (/^\s*```/.test(line)) { inCode = !inCode; return; }
      if (inCode) return;
      const h = /^(#{1,6})\s+(.*)$/.exec(line);
      if (h) {
        current = null; tableLine = 0;
        const sec = FIN_SECTIONS.find((s) => s.heading.test(normHeading(h[2])));
        if (sec && h[1].length === 3) { current = sec.key; found[sec.key] = true; }
        return;
      }
      if (!current || !line.trim().startsWith("|")) { if (current && line.trim() && tableLine > 0) tableLine = -1; return; }
      tableLine += tableLine >= 0 ? 1 : 0;
      if (tableLine <= 0) { res.errors.push({ path, line: i + 1, reason: `tableau ${current} interrompu puis repris` }); return; }
      const cells = line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      if (tableLine === 1) { // en-tête
        if (cells.length !== 4) res.errors.push({ path, line: i + 1, reason: `en-tête ${current} : 4 colonnes attendues` });
        return;
      }
      if (tableLine === 2) return; // séparateur
      if (cells.every((c) => c === "")) return; // ligne vide du template
      if (cells.length !== 4) { res.errors.push({ path, line: i + 1, reason: `ligne ${current} : 4 colonnes attendues (pas de « | » dans les cellules)` }); return; }
      const [description, category, amountRaw, notes] = cells;
      const canon = catList[current].find((c) => c.toLowerCase() === category.toLowerCase());
      if (!canon) { res.errors.push({ path, line: i + 1, reason: `catégorie « ${category} » inconnue pour ${current}` }); return; }
      const a = parseAmount(amountRaw);
      if (!a.ok) { res.errors.push({ path, line: i + 1, reason: a.reason }); return; }
      res[current].push({ description, category: canon, cents: a.cents, notes, line: i + 1 });
    });
    for (const s of FIN_SECTIONS) if (s.required && !found[s.key]) res.errors.push({ path, line: 0, reason: `section « ### ${s.key === "income" ? "Income" : "Expenses"} » introuvable` });
    return res;
  }

  /**
   * Consolidation financière. entries : [{path, date, content}] (pages quotidiennes).
   * Sélection par DATE RÉELLE (propriété `date`), jamais par dossier.
   * Si une ligne est invalide : ok = false et aucun total n'est exposé.
   */
  function aggregateFinance(entries, range, finCfg) {
    const agg = { ok: true, range, days: 0, income: 0, expenses: 0, net: 0, non_income: 0,
      byIncome: {}, byExpense: {}, byMonth: {}, byDay: {}, errors: [], rows: 0, debt: 0 };
    for (const e of entries) {
      if (!e.date || !inRange(e.date, range)) continue;
      agg.days += 1;
      const f = parseFinance(e.content, finCfg, e.path);
      agg.errors.push(...f.errors);
      const mk = monthKey(e.date);
      agg.byMonth[mk] = agg.byMonth[mk] || { income: 0, expenses: 0 };
      agg.byDay[e.date] = agg.byDay[e.date] || { income: 0, expenses: 0 };
      for (const r of f.income) { agg.income += r.cents; agg.byIncome[r.category] = (agg.byIncome[r.category] || 0) + r.cents; agg.byMonth[mk].income += r.cents; agg.byDay[e.date].income += r.cents; agg.rows++; }
      for (const r of f.expenses) {
        agg.expenses += r.cents; agg.byExpense[r.category] = (agg.byExpense[r.category] || 0) + r.cents;
        agg.byMonth[mk].expenses += r.cents; agg.byDay[e.date].expenses += r.cents; agg.rows++;
        if (r.category === "Debt") agg.debt += r.cents;
      }
      for (const r of f.non_income) { agg.non_income += r.cents; agg.rows++; }
    }
    agg.net = agg.income - agg.expenses;
    if (agg.errors.length) {
      agg.ok = false;
      for (const k of ["income", "expenses", "net", "non_income", "debt"]) agg[k] = null;
      agg.byIncome = {}; agg.byExpense = {}; agg.byMonth = {}; agg.byDay = {};
    }
    return agg;
  }

  function formatMoney(cents, currency) {
    if (cents === null || cents === undefined) return "—";
    const neg = cents < 0; const abs = Math.abs(cents);
    const ent = Math.floor(abs / 100); const dec = abs % 100;
    const s = String(ent).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (dec ? "." + pad(dec) : "");
    return `${neg ? "-" : ""}${s} ${currency || "XOF"}`;
  }

  // ---------------------------------------------------------------- analyses de période
  function routineStatus(task, date, today) {
    if (task.checked) return "Completed";
    const v = (task.fields.rt_status || "").trim().toLowerCase();
    if (v === "completed") return "Completed";
    if (v === "partially completed" || v === "partial") return "Partially Completed";
    if (v === "missed") return "Missed";
    return date < today ? "Missed" : "Pending";
  }

  const isWorkTask = (t) => !t.fields.routine && !t.fields.obj_id && t.text !== "" && t.indent === 0 &&
    /^daily tasks/i.test(t.h2);

  /** Analyse des pages quotidiennes d'un intervalle (tâches, objectifs, routines, productivité, marché). */
  function analyzeDays(entries, range, routines, today) {
    today = today || todayLocal();
    const a = { range, days: [], tasks: { done: 0, total: 0, doneList: [], openList: [] },
      objectives: { done: 0, total: 0 }, routines: {}, productivity: { sum: 0, n: 0, avg: null },
      market: { analysisDone: 0, analysisDue: 0, reviewDone: 0, reviewDue: 0 } };
    for (const r of routines) a.routines[r.id] = { name: r.name, target: r.target, scheduled: 0, completed: 0, partial: 0, missed: 0, pending: 0 };
    const sorted = entries.filter((e) => e.date && inRange(e.date, range)).sort((x, y) => (x.date < y.date ? -1 : 1));
    for (const e of sorted) {
      const tasks = parseTasks(e.content);
      const day = { date: e.date, path: e.path, objectives: { done: 0, total: 0 }, tasks: { done: 0, total: 0 }, routines: [] };
      for (const t of tasks) {
        if (t.fields.obj_id !== undefined) {
          if (!t.text) continue;
          day.objectives.total++; a.objectives.total++;
          const st = (t.fields.obj_status || "").toLowerCase();
          if (t.checked || st === "achieved") { day.objectives.done++; a.objectives.done++; }
          continue;
        }
        if (t.fields.routine) {
          const id = t.fields.routine; const st = routineStatus(t, e.date, today);
          day.routines.push({ id, status: st });
          const s = a.routines[id] || (a.routines[id] = { name: id, target: "", scheduled: 0, completed: 0, partial: 0, missed: 0, pending: 0 });
          s.scheduled++;
          if (st === "Completed") s.completed++; else if (st === "Partially Completed") s.partial++; else if (st === "Missed") s.missed++; else s.pending++;
          if (id === "RT-MARKET-ANALYSIS") { if (e.date <= today) a.market.analysisDue++; if (st === "Completed") a.market.analysisDone++; }
          if (id === "RT-MARKET-REVIEW") { if (e.date <= today) a.market.reviewDue++; if (st === "Completed") a.market.reviewDone++; }
          continue;
        }
        if (isWorkTask(t)) {
          day.tasks.total++; a.tasks.total++;
          const item = { text: t.text, date: e.date, path: e.path, section: t.h3 || t.h2 };
          if (t.checked) { day.tasks.done++; a.tasks.done++; a.tasks.doneList.push(item); } else a.tasks.openList.push(item);
        }
      }
      const p = Number(pageField(e.content, "productivity"));
      if (p >= 1 && p <= 5) { a.productivity.sum += p; a.productivity.n++; day.productivity = p; }
      a.days.push(day);
    }
    if (a.productivity.n) a.productivity.avg = Math.round((a.productivity.sum / a.productivity.n) * 10) / 10;
    return a;
  }
  const rate = (done, total) => (total ? Math.round((done / total) * 100) : null);

  /** Objectifs déclarés dans un fichier de plan (tâches portant obj_id). */
  function planObjectives(text) {
    return parseTasks(text).filter((t) => t.fields.obj_id !== undefined).map((t) => ({
      id: t.fields.obj_id, text: t.text, filled: t.text !== "", checked: t.checked,
      status: t.checked ? "Achieved" : (t.fields.obj_status || "Not Started"),
      area: t.fields.area || "", due: t.fields.due || "", parent: t.fields.parent_obj || "", line: t.line,
    }));
  }

  /** Éléments ouverts d'une matrice d'Eisenhower, groupés par quadrant (Q1..Q4). */
  function eisenhowerItems(text) {
    const out = { Q1: [], Q2: [], Q3: [], Q4: [] };
    for (const t of parseTasks(text)) {
      const q = /^(Q[1-4])\b/.exec(t.h3) || /^(Q[1-4])\b/.exec(t.h2);
      if (!q || !t.text || t.indent > 0) continue;
      out[q[1]].push({ text: t.text, done: t.checked, due: t.fields.due || "", area: t.fields.area || "",
        obj: t.fields.obj || "", decision: t.fields.decision || "", status: t.fields.item_status || "" });
    }
    return out;
  }

  /** Échéances : tâches ouvertes avec [due:: YYYY-MM-DD] entre from et to. */
  function deadlines(files, from, to) {
    const out = [];
    for (const f of files) for (const t of parseTasks(f.content)) {
      const due = t.fields.due;
      if (!t.checked && t.text && isISODate(due) && due >= from && due <= to) out.push({ due, text: t.text, path: f.path });
    }
    return out.sort((a, b) => (a.due < b.due ? -1 : 1));
  }

  // ---------------------------------------------------------------- collecte (adapter)
  /** Pages quotidiennes : [{path, date, content, fm}] ; date = propriété `date` (source de vérité). */
  async function collectDays(adapter, cfg) {
    const P = makePaths(cfg);
    const files = await adapter.list(P.planning);
    const out = [];
    for (const path of files) {
      if (!/\/\d{4}-\d{2}-\d{2}_[A-Z]+\.md$/.test(path)) continue;
      const content = await adapter.read(path);
      const fm = parseFrontmatter(content).data;
      if (fm.type !== "daily-plan") continue;
      out.push({ path, date: isISODate(fm.date) ? fm.date : null, content, fm });
    }
    return out;
  }
  async function collectFiles(adapter, prefix) {
    const out = [];
    for (const path of await adapter.list(prefix)) out.push({ path, content: await adapter.read(path) });
    return out;
  }

  // ---------------------------------------------------------------- contrôle de cohérence
  /**
   * check(adapter, cfg, {vaultFiles}) -> [{level, code, path, msg}]
   * vaultFiles : liste de tous les chemins du vault (pour résoudre les liens courts).
   */
  async function check(adapter, cfg, opts) {
    opts = opts || {};
    const P = makePaths(cfg);
    const issues = [];
    const add = (level, code, path, msg) => issues.push({ level, code, path, msg });
    const all = await adapter.list(P.root); // .md sous la racine
    // Si planning === root (planning_dir vide), seuls les dossiers d'année (YYYY) sont du contenu de période :
    // 00_SYSTEM/, l'archive, etc. vivent au même niveau mais n'en font pas partie.
    const isPeriodPath = (p) => /^\d{4}(\/|$)/.test(p.slice(P.planning.length + 1));
    const planningFiles = all.filter((p) => p.startsWith(P.planning + "/") && isPeriodPath(p));
    const allSet = new Set(all);
    const vaultSet = new Set(opts.vaultFiles || all);
    const vaultBase = new Map();
    for (const p of vaultSet) { const b = p.split("/").pop().replace(/\.md$/i, "").toLowerCase(); vaultBase.set(b, (vaultBase.get(b) || 0) + 1); }

    // 1. Structure des dossiers de période.
    const dirs = new Set();
    for (const p of planningFiles) { const parts = p.slice(P.planning.length + 1).split("/"); for (let i = 1; i < parts.length; i++) dirs.add(parts.slice(0, i).join("/")); }
    for (const d of dirs) {
      const parts = d.split("/");
      const abs = `${P.planning}/${d}`;
      if (parts.length === 1) {
        if (!/^\d{4}$/.test(parts[0])) { add("error", "bad-year-folder", abs, "dossier d'année invalide"); continue; }
        for (const [f] of LEVEL_FILES.year) if (!allSet.has(`${abs}/${f}`)) add("error", "missing-file", `${abs}/${f}`, "fichier d'année manquant");
      } else if (parts.length === 2) {
        const m = /^(\d{2})_([A-Z]+)$/.exec(parts[1]);
        if (!m || MONTHS[Number(m[1]) - 1] !== m[2]) { add("error", "bad-month-folder", abs, "dossier de mois invalide (attendu MM_MONTHNAME)"); continue; }
        for (const [f] of LEVEL_FILES.month) if (!allSet.has(`${abs}/${f}`)) add("error", "missing-file", `${abs}/${f}`, "fichier de mois manquant");
      } else if (parts.length === 3) {
        const w = /^WEEK_(\d{4}-\d{2}-\d{2})_TO_(\d{4}-\d{2}-\d{2})$/.exec(parts[2]);
        if (!w || !isISODate(w[1]) || !isISODate(w[2])) { add("error", "bad-week-folder", abs, "dossier de semaine invalide"); continue; }
        const ws = w[1];
        const expectedStart = weekStart(ws);
        const expectedEnd = weekEnd(ws);
        const validStart = ws === expectedStart;
        if (!validStart) add("error", "week-bad-start", abs, `début attendu ${expectedStart} (dimanche ou 1er du mois), pas ${ws}`);
        if (w[2] !== expectedEnd) add("error", "week-bad-end", abs, `fin attendue ${expectedEnd} (samedi ou dernier jour du mois)`);
        const expectedDir = P.weekDir(ws);
        if (validStart && expectedDir !== abs) add("error", "week-wrong-month", abs, `devrait être dans ${expectedDir}`);
        for (const [f] of LEVEL_FILES.week) if (!allSet.has(`${abs}/${f}`)) add("error", "missing-file", `${abs}/${f}`, "fichier de semaine manquant");
        if (validStart) for (const d of weekDates(ws)) {
          const fp = `${abs}/${P.dayFileName(d)}`;
          if (!allSet.has(fp)) add("error", "missing-day", fp, "page quotidienne manquante");
        }
      }
    }

    // 2. Fichiers : propriétés, dates, objectifs, routines, finances, liens.
    for (const path of all) {
      if (path.startsWith(`${P.templates}/`)) continue;
      const content = await adapter.read(path);
      const fm = parseFrontmatter(content).data;
      const name = path.split("/").pop().replace(/\.md$/, "");
      const inPlanning = path.startsWith(P.planning + "/") && isPeriodPath(path);
      const dayM = /^(\d{4}-\d{2}-\d{2})_([A-Z]+)$/.exec(name);
      if (inPlanning && dayM) {
        for (const k of REQUIRED_PROPS.day) if (fm[k] === undefined || fm[k] === "") add("error", "missing-property", path, `propriété « ${k} » manquante`);
        const d = dayM[1];
        if (!isISODate(d)) add("error", "bad-date", path, "date du nom de fichier invalide");
        else {
          if (DAYS[weekday(d)] !== dayM[2]) add("error", "bad-day-name", path, `le ${d} est un ${dayName(d)}`);
          if (fm.date && fm.date !== d) add("error", "date-mismatch", path, `propriété date=${fm.date} ≠ nom de fichier ${d}`);
          if (fm.day && fm.day !== dayName(d)) add("error", "day-mismatch", path, `propriété day=${fm.day} ≠ ${dayName(d)}`);
          if (fm.week_start && fm.week_start !== weekStart(d)) add("error", "week-mismatch", path, `week_start attendu ${weekStart(d)}`);
          if (P.dayFile(d) !== path) add("error", "day-wrong-folder", path, `devrait être ${P.dayFile(d)}`);
          if (fm.type && fm.type !== "daily-plan") add("error", "bad-type", path, `type=${fm.type}, attendu daily-plan`);
          for (const t of parseTasks(content)) if (t.fields.routine) {
            if (!cfg.routines.find((r) => r.id === t.fields.routine)) add("warn", "unknown-routine", path, `routine inconnue ${t.fields.routine} (ligne ${t.line})`);
            else if (!isRoutineScheduled(cfg.routines, t.fields.routine, d)) add("error", "routine-wrong-day", path, `${t.fields.routine} n'est pas prévue le ${dayName(d)} (ligne ${t.line})`);
            const st = t.fields.rt_status;
            if (st && !ROUTINE_STATUSES.map((x) => x.toLowerCase()).concat(["partial"]).includes(st.toLowerCase())) add("warn", "bad-routine-status", path, `statut « ${st} » (ligne ${t.line})`);
          }
        }
        const objs = planObjectives(content).filter((o) => o.filled);
        if (objs.length > (cfg.max_objectives || 3)) add("error", "too-many-objectives", path, `${objs.length} objectifs (max ${cfg.max_objectives || 3})`);
      } else if (inPlanning && FILE_TYPES[name]) {
        const level = name.startsWith("YEAR") ? "year" : name.startsWith("MONTH") ? "month" : "week";
        for (const k of REQUIRED_PROPS[level]) if (fm[k] === undefined || fm[k] === "") add("error", "missing-property", path, `propriété « ${k} » manquante`);
        if (fm.type && fm.type !== FILE_TYPES[name]) add("error", "bad-type", path, `type=${fm.type}, attendu ${FILE_TYPES[name]}`);
        if (level === "week" && fm.week_start) {
          const folder = path.split("/").slice(-2, -1)[0];
          if (folder !== `WEEK_${fm.week_start}_TO_${fm.week_end}`) add("error", "week-props-mismatch", path, "week_start/week_end ≠ nom du dossier");
        }
        if (/_PLAN$/.test(name)) {
          const objs = planObjectives(content).filter((o) => o.filled);
          if (objs.length > (cfg.max_objectives || 3)) add("error", "too-many-objectives", path, `${objs.length} objectifs (max ${cfg.max_objectives || 3})`);
        }
      } else if (inPlanning && path.endsWith(".md")) {
        add("warn", "unknown-file", path, "fichier non prévu par l'architecture");
      }
      // Liens internes (corps + propriétés), hors blocs de code.
      let inCode = false;
      content.split(/\r?\n/).forEach((line, i) => {
        if (/^\s*```/.test(line)) { inCode = !inCode; return; }
        if (inCode) return;
        const re = /!?\[\[([^\]]+)\]\]/g; let m;
        const code = line.replace(/`[^`]*`/g, ""); // liens cités en code inline : ignorés
        while ((m = re.exec(code))) {
          const raw = m[1].split("|")[0].replace(/\\$/, "");
          const [target, anchor] = raw.split("#");
          const r = resolveLink(target, path, vaultSet, vaultBase);
          if (!r) { add("error", "broken-link", path, `ligne ${i + 1} : [[${m[1]}]] introuvable`); continue; }
          if (anchor && r.endsWith(".md") && allSet.has(r) && opts.checkAnchors !== false) {
            // ancres vérifiées pour les cibles du système uniquement
            issues.__anchors = issues.__anchors || [];
            issues.__anchors.push({ from: path, line: i + 1, target: r, anchor });
          }
        }
      });
    }
    for (const a of issues.__anchors || []) {
      const hs = headings(await adapter.read(a.target)).map((h) => h.toLowerCase());
      if (!hs.includes(a.anchor.trim().toLowerCase())) add("error", "broken-anchor", a.from, `ligne ${a.line} : titre « ${a.anchor} » absent de ${a.target}`);
    }
    delete issues.__anchors;
    return issues;
  }

  function resolveLink(target, fromPath, vaultSet, vaultBase) {
    target = target.trim();
    if (!target) return fromPath; // lien vers un titre de la même note
    const cands = /\.[A-Za-z0-9]+$/.test(target) && !target.endsWith(".md") ? [target] : [`${target.replace(/\.md$/, "")}.md`];
    for (const c of cands) if (vaultSet.has(c)) return c;
    if (!target.includes("/")) {
      const b = target.replace(/\.md$/, "").toLowerCase();
      if (vaultBase.get(b)) return [...vaultSet].find((p) => p.split("/").pop().replace(/\.md$/i, "").toLowerCase() === b);
    }
    return null;
  }

  return {
    // constantes
    DEFAULT_ROOT, MONTHS, DAYS, DAY_CODES, LEVEL_FILES, FILE_TYPES, REQUIRED_PROPS, ROUTINE_STATUSES, OBJECTIVE_STATUSES,
    // dates
    isISODate, parseISO, fmt, addDays, weekday, rawWeekStart, weekStart, weekEnd, weekDates, todayLocal, dayName, monthName,
    monthKey, sundaysOfMonth, weeksOfMonth, periodRange, previousKey, inRange, lastDayOfMonth,
    // chemins et config
    makePaths, link, noExt, loadConfig, extractJsonBlock,
    // routines et rendu
    routinesForDay, isRoutineScheduled, render, yearCtx, monthCtx, weekCtx, dayCtx,
    // génération
    generate,
    // parsing et analyses
    parseFrontmatter, parseTasks, pageField, headings, parseFinance, parseAmount, aggregateFinance, formatMoney,
    analyzeDays, rate, planObjectives, eisenhowerItems, deadlines, collectDays, collectFiles,
    // contrôle
    check, resolveLink,
    // adaptateur Obsidian (Templater / DataviewJS)
    obsidianAdapter(app) {
      return {
        exists: (p) => app.vault.adapter.exists(p),
        read: (p) => app.vault.adapter.read(p),
        write: async (p, c) => { await app.vault.create(p, c); },
        mkdir: (p) => app.vault.adapter.mkdir(p),
        list: async (prefix) => app.vault.getMarkdownFiles().map((f) => f.path).filter((p) => p.startsWith(prefix + "/")).sort(),
      };
    },
  };
};
