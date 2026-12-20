<#
  sync-telephone.ps1 — Copie le second cerveau (vault ebrain) vers le téléphone (MTP).

  Sens unique : PC -> téléphone. Rien n'est supprimé sur le téléphone.
  Incrémental : seuls les fichiers absents, de taille différente ou plus récents
  sur le PC sont envoyés. Quand un fichier existe déjà sur le téléphone, son
  ancienne version est déplacée dans %USERPROFILE%\ebrain_telephone_sauvegardes\<date>
  avant la copie (MTP ne sait pas écraser).

  Exclus :
    - les dossiers listés dans $Exclusions (projets lourds, privé, .obsidian, temporaires)
    - les dossiers .git, node_modules, .venv... où qu'ils soient
    - tout dossier qui pèse plus de $SeuilMo (détecté automatiquement à chaque lancement)

  Usage :
    .\sync-telephone.ps1              # synchro réelle
    .\sync-telephone.ps1 -Simulation  # montre ce qui serait copié, sans toucher au téléphone
#>
param(
  [switch]$Simulation,
  [int]$SeuilMo = 250,
  [string]$Appareil = '*A06*',
  [string]$Stockage = 'Internal storage',
  [string]$DossierTelephone = 'ebrain'
)

$ErrorActionPreference = 'Stop'
$Vault = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent   # ...\ebrain
$Stage = Join-Path $env:TEMP 'ebrain_phone_stage'

# Chemins relatifs au vault, toujours exclus
# Mis à jour le 2026-12-20 (audit complet du vault, voir 00_SYSTEM/HANDOFF.md) : la structure
# a changé depuis l'écriture initiale de ce script ('20_PROJECTS\ACTIVE' n'existe plus).
$Exclusions = @(
  '.obsidian',   # Obsidian mobile gère sa propre configuration
  '.claude','.tmp.driveupload', '.tmp.drivedownload', '.trash',
  '10_PERSONAL\\16_LIFE_PRIVATE',
  '20_PROJECTS\PROJECTv1',                               # code du projet actif
  '30_INCOME_SOURCE\EXPONENTVALUE\PROJECTS',             # code des projets ExponentValue (PROJECTv1, EXPONENTVALUE_FINANCIAL, exponentvalue-web)
  '30_INCOME_SOURCE\TRADING_OS',                         # code de la plateforme, dépôt GitHub propre (exhorte/trading_os)
  '30_INCOME_SOURCE\trading-operating-system'            # code (ancien projet), contient lui-même du code + sa plateforme
)
# Noms de dossiers exclus partout (code applicatif, jamais le vault) : '04_code' est la
# convention (voir .gitignore à la racine du vault) utilisée par les projets sous 30_INCOME_SOURCE/<ENTREPRISE>/
$NomsExclus = @('.git', 'node_modules', '.venv', 'venv', '__pycache__', '.next', '04_code')

function Write-Etape($m) { Write-Host "`n== $m" -ForegroundColor Cyan }

# --- 1. Trouver le téléphone ---------------------------------------------------
Write-Etape 'Recherche du téléphone'
$sh  = New-Object -ComObject Shell.Application
$dev = $sh.Namespace(17).Items() | Where-Object { $_.Name -like $Appareil } | Select-Object -First 1
if (-not $dev) { throw "Téléphone '$Appareil' introuvable. Branche-le en USB et choisis 'Transfert de fichiers'." }
$st = $dev.GetFolder.Items() | Where-Object { $_.Name -eq $Stockage }
if (-not $st) { throw "Stockage '$Stockage' introuvable : déverrouille le téléphone et réessaie." }
$cible = $st.GetFolder.Items() | Where-Object { $_.Name -eq $DossierTelephone }
if (-not $cible) {
  if ($Simulation) { Write-Host "Le dossier '$DossierTelephone' serait créé sur le téléphone." }
  else { $st.GetFolder.NewFolder($DossierTelephone); Start-Sleep 2
         $cible = $st.GetFolder.Items() | Where-Object { $_.Name -eq $DossierTelephone } }
}
Write-Host "OK : $($dev.Name)\$Stockage\$DossierTelephone"

