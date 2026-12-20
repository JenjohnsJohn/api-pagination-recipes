# api-pagination-recipes

Stable cursor pagination over ordered numeric identifiers.

**Developer preview · MIT**

IDs must be unique and increasing. Fetch limit plus one row after the last visible ID and emit a next cursor only when another row exists. The in-memory version illustrates semantics.

Use Node 22 or newer. The test file doubles as a runnable example.

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
