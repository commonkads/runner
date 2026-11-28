# Progress: Migrate Runner to Engine 0.5.0

## 2026-11-28

- Decision: Pass `modelRoot = undefined` to `loadTaskFromTaskDefinition` — `LocalFileStore` has
  a path safety guard that rejects absolute paths produced by `path.join(absoluteRoot, path)`.
  Keeping `modelRoot` undefined means role-mapping paths stay as written in the YAML
  (`domain/schema.yml`, `inference/norms.yml`, etc.), which `LocalFileStore` resolves correctly
  relative to `knowledgeRoot`.
- Blocker: Engine published as `0.5.0` but `@commonkads/knowledge-examples` needed was not yet
  published — the engine feature branch still had `file:../knowledge-examples` as a devDep which
  doesn't install in CI. → Resolved by bundling fixture knowledge files in the engine repo while
  knowledge-examples `3.0.0` was published to GitHub Packages, then switching back to the
  registry reference.
- Decision: knowledge-examples published as `3.0.0` (not `2.0.0` as planned) because a previous
  `2.0.0` had already been published. Runner devDep uses `"*"` (any version) so no change needed.
