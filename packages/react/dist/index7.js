import { mergeDefaults as e, resolveGlyph as t } from "./index5.js";
import { createContext as n, createElement as r, useContext as i, useId as a } from "react";
import "./index6.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
// src/renderer.tsx
var c = n({});
function l({ defaults: t, children: n }) {
	let r = i(c);
	return /* @__PURE__ */ o(c.Provider, {
		value: e(r, t),
		children: n
	});
}
var u = {
	"clip-path": "clipPath",
	"fill-opacity": "fillOpacity",
	"stroke-opacity": "strokeOpacity",
	"stroke-width": "strokeWidth",
	"stroke-linecap": "strokeLinecap",
	"stroke-linejoin": "strokeLinejoin",
	"stop-color": "stopColor",
	"stop-opacity": "stopOpacity"
};
function d(e, t, n, i, a, o) {
	let s = e.attributes;
	if (!o && s["data-gg-layer"] === "shadow") return null;
	let c = { key: t };
	for (let [e, t] of Object.entries(s)) c[u[e] ?? e] = e === "id" ? `${n}-${t}` : e === "href" && t.startsWith("#") ? `#${n}-${t.slice(1)}` : /^url\(#[^)]+\)$/.test(t) ? `url(#${n}-${t.slice(5, -1)})` : t;
	let l = s["data-gg-role"];
	return l && i[l] && (s.fill && s.fill !== "none" && (c.fill = i[l]), s.stroke && s.stroke !== "none" && (c.stroke = i[l]), e.name === "stop" && (c.stopColor = i[l])), l === "glass" && a !== void 0 && s["data-gg-layer"] === "body" && (c.opacity = a), r(e.name, c, ...e.children.map((e, t) => d(e, t, n, i, a, o)));
}
function f({ asset: e, art: n, size: r, width: l, height: u, color: f, colors: p, theme: m, glassOpacity: h, opacity: g, shadow: _, rotate: v, flip: y, title: b, description: x, decorative: S, ref: C, style: w, ...T }) {
	let E = i(c), D = `gg-${a().replace(/[^a-zA-Z0-9_-]/g, "")}`, O = typeof T["aria-label"] == "string" ? T["aria-label"] : void 0, k = t(e, {
		size: r,
		width: l,
		height: u,
		color: f,
		colors: p,
		theme: m,
		glassOpacity: h,
		opacity: g,
		shadow: _,
		rotate: v,
		flip: y,
		title: b ?? O,
		description: x,
		decorative: S
	}, E), A = `${D}-title`, j = `${D}-description`, M = { ...w };
	return /* @__PURE__ */ s("svg", {
		...T,
		ref: C,
		style: M,
		width: k.width,
		height: k.height,
		viewBox: "0 0 256 256",
		preserveAspectRatio: "xMidYMid meet",
		opacity: k.opacity,
		role: k.decorative ? void 0 : "img",
		"aria-hidden": k.decorative ? !0 : void 0,
		focusable: !1,
		"aria-labelledby": !k.decorative && b ? A : void 0,
		"aria-label": !k.decorative && !b ? O : void 0,
		"aria-describedby": k.description ? j : void 0,
		children: [
			k.title && b ? /* @__PURE__ */ o("title", {
				id: A,
				children: k.title
			}) : null,
			k.description ? /* @__PURE__ */ o("desc", {
				id: j,
				children: k.description
			}) : null,
			n.filter((e) => e.attributes["data-gg-layer"] === "shadow").map((e, t) => d(e, t, D, k.palette, k.glassOpacity, k.shadow)),
			/* @__PURE__ */ o("g", {
				transform: k.transform,
				children: n.filter((e) => e.attributes["data-gg-layer"] !== "shadow").map((e, t) => d(e, t, D, k.palette, k.glassOpacity, k.shadow))
			})
		]
	});
}
export { l as GlassGlyphProvider, f as GlyphRenderer };
