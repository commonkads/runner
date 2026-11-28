# Tasks: Migrate Runner to Engine 0.5.0

## Task 1 — Bump engine dependency

**File:** `package.json`

Change `"@commonkads/engine": "^0.4.0"` to `"@commonkads/engine": "^0.5.0"`.

Run `npm install` to update the lockfile.

**Verify:** `npm run compile` passes.

---

## Task 2 — Update `src/domain-runner.ts` imports

**File:** `src/domain-runner.ts`

Replace the removed exports in the `@commonkads/engine` import:
- Remove: `loadDomainManifest`, `loadTaskFromManifest`
- Add: `loadKnowledgeModel`, `discoverTaskPaths`, `loadTaskDefinition`, `loadTaskFromTaskDefinition`

**Verify:** `npm run compile` still passes (task body not yet updated).

---

## Task 3 — Rewrite `runDomain` loading sequence

**File:** `src/domain-runner.ts`, function `runDomain`

Replace:
```ts
const manifest = loadDomainManifest(options.knowledgeRoot);
...
const task = loadTaskFromManifest(manifest);
```

With:
```ts
const manifest = loadKnowledgeModel(options.knowledgeRoot);
...
const taskPaths = discoverTaskPaths(manifest, options.knowledgeRoot);
if (taskPaths.length === 0) {
  throw new Error(`No task definitions found in ${options.knowledgeRoot}`);
}
const taskDef = loadTaskDefinition(taskPaths[0]);
const task = loadTaskFromTaskDefinition(taskDef, undefined, manifest.imports);
// modelRoot=undefined: keep paths model-relative for LocalFileStore shim
```

**Constraint:** `modelRoot` must be `undefined` — see design doc.

**Verify:** `npm run compile` passes.

---

## Task 4 — Update `src/cli/index.ts` error class

**File:** `src/cli/index.ts`

Replace:
```ts
import { DomainManifestError, type LogLevel } from "@commonkads/engine";
...
if (err instanceof DomainManifestError) {
```

With:
```ts
import { KnowledgeModelError, type LogLevel } from "@commonkads/engine";
...
if (err instanceof KnowledgeModelError) {
```

**Verify:** `npm run compile` passes with no errors.

---

## Task 5 — Verify integration tests

Run `npm run test:integration` and confirm all Gemini-backed tests pass against the
restructured knowledge examples.

**Expected:** vital-signs, server-monitoring pass; car-diagnosis may hit transient 503s.
