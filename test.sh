#!/bin/sh
# Runs every tests/*.test.mjs, then the CLI once for real. CI runs this file.
set -eu
node --test --test-isolation=none tests/*.test.mjs
test "$(node calc.js add 2 3)" = "5"
echo "ok: node calc.js add 2 3"
