# Checkpoint 1 · TypeScript (individual)

**Covers:** the essentials from sessions 5–14: types, functions, objects, arrays, classes, unit tests and async/await.
**Time:** about 1.5 hours.
**Deadline:** Monday 08:00, as a pull request assigned to the trainer.

This is an **individual** checkpoint: work alone, without help from your team. It is not an exam. It shows us early who needs help, while there is still time.

## Your task

All 47 unit tests in `tests/` are failing. Make them pass by implementing the functions in `src/`.

| File | What you implement | Practises |
|---|---|---|
| `src/sla.ts` | `slaHours`, `isOverdue` | if / else, throwing errors |
| `src/format.ts` | `formatRequestId`, `shorten` | strings, validation |
| `src/requests.ts` | `openRequests`, `titlesOf`, `findById`, `countByStatus`, `assign` | arrays, objects, not changing the input |
| `src/request-queue.ts` | the `RequestQueue` class | classes, private fields, getters |
| `src/api.ts` | `loadTitle`, `loadOrNull`, `loadAll` | async / await, try / catch |

Each function has a comment that describes exactly what it must do. Read it, then read its tests.

## Rules

- **Do not change anything in `tests/`**, `src/types.ts` or `src/test-data.ts`.
- Replace every `throw new Error('Not implemented')` with a real implementation.
- No `any`.

## Getting started

```bash
npm install
npm run test:watch   # re-runs the tests every time you save
```

Suggested order: `sla.ts` → `format.ts` → `requests.ts` → `request-queue.ts` → `api.ts`.
Make one file pass, commit, then move on to the next one.

## Definition of done

```bash
npm test             # all 47 tests pass
npm run typecheck    # no TypeScript errors
```

If you are stuck on one function, leave it, move on, and mention it in your pull request description. A partly finished checkpoint is far more useful to us than none.

## Submitting

1. Create a branch: `git checkout -b checkpoint-1/<your-name>`
2. Commit as you go: at least one commit per file.
3. Push and open a pull request. Assign it to the trainer.
