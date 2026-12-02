#!/bin/sh
# Lays out a folder a plain web host can serve: the page (head.html carries its doctype and charset; lang is added here), the pictures pressed for the web beside it (tools/press.py),
# the sounds if any, and word to the host (Netlify reads _headers) that a pressed picture may be kept by a browser for good.
set -e
cd "$(dirname "$0")/.."
out="${1:?usage: tools/site.sh <empty folder>}"
mkdir -p "$out"
sed '1s|^<!doctype html>$|<!doctype html>\n<html lang="en-GB">|' index.html > "$out/index.html"
python3 tools/press.py "$out"
# the script and stylesheet without their comments and spare spaces, for the site only
! command -v node >/dev/null 2>&1 || node tools/thin.js "$out"
[ ! -d sound ] || cp -r sound "$out/"
# A pressed picture's name changes whenever the picture does, so it never need be asked for twice. A sound keeps its name, and is kept a week.
cat > "$out/_headers" <<'H'
/p/*
  Cache-Control: public, max-age=31536000, immutable
/sound/*
  Cache-Control: public, max-age=604800
H
# The old netlify.app address sends every visitor, with the path they asked for, to the real one. Forced, so it applies even though a file of that name is here.
cat > "$out/_redirects" <<'R'
https://hatherley-combe.netlify.app/* https://regencytycoon.com/:splat 301!
http://hatherley-combe.netlify.app/* https://regencytycoon.com/:splat 301!
R
echo "site laid out in $out"
