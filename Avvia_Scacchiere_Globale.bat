@echo off
chcp 65001 >nul
title SCACCHIERE GLOBALE - Atlante Geopolitico (1936-1973)
cd /d "%~dp0"

echo ========================================================
echo   SCACCHIERE GLOBALE - Atlante Geopolitico (1936-1973)
echo ========================================================
echo.

rem Assicura che Node.js sia nel PATH
if exist "C:\Program Files\nodejs" set "PATH=C:\Program Files\nodejs;%PATH%"
if exist "%LOCALAPPDATA%\Programs\node" set "PATH=%LOCALAPPDATA%\Programs\node;%PATH%"
if exist "%APPDATA%\npm" set "PATH=%APPDATA%\npm;%PATH%"

where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRORE] Node.js non e' stato trovato sul sistema!
    echo Installa Node.js da https://nodejs.org prima di avviare l'applicazione.
    echo.
    pause
    exit /b 1
)

rem 1. Rilevamento automatico intelligente delle modifiche nei sorgenti (src, public, index.html, vite.config.ts)
set NEED_BUILD=0
if "%1"=="--build" set NEED_BUILD=1
if "%1"=="--rebuild" set NEED_BUILD=1
if not exist "dist\index.html" set NEED_BUILD=1

if "%NEED_BUILD%"=="0" (
    if exist "%~dp0scripts\checkNeedsBuild.ps1" (
        powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\checkNeedsBuild.ps1" >nul 2>&1
        if errorlevel 1 set NEED_BUILD=1
    )
)

if "%NEED_BUILD%"=="0" goto :skip_build

echo [RILEVAMENTO] Nuove modifiche rilevate nei file sorgente o prima compilazione necessaria.
echo [INFO] Arresto di eventuali server attivi sulla porta 3000...
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }"

echo [INFO] Compilazione in corso con Vite...
set "NODE_OPTIONS=--max-old-space-size=4096"
call node node_modules\vite\bin\vite.js build
if errorlevel 1 (
    echo.
    echo [ERRORE] La compilazione e' fallita!
    pause
    exit /b 1
)
echo [OK] Compilazione completata con successo!
echo.

:skip_build
rem 2. Verifica se il server e' gia' attivo su http://localhost:3000/ (test IPv4/IPv6 immediato)
powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $r = Invoke-WebRequest -Uri 'http://127.0.0.1:3000/' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }"
if %errorlevel% equ 0 (
    echo [OK] Il server e' gia' attivo su http://localhost:3000
    echo [INFO] Apertura dell'applicazione nel browser predefinito...
    start "" "http://localhost:3000"
    timeout /t 2 /nobreak >nul
    exit /b 0
)

rem Ripulisce eventuali listener orfani sulla porta 3000 prima del riavvio
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }"

rem 3. Avvio del server su porta 3000
echo [INFO] Avvio del server desktop su porta 3000...
start "SCACCHIERE GLOBALE - Server" /MIN /D "%~dp0" node server.cjs

echo [INFO] In attesa che il server sia pronto...
powershell -NoProfile -ExecutionPolicy Bypass -Command "for ($i=0; $i -lt 40; $i++) { try { $r = Invoke-WebRequest -Uri 'http://127.0.0.1:3000/' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } } catch {}; Start-Sleep -Milliseconds 250 }; exit 1"
if %errorlevel% neq 0 (
    echo [ERRORE] Il server non ha risposto su http://localhost:3000 entro il timeout previsto.
    pause
    exit /b 1
)

:server_ready
echo [OK] Server pronto!
echo [INFO] Apertura dell'applicazione nel browser...
start "" "http://localhost:3000"
echo.
echo ========================================================
echo   Applicazione avviata: http://localhost:3000
echo ========================================================
echo   La finestra del server e' attiva in background.
echo   Puoi chiudere questa finestra.
echo ========================================================
timeout /t 3 /nobreak >nul
exit /b 0
