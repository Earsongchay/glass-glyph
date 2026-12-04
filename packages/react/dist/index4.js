import { aliases as e, manifest as t } from "./index3.js";
var n = (e) => e.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
function r(e, t) {
	let r = new Map(e.map((e) => [e.id, e]));
	for (let [e, n] of Object.entries(t)) {
		if (r.has(e)) throw Error(`alias shadows asset ${e}`);
		if (!r.has(n)) throw Error(`alias target missing ${e}`);
	}
	let i = (e) => r.has(e) ? e : Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0, a = (e) => {
		let t = i(e);
		return t === void 0 ? void 0 : r.get(t);
	};
	function o(e, t, r) {
		let i = [
			e.id,
			e.label.toLowerCase(),
			...e.aliases
		];
		if (i.some((e) => e === t)) return 300;
		if (i.some((e) => e.startsWith(t))) return 200;
		let a = [
			...i.flatMap(n),
			...e.tags.flatMap(n),
			...n(e.category)
		];
		return r.length && r.every((e) => a.some((t) => t === e || t.startsWith(e))) ? 100 + r.filter((e) => a.includes(e)).length : 0;
	}
	function s(t, r = 10) {
		let i = t.trim().toLowerCase(), a = Number.isFinite(r) ? Math.min(Math.max(Math.floor(r), 0), 50) : 10;
		if (!i) return [];
		let s = n(i);
		return e.map((e) => ({
			id: e.id,
			label: e.label,
			category: e.category,
			score: o(e, i, s)
		})).filter((e) => e.score > 0).sort((e, t) => t.score - e.score || (e.id < t.id ? -1 : 1)).slice(0, a);
	}
	return {
		assets: e,
		resolveName: i,
		get: a,
		search: s
	};
}
r(t, e);
export { r as createRegistry };
