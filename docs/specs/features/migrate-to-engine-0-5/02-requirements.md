# Requirements: Migrate Runner to Engine 0.5.0

## In scope

- **REQ-1** Bump `@commonkads/engine` devDependency from `^0.4.0` to `^0.5.0`.
- **REQ-2** Replace removed `loadDomainManifest` + `loadTaskFromManifest` calls in
  `src/domain-runner.ts` with the new API: `loadKnowledgeModel`, `discoverTaskPaths`,
  `loadTaskDefinition`, `loadTaskFromTaskDefinition`.
- **REQ-3** Replace removed `DomainManifestError` import in `src/cli/index.ts` with
  `KnowledgeModelError`.
- **REQ-4** Pass `modelRoot = undefined` to `loadTaskFromTaskDefinition` so role-mapping
  paths remain file-store-relative and pass the `LocalFileStore` path safety guard.
- **REQ-5** Existing integration tests continue to pass against the restructured
  `@commonkads/knowledge-examples` (now `^3.0.0`).

## Out of scope

- New CLI flags or runner behaviour.
- Multi-task support (runner still uses the first discovered task).
- Catalog-backed mode (`catalog.yml` multi-domain support — tracked separately as engine #19).
- Changes to any provider package.
