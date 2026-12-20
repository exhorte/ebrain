<%*
// PM_NEW_WEEK — crée la semaine (dimanche → samedi) contenant la date saisie : 5 fichiers + 7 pages quotidiennes,
// ainsi que le mois et l'année parents s'ils manquent. Idempotent : ne remplace jamais un fichier existant.
try {
  const pm = tp.user.pm_core();
  const d = await tp.system.prompt("Une date de la semaine (YYYY-MM-DD)", pm.todayLocal());
  if (d) {
    const r = await pm.generate(pm.obsidianAdapter(app), "week", d.trim());
    new Notice(`Semaine : ${r.created.length} fichier(s) créé(s), ${r.skipped.length} déjà présent(s).`);
    await app.workspace.openLinkText(r.target, "", false);
  }
} catch (e) {
  new Notice(`Personal Management — erreur : ${e.message}`, 10000);
}
tR = "";
-%>