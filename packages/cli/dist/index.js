import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, realpath, writeFile, } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
export const commandName = "glassglyph";
const categories = [
    "components",
    "materials",
    "tools",
    "hardware",
    "equipment",
];
const roles = [
    "primary",
    "frame",
    "glass",
    "hardware",
    "metal",
    "rubber",
    "accent",
];
const slug = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const usage = {
    search: "search <query> [--category <name>] [--limit 1..50] [--json]",
    list: "list [--category <name>] [--limit 1..50] [--json]",
    info: "info <id> [--json]",
    exists: "exists <id> [--json]",
    request: "request <id> --category <name> --description <text> --workspace <path> [--json]",
    validate: "validate [--id <id>] --workspace <path> [--json]",
    optimize: "optimize [--id <id>] --workspace <path> [--force] [--json]",
    "generate-components": "generate-components --workspace <path> [--json]",
    audit: "audit --workspace <path> [--json]",
    export: "export <id> --out <relative-path> --workspace <path> [--theme aeris|aeris-dark] [--color role=#hex] [--force] [--json]",
};
class CliError extends Error {
    code;
    constructor(message, code = 2) {
        super(message);
        this.code = code;
    }
}
function parse(args) {
    const [command, ...rest] = args;
    const options = {};
    const positional = [];
    const values = new Set([
        "category",
        "limit",
        "workspace",
        "description",
        "id",
        "out",
        "theme",
        "color",
    ]);
    const flags = new Set(["json", "force", "help"]);
    for (let i = 0; i < rest.length; i++) {
        const item = rest[i];
        if (!item.startsWith("--")) {
            positional.push(item);
            continue;
        }
        const key = item.slice(2);
        if (values.has(key)) {
            const value = rest[++i];
            if (!value || value.startsWith("--"))
                throw new CliError(`missing value for --${key}`);
            if (key === "color")
                options.color = [...(options.color ?? []), value];
            else if (options[key] !== undefined)
                throw new CliError(`duplicate --${key}`);
            else
                options[key] = value;
        }
        else if (flags.has(key))
            options[key] = true;
        else
            throw new CliError(`unknown option ${item}`);
    }
    return { command, positional, options };
}
function str(options, key) {
    return options[key];
}
function requireSlug(id) {
    if (!id || !slug.test(id))
        throw new CliError("expected a kebab-case asset id");
    return id;
}
function limit(value) {
    if (value === undefined)
        return 10;
    if (!/^(?:[1-9]|[1-4]\d|50)$/.test(value))
        throw new CliError("limit must be 1..50");
    return Number(value);
}
function category(value) {
    if (value !== undefined && !categories.includes(value))
        throw new CliError(`invalid category ${value}`);
    return value;
}
function exactly(positional, count) {
    if (positional.length !== count)
        throw new CliError(`expected ${count} argument(s)`);
}
async function workspace(value, write) {
    if (write && !value)
        throw new CliError("write commands require --workspace");
    const root = await realpath(resolve(value ?? process.cwd())).catch(() => {
        throw new CliError("workspace does not exist");
    });
    if (!existsSync(join(root, "packages/assets/authoring/pipeline.mjs")) ||
        !existsSync(join(root, "assets")))
        throw new CliError("not a GlassGlyph workspace");
    return root;
}
async function safeOutput(root, output) {
    if (!output ||
        isAbsolute(output) ||
        output.split(/[\\/]/).includes("..") ||
        output.includes("\\") ||
        output.startsWith("-"))
        throw new CliError("unsafe output path");
    const path = resolve(root, output);
    if (!relative(root, path) || relative(root, path).startsWith(`..${sep}`))
        throw new CliError("unsafe output path");
    let parent = dirname(path);
    while (parent !== root) {
        if (existsSync(parent)) {
            if ((await realpath(parent)) !== parent)
                throw new CliError("output path contains a symlink");
            break;
        }
        parent = dirname(parent);
    }
    if (existsSync(path)) {
        if ((await realpath(path)) !== path)
            throw new CliError("output is a symlink");
    }
    return path;
}
async function allMetadata(root) {
    const result = [];
    for (const cat of categories) {
        const dir = join(root, "assets", cat);
        for (const name of (await readdir(dir).catch(() => []))
            .filter((n) => n.endsWith(".json"))
            .sort()) {
            result.push(JSON.parse(await readFile(join(dir, name), "utf8")));
        }
    }
    return result;
}
function lookup(items, name) {
    return items.find((m) => m.id === name || m.aliases.includes(name));
}
function compact(m) {
    return {
        id: m.id,
        label: m.label,
        category: m.category,
        roles: m.roles,
        primaryRole: m.primaryRole,
    };
}
function matches(m, query) {
    const names = [m.id, m.label.toLowerCase(), ...m.aliases];
    if (names.includes(query))
        return 300;
    if (names.some((n) => n.startsWith(query)))
        return 200;
    const tokens = query.split(/[^a-z0-9]+/).filter(Boolean);
    const words = [m.id, m.label, m.category, ...m.aliases, ...m.tags]
        .join(" ")
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
    return tokens.length &&
        tokens.every((t) => words.some((w) => w.startsWith(t)))
        ? 100 + tokens.filter((t) => words.includes(t)).length
        : 0;
}
function emit(io, data, json) {
    io.out(json
        ? JSON.stringify(data)
        : typeof data === "string"
            ? data
            : JSON.stringify(data, null, 2));
}
async function pipeline(root) {
    const modulePath = pathToFileURL(join(root, "packages/assets/authoring/pipeline.mjs")).href;
    return (await import(modulePath));
}
export async function runCli(args, io = { out: console.log, err: console.error }) {
    let json = args.includes("--json");
    try {
        const { command, positional, options } = parse(args);
        json = options.json === true;
        if (!command ||
            command === "help" ||
            command === "--help" ||
            options.help) {
            if (command &&
                command !== "help" &&
                command !== "--help" &&
                !usage[command])
                throw new CliError(`unknown command ${command}`);
            io.out(command && command !== "help" && command !== "--help"
                ? `glassglyph ${usage[command]}`
                : `glassglyph <command>\n${Object.values(usage)
                    .map((s) => `  ${s}`)
                    .join("\n")}\nExit codes: 0 success, 1 not found/validation failure, 2 bad arguments.`);
            return 0;
        }
        if (!usage[command])
            throw new CliError(`unknown command ${command}`);
        const allowed = {
            search: ["category", "limit", "workspace", "json"],
            list: ["category", "limit", "workspace", "json"],
            info: ["workspace", "json"],
            exists: ["workspace", "json"],
            request: ["category", "description", "workspace", "json"],
            validate: ["id", "workspace", "json"],
            optimize: ["id", "workspace", "force", "json"],
            "generate-components": ["workspace", "json"],
            audit: ["workspace", "json"],
            export: ["out", "workspace", "theme", "color", "force", "json"],
        };
        for (const key of Object.keys(options))
            if (!allowed[command].includes(key))
                throw new CliError(`--${key} is not valid for ${command}`);
        const write = [
            "request",
            "optimize",
            "generate-components",
            "export",
        ].includes(command);
        const root = await workspace(str(options, "workspace"), write || command === "validate" || command === "audit");
        const all = await allMetadata(root);
        const approved = all.filter((m) => m.status === "approved");
        if (command === "search" || command === "list") {
            exactly(positional, command === "search" ? 1 : 0);
            const cat = category(str(options, "category"));
            const cap = limit(str(options, "limit"));
            const query = positional[0]?.trim().toLowerCase();
            const found = approved
                .filter((m) => !cat || m.category === cat)
                .map((m) => ({ m, score: command === "list" ? 1 : matches(m, query) }))
                .filter((x) => x.score > 0)
                .sort((a, b) => b.score - a.score || a.m.id.localeCompare(b.m.id))
                .slice(0, cap)
                .map((x) => compact(x.m));
            emit(io, found, json);
            return 0;
        }
        if (command === "info" || command === "exists") {
            exactly(positional, 1);
            const id = requireSlug(positional[0]);
            const m = lookup(approved, id);
            if (command === "exists") {
                emit(io, { id, exists: !!m, canonicalId: m?.id ?? null }, json);
                return m ? 0 : 1;
            }
            if (!m)
                throw new CliError(`asset not found: ${id}`, 1);
            emit(io, {
                ...compact(m),
                aliases: m.aliases,
                options: {
                    theme: ["aeris", "aeris-dark"],
                    color: m.primaryRole,
                    colors: m.roles,
                    glassOpacity: m.supportsGlassOpacity,
                    shadow: m.supportsShadow,
                },
                imports: {
                    react: `import { ${m.id
                        .split("-")
                        .map((s) => s[0].toUpperCase() + s.slice(1))
                        .join("")} } from '@glassglyph/react';`,
                    angular: `<gg-${m.id} />`,
                },
            }, json);
            return 0;
        }
        if (command === "request") {
            exactly(positional, 1);
            const id = requireSlug(positional[0]);
            const cat = category(str(options, "category"));
            const description = str(options, "description")?.trim();
            if (!cat || !description || description.length > 500)
                throw new CliError("category and description (1..500 chars) are required");
            const existing = lookup(all, id);
            if (existing) {
                emit(io, { id: existing.id, status: "exists" }, json);
                return 0;
            }
            const path = await safeOutput(root, "assets/requests.json");
            const queue = existsSync(path)
                ? JSON.parse(await readFile(path, "utf8"))
                : [];
            if (queue.some((r) => r.id === id || r.id === lookup(all, id)?.id)) {
                emit(io, { id, status: "queued" }, json);
                return 0;
            }
            queue.push({ id, category: cat, description });
            queue.sort((a, b) => a.id.localeCompare(b.id));
            await writeFile(path, JSON.stringify(queue, null, 2) + "\n");
            emit(io, { id, status: "queued" }, json);
            return 0;
        }
        if (command === "validate" || command === "optimize") {
            exactly(positional, 0);
            const id = str(options, "id");
            if (id)
                requireSlug(id);
            const records = await (await pipeline(root)).collect(root);
            const selected = id
                ? records.filter((r) => r.metadata.id === id)
                : records;
            if (id && !selected.length)
                throw new CliError(`asset not found: ${id}`, 1);
            if (command === "optimize") {
                for (const r of selected) {
                    const path = await safeOutput(root, `dist/assets/optimize/${r.metadata.id}.svg`);
                    if (existsSync(path) && !options.force)
                        throw new CliError(`output exists: ${relative(root, path)}; use --force`);
                    await mkdir(dirname(path), { recursive: true });
                    await writeFile(path, r.svg);
                }
            }
            emit(io, { count: selected.length, command }, json);
            return 0;
        }
        if (command === "generate-components") {
            exactly(positional, 0);
            const { spawnSync } = await import("node:child_process");
            const result = spawnSync(process.execPath, [join(root, "packages/assets/authoring/generate.mjs")], {
                cwd: root,
                encoding: "utf8",
                env: { ...process.env, NODE_NO_WARNINGS: "1" },
            });
            if (result.status !== 0)
                throw new CliError((result.stderr || result.stdout || "generation failed").trim(), 1);
            emit(io, { command, output: result.stdout.trim() }, json);
            return 0;
        }
        if (command === "audit") {
            exactly(positional, 0);
            const issues = [];
            const names = new Set();
            for (const m of all) {
                if (!slug.test(m.id) || !categories.includes(m.category))
                    issues.push(`invalid metadata: ${m.id}`);
                for (const n of [m.id, ...m.aliases]) {
                    if (names.has(n))
                        issues.push(`duplicate name: ${n}`);
                    names.add(n);
                }
                if (!existsSync(join(root, "assets", m.category, `${m.id}.svg`)))
                    issues.push(`missing SVG: ${m.id}`);
            }
            for (const cat of categories)
                for (const name of (await readdir(join(root, "assets", cat)).catch(() => [])).filter((n) => n.endsWith(".svg"))) {
                    if (!all.some((m) => m.category === cat && `${m.id}.svg` === name))
                        issues.push(`orphan SVG: ${cat}/${name}`);
                }
            try {
                await (await pipeline(root)).collect(root);
            }
            catch (e) {
                issues.push(`unsafe or invalid asset: ${e.message}`);
            }
            emit(io, { ok: issues.length === 0, issues }, json);
            return issues.length ? 1 : 0;
        }
        if (command === "export") {
            exactly(positional, 1);
            const id = requireSlug(positional[0]);
            const m = lookup(approved, id);
            if (!m)
                throw new CliError(`asset not found: ${id}`, 1);
            const output = str(options, "out");
            if (!output || !output.endsWith(".svg"))
                throw new CliError("--out must be a relative .svg path");
            const path = await safeOutput(root, output);
            if (existsSync(path) && !options.force)
                throw new CliError("output exists; use --force");
            const theme = str(options, "theme") ?? "aeris";
            if (!["aeris", "aeris-dark"].includes(theme))
                throw new CliError("invalid theme");
            const tokens = JSON.parse(await readFile(join(root, "design-system/tokens.json"), "utf8"));
            const colors = {};
            for (const entry of options.color ?? []) {
                const match = /^([a-z]+)=(#[0-9a-fA-F]{3,4}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8})$/.exec(entry);
                if (!match ||
                    !roles.includes(match[1]) ||
                    !(match[1] === "primary" || m.roles.includes(match[1])))
                    throw new CliError(`invalid color ${entry}`);
                colors[match[1] === "primary" ? m.primaryRole : match[1]] = match[2];
            }
            if (m.source !== `assets/${m.category}/${m.id}.svg`)
                throw new CliError("unsafe source path", 1);
            let svg = await readFile(join(root, m.source), "utf8");
            const p = await pipeline(root);
            p.validateSvg(svg);
            svg = svg.replace(/<([A-Za-z]+)\b([^<>]*?)\/>/g, (full, tag, attrs) => {
                const role = /data-gg-role="([a-z]+)"/.exec(attrs)?.[1];
                if (!role)
                    return full;
                const paint = colors[role] ?? tokens.presets[theme][role];
                if (!/^#[0-9a-fA-F]{3,8}$/.test(paint))
                    throw new CliError("theme lacks concrete color", 1);
                return `<${tag}${attrs.replace(/\bfill="[^"]*"/, `fill="${paint}"`)}/>`;
            });
            p.validateSvg(svg);
            await mkdir(dirname(path), { recursive: true });
            await writeFile(path, svg);
            emit(io, {
                id: m.id,
                path: relative(root, path),
                sha256: createHash("sha256").update(svg).digest("hex"),
            }, json);
            return 0;
        }
        throw new CliError(`unhandled command ${command}`);
    }
    catch (e) {
        const error = e;
        io.err(error.message);
        return e instanceof CliError ? e.code : 1;
    }
}
