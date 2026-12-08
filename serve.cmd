@echo off
REM One-time (and update-time) local server so Chrome can install the PWA.
REM Leave this window open, then browse to http://localhost:8080/ in Chrome.
cd /d "%~dp0"
echo Serving Markdown Viewer at http://localhost:8080/
echo Open that URL in Chrome, then install. Close this window when done.
py -m http.server 8080
