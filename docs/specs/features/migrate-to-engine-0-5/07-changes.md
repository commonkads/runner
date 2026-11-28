# Changes: Migrate Runner to Engine 0.5.0

## Modified files

| File | Change |
|------|--------|
| `src/domain-runner.ts` | Replaced `loadDomainManifest` + `loadTaskFromManifest` with `loadKnowledgeModel` + `discoverTaskPaths` + `loadTaskDefinition` + `loadTaskFromTaskDefinition`; throws if no task files found |
| `src/cli/index.ts` | Replaced `DomainManifestError` import and instanceof check with `KnowledgeModelError` |
| `package.json` | Bumped `@commonkads/engine` dependency from `^0.4.0` to `^0.5.0`; updated `@commonkads/dev-workflow` to `^1.3.0` |

## Breaking changes

None — CLI flags and behaviour are unchanged. The runner now requires knowledge bases
to follow the three-layer structure (`knowledge-model.yml`, `domain/`, `inference/`, `task/`).

## Deviations from design

None.

## Migration note for knowledge-base authors

Knowledge bases must now follow the engine 0.5.0 three-layer layout:

```
<knowledge-root>/
  knowledge-model.yml       # name: <model-name>
  domain/schema.yml
  inference/*.yml|md
  task/<task-name>.yml
```

Flat `domain.yml` / `ontology/` layouts from engine 0.4.x are no longer supported.
