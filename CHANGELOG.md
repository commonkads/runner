# Changelog

## Table of Contents

- [0.7.0 — 2026-12-30](#070--2026-12-30)
- [0.6.0 — 2026-12-30](#060--2026-12-30)
- [0.5.0 — 2026-12-29](#050--2026-12-29)
- [0.4.0 — 2026-11-28](#040--2026-11-28)
- [0.3.0 — 2026-11-27](#030--2026-11-27)
- [0.2.0 — 2026-11-26](#020--2026-11-26)

---

## [0.7.0] — 2026-12-30

- Updated `@commonkads/engine` to `^0.11.0` — stricter validation: Assessment and Diagnosis reject malformed LLM verdicts (an empty array or a mis-cased status such as `"FAIL"`) instead of treating them as a pass, task `output:` schemas are enforced, a task's `role-mappings` must cover every role its template uses, and `catalog.yml`/`knowledge-model.yml` are validated. A failed step now also appears in `--audit` and `--timings` output with an `error` field. See the engine changelog for the full list
- Updated all provider packages to `^0.8.0` (built on engine `^0.11.0`)
- No runner code changes. Checked by running the four example domains (vital-signs, car-diagnosis, server-monitoring, apple-classification) through `runDomain` with a stub provider, and by confirming that a loose verdict status is rejected at `evaluate`

---

## [0.6.0] — 2026-12-30

- Updated `@commonkads/engine` to `^0.8.0` — adds the built-in `classification` PSM template (a verdict for every candidate category)
- Updated all provider packages to `^0.7.0` (built on engine `^0.8.0`)
- Updated `@commonkads/knowledge-examples` to `3.1.1` — adds the `apple-classification` example domain
- Added Gemini integration tests for the apple classification domain, including input-schema rejection

---

## [0.5.0] — 2026-12-29

- Updated `@commonkads/engine` to `^0.7.0` — engine now enforces declared `outputRoles` and routes `dynamicInputRoles` into prompts
- Updated all provider packages to `^0.6.0` (built on engine `^0.7.0`)
- Includes the earlier engine `^0.6.0` and provider `^0.5.0` dependency updates, which were not released separately

---

## [0.4.0] — 2026-11-28

- Updated `@commonkads/engine` to `^0.5.0` — adopts the CML three-layer knowledge structure
- Knowledge bases must now follow the `knowledge-model.yml` / `domain/` / `inference/` / `task/` layout

[Full change log →](docs/specs/features/migrate-to-engine-0-5/07-changes.md)

---

## [0.3.0] — 2026-11-27

- Updated `@commonkads/engine` to `^0.4.0`
- Replaced `FileStoreKnowledgeAdapter` with an inline `ICatalog` shim; `RuntimeEngine` now takes only the inference provider
- `IInferenceProvider` → `InferenceProvider`, `IFileStore` → `IStorageBackend` throughout

[Full change log →](docs/specs/features/update-engine/07-changes.md)

---

## [0.2.0] — 2026-11-26

- Added `--thinking`, `--log-level`, `--explain`, `--audit`, and `--timings` CLI flags
- Updated `@commonkads/engine` to `^0.2.0`

[Full change log →](docs/specs/features/initialize-version/07-changes.md)
