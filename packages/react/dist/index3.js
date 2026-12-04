import { presets as e } from "./index2.js";
// ../core/dist/resolve.js
var t = [
	"primary",
	"frame",
	"glass",
	"hardware",
	"metal",
	"rubber",
	"accent"
], n = "aeris", r = /^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|%|vw|vh|vmin|vmax|ch|ex|cm|mm|in|pt|pc)$/, i = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(\s*[-+0-9a-z.%\s,/]+\)$/i, a = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i, o = /^[a-z]+$/i, s = /^var\(\s*--[\w-]+\s*(?:,\s*(.+))?\)$/i;
function c(e, t = 0) {
	if (typeof e != "string" || e.length > 200 || t > 4) return !1;
	let n = e.trim();
	if (a.test(n) || i.test(n) || o.test(n)) return !0;
	let r = s.exec(n);
	return !!r && (r[1] === void 0 || c(r[1], t + 1));
}
function l(e) {
	return typeof e == "number" ? Number.isFinite(e) && e >= 0 : typeof e == "string" && r.test(e.trim());
}
var u = (e) => Math.min(1, Math.max(0, e));
function d(e, t) {
	let n = { ...e };
	for (let [e, r] of Object.entries(t ?? {})) r !== void 0 && (n[e] = r);
	return (e?.colors || t?.colors) && (n.colors = {
		...e?.colors,
		...t?.colors
	}), n;
}
function f(r, i = {}, a = {}) {
	let o = [], s = d(a, i), f = s.theme, p = f !== void 0 && Object.hasOwn(e, f) ? f : n;
	f !== void 0 && p !== f && o.push(`unknown theme ${String(f)}`);
	let m = e[p], h = (e) => {
		for (let t of [
			i[e],
			i.size,
			a[e],
			a.size
		]) if (t !== void 0) {
			if (l(t)) return typeof t == "string" ? t.trim() : t;
			o.push(`invalid ${e} ${String(t)}`);
		}
		return 128;
	}, g = h("width"), _ = h("height"), v = (e, t, n) => t === void 0 ? n : typeof t != "number" || Number.isNaN(t) ? (o.push(`invalid ${e} ${String(t)}`), n) : ((t < 0 || t > 1) && o.push(`clamped ${e} ${t}`), u(t)), y = v("opacity", s.opacity, 1), b = r.supportsGlassOpacity ? v("glassOpacity", s.glassOpacity, m.glassOpacity) : void 0;
	!r.supportsGlassOpacity && i.glassOpacity !== void 0 && o.push("glassOpacity unsupported by asset"), s.shadow !== void 0 && typeof s.shadow != "boolean" && o.push(`invalid shadow ${String(s.shadow)}`);
	let x = r.supportsShadow && (typeof s.shadow != "boolean" || s.shadow), S = [
		0,
		90,
		180,
		270
	].includes(s.rotate) ? s.rotate : 0;
	s.rotate !== void 0 && S !== s.rotate && o.push(`invalid rotate ${String(s.rotate)}`);
	let C = [
		"none",
		"horizontal",
		"vertical",
		"both"
	].includes(s.flip) ? s.flip : "none";
	s.flip !== void 0 && C !== s.flip && o.push(`invalid flip ${String(s.flip)}`);
	let w = C === "horizontal" || C === "both" ? -1 : 1, T = C === "vertical" || C === "both" ? -1 : 1, E = [];
	S && E.push(`rotate(${S})`), (w < 0 || T < 0) && E.push(`scale(${w} ${T})`);
	let D = E.length ? `translate(128 128) ${E.join(" ")} translate(-128 -128)` : void 0, O = new Set(r.roles), k = (e) => {
		let n = {}, i = (e, t, i) => {
			if (!c(t)) {
				o.push(`invalid color for ${i}`);
				return;
			}
			let a = e === "primary" ? r.primaryRole : e;
			O.has(a) ? n[a] = t.trim() : o.push(`role ${e} unsupported by asset`);
		};
		e.color !== void 0 && i("primary", e.color, "color");
		let a = e.colors ?? {};
		for (let e of [
			"primary",
			r.primaryRole,
			...t
		]) a[e] !== void 0 && i(e, a[e], `colors.${e}`);
		return n;
	}, A = k(i), j = k(a), M = {};
	for (let e of r.roles) {
		let t = j[e] ?? m.palette[e], n = e === r.primaryRole ? `var(--gg-${e}, var(--gg-primary, ${t}))` : `var(--gg-${e}, ${t})`;
		M[e] = A[e] ?? n;
	}
	r.roles.includes("primary") && (M.primary = M[r.primaryRole]);
	let N = i.title?.trim() || void 0, P = i.decorative === !0 || i.decorative !== !1 && !N;
	return !P && !N && o.push("non-decorative glyph requires a title"), {
		theme: p,
		width: g,
		height: _,
		opacity: y,
		glassOpacity: b,
		shadow: x,
		transform: D,
		palette: M,
		decorative: P,
		title: P ? void 0 : N,
		description: P ? void 0 : i.description?.trim() || void 0,
		warnings: o
	};
}
export { c as isSafeColor, l as isValidSize, d as mergeDefaults, f as resolveGlyph, t as roles };
