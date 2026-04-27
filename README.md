# bug-fix-ts-error

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `bug-fix`  •  **Tags:** `ts`, `tsc`

## Prompt

> The TypeScript compiler is reporting an error. Run tsc and fix the code so it compiles. The named export `computeTotal` in src/cart.ts must still exist and still be used by src/index.ts.

## Success criteria

`tsc --noEmit` exits cleanly. The named export `computeTotal` is still present in src/cart.ts and still imported by src/index.ts. The bug is a type mismatch: computeTotal returns string when it should return number.

## Budget

- Max turns: 12
- Max cost (USD): 0.75
- Timeout: 150s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
