import { Suspense as e, lazy as t, useMemo as n } from "react";
import { aliases as r, loaders as i } from "./index13.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/dynamic.tsx
async function s(e) {
	let t = Object.prototype.hasOwnProperty.call(r, e) ? r[e] : e;
	return Object.prototype.hasOwnProperty.call(i, t) ? i[t]() : void 0;
}
function c({ name: s, loading: c = null, ...l }) {
	let u = Object.prototype.hasOwnProperty.call(r, s) ? r[s] : s, d = Object.prototype.hasOwnProperty.call(i, u) ? i[u] : void 0, f = n(() => d ? t(async () => ({ default: await d() })) : void 0, [d]);
	return f ? /* @__PURE__ */ a(e, {
		fallback: c,
		children: /* @__PURE__ */ a(f, { ...l })
	}) : /* @__PURE__ */ o("svg", {
		width: 128,
		height: 128,
		viewBox: "0 0 256 256",
		"aria-hidden": "true",
		focusable: "false",
		children: [/* @__PURE__ */ a("rect", {
			x: "24",
			y: "24",
			width: "208",
			height: "208",
			rx: "24",
			fill: "#e2e8f0"
		}), /* @__PURE__ */ a("path", {
			d: "M80 80l96 96m0-96l-96 96",
			stroke: "#64748b",
			strokeWidth: "12"
		})]
	});
}
export { c as GlassGlyph, s as loadGlassGlyph };
