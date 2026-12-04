import {
  createContext,
  createElement,
  useContext,
  useId,
  type CSSProperties,
  type ReactNode,
  type Ref,
  type SVGProps,
} from "react";
import {
  mergeDefaults,
  resolveGlyph,
  type AssetRecord,
  type GlyphOptions,
} from "@glassglyph/core";

export interface GlyphNode {
  name: string;
  attributes: Record<string, string>;
  children: readonly GlyphNode[];
}
export type GlyphProps = GlyphOptions &
  Omit<
    SVGProps<SVGSVGElement>,
    keyof GlyphOptions | "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<SVGSVGElement> };

const Defaults = createContext<GlyphOptions>({});
export function GlassGlyphProvider({
  defaults,
  children,
}: {
  defaults: GlyphOptions;
  children: ReactNode;
}) {
  const parent = useContext(Defaults);
  return (
    <Defaults.Provider value={mergeDefaults(parent, defaults)}>
      {children}
    </Defaults.Provider>
  );
}

const attrNames: Record<string, string> = {
  "clip-path": "clipPath",
  "fill-opacity": "fillOpacity",
  "stroke-opacity": "strokeOpacity",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stop-color": "stopColor",
  "stop-opacity": "stopOpacity",
};
function renderNode(
  node: GlyphNode,
  key: number,
  idPrefix: string,
  palette: Record<string, string | undefined>,
  glassOpacity: number | undefined,
  shadow: boolean,
): ReactNode {
  const attrs = node.attributes;
  if (!shadow && attrs["data-gg-layer"] === "shadow") return null;
  const props: Record<string, unknown> = { key };
  for (const [name, value] of Object.entries(attrs)) {
    props[attrNames[name] ?? name] =
      name === "id"
        ? `${idPrefix}-${value}`
        : name === "href" && value.startsWith("#")
          ? `#${idPrefix}-${value.slice(1)}`
          : /^url\(#[^)]+\)$/.test(value)
            ? `url(#${idPrefix}-${value.slice(5, -1)})`
            : value;
  }
  const role = attrs["data-gg-role"];
  if (role && palette[role]) {
    if (attrs.fill && attrs.fill !== "none") props.fill = palette[role];
    if (attrs.stroke && attrs.stroke !== "none") props.stroke = palette[role];
    if (node.name === "stop") props.stopColor = palette[role];
  }
  if (
    role === "glass" &&
    glassOpacity !== undefined &&
    attrs["data-gg-layer"] === "body"
  )
    props.opacity = glassOpacity;
  return createElement(
    node.name,
    props,
    ...node.children.map((child, index) =>
      renderNode(child, index, idPrefix, palette, glassOpacity, shadow),
    ),
  );
}

export function GlyphRenderer({
  asset,
  art,
  size,
  width,
  height,
  color,
  colors,
  theme,
  glassOpacity,
  opacity,
  shadow,
  rotate,
  flip,
  title,
  description,
  decorative,
  ref,
  style,
  ...svgProps
}: GlyphProps & { asset: AssetRecord; art: readonly GlyphNode[] }) {
  const defaults = useContext(Defaults);
  const id = `gg-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const label =
    typeof svgProps["aria-label"] === "string"
      ? svgProps["aria-label"]
      : undefined;
  const resolved = resolveGlyph(
    asset,
    {
      size,
      width,
      height,
      color,
      colors,
      theme,
      glassOpacity,
      opacity,
      shadow,
      rotate,
      flip,
      title: title ?? label,
      description,
      decorative,
    },
    defaults,
  );
  if (import.meta.env?.DEV)
    for (const warning of resolved.warnings)
      console.warn(`[GlassGlyph] ${asset.id}: ${warning}`);
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  const rootStyle: CSSProperties = { ...style };
  return (
    <svg
      {...svgProps}
      ref={ref}
      style={rootStyle}
      width={resolved.width}
      height={resolved.height}
      viewBox="0 0 256 256"
      preserveAspectRatio="xMidYMid meet"
      opacity={resolved.opacity}
      role={resolved.decorative ? undefined : "img"}
      aria-hidden={resolved.decorative ? true : undefined}
      focusable={false}
      aria-labelledby={!resolved.decorative && title ? titleId : undefined}
      aria-label={!resolved.decorative && !title ? label : undefined}
      aria-describedby={resolved.description ? descriptionId : undefined}
    >
      {resolved.title && title ? (
        <title id={titleId}>{resolved.title}</title>
      ) : null}
      {resolved.description ? (
        <desc id={descriptionId}>{resolved.description}</desc>
      ) : null}
      {art
        .filter((node) => node.attributes["data-gg-layer"] === "shadow")
        .map((node, index) =>
          renderNode(
            node,
            index,
            id,
            resolved.palette,
            resolved.glassOpacity,
            resolved.shadow,
          ),
        )}
      <g transform={resolved.transform}>
        {art
          .filter((node) => node.attributes["data-gg-layer"] !== "shadow")
          .map((node, index) =>
            renderNode(
              node,
              index,
              id,
              resolved.palette,
              resolved.glassOpacity,
              resolved.shadow,
            ),
          )}
      </g>
    </svg>
  );
}
