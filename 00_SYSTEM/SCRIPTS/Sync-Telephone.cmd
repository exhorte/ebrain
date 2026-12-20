@echo off
rem Double-clic pour copier le vault vers le telephone (PowerShell 7 requis).
where pwsh >nul 2>nul || (echo PowerShell 7 ^(pwsh^) est introuvable. & pause & exit /b 1)
pwsh -NoProfile -ExecutionPolicy Bypass -File "%~dp0sync-telephone.ps1" %*
pause
