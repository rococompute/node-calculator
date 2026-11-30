# Grow a command-line calculator into an exact algebra tool

`calc.js` is a small command-line calculator in plain JavaScript (ES modules,
Node.js 26, no dependencies): `node calc.js add 2 3` prints `5`. Extend it in
the steps below, one task per step and in order, since later steps build on
earlier ones. Each `.plan` line is one step.

## Conventions for every command

- **Calling it.** `node calc.js <command> <args...>`. `run(args)` in `calc.js`
  returns `{code, stdout, stderr}` without printing, and tests call it in-process.
- **Results.** A result is printed on one line, followed by a newline, with
  exit status 0.
- **Errors.**
  - Invalid input (a malformed number or expression, a wrong number of
    arguments, division by zero, a domain error) prints one line starting
    `error: ` to stderr and exits 1.
  - An unknown command prints a usage line listing the available commands to
    stderr and exits 2.
- **Exact numbers.** From step 1 on, every number is an exact rational held as
  `BigInt` numerator and denominator in lowest terms; never use floating point
  for results.
  - Input numbers may be integers (`-12`), decimals (`0.1`, `.5`) or fractions
    (`3/4`). A decimal is exact: `0.1` is 1/10.
  - Output is an integer (`5`, `-2`) or a fraction in lowest terms with the
    sign on the numerator (`-7/2`), never a decimal and never `-0`.
- **Polynomials.** These are in the single variable `x`. Print them in
  descending powers, joined by ` + ` or ` - `:
  - write a term as `c*x^n`, or `c*x` when n is 1;
  - omit a coefficient of 1 (print `-x` for -1), and print rational
    coefficients as fractions (`1/2*x^2`);
  - drop zero terms, and print `0` for the zero polynomial.
  - Example: `x^3 - 1/2*x + 4`.

## Steps

1. **Exact arithmetic.** Make `add` exact under the conventions above
   (`add 0.1 0.2` prints `3/10`, `add 1/3 1/6` prints `1/2`), and add `sub`,
   `mul` and `div`, each taking two numbers. Division by zero is an error.
   Add tests in `tests/arithmetic.test.mjs`.
2. **Number theory.**
   - `pow a n` takes an integer n, which may be negative (`pow 2/3 -2` prints
     `9/4`); `pow 0 -1` is an error.
   - `mod a b` takes integers and gives a result with the sign of b.
   - `gcd a b` and `lcm a b` take integers.
   - `fact n` takes 0 ≤ n ≤ 1000.
   - `factor n` takes n ≥ 2 and prints prime powers in ascending order, such
     as `360` giving `2^3 * 3^2 * 5`.

   Invalid operands are errors. Add tests in `tests/number-theory.test.mjs`.
3. **Expressions.** `eval "<expression>"` evaluates numbers, `+ - * / ^`,
   parentheses and unary minus with exact rationals.
   - `^` takes an integer exponent and is right-associative, and binds tighter
     than unary minus: `-2^2` is `-4` and `2^3^2` is `512`.
   - Parse the input yourself. Do not use `eval`, `Function`, `vm` or anything
     else that runs input as code.
   - An error message names the zero-based character position of the problem.

   Add tests in `tests/eval.test.mjs`.
4. **Polynomials.**
   - `expand "<expression in x>"` prints the canonical polynomial. The
     expression uses the step 3 grammar plus `x`, and `^` takes non-negative
     integer exponents: `expand "(x+1)^3 - x"` prints `x^3 + 3*x^2 + 2*x + 1`.
   - `derive "<expression in x>"` prints the derivative.
   - `at "<expression in x>" <number>` evaluates it exactly at that value.

   A non-polynomial expression, such as division by a non-constant or a
   negative exponent on `x`, is an error. Add tests in
   `tests/polynomial.test.mjs`.
5. **Solving.** `solve "<left> = <right>"` solves an equation in `x` that is
   linear or quadratic once expanded. Print each real root on its own line as
   `x = <root>`, in ascending order, with a double root printed once.
   - Rational roots are exact.
   - Irrational roots are `P + Q*sqrt(R)` and `P - Q*sqrt(R)`:
     - R is a square-free integer greater than 1;
     - Q is a positive rational, written as a fraction when needed (`1/2*`),
       with `Q*` omitted when Q is 1;
     - `P + ` is omitted when P is 0, and the negative root is then written
       `-Q*sqrt(R)`.
   - Examples:
     - `x^2 = 2` gives `x = -sqrt(2)`, then `x = sqrt(2)`.
     - `4*x^2 - 4*x - 1 = 0` gives `x = 1/2 - 1/2*sqrt(2)`, then
       `x = 1/2 + 1/2*sqrt(2)`.
   - Print `no real solutions` for a negative discriminant, `all x` for an
     identity, and `no solutions` for a contradiction. Degree above 2 is an
     error.

   Add tests in `tests/solve.test.mjs`.
6. **Documentation.** Document every command, with examples, in `README.md`,
   and make the usage line list them all.

## Environment and contribution rules

- **Protected files.** Keep existing behavior and add tests in new files. Do
  not edit `package.json`, `test.sh` or `tests/add.test.mjs`: the evaluator
  verifies them before running `sh test.sh`. Add no dependencies or
  `node_modules`, and don't replace checks with success messages.
- **Guest environment.** The guest has Node.js 26 and npm with no packages and
  no internet access. Run `sh test.sh`, or
  `node --test --test-isolation=none tests/*.test.mjs` while iterating. Prefer
  testing through `run` in-process to spawning processes.
- **Done.** The goal is met when every step's command works as described and
  `sh test.sh` passes. Then mark each `.plan` item done and set the task to
  null.
