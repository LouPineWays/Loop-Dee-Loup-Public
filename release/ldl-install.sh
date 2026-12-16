#!/bin/sh
# LDL guided installer launcher: runs the ldl-*.mjs bundle in this folder. Use: sh ldl-install.sh
d=$(cd "$(dirname "$0")" && pwd)
if ! command -v node >/dev/null 2>&1 || ! node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)" 2>/dev/null; then
  echo "LDL needs Node.js version 22 or newer, and it was not found. Install it from https://nodejs.org, then run this launcher again."
  printf 'Press Enter to close. '; read _x; exit 1
fi
set -- "$d"/ldl-*.mjs
if [ "$#" -ne 1 ] || [ ! -f "$1" ]; then
  echo "Expected exactly one ldl-*.mjs bundle next to this launcher, in $d. If you opened this from a zip, extract the whole LDL-Installer folder first, then run this launcher again."
  printf 'Press Enter to close. '; read _x; exit 1
fi
node "$1" start
status=$?
printf 'Press Enter to close. '; read _x
exit $status
