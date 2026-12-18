#!/usr/bin/env bash
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Установите Node.js с https://nodejs.org"; exit 1; }
[ -d node_modules ] || npm install
(sleep 6; (open http://localhost:3000 || xdg-open http://localhost:3000) >/dev/null 2>&1) &
npm run dev
