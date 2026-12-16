@echo off
setlocal
rem LDL guided installer launcher: runs the ldl-*.mjs bundle in this folder.
chcp 65001 >nul 2>nul
where node >nul 2>nul
if errorlevel 1 goto nonode
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)"
if errorlevel 1 goto nonode
set "COUNT=0"
set "BUNDLE="
for %%F in ("%~dp0ldl-*.mjs") do call :count "%%~fF"
if not "%COUNT%"=="1" goto nobundle
node "%BUNDLE%" start
set "RC=%errorlevel%"
pause
exit /b %RC%
:count
set /a COUNT+=1
set "BUNDLE=%~1"
goto :eof
:nonode
echo LDL needs Node.js version 22 or newer, and it was not found. Install it from https://nodejs.org, then run this launcher again.
pause
exit /b 1
:nobundle
echo Expected exactly one ldl-*.mjs bundle next to this launcher, in %~dp0
echo If you opened this from a zip, extract the whole LDL-Installer folder from the zip first (right-click the zip, Extract All), then double-click ldl-install.bat inside the extracted folder.
pause
exit /b 1
