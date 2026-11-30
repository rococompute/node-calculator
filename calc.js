#!/usr/bin/env node
// A small command-line calculator. Usage: node calc.js <command> <args...>
// GOAL.md describes the commands still to add.

const USAGE = "usage: node calc.js add <a> <b>\n";

/** Runs one command; returns its exit code and output instead of printing. */
export function run(args) {
  const [command, ...operands] = args;
  switch (command) {
    case "add":
      if (operands.length !== 2) return { code: 2, stdout: "", stderr: USAGE };
      return { code: 0, stdout: `${Number(operands[0]) + Number(operands[1])}\n`, stderr: "" };
    default:
      return { code: 2, stdout: "", stderr: USAGE };
  }
}

if (import.meta.main) {
  const { code, stdout, stderr } = run(process.argv.slice(2));
  process.stdout.write(stdout);
  process.stderr.write(stderr);
  process.exitCode = code;
}
