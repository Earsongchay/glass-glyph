import { aliases as generatedAliases, manifest } from "./generated/registry.js";
import type { AssetRecord } from "./types.js";

export const defaultSearchLimit = 10;
export const maxSearchLimit = 50;

export interface SearchResult {
  id: string;
  label: string;
  category: string;
  score: number;
}

const tokenize = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

export function createRegistry(
  assets: readonly AssetRecord[],
  aliasMap: Readonly<Record<string, string>>,
) {
  const byId = new Map(assets.map((asset) => [asset.id, asset]));
  for (const [alias, target] of Object.entries(aliasMap)) {
    if (byId.has(alias)) throw new Error(`alias shadows asset ${alias}`);
    if (!byId.has(target)) throw new Error(`alias target missing ${alias}`);
  }

  // Aliases are one hop to a concrete id, so cycles cannot exist.
  const resolveName = (name: string): string | undefined => {
    if (byId.has(name)) return name;
    return Object.prototype.hasOwnProperty.call(aliasMap, name)
      ? aliasMap[name]
      : undefined;
  };
  const get = (name: string) => {
    const id = resolveName(name);
    return id === undefined ? undefined : byId.get(id);
  };

  function score(asset: AssetRecord, query: string, tokens: string[]) {
    const names = [asset.id, asset.label.toLowerCase(), ...asset.aliases];
    if (names.some((n) => n === query)) return 300;
    if (names.some((n) => n.startsWith(query))) return 200;
    const words = [
      ...names.flatMap(tokenize),
      ...asset.tags.flatMap(tokenize),
      ...tokenize(asset.category),
    ];
    if (
      tokens.length &&
      tokens.every((t) => words.some((w) => w === t || w.startsWith(t)))
    )
      return 100 + tokens.filter((t) => words.includes(t)).length;
    return 0;
  }

  function search(query: string, limit = defaultSearchLimit): SearchResult[] {
    const q = query.trim().toLowerCase();
    const cap = Number.isFinite(limit)
      ? Math.min(Math.max(Math.floor(limit), 0), maxSearchLimit)
      : defaultSearchLimit;
    if (!q) return [];
    const tokens = tokenize(q);
    return assets
      .map((asset) => ({
        id: asset.id,
        label: asset.label,
        category: asset.category,
        score: score(asset, q, tokens),
      }))
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : 1))
      .slice(0, cap);
  }

  return { assets, resolveName, get, search };
}

export const registry = createRegistry(manifest, generatedAliases);
