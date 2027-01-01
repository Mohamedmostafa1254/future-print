@echo off
title Future Print for Solution — 4D Platform & AI Chatbot
cd /d "%~dp0"
echo Starting Future Print 4D Platform on http://localhost:3400 ...
start "" http://localhost:3400
node server.js
pause
