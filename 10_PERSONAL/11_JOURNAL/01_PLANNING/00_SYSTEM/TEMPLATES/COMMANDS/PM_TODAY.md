<%*
// PM_TODAY — crée (si absente) la semaine en cours avec ses 7 pages, puis ouvre la note du jour.
// N'insère aucun texte. Ne remplace jamais un fichier existant.
try {
  const pm = tp.user.pm_core();
  const r = await pm.generate(pm.obsidianAdapter(app), "today", null);
  new Notice(`Personal Management : ${r.created.length} fichier(s) créé(s), ${r.skipped.length} déjà présent(s).`);
  await app.workspace.openLinkText(r.target, "", false);
} catch (e) {
  new Notice(`Personal Management — erreur : ${e.message}`, 10000);
}
tR = "";
-%>