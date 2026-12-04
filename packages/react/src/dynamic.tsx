import {
  lazy,
  Suspense,
  useMemo,
  type ComponentType,
  type ReactNode,
} from "react";
import { loaders, aliases } from "./generated/loaders";
import type { GlyphProps } from "./renderer";

export async function loadGlassGlyph(
  name: string,
): Promise<ComponentType<GlyphProps> | undefined> {
  const key = Object.prototype.hasOwnProperty.call(aliases, name)
    ? aliases[name]
    : name;
  return Object.prototype.hasOwnProperty.call(loaders, key)
    ? loaders[key]()
    : undefined;
}

export function GlassGlyph({
  name,
  loading = null,
  ...props
}: GlyphProps & { name: string; loading?: ReactNode }) {
  const key = Object.prototype.hasOwnProperty.call(aliases, name)
    ? aliases[name]
    : name;
  const loader = Object.prototype.hasOwnProperty.call(loaders, key)
    ? loaders[key]
    : undefined;
  const Component = useMemo(
    () =>
      loader ? lazy(async () => ({ default: await loader() })) : undefined,
    [loader],
  );
  if (!Component) {
    if (import.meta.env?.DEV)
      console.warn(`[GlassGlyph] unknown glyph ${name}`);
    return (
      <svg
        width={128}
        height={128}
        viewBox="0 0 256 256"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="24" y="24" width="208" height="208" rx="24" fill="#e2e8f0" />
        <path d="M80 80l96 96m0-96l-96 96" stroke="#64748b" strokeWidth="12" />
      </svg>
    );
  }
  return (
    <Suspense fallback={loading}>
      <Component {...props} />
    </Suspense>
  );
}
