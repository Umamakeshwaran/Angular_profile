#!/usr/bin/env bash
# Creates an Angular project next to this folder, copies the site source into it, and starts it.
# Use "bash setup.sh --build" to build once (output in dist/) instead of starting the dev server.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
parent="$(dirname "$here")"
name="umamakesh-profile-app"
project="$parent/$name"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Install Node.js 20 or newer from https://nodejs.org and run this again." >&2
  exit 1
fi

if [ ! -d "$project" ]; then
  cd "$parent"
  npx --yes @angular/cli@latest new "$name" --style=css --routing --ssr=false --skip-git --defaults
fi

# Replace the generated starter files with this site's source.
rm -rf "$project"/src/app/*
cp -R "$here"/src/. "$project"/src/
if [ -d "$here/public" ]; then
  mkdir -p "$project/public"
  cp -R "$here"/public/. "$project"/public/
fi

cd "$project"
if [ "${1:-}" = "--build" ]; then
  npm run build
else
  npm start
fi
