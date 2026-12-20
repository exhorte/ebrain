<%*
// PM_NEW_DAY — ouvre la page d'une date ; si elle n'existe pas, crée toute sa semaine (7 pages) puis l'ouvre.
try {
  const pm = tp.user.pm_core();
  const d = await tp.system.prompt("Date (YYYY-MM-DD)", pm.todayLocal());
  if (d) {
    const r = await pm.generate(pm.obsidianAdapter(app), "day", d.trim());
    new Notice(`Jour : ${r.created.length} fichier(s) créé(s), ${r.skipped.length} déjà présent(s).`);
    await app.workspace.openLinkText(r.target, "", false);
  }
} catch (e) {
  new Notice(`Personal Management — erreur : ${e.message}`, 10000);
}
tR = "";
-%>