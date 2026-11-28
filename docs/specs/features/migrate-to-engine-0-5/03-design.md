# Design: Migrate Runner to Engine 0.5.0

## Changed files

| File | Change |
|------|--------|
| `src/domain-runner.ts` | Replace manifest loading; see data flow below |
| `src/cli/index.ts` | Replace `DomainManifestError` import with `KnowledgeModelError` |
| `package.json` | Bump `@commonkads/engine` to `^0.5.0` |

## Data flow — `runDomain` before and after

**Before (0.4.x):**
```
loadDomainManifest(knowledgeRoot)      → DomainManifest { name, psm, ... }
loadTaskFromManifest(manifest)         → Task
LocalFileStore(knowledgeRoot)          → fileStore
engine.execute(task, payload, context)
```

**After (0.5.0):**
```
loadKnowledgeModel(knowledgeRoot)                        → KnowledgeModel { name, imports, layers }
discoverTaskPaths(manifest, knowledgeRoot)                → string[]  (task/*.yml paths)
loadTaskDefinition(taskPaths[0])                          → TaskDefinition
loadTaskFromTaskDefinition(taskDef, undefined, imports)   → Task
LocalFileStore(knowledgeRoot)                             → fileStore
engine.execute(task, payload, context)
```

## Key decision: `modelRoot = undefined`

`loadTaskFromTaskDefinition(def, modelRoot?, imports?)` resolves role-mapping paths relative to
`modelRoot`. When `modelRoot` is defined, it prefixes relative paths with it (e.g. for
`LocalCatalog` which needs catalog-root-relative paths). In the runner, the `LocalFileStore` is
rooted at `knowledgeRoot` and reads paths relative to that root — the same root the task YAML
lives in. Passing `modelRoot = undefined` keeps role-mapping paths as written in the YAML
(`domain/schema.yml`, `inference/norms.yml`, etc.), which is exactly what `LocalFileStore`
expects. Passing an absolute `knowledgeRoot` as `modelRoot` would produce absolute paths that
fail the store's safety guard (`resolvedPath.startsWith(resolvedRoot + sep)`).

## Error handling

If `discoverTaskPaths` returns an empty array (no `task/*.yml` found and no `layers.task`
declared), `runDomain` throws `new Error('No task definitions found in <path>')`. This surfaces
as an unhandled error (not a `KnowledgeModelError`), so the CLI's catch block re-throws it,
letting Node.js print the stack. A nicer UX is out of scope.
