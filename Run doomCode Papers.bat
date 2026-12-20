@echo off
cd /d "%~dp0"
start "doomCode Papers server" /min cmd /c "python -m http.server 8000"
timeout /t 2 /nobreak >nul
start "" http://localhost:8000
