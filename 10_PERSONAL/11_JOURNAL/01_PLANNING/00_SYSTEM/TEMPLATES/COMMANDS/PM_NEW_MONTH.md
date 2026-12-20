<%*
// PM_NEW_MONTH — crée le dossier du mois et ses 5 fichiers (et l'année si absente). Les semaines se créent avec PM_NEW_WEEK.
try {
  const pm = tp.user.pm_core();
  const m = await tp.system.prompt("Mois (YYYY-MM)", pm.todayLocal().slice(0, 7));
  if (m) {
    const r = await pm.generate(pm.obsidianAdapter(app), "month", m.trim());
    new Notice(`Mois : ${r.created.length} fichier(s) créé(s), ${r.skipped.length} déjà présent(s).`);
    await app.workspace.openLinkText(r.target, "", false);
  }
} catch (e) {
  new Notice(`Personal Management — erreur : ${e.message}`, 10000);
}
tR = "";
-%>