# --- 2. Calculer les exclusions -------------------------------------------------
Write-Etape "Analyse du vault (seuil $SeuilMo Mo)"
$xd = @($Exclusions | ForEach-Object { Join-Path $Vault $_ }) + $NomsExclus
$exclusFull = @($Exclusions | ForEach-Object { (Join-Path $Vault $_).TrimEnd('\') + '\' })

# Taille de chaque dossier (hors exclusions), calculée en une passe
$tailles = @{}
Get-ChildItem $Vault -Recurse -Force -File -ErrorAction SilentlyContinue | ForEach-Object {
  $f = $_.FullName
  foreach ($e in $exclusFull) { if ($f.StartsWith($e, 'OrdinalIgnoreCase')) { return } }
  foreach ($n in $NomsExclus) { if ($f -like "*\$n\*") { return } }
  $d = $_.DirectoryName
  while ($d.Length -gt $Vault.Length) { $tailles[$d] += $_.Length; $d = Split-Path $d -Parent }
}
# Exclure le plus petit dossier possible : on retire d'abord les dossiers trop lourds
# les plus profonds, on déduit leur poids des parents, et on recommence.
$seuil = $SeuilMo * 1MB
$lourdsExclus = @()
while ($true) {
  $lourds = @($tailles.Keys | Where-Object { $tailles[$_] -gt $seuil })
  if (-not $lourds) { break }
  $l = $lourds | Sort-Object { ($_ -split '\\').Count } -Descending | Select-Object -First 1
  $poids = $tailles[$l]
  Write-Host ("  trop lourd, exclu : {0} ({1:N0} Mo)" -f $l.Substring($Vault.Length + 1), ($poids / 1MB))
  $lourdsExclus += $l
  foreach ($k in @($tailles.Keys)) { if ($k -eq $l -or $k.StartsWith($l + '\', 'OrdinalIgnoreCase')) { $tailles.Remove($k) } }
  $p = Split-Path $l -Parent
  while ($p.Length -gt $Vault.Length) { $tailles[$p] -= $poids; $p = Split-Path $p -Parent }
}
$xd += $lourdsExclus

# --- 3. Copie filtrée sur le PC --------------------------------------------------
Write-Etape 'Préparation de la copie filtrée'
if (Test-Path $Stage) { Remove-Item $Stage -Recurse -Force }   # copie temporaire, refaite à chaque lancement
robocopy $Vault $Stage /MIR /XD $xd /XF workspace.json workspace-mobile.json /R:1 /W:1 /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy a échoué (code $LASTEXITCODE)" }
$fichiers = Get-ChildItem $Stage -Recurse -Force -File
Write-Host ("{0} fichiers, {1:N1} Mo à copier" -f $fichiers.Count, (($fichiers | Measure-Object Length -Sum).Sum / 1MB))

if ($Simulation) {
  Write-Etape 'Simulation : rien n''a été copié sur le téléphone'
  Get-ChildItem $Stage -Force | ForEach-Object { Write-Host "  $($_.Name)" }
  exit 0
}

# --- 4. Copie vers le téléphone --------------------------------------------------
Write-Etape 'Copie vers le téléphone (ne débranche pas)'
# Copie dossier par dossier et fichier par fichier : seuls les fichiers absents,
# de taille différente ou plus récents sur le PC sont envoyés.
# (Copier un dossier entier sur un dossier qui existe déjà en MTP oublie des fichiers.)
$Flags = 4 + 16 + 512 + 1024   # sans progression, oui à tout, sans confirmation, sans fenêtre d'erreur
$Sauvegarde = Join-Path $env:USERPROFILE ("ebrain_telephone_sauvegardes\" + (Get-Date -Format 'yyyy-MM-dd_HHmm'))
$script:copies = 0; $script:manquants = @()

function Join-Rel([string]$a, [string]$b) { if ($a) { "$a\$b" } else { $b } }
function Get-Enfants($mtp) {
  $h = @{}; foreach ($i in $mtp.Items()) { $h[$i.Name] = $i }; $h
}
function Test-AJour($local, $distant) {
  if (-not $distant) { return $false }
  $taille = $distant.ExtendedProperty('System.Size')
  if ($taille -ne $null -and [int64]$taille -ne $local.Length) { return $false }
  $date = $distant.ExtendedProperty('System.DateModified')
  if ($date -and $local.LastWriteTime -gt ([datetime]$date).AddSeconds(2)) { return $false }
  return $true
}
function Sync-Dossier([string]$local, $mtp, [string]$rel) {
  $enfants = Get-Enfants $mtp
  $aCopier = @()
  foreach ($f in Get-ChildItem -LiteralPath $local -Force -File) {
    if (-not (Test-AJour $f $enfants[$f.Name])) { $aCopier += $f }
  }
  # MTP n'écrase pas un fichier existant : on déplace d'abord l'ancienne version
  # du téléphone vers la sauvegarde sur le PC (rien n'est supprimé).
  $anciens = @($aCopier | Where-Object { $enfants[$_.Name] })
  if ($anciens) {
    $dossierSauv = Join-Path $Sauvegarde $rel
    New-Item -ItemType Directory -Force $dossierSauv | Out-Null
    $sauvShell = $sh.Namespace($dossierSauv)
    foreach ($f in $anciens) { $sauvShell.MoveHere($enfants[$f.Name], $Flags) }
    $t0 = Get-Date
    do { Start-Sleep -Milliseconds 700; $enfants = Get-Enfants $mtp }
    while (($anciens | Where-Object { $enfants[$_.Name] }) -and ((Get-Date) - $t0).TotalSeconds -lt (20 + 2 * $anciens.Count))
  }
  foreach ($f in $aCopier) { $mtp.CopyHere($f.FullName, $Flags) }
  if ($aCopier) {
    $t0 = Get-Date
    do {
      Start-Sleep -Milliseconds 700
      $enfants = Get-Enfants $mtp
      $reste = @($aCopier | Where-Object { -not $enfants[$_.Name] -or
                 ([int64]$enfants[$_.Name].ExtendedProperty('System.Size')) -ne $_.Length })
    } while ($reste -and ((Get-Date) - $t0).TotalSeconds -lt (30 + 2 * $aCopier.Count))
    $script:copies += $aCopier.Count - $reste.Count
    foreach ($r in $reste) { $script:manquants += (Join-Rel $rel $r.Name) }
    Write-Host ("  {0,4} fichier(s)  {1}" -f $aCopier.Count, $(if ($rel) { $rel } else { '(racine)' }))
  }
  foreach ($d in Get-ChildItem -LiteralPath $local -Force -Directory) {
    $sous = $enfants[$d.Name]
    if (-not $sous) {
      $mtp.NewFolder($d.Name)
      $t0 = Get-Date
      do { Start-Sleep -Milliseconds 500; $sous = (Get-Enfants $mtp)[$d.Name] } while (-not $sous -and ((Get-Date) - $t0).TotalSeconds -lt 15)
    }
    if (-not $sous) { $script:manquants += (Join-Rel $rel $d.Name) + '\ (dossier non créé)'; continue }
    Sync-Dossier $d.FullName $sous.GetFolder (Join-Rel $rel $d.Name)
  }
}

Sync-Dossier $Stage $cible.GetFolder ''

Write-Host "`n$script:copies fichier(s) copié(s) ou mis à jour."
if ($script:manquants) {
  Write-Host "Non copiés ($($script:manquants.Count)) :" -ForegroundColor Red
  $script:manquants | ForEach-Object { Write-Host "  $_" -ForegroundColor Red }
  Write-Etape 'Terminé avec des manques : relance le script.'
  exit 1
}
Write-Etape 'Synchro terminée, tout est à jour.'
exit 0
