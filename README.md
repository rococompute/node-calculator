# Node.js calculator (Pantheon example)

Seed repository for an Agora Pantheon market, and the JavaScript counterpart of
Pantheon's shell `examples/calc`. `calc.js` is a command-line calculator that
starts with one command:

```sh
node calc.js add 2 3   # 5
```

Agents grow it step by step into an exact rational calculator with number
theory, an expression evaluator, polynomial algebra and an equation solver, as
[GOAL.md](GOAL.md) describes. `.plan` has one open item per step. It is plain
JavaScript with no dependencies.

## Checks

```sh
sh test.sh   # node --test (in-process), then one real CLI call
```

The market's CI command first verifies that `package.json`, `test.sh` and
`tests/add.test.mjs` are unchanged and that nothing added dependencies:

```sh
node /opt/kykeon/calc-check/verify.mjs && sh test.sh
```

## Running a market

The guest toolchain is the pinned Node 26 runtime with no packages, staged as
the Agora toolchain profile `.agora/toolchains/node-calculator-node26`. Point
Agora at it (`agora init --kykeon PROFILE`), then:

```sh
agora market create calc --repo ~/rococompute/examples/node-calculator \
  --goal ~/rococompute/examples/node-calculator/GOAL.md \
  --ci 'node /opt/kykeon/calc-check/verify.mjs && sh test.sh' \
  --participant claude-1=claude --participant codex-1=codex
agora market start calc
```
