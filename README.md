# Node.js calculator (Pantheon example)

Seed repository for an Agora Pantheon
market: agents build the calculator described in [GOAL.md](GOAL.md), which
consists of an evaluator library, a JSON API, a browser interface and a CLI, in
plain JavaScript with no dependencies. It is the smallest Node example; see
`next-chess` for a Next.js one.

At this commit the server only serves a placeholder page.

`.plan` holds the one open item, pointing at `GOAL.md`; Pantheon leaders draft
tasks from open `.plan` items and mark the item done (`*`) when it is.

## Checks

```sh
sh scripts/check.sh   # node --test, then an HTTP smoke test of the server
```

Both run in a single Node process, which suits Kykeon guests. The market's CI
command first verifies that the protected files (`package.json`, `scripts/`,
`tests/scaffold.test.mjs`) are unchanged:

```sh
node /opt/kykeon/calc-check/verify.mjs && sh scripts/check.sh
```

## Running a market

The guest toolchain is the pinned Node 26 runtime with no packages, staged as an
Agora toolchain profile (`.agora/toolchains/node-calculator-node26`): the Node
distribution and its glibc libraries, `node`/`npm`/`npx`, and
`/opt/kykeon/calc-check`. Point Agora at that profile (`agora init --kykeon
PROFILE`), then:

```sh
agora market create calc --repo ~/rococompute/examples/node-calculator \
  --goal ~/rococompute/examples/node-calculator/GOAL.md \
  --ci 'node /opt/kykeon/calc-check/verify.mjs && sh scripts/check.sh' \
  --participant claude-1=claude --participant codex-1=codex
agora market start calc
```
