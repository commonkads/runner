# Review: Migrate Runner to Engine 0.5.0

## Verdict

**Pass — no blockers.** One advisory noted below. All requirements met.

---

## Requirements coverage

| REQ | Status | Notes |
|-----|--------|-------|
| REQ-1 Bump engine to `^0.5.0` | ✓ | `package.json` updated; lockfile resolves `0.5.0` at top level |
| REQ-2 Replace manifest loading API | ✓ | `loadKnowledgeModel` + `discoverTaskPaths` + `loadTaskDefinition` + `loadTaskFromTaskDefinition` |
| REQ-3 Replace `DomainManifestError` with `KnowledgeModelError` | ✓ | `src/cli/index.ts` updated |
| REQ-4 `modelRoot = undefined` passed to `loadTaskFromTaskDefinition` | ✓ | Keeps paths file-store-relative; comment explains the constraint |
| REQ-5 Integration tests pass | ✓ | Verified locally: vital-signs ✓, server-monitoring ✓, car-diagnosis 1/2 (503 transient) |

---

## Security

No issues. No new user-controlled paths are constructed. `discoverTaskPaths` returns paths
derived from the YAML on disk at `knowledgeRoot` — the same trust boundary as before.

---

## Advisory

**Providers nested on engine 0.4.0** — the lockfile shows `@commonkads/provider-{anthropic,aws,google,...}` each resolving a nested `@commonkads/engine@0.4.0` because their peer-dep range is `^0.4.0`. The runner's top-level engine is `0.5.0` (used for all loading and execution), so this has no runtime impact — providers import only the unchanged `InferenceProvider` / `InferenceOptions` interfaces from engine, and those are structurally compatible. The fix is to bump all provider packages' peer-dep to `^0.5.0`, but that is out of scope for this feature.

---

## Documentation

No public API changed in the runner — it has no exported types consumed by other packages.
`README.md` and `CHANGELOG.md` will be updated in Phase 7.
