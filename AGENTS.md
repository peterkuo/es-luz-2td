# es-luz-2td

- Spain 2027 (+ 2026 historical) 2.0TD Residential Electricity Bill Simulator (`(A)`-class, `data-region="ES"`, `ES-Peninsula`, `Europe/Madrid`, `EUR`, bilingual UI `[es, en]`).
- Built on `calculator-kit` single-source-of-truth `tools/calculator-kit/descriptor.json` + `tools/oracles/index.json`.
- Always run `upgrade-fleet.mjs --apps es-luz-2td --rebuild-offline --verify --smoke` and `node --test tools/verify.mjs` after any logic or UI change.
