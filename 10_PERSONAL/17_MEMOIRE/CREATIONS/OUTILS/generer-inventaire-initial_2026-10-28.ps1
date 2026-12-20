# generer-inventaire-initial_2026-10-28.ps1
# Produit _MEMOIRE\INVENTAIRE\inventaire-fichiers_2026-10-28.md a partir de
# _MEMOIRE\INVENTAIRE\inventaire-initial_2026-10-28.csv (etat de PERSONAL avant reorganisation).
# Colonnes du CSV : P (chemin relatif), T (F fichier / D dossier), S (taille), C (creation), M (modification).

param([string]$Root = 'C:\Ebrain_os\ebrain\10_PERSONAL')
$ErrorActionPreference = 'Stop'
$enc = New-Object System.Text.UTF8Encoding($false)
$rows = Import-Csv (Join-Path $Root '_MEMOIRE\INVENTAIRE\inventaire-initial_2026-10-28.csv')
function Fmt($s) { ([datetime]$s).ToString('yyyy-MM-dd HH:mm') }
function Size($n) {
  $n = [int64]$n
  if ($n -ge 1MB) { return ('{0:N1} Mo' -f ($n / 1MB)) }
  if ($n -ge 1KB) { return ('{0:N0} Ko' -f ($n / 1KB)) }
  return "$n o"
}

function Categorie($p) {
  $leaf = Split-Path $p -Leaf
  if ($p -like 'portfolio\04_code\*') { return 'Code du site (dépôt git)' }
  if ($p -like 'exhorte_github_profil\*') { return 'Profil GitHub (dépôt git)' }
  if ($p -like '*\ARCHIVE\*') { return 'Archive' }
  if ($p -like '*\DOCUMENTATION\Assets\*') { return 'Ressource (icônes des CV)' }
  if ($p -like '*\Campus-France\CV-Master-IA\*') { return 'CV (Master IA)' }
  if ($p -like '*\DOCUMENTATION\Modele\*') { return 'Modèle de CV' }
  if ($p -like '*\DOCUMENTATION\Sources\*') { return 'Source de CV' }
  if ($leaf -like 'Lettre_*') { return 'Lettre de motivation' }
  if ($leaf -like 'CV_*' -or $leaf -like 'cv-*' -or $leaf -like 'cv *') { return 'CV' }
  if ($p -like '*\ANALYSES\*') { return 'Analyse' }
  if ($p -like '*\SESSIONS\*') { return 'Session' }
  if ($p -like '*\DECISIONS\*') { return 'Décision' }
  if ($p -like '*\SUIVI\*' -or $leaf -eq 'Suivi-Opportunites.md') { return 'Suivi' }
  if ($p -like '*\CANDIDATURES\*') { return 'Candidature' }
  if ($p -like '*\RESEARCH\*') { return 'Recherche' }
  if ($p -like '*\_TEMPLATES\*') { return 'Modèle de note' }
  if ($p -like '*\LIVRABLES\*') { return 'Livrable (espace réservé)' }
  if ($p -like 'portfolio\07_releases\*') { return 'Version déployable' }
  if ($p -like 'portfolio\06_assets\*') { return 'Ressource (CV du site)' }
  if ($p -like 'portfolio\03_project_monitoring\*') { return 'Audit' }
  if ($leaf -in 'PROJECT.md','HANDOFF.md','TASKS.md','README.md') { return 'Pilotage du projet' }
  if ($p -like '*\DOCUMENTATION\*') { return 'Documentation' }
  return 'Autre'
}

function Decision($p, $isDir, $emptyDir) {
  if ($p -eq 'JOB\DOCUMENTATION\cv-stage') { return 'Mis en quarantaine (`_A-SUPPRIMER/`) : dossier vide, sans référence' }
  if ($p -like 'ABROAD\SESSIONS\2026-10-27 Claude Code*') { return 'Renommé en `2026-10-27_S01_structure-du-projet.md` (convention des sessions)' }
  if ($p -eq 'ABROAD\HANDOFF.md') { return 'Conservé ; lien vers la note de session corrigé' }
  if ($p -like 'portfolio\06_assets\cv\*perime.pdf') { return 'Conservé : sauvegarde citée dans `portfolio/HANDOFF.md` ; CV périmé, ne pas republier' }
  if ($p -like 'portfolio\04_code*' -or $p -like 'exhorte_github_profil*') { return 'Conservé, non touché (dépôt git)' }
  if ($p -like '*\ARCHIVE*') { return 'Conservé (archive : jamais supprimée)' }
  if ($isDir -and $emptyDir) { return 'Conservé : dossier de structure prévu par le projet, vide' }
  if ($p -like 'JOB\DOCUMENTATION\Service-Client\*') { return 'Conservé ; à jeter si ce type de poste n''est plus visé' }
  return 'Conservé en place'
}

$files = @($rows | Where-Object { $_.T -eq 'F' })
$dirs  = @($rows | Where-Object { $_.T -like 'D*' })
# dossiers vides : aucun element du CSV ne commence par "<dossier>\" (hors dossiers ignores)
$empty = @()
foreach ($d in ($dirs | Where-Object { $_.T -eq 'D' })) {
  $pre = $d.P + '\'
  $kids = @($rows | Where-Object { $_.P.StartsWith($pre) })
  if ($kids.Count -eq 0) { $empty += $d }
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('---')
[void]$sb.AppendLine('type: doc')
[void]$sb.AppendLine('title: "Inventaire des fichiers trouvés dans PERSONAL - 2026-10-28"')
[void]$sb.AppendLine('kind: "inventaire"')
[void]$sb.AppendLine('created: 2026-10-28')
[void]$sb.AppendLine('updated: 2026-10-28')
[void]$sb.AppendLine('origin: ai')
[void]$sb.AppendLine('agent: claude')
[void]$sb.AppendLine('verified: false')
[void]$sb.AppendLine('---')
[void]$sb.AppendLine('')
[void]$sb.AppendLine('# Inventaire des fichiers trouvés dans PERSONAL (28 octobre 2026)')
[void]$sb.AppendLine('')
[void]$sb.AppendLine("État **avant** la réorganisation : $($files.Count) fichiers et $($dirs.Count) dossiers (contenu de ``.git``, ``node_modules`` et ``.next`` non détaillé). Export brut : ``inventaire-initial_2026-10-28.csv``. Pour chaque fichier : catégorie, dates et décision prise. L'état actuel, avec les dates à jour, est dans les ``_HISTORIQUE.md``.")
[void]$sb.AppendLine('')
[void]$sb.AppendLine('## Fichiers par projet')
foreach ($proj in ($files | ForEach-Object { $_.P.Split('\')[0] } | Sort-Object -Unique)) {
  $pf = @($files | Where-Object { $_.P.StartsWith($proj + '\') } | Sort-Object P)
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine("### $proj ($($pf.Count) fichiers)")
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine('| Fichier | Catégorie | Taille | Créé | Modifié | Décision |')
  [void]$sb.AppendLine('|---|---|---|---|---|---|')
  foreach ($f in $pf) {
    $rel = $f.P.Substring($proj.Length + 1).Replace('|', '\|')
    [void]$sb.AppendLine("| ``$rel`` | $(Categorie $f.P) | $(Size $f.S) | $(Fmt $f.C) | $(Fmt $f.M) | $(Decision $f.P $false $false) |")
  }
}
[void]$sb.AppendLine('')
[void]$sb.AppendLine('## Dossiers vides trouvés')
[void]$sb.AppendLine('')
[void]$sb.AppendLine('| Dossier | Créé | Décision |')
[void]$sb.AppendLine('|---|---|---|')
foreach ($d in ($empty | Sort-Object P)) {
  [void]$sb.AppendLine("| ``$($d.P)`` | $(Fmt $d.C) | $(Decision $d.P $true $true) |")
}
[void]$sb.AppendLine('')
[IO.File]::WriteAllText((Join-Path $Root '_MEMOIRE\INVENTAIRE\inventaire-fichiers_2026-10-28.md'), $sb.ToString(), $enc)
"OK : $($files.Count) fichiers, $($dirs.Count) dossiers, $($empty.Count) dossiers vides"
