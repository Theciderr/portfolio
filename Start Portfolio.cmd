@echo off
setlocal
cd /d "%~dp0"
title Tanish Yadav - Portfolio
node scripts\preview.mjs
if errorlevel 1 (
  echo Opening the offline portfolio instead.
  start "" "%~dp0dist\index.html"
)
