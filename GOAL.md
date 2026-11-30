# Build a Node.js calculator

Deliver a complete, usable calculator in this repository using plain modern
JavaScript (ES modules) on the pinned Node.js runtime. It consists of a shared
evaluation library, a small HTTP server with a JSON API, a browser interface
served by that server, and a command-line tool. There are no dependencies,
build steps, accounts or external services.

## Required behavior

1. **Evaluator** (`src/calculator.js`). Export `evaluate(expression)`, which
   returns a number, and `format(value)`, which returns display text.
   - Support decimal numbers (`3`, `2.5`, `.5`), `+ - * / %`, `^`
     (exponentiation, right-associative), parentheses, unary `+`/`-` and
     arbitrary whitespace.
   - Use conventional precedence: `^` binds tighter than unary minus, so
     `-2^2` is `-4` and `2^3^2` is `512`. Multiplication, division and modulo
     bind tighter than addition and subtraction.
   - Parse the input yourself. Do not use `eval`, `Function`, `vm` or any other
     way of executing the input as code.
   - Throw a `CalculatorError` (exported) with a clear message and the
     zero-based character position of the problem for empty input, unknown
     characters, malformed numbers, missing operands, unbalanced parentheses,
     division or modulo by zero, and non-finite results.
   - `format` rounds away binary floating-point noise (`0.1 + 0.2` displays
     `0.3`), never displays `-0`, and uses plain notation for ordinary
     magnitudes.

2. **Server** (`server.js`). Keep exporting `createServer()`, which returns an
   unstarted `node:http` server; `node server.js` listens on `127.0.0.1` at
   `$PORT` (default 3000).
   - `GET /api/evaluate?expr=...` responds `200` with JSON
     `{"expression", "result", "display"}`, or `400` with
     `{"error", "position"}`.
   - Keep `GET /health` and serve the browser interface at `/`.
   - Reject other methods and unknown paths with proper status codes, and never
     serve files outside the application's public assets.

3. **Browser interface** (`public/`, served at `/`).
   - Provide a display, buttons for digits, the decimal point, the operators and
     parentheses, plus clear, backspace and equals.
   - Make the keyboard work: digits, operators, Enter for equals, Backspace and
     Escape.
   - Show errors inline without losing the expression. Keep a history of recent
     calculations that the user can click to reuse.
   - Use the same evaluation logic as the server: import `src/calculator.js` in
     the browser or call the API, without a second copy of the parser.
   - Make it comfortable on desktop and narrow screens, with labelled buttons,
     visible focus and a polite live region for results.

4. **Command line** (`bin/calc.js`). `node bin/calc.js "2 * (3 + 4)"` prints
   `14`. An invalid expression prints the error to stderr and exits with status
   1. Export a testable `main(argv, io)` so tests need not spawn processes.

5. **Tests** (new files in `tests/`, run by `node --test`).
   - Cover precedence, associativity, unary operators, parentheses, decimals,
     formatting, and every error class with its position.
   - Exercise the API through an in-process server on an ephemeral port: a
     success, a `400` error, `/health`, an unknown path and a wrong method.
   - Exercise the CLI through `main`.
   - Test the application's behavior, not only Node.js itself.

6. **Docs and checks.** Document how to run the server, use the interface and
   use the CLI in `README.md`. `sh scripts/check.sh` must pass. Do not claim
   browser interaction was tested if it was not actually tested.

## Environment and contribution rules

The initial server only serves a placeholder page; it is not a calculator. Work
in useful increments, keep existing checks passing and add tests in new files.
Preserve `package.json`, `scripts/` and `tests/scaffold.test.mjs`: the
evaluator verifies those files before running the checks. Do not add
dependencies or a `node_modules` directory, and do not replace checks with
success messages.

The guest has Node.js 26 and npm with no installed packages. Run checks directly
with `node --test --test-isolation=none tests/*.test.mjs` or
`sh scripts/check.sh`, which also starts the server in-process and requests its
pages over HTTP. Prefer in-process tests to spawning child processes. No
dependency install, internet access or host shell is available or needed.

The work is complete only when a person can use the calculator in a browser and
on the command line as described, the API behaves as specified, and the
application's tests and checks pass. A passing scaffold check alone does not
complete this goal.
