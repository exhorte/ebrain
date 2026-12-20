#!/usr/bin/env node
/*
 * pm.js — CLI du système Personal Management (Node ≥ 18, aucune dépendance).
 *
 * Usage (depuis n'importe quel dossier) :
 *   node 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/cli/pm.js <commande> [arguments] [--dry-run] [--vault <chemin>]
 *
 * Commandes :
 *   today                      crée la semaine en cours (4 fichiers + 7 jours) si absente ; affiche la note du jour
 *   new-year  <YYYY>           crée l'année (4 fichiers)
 *   new-month <YYYY-MM>        crée le mois (4 fichiers) et l'année si besoin
 *   new-week  <YYYY-MM-DD>     crée la semaine dimanche→samedi contenant la date (+ mois/année parents)
 *   new-day   <YYYY-MM-DD>     identique à new-week ; affiche la page du jour
 *   check                      contrôle de cohérence (code de sortie 1 s'il y a des erreurs)
 *   routines <YYYY-MM-DD>      routines prévues ce jour-là
 *   week-of <YYYY-MM-DD>       dossier et dates de la semaine contenant la date
 *
 * Toute génération est idempotente : un fichier existant n'est jamais modifié.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const pm = require("../core/pm_core.js")();

const SKIP_DIRS = new Set([".git", ".obsidian", ".trash", "node_modules", "__pycache__", ".venv", "venv", ".next", "dist", "build", ".pytest_cache", ".mypy_cache"]);

function nodeAdapter(vault) {
  const abs = (p) => path.join(vault, ...p.split("/"));
  function walk(rel, onlyMd, out) {
    let entries;
    try { entries = fs.readdirSync(abs(rel), { withFileTypes: true }); } catch { return out; }
    for (const e of entries) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(r, onlyMd, out); }
      else if (!onlyMd || e.name.endsWith(".md")) out.push(r);
    }
    return out;
  }
  return {
    exists: async (p) => fs.existsSync(abs(p)),
    read: async (p) => fs.readFileSync(abs(p), "utf8"),
    write: async (p, c) => {
      if (fs.existsSync(abs(p))) throw new Error(`Refus d'écraser ${p}`);
      fs.mkdirSync(path.dirname(abs(p)), { recursive: true });
      fs.writeFileSync(abs(p), c, { encoding: "utf8", flag: "wx" });
    },
    mkdir: async (p) => { fs.mkdirSync(abs(p), { recursive: true }); },
    list: async (prefix) => walk(prefix, true, []).sort(),
    listAll: () => walk("", false, []),
  };
}

function parseArgs(argv) {
  const out = { _: [], dryRun: false, vault: null, root: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") out.dryRun = true;
    else if (a === "--vault") out.vault = argv[++i];
    else if (a === "--root") out.root = argv[++i];
    else out._.push(a);
  }
  return out;
}

function printReport(r, dry) {
  const tag = dry ? "[dry-run] " : "";
  for (const d of r.dirs) console.log(`${tag}+ dossier  ${d}`);
  for (const f of r.created) console.log(`${tag}+ fichier  ${f}`);
  console.log(`${tag}${r.created.length} fichier(s) créé(s), ${r.skipped.length} déjà présent(s) (non modifiés).`);
  if (r.target) console.log(`→ ${r.target}`);
}

async function main(argv) {
  const args = parseArgs(argv);
  const vault = path.resolve(args.vault || path.join(__dirname, "..", "..", "..", "..", ".."));
  const adapter = nodeAdapter(vault);
  const [cmd, a1, a2] = args._;
  if (!cmd || cmd === "help" || cmd === "--help") { console.log(fs.readFileSync(__filename, "utf8").split("*/")[0]); return 0; }
  const cfg = await pm.loadConfig(adapter, args.root || pm.DEFAULT_ROOT);
  const gen = async (level, key) => { const r = await pm.generate(adapter, level, key, { config: cfg, dryRun: args.dryRun }); printReport(r, args.dryRun); return 0; };

  switch (cmd) {
    case "today": return gen("today");
    case "new-year": return gen("year", a1);
    case "new-month": return gen("month", a1);
    case "new-week": return gen("week", a1);
    case "new-day": return gen("day", a1);
    case "week-of": {
      const P = pm.makePaths(cfg);
      console.log(P.weekDir(a1));
      for (const d of pm.weekDates(a1)) console.log(`  ${d} ${pm.dayName(d)}`);
      return 0;
    }
    case "routines": {
      for (const r of pm.routinesForDay(cfg.routines, a1)) console.log(`${r.id.padEnd(20)} ${r.group.padEnd(11)} ${r.name} — ${r.time ? r.time + " · " : ""}${r.target}`);
      return 0;
    }
    case "check": {
      const issues = await pm.check(adapter, cfg, { vaultFiles: adapter.listAll() });
      const errors = issues.filter((i) => i.level === "error");
      for (const i of issues) console.log(`${i.level.toUpperCase().padEnd(5)} ${i.code.padEnd(20)} ${i.path} — ${i.msg}`);
      console.log(`${errors.length} erreur(s), ${issues.length - errors.length} avertissement(s).`);
      return errors.length ? 1 : 0;
    }
    default:
      console.error(`Commande inconnue : ${cmd} (voir « help »)`);
      return 2;
  }
}

if (require.main === module) {
  main(process.argv.slice(2)).then((code) => process.exit(code)).catch((e) => { console.error(`Erreur : ${e.message}`); process.exit(2); });
}
module.exports = { main, nodeAdapter };
