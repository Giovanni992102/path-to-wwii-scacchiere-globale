@echo off
chcp 65001 >nul
title Arresta Server - Scacchiere Globale
cd /d "%~dp0"

echo [INFO] Arresto del server Scacchiere Globale sulla porta 3000...
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue; Write-Output ('[OK] Processo PID ' + $_.OwningProcess + ' terminato.') }"
echo [OK] Server arrestato con successo.
timeout /t 2 /nobreak >nul
exit /b 0
