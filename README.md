# GlassGlyph

Cross-framework 3D-style SVG illustrations for glass construction, materials, hardware, equipment and tools. Aeris-inspired soft enterprise visual language. Angular + React, Nx + pnpm.

## Local development

Use Node 24.22.2 and pnpm 12.16.1. The workspace pins Nx 24.1.0, TypeScript
6.0.3, Angular 22.2.4, React 19.3.1, and ng-packagr 22.2.0.

```sh
pnpm install --frozen-lockfile
pnpm nx graph --file=dist/project-graph.html
pnpm nx run-many -t lint test build
pnpm format:check
pnpm nx serve catalog
```

## Documentation
- [Product spec](specs/product-spec.md)
- [Technical spec](specs/technical-spec.md)
- [Component API](specs/component-api.md)
- [SVG spec](specs/svg-spec.md)
- [Asset registry](specs/asset-registry.md)
- [Catalog](specs/catalog-spec.md)
- [CLI](specs/cli-spec.md)
- [Design system](design-system/README.md)
- [Architecture](docs/architecture.md)
- [Implementation plan](docs/implementation-plan.md)
- [Tasks](tasks/README.md)
- [Development](docs/development-guide.md)
- [Asset creation](docs/asset-creation-guide.md)
- [AI generation](docs/ai-generation-guide.md)
- [Testing](docs/testing-guide.md)
- [Deployment](docs/deployment-guide.md)
- [Publishing](docs/publishing-guide.md)
- [Codex](docs/codex-guide.md) / [Claude](docs/claude-guide.md)
- [Contributing](CONTRIBUTING.md)

Status: The workspace contains package and app scaffolds. Glyph assets and the public API are planned. The owner selected MIT for code and CC BY 4.0 for SVG artwork. Package scope availability and release approval are pending. API examples describe planned behavior, not existing exports.
