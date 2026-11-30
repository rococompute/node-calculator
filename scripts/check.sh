#!/bin/sh
# The evaluator's check: every test, then an HTTP smoke test of the server.
set -eu
node --test --test-isolation=none tests/*.test.mjs
node scripts/check.mjs
