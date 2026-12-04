# CLI specification
Executable glassglyph, Node-only; local offline manifest by default. Commands: search <query> [--category] [--limit 1..50] [--json]; list [--category] [--limit] [--json]; info <id> [--json]; exists <id>; request <id> --category --description (workspace only, dedupe); validate [--id] (workspace only); optimize [--id]; generate-components; audit (missing/duplicate/orphaned/unsafe assets); export <id> --out <path> [--theme] [--color role=value] (concrete colors only). Write commands require explicit workspace and avoid overwrite unless requested. Search returns id,label,category,roles,primaryRole only; info adds options and import examples; stdout JSON stable, diagnostics stderr. Exit 0 success, 1 not found/validation failure, 2 bad args; no automatic network or AI billing. No generation of missing art during normal coding; request queues it for author/review. MCP future wraps read-only commands with bounded results. Document --help for every command and test empty results, invalid inputs, duplicate requests, offline and output size.

## Implemented usage

Build with `pnpm nx build cli`, then run `node packages/cli/dist/main.js --help`. The package exposes the `glassglyph` bin. Read commands use the current directory as the workspace unless `--workspace` is provided. `search`, `list`, `info`, and `exists` read approved local metadata only; draft assets stay out of their results. `--json` emits one JSON value on stdout.

Write commands require `--workspace <repo-root>`. `request` writes deduplicated entries to `assets/requests.json`. `validate` and `audit` run the source SVG pipeline. `optimize` writes to `dist/assets/optimize` and refuses existing files unless `--force` is given. `generate-components` runs the existing deterministic generator. `export` writes a validated SVG within the workspace, with a relative `--out` path and concrete hex `--color role=#hex` overrides. It refuses existing files unless `--force` is given. `--help` works for each command.

Examples:

```sh
glassglyph search window --limit 5 --json
glassglyph info sliding-window --json
glassglyph request glass-display-cabinet --category components --description "Freestanding glass cabinet" --workspace .
glassglyph validate --id sliding-window --workspace .
glassglyph export sliding-window --out previews/sliding-window.svg --workspace . --color frame=#123456
```
