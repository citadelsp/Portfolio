#!/usr/bin/env bash
# Run this script in your normal Terminal (outside Cursor) if `git init` fails in the IDE sandbox.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

REPO_SLUG="${1:-portfolio}"

if [[ ! -d .git ]]; then
  git init
  git branch -M main
fi

git add -A
if git diff --cached --quiet; then
  echo "Nothing new to commit."
else
  git commit -m "Initial commit: WebOS infrastructure portfolio + classic site"
fi

echo ""
echo "=== GitHub: create the empty repo ==="
echo "1. Open https://github.com/new"
echo "2. Repository name: ${REPO_SLUG} (or any name you prefer)"
echo "3. Keep it Empty: no README, no .gitignore, no license (you already have files here)."
echo ""
echo "=== Then connect and push (replace YOUR_USER and repo name if different) ==="
echo "cd \"$ROOT\""
echo "git remote add origin https://github.com/YOUR_USER/${REPO_SLUG}.git"
echo "# SSH instead:"
echo "# git remote add origin git@github.com:YOUR_USER/${REPO_SLUG}.git"
echo "git push -u origin main"
echo ""
