# Brainstorm: Migrate Runner to Engine 0.5.0

## Context

Engine 0.5.0 (feature: align-knowledge-model-layers) replaced the flat `DomainManifest` /
`loadDomainManifest` / `loadTaskFromManifest` API with a three-layer `KnowledgeModel` structure
that uses convention-based task discovery (`task/*.yml`). The runner still uses the removed API
and must be updated to stay compatible.

## Direction chosen

Straightforward mechanical migration — no new runner behaviour, no new CLI flags. The runner's
responsibility stays the same (wire up inference + file store + engine and run a single domain);
only the internal loading path changes to match the new engine API.

The key design constraint is `LocalFileStore`'s path safety guard: `readFileOrThrow` checks
that the resolved path starts with the store root. If role-mapping paths were resolved to absolute
paths (by passing an absolute `modelRoot` to `loadTaskFromTaskDefinition`), the guard would
reject them. The fix is to pass `modelRoot = undefined` so paths stay file-store-relative —
matching exactly how the runner's `LocalFileStore` shim resolves knowledge files.
