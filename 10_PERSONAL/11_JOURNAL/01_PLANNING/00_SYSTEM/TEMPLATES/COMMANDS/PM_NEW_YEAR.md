<%*
// PM_NEW_YEAR — crée le dossier de l'année et ses 5 fichiers. Les mois se créent avec PM_NEW_MONTH.
try {
  const pm = tp.user.pm_core();
  const y = await tp.system.prompt("Année (YYYY)", String(Number(pm.todayLocal().slice(0, 4)) + 1));
  if (y) {
    const r = await pm.generate(pm.obsidianAdapter(app), "year", y.trim());
    new Notice(`Année : ${r.created.length} fichier(s) créé(s), ${r.skipped.length} déjà présent(s).`);
    await app.workspace.openLinkText(r.target, "", false);
  }
} catch (e) {
  new Notice(`Personal Management — erreur : ${e.message}`, 10000);
}
tR = "";
-%>