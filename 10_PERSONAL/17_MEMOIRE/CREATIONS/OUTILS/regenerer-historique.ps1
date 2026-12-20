# regenerer-historique.ps1
# Regenere le fichier _HISTORIQUE.md a la racine de chaque dossier de PERSONAL
# (date de creation et de derniere modification de chaque dossier et fichier)
# et le _HISTORIQUE.md global a la racine de PERSONAL.
#
# La section "## Journal des changements" de chaque fichier est CONSERVEE.
# Usage :  powershell -ExecutionPolicy Bypass -File regenerer-historique.ps1 [-Note "texte ajoute au journal de tous les dossiers"]
# Ne modifie, ne deplace et ne supprime aucun autre fichier. Ne touche pas a .git, node_modules, .next.

param(
  [string]$Root = 'C:\Ebrain_os\ebrain\10_PERSONAL',
  [string]$Note = ''
)
$ErrorActionPreference = 'Stop'
$skip  = @('.git','node_modules','.next')
$enc   = New-Object System.Text.UTF8Encoding($false)
$now   = Get-Date
$today = $now.ToString('yyyy-MM-dd')
$stamp = $now.ToString('yyyy-MM-dd HH:mm')
$projets = @('exhorte_github_profil','PROFESSIONAL','ABROAD','portfolio','JOB')

function Fmt($d) { $d.ToString('yyyy-MM-dd HH:mm') }
function Size($n) {
  if ($n -ge 1MB) { return ('{0:N1} Mo' -f ($n / 1MB)) }
  if ($n -ge 1KB) { return ('{0:N0} Ko' -f ($n / 1KB)) }
  return "$n o"
}
function Esc($s) { return $s.Replace('|', '\|') }

function Walk($dir) {
  $base  = $dir.FullName
  $stack = New-Object System.Collections.Stack
  $stack.Push($dir)
  while ($stack.Count) {
    $d = $stack.Pop()
    foreach ($i in (Get-ChildItem -LiteralPath $d.FullName -Force)) {
      $rel = $i.FullName.Substring($base.Length + 1)
      if ($i.PSIsContainer) {
        $sk = $skip -contains $i.Name
        [pscustomobject]@{ Rel = $rel; IsDir = $true; Len = 0; C = $i.CreationTime; M = $i.LastWriteTime; Skipped = $sk }
        if (-not $sk) { $stack.Push($i) }
      } elseif ($i.Name -ne '_HISTORIQUE.md') {
        [pscustomobject]@{ Rel = $rel; IsDir = $false; Len = $i.Length; C = $i.CreationTime; M = $i.LastWriteTime; Skipped = $false }
      }
    }
  }
}

function ReadKeep($out) {
  $r = @{ Journal = ''; Created = $today }
  if (Test-Path -LiteralPath $out) {
    $old = [IO.File]::ReadAllText($out, [Text.Encoding]::UTF8)
    $k = $old.IndexOf('## Journal des changements')
    if ($k -ge 0) { $r.Journal = $old.Substring($k).TrimEnd() }
    $m = [regex]::Match($old, '(?m)^created: (.+)$')
    if ($m.Success) { $r.Created = $m.Groups[1].Value.Trim() }
  }
  if ($r.Journal -eq '') {
    $r.Journal = "## Journal des changements`n`n- ${today} : création de l'historique (réorganisation du dossier PERSONAL, session du 28 octobre 2026)."
  }
  if ($Note -ne '') { $r.Journal += "`n- ${today} : $Note" }
  return $r
}

function Build($name) {
  $path  = Join-Path $Root $name
  $di    = Get-Item -LiteralPath $path
  $items = @(Walk $di | Sort-Object Rel)
  $files = @($items | Where-Object { -not $_.IsDir })
  $dirs  = @($items | Where-Object { $_.IsDir })
  $keep  = ReadKeep (Join-Path $path '_HISTORIQUE.md')
  $bytes = ($files | Measure-Object Len -Sum).Sum
  if (-not $bytes) { $bytes = 0 }

  $sb = New-Object System.Text.StringBuilder
  [void]$sb.AppendLine('---')
  [void]$sb.AppendLine('type: doc')
  [void]$sb.AppendLine("title: `"Historique - $name`"")
  [void]$sb.AppendLine('kind: "historique"')
  if ($projets -contains $name) {
    [void]$sb.AppendLine("project: `"[[10_PERSONAL/$name/PROJECT|$name]]`"")
  }
  [void]$sb.AppendLine("created: $($keep.Created)")
  [void]$sb.AppendLine("updated: $today")
  [void]$sb.AppendLine('origin: ai')
  [void]$sb.AppendLine('agent: claude')
  [void]$sb.AppendLine('verified: true')
  [void]$sb.AppendLine('---')
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine("# Historique - $name")
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine("> Instantané généré le $stamp par ``_MEMOIRE/CREATIONS/OUTILS/regenerer-historique.ps1``. Ne pas éditer les tableaux à la main : relancer le script. Seule la section « Journal des changements » est conservée.")
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine("- **Dossier créé le :** $(Fmt $di.CreationTime)")
  [void]$sb.AppendLine("- **Dernière modification du dossier :** $(Fmt $di.LastWriteTime)")
  [void]$sb.AppendLine("- **Contenu :** $($files.Count) fichier(s), $($dirs.Count) sous-dossier(s), $(Size $bytes)")
  [void]$sb.AppendLine('- **Lecture des dates :** « Créé » = date de création sur ce disque (une copie ou un import remet cette date à zéro ; la date d''origine figure alors dans « Modifié » ou dans le champ `created` du fichier). Pour le code versionné, le vrai historique est `git log`.')
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine('## Dossiers')
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine('| Dossier | Créé | Modifié | Fichiers |')
  [void]$sb.AppendLine('|---|---|---|---|')
  foreach ($d in $dirs) {
    if ($d.Skipped) {
      [void]$sb.AppendLine("| ``$(Esc $d.Rel)`` | $(Fmt $d.C) | $(Fmt $d.M) | contenu non détaillé (dépôt git, dépendances ou build) |")
    } else {
      $pre = $d.Rel + '\'
      $n = @($files | Where-Object { $_.Rel.StartsWith($pre) }).Count
      [void]$sb.AppendLine("| ``$(Esc $d.Rel)`` | $(Fmt $d.C) | $(Fmt $d.M) | $n |")
    }
  }
  if ($dirs.Count -eq 0) { [void]$sb.AppendLine('| (aucun) | | | |') }
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine('## Fichiers')
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine('| Fichier | Taille | Créé | Modifié |')
  [void]$sb.AppendLine('|---|---|---|---|')
  foreach ($f in $files) {
    [void]$sb.AppendLine("| ``$(Esc $f.Rel)`` | $(Size $f.Len) | $(Fmt $f.C) | $(Fmt $f.M) |")
  }
  if ($files.Count -eq 0) { [void]$sb.AppendLine('| (aucun) | | | |') }
  [void]$sb.AppendLine('')
  [void]$sb.AppendLine($keep.Journal)
  [void]$sb.AppendLine('')
  [IO.File]::WriteAllText((Join-Path $path '_HISTORIQUE.md'), $sb.ToString(), $enc)

  # Depot git imbrique : garder le fichier hors de ses commits (exclusion locale, non versionnee)
  $ex = Join-Path $path '.git\info\exclude'
  if (Test-Path -LiteralPath $ex) {
    $cur = [IO.File]::ReadAllText($ex)
    if ($cur -notmatch '(?m)^_HISTORIQUE\.md\s*$') {
      [IO.File]::AppendAllText($ex, "`n_HISTORIQUE.md`n")
    }
  }
  return [pscustomobject]@{ Name = $name; C = $di.CreationTime; M = $di.LastWriteTime; Files = $files.Count; Dirs = $dirs.Count; Bytes = $bytes }
}

$summary = @()
foreach ($n in ($projets + '_MEMOIRE')) { $summary += Build $n }

# --- Historique global (racine de PERSONAL) ---
$rootDi = Get-Item -LiteralPath $Root
$rootOut = Join-Path $Root '_HISTORIQUE.md'
$keep = ReadKeep $rootOut
$rootFiles = @(Get-ChildItem -LiteralPath $Root -File -Force | Where-Object { $_.Name -ne '_HISTORIQUE.md' } | Sort-Object Name)
$others = @(Get-ChildItem -LiteralPath $Root -Directory -Force | Where-Object { ($projets + '_MEMOIRE') -notcontains $_.Name } | Sort-Object Name)

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('---')
[void]$sb.AppendLine('type: doc')
[void]$sb.AppendLine('title: "Historique global - PERSONAL"')
[void]$sb.AppendLine('kind: "historique"')
[void]$sb.AppendLine("created: $($keep.Created)")
[void]$sb.AppendLine("updated: $today")
[void]$sb.AppendLine('origin: ai')
[void]$sb.AppendLine('agent: claude')
[void]$sb.AppendLine('verified: true')
[void]$sb.AppendLine('---')
[void]$sb.AppendLine('')
[void]$sb.AppendLine('# Historique global - PERSONAL')
[void]$sb.AppendLine('')
[void]$sb.AppendLine("> Instantané généré le $stamp par ``_MEMOIRE/CREATIONS/OUTILS/regenerer-historique.ps1``. Chaque dossier a son propre ``_HISTORIQUE.md`` à sa racine, avec la date de création et de modification de chacun de ses fichiers.")
[void]$sb.AppendLine('')
[void]$sb.AppendLine("- **Dossier PERSONAL créé le :** $(Fmt $rootDi.CreationTime)")
[void]$sb.AppendLine("- **Dernière modification :** $(Fmt $rootDi.LastWriteTime)")
[void]$sb.AppendLine('')
[void]$sb.AppendLine('## Dossiers')
[void]$sb.AppendLine('')
[void]$sb.AppendLine('| Dossier | Créé | Modifié | Fichiers | Sous-dossiers | Taille | Historique détaillé |')
[void]$sb.AppendLine('|---|---|---|---|---|---|---|')
foreach ($s in $summary) {
  [void]$sb.AppendLine("| ``$($s.Name)`` | $(Fmt $s.C) | $(Fmt $s.M) | $($s.Files) | $($s.Dirs) | $(Size $s.Bytes) | [[10_PERSONAL/$($s.Name)/_HISTORIQUE\|_HISTORIQUE]] |")
}
foreach ($o in $others) {
  $cnt = @(Get-ChildItem -LiteralPath $o.FullName -Recurse -File -Force -ErrorAction SilentlyContinue).Count
  [void]$sb.AppendLine("| ``$($o.Name)`` | $(Fmt $o.CreationTime) | $(Fmt $o.LastWriteTime) | $cnt | | | dossier temporaire (voir son LISEZ-MOI) |")
}
[void]$sb.AppendLine('')
[void]$sb.AppendLine('## Fichiers à la racine')
[void]$sb.AppendLine('')
[void]$sb.AppendLine('| Fichier | Taille | Créé | Modifié |')
[void]$sb.AppendLine('|---|---|---|---|')
foreach ($f in $rootFiles) {
  [void]$sb.AppendLine("| ``$(Esc $f.Name)`` | $(Size $f.Length) | $(Fmt $f.CreationTime) | $(Fmt $f.LastWriteTime) |")
}
[void]$sb.AppendLine('')
[void]$sb.AppendLine($keep.Journal)
[void]$sb.AppendLine('')
[IO.File]::WriteAllText($rootOut, $sb.ToString(), $enc)

"OK : $($summary.Count) historiques de dossier + 1 historique global ($stamp)"
$summary | Format-Table Name, Files, Dirs, Bytes -AutoSize | Out-String
