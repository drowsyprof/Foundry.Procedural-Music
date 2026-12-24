// src/module/constants.ts
var e = "procedural-music", t = "Procedural Music", n = (e, t, n) => Math.max(t, Math.min(n, e)), r = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : t, i = {
	playing: !1,
	muse: "first-light",
	band: "epic",
	preset: "skirmish",
	groove: null,
	lead: null,
	source: null,
	ending: "fade",
	intensity: .45,
	mood: .3,
	tension: .2,
	tempo: 132,
	wonder: 0,
	space: .5,
	volume: .5
};
function a(e, t, i) {
	let a = e && typeof e == "object" ? e : {}, s = typeof a.band == "string" && a.band in i.bands ? a.band : t.band, c = i.bands[s], l = (e, t) => typeof e == "string" && t?.includes(e) ? e : null, u = typeof a.preset == "string" && i.presets.includes(a.preset) ? a.preset : t.preset, d = typeof a.muse == "string" && a.muse.trim() ? a.muse.trim() : t.muse;
	return {
		playing: typeof a.playing == "boolean" ? a.playing : t.playing,
		muse: d,
		band: s,
		preset: u,
		groove: l(a.groove, c?.grooves),
		lead: l(a.lead, c?.leads),
		source: o(a.source),
		ending: a.ending === "victory" ? "victory" : "fade",
		intensity: n(r(a.intensity, t.intensity), 0, 1),
		mood: n(r(a.mood, t.mood), -1, 1),
		tension: n(r(a.tension, t.tension), 0, 1),
		tempo: Math.round(n(r(a.tempo, t.tempo), 60, 200)),
		wonder: n(r(a.wonder, t.wonder), 0, 1),
		space: n(r(a.space, t.space), 0, 1),
		volume: n(r(a.volume, t.volume), 0, 1)
	};
}
function o(e) {
	let t = e, n = t?.kind;
	return (n === "song" || n === "jam" || n === "combat") && typeof t?.id == "string" ? {
		kind: n,
		id: t.id
	} : null;
}
var s = (e) => ({
	intensity: e.intensity,
	mood: e.mood,
	tension: e.tension,
	tempo: e.tempo,
	wonder: e.wonder,
	space: e.space
}), c = {
	first: [
		"ashen",
		"broken",
		"crimson",
		"drowned",
		"ember",
		"frost",
		"gilded",
		"hollow",
		"iron",
		"jade",
		"last",
		"moon",
		"night",
		"old",
		"pale",
		"raven",
		"salt",
		"thorn",
		"storm",
		"wolf"
	],
	second: [
		"ford",
		"gate",
		"hill",
		"keep",
		"march",
		"mire",
		"pass",
		"road",
		"spire",
		"vale",
		"crown",
		"bridge",
		"barrow",
		"cairn",
		"watch",
		"fang",
		"hearth",
		"tide",
		"wood",
		"banner"
	]
};
function l(e) {
	let t = (t) => t[Math.floor(e() * t.length) % t.length];
	return `${t(c.first)}-${t(c.second)}-${Math.floor(e() * 90) + 10}`;
}
function u(e, t) {
	let n = {
		...e,
		...t
	}, r = (n) => t[n] !== void 0 && t[n] !== e[n];
	return r("band") && ("groove" in t || (n.groove = null), "lead" in t || (n.lead = null)), !("source" in t) && (r("muse") || r("band") || r("preset")) && (n.source = null), n;
}
function d(e, t, n) {
	let r = Object.keys(n.bands);
	if (e.band !== void 0 && !(e.band in n.bands)) return `Unknown band "${e.band}". Bands: ${r.join(", ")}.`;
	if (e.preset !== void 0 && !n.presets.includes(e.preset)) return `Unknown preset "${e.preset}". Presets: ${n.presets.join(", ")}.`;
	let i = e.band ?? t.band, a = n.bands[i];
	for (let [t, n] of [["groove", a?.grooves ?? []], ["lead", a?.leads ?? []]]) {
		let r = e[t];
		if (r != null && !n.includes(r)) return `${i} has no ${t} "${r}". Choices: ${n.join(", ")}.`;
	}
	return null;
}
var f = (e, t) => e.preset !== void 0 && t ? {
	...t,
	...e
} : e, p = (e) => typeof e == "string" && e.trim() ? e.trim() : null;
function m(e, t) {
	let n = e && typeof e == "object" ? e : {}, r = (e) => Array.isArray(e) ? e.filter((e) => e && typeof e == "object") : [], i = (e) => {
		let n = p(e.id), r = p(e.name), i = p(e.band), a = p(e.preset);
		if (!n || !r || !i || !(i in t.bands) || !a || !t.presets.includes(a)) return null;
		let o = Number(e.volume);
		return {
			id: n,
			name: r,
			band: i,
			preset: a,
			...Number.isFinite(o) ? { volume: Math.max(0, Math.min(1, o)) } : {}
		};
	}, a = [];
	for (let e of r(n.songs)) {
		let n = i(e), r = p(e.muse), o = p(e.groove), s = p(e.lead);
		if (!n || !r || !o || !s) continue;
		let c = t.bands[n.band];
		c.grooves.includes(o) && c.leads.includes(s) && a.push({
			...n,
			muse: r,
			groove: o,
			lead: s
		});
	}
	let o = [];
	for (let e of r(n.jams)) {
		let t = i(e);
		t && o.push(t);
	}
	return {
		songs: a,
		jams: o
	};
}
function h(e, t, n, r) {
	return {
		id: r,
		name: n,
		band: e.band,
		preset: e.preset,
		muse: e.muse,
		groove: e.groove ?? t.groove,
		lead: e.lead ?? t.lead,
		volume: e.volume
	};
}
var g = (e, t, n) => ({
	id: n,
	name: t,
	band: e.band,
	preset: e.preset,
	volume: e.volume
}), _ = (e, t) => ({
	playing: !0,
	band: e.band,
	preset: e.preset,
	muse: e.muse,
	groove: e.groove,
	lead: e.lead,
	source: {
		kind: "song",
		id: e.id
	},
	...t,
	...e.volume === void 0 ? {} : { volume: e.volume }
}), v = (e, t, n) => ({
	playing: !0,
	band: e.band,
	preset: e.preset,
	muse: n,
	groove: null,
	lead: null,
	source: {
		kind: "jam",
		id: e.id
	},
	...t,
	...e.volume === void 0 ? {} : { volume: e.volume }
}), y = (e, t) => ({
	songs: e.songs.filter((e) => e.id !== t),
	jams: e.jams.filter((e) => e.id !== t)
}), ee = (e) => e.split(/[-_\s]+/).filter(Boolean).map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" "), b = {
	ah: [
		730,
		1090,
		2440
	],
	eh: [
		530,
		1840,
		2480
	],
	ee: [
		270,
		2290,
		3010
	],
	oh: [
		570,
		840,
		2410
	],
	oo: [
		300,
		870,
		2240
	],
	uh: [
		640,
		1190,
		2390
	]
};
Object.keys(b);
function x(e) {
	let t = e >>> 0;
	return function() {
		t = t + 1831565813 | 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function S(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
var C = .45, te = .16;
function w(e) {
	let t = C, n = te;
	return e < t ? .5 - .5 * Math.cos(Math.PI * e / t) : e < t + n ? Math.cos(Math.PI * (e - t) / (2 * n)) : 0;
}
var T = {
	min: [
		0,
		3,
		7
	],
	maj: [
		0,
		4,
		7
	],
	dim: [
		0,
		3,
		6
	],
	sus2: [
		0,
		2,
		7
	],
	sus4: [
		0,
		5,
		7
	]
}, ne = {
	aeolian: [
		0,
		2,
		3,
		5,
		7,
		8,
		10
	],
	dorian: [
		0,
		2,
		3,
		5,
		7,
		9,
		10
	],
	harmonic: [
		0,
		2,
		3,
		5,
		7,
		8,
		11
	],
	phrygian: [
		0,
		1,
		3,
		5,
		7,
		8,
		10
	],
	ionian: [
		0,
		2,
		4,
		5,
		7,
		9,
		11
	],
	mixolydian: [
		0,
		2,
		4,
		5,
		7,
		9,
		10
	],
	lydian: [
		0,
		2,
		4,
		6,
		7,
		9,
		11
	],
	hungarian: [
		0,
		2,
		3,
		6,
		7,
		8,
		11
	]
}, re = {
	heroic: [
		[
			[0, "min"],
			[8, "maj"],
			[10, "maj"],
			[0, "min"]
		],
		[
			[8, "maj"],
			[10, "maj"],
			[0, "min"],
			[0, "min"]
		],
		[
			[0, "min"],
			[10, "maj"],
			[8, "maj"],
			[10, "maj"]
		],
		[
			[0, "min"],
			[5, "min"],
			[10, "maj"],
			[3, "maj"]
		],
		[
			[0, "min"],
			[3, "maj"],
			[10, "maj"],
			[5, "min"]
		]
	],
	neutral: [
		[
			[0, "min"],
			[5, "min"],
			[7, "maj"],
			[0, "min"]
		],
		[
			[0, "min"],
			[8, "maj"],
			[5, "min"],
			[7, "maj"]
		],
		[
			[0, "min"],
			[8, "maj"],
			[3, "maj"],
			[7, "maj"]
		],
		[
			[0, "min"],
			[10, "maj"],
			[8, "maj"],
			[7, "maj"]
		]
	],
	dread: [
		[
			[0, "min"],
			[1, "maj"],
			[0, "min"],
			[1, "maj"]
		],
		[
			[0, "min"],
			[1, "maj"],
			[11, "dim"],
			[0, "min"]
		],
		[
			[0, "min"],
			[6, "dim"],
			[1, "maj"],
			[0, "min"]
		],
		[
			[0, "min"],
			[8, "maj"],
			[1, "maj"],
			[7, "dim"]
		]
	],
	bright: [
		[
			[0, "maj"],
			[7, "maj"],
			[9, "min"],
			[5, "maj"]
		],
		[
			[0, "maj"],
			[5, "maj"],
			[7, "maj"],
			[0, "maj"]
		],
		[
			[0, "maj"],
			[9, "min"],
			[5, "maj"],
			[7, "maj"]
		],
		[
			[0, "maj"],
			[5, "maj"],
			[0, "maj"],
			[7, "maj"]
		],
		[
			[0, "maj"],
			[2, "min"],
			[5, "maj"],
			[7, "maj"]
		]
	]
}, E = (e, t, n) => Math.max(t, Math.min(n, e)), D = (e, t) => t[Math.floor(e() * t.length)];
function ie(e, t, n) {
	return t + 12 * Math.floor(n / 7) + e[(n % 7 + 7) % 7];
}
var ae = [
	[4],
	[2, 2],
	[3, 1],
	[
		1,
		1,
		2
	],
	[
		2,
		1,
		1
	],
	[
		1,
		1,
		1,
		1
	],
	[6, 2]
];
function oe(e, t) {
	let n = [], r = 0, i = t;
	for (; r < 24;) {
		let t = r === 0 ? D(e, [
			[4],
			[3, 1],
			[2, 2],
			[6, 2]
		]) : D(e, ae);
		for (let a of t) {
			if (r >= 24) break;
			n.push({
				step: r,
				len: a,
				deg: i
			}), r += a, i = E(i + D(e, [
				-2,
				-1,
				-1,
				0,
				1,
				1,
				2,
				3
			]), -2, 7);
		}
	}
	return n.push({
		step: 24,
		len: 8,
		deg: [
			0,
			2,
			4
		].reduce((e, t) => Math.abs(t - i) < Math.abs(e - i) ? t : e, 0)
	}), n;
}
function se(e) {
	let t = [
		0,
		D(e, [
			1,
			2,
			3
		]),
		D(e, [
			0,
			1,
			2
		]),
		D(e, [
			1,
			2,
			3
		])
	], n = t.map((t, n) => n === 0 ? 0 : e() < .4 ? D(e, [
		0,
		1,
		2,
		3
	]) : t);
	return [
		...t,
		...t,
		...n,
		...e() < .5 ? t : n
	];
}
var ce = [
	[
		0,
		3,
		6,
		8,
		11,
		14
	],
	[
		0,
		6,
		8,
		14
	],
	[
		0,
		3,
		8,
		11
	],
	[
		0,
		2,
		3,
		8,
		10,
		11
	],
	[
		0,
		6,
		12
	]
];
function le(e) {
	return [
		0,
		8,
		...[
			3,
			6,
			10,
			11,
			14
		].sort(() => e() - .5).slice(0, 2)
	].sort((e, t) => e - t);
}
function ue(e = "battle") {
	let t = x(S("music|" + e)), n = 38 + Math.floor(t() * 7), r = [
		se(t),
		se(t),
		se(t)
	], i = [...ce].sort(() => t() - .5).slice(0, 2), a = [le(t), le(t)], o = D(t, [
		0,
		2,
		4
	]), s = [oe(t, o), oe(t, o === 4 ? 2 : 4)];
	return {
		seed: String(e),
		tonic: n,
		ostinatos: r,
		brass: i,
		taiko: a,
		motifs: s,
		motif: s[0],
		ostinato: r[0]
	};
}
var de = [
	[
		[0, 0],
		[0, "ans"],
		[0, 0],
		[0, 0]
	],
	[
		[0, 0],
		[1, 0],
		[0, 0],
		[1, 0]
	],
	[
		[0, 0],
		[0, "ans"],
		[1, 0],
		[1, 0]
	],
	[
		[1, 0],
		[1, "ans"],
		[0, 0],
		[0, 0]
	],
	[
		["r"],
		["r"],
		[0, 0],
		[0, 0]
	],
	[
		[1, 0],
		["r"],
		[1, "ans"],
		[0, 0]
	]
];
function fe(e, t, n, r) {
	let i = [];
	for (let a of t) {
		let t = a.deg + n;
		if (a.step < 24 && a.len >= 2 && e() < r) {
			let n = Math.floor(a.len / 2);
			i.push({
				step: a.step,
				len: n,
				deg: t
			}), i.push({
				step: a.step + n,
				len: a.len - n,
				deg: t + D(e, [
					-1,
					1,
					2
				])
			});
		} else a.step % 4 && a.step < 24 && e() < r * .6 ? i.push({
			...a,
			deg: t + D(e, [-1, 1])
		}) : i.push({
			...a,
			deg: t
		});
	}
	return i;
}
var pe = (e, t, n) => x(S(e.seed + "|" + t + "|" + n))() < .5, me = (e, t) => t > 0 && x(S(e.seed + "|breath|" + t))() < .35;
function he(e, t) {
	let n = Math.floor(t / 4) % 4;
	return n === 0 ? 0 : D(x(S(e.seed + "|key|" + n)), [
		2,
		3,
		5,
		-2,
		-3
	]);
}
function ge(e, t, n, r = {}) {
	let i = r.progressions || re, a = x(S(e.seed + "|phrase|" + t)), o = n.mood, s = E(n.wonder ?? 0, 0, 1), c = E(o + .3, 0, 1.3), l = E((o - .3) / .6, 0, 1), u = {
		heroic: c * (1 - l),
		neutral: E(1 - Math.abs(o), 0, 1),
		dread: E(-o + .3, 0, 1.3),
		bright: c * l
	}, d = a() * (u.heroic + u.neutral + u.dread + u.bright), f = "neutral";
	for (let e of [
		"heroic",
		"neutral",
		"dread",
		"bright"
	]) if ((d -= u[e]) <= 0) {
		f = e;
		break;
	}
	let p = i[f] || re[f], m = D(a, p), h = a() < .5 ? m : D(a, p), g = f === "dread" ? "phrygian" : f === "neutral" ? "harmonic" : f === "bright" ? "ionian" : a() < .3 ? "dorian" : "aeolian", _ = x(S(e.seed + "|colour|" + t));
	f === "bright" && _() < .3 && (g = "mixolydian"), _() < s * s * 1.2 && (g = f === "bright" || f === "heroic" ? "lydian" : "hungarian");
	let v = f === "heroic" || f === "bright" ? 2 : f === "dread" ? -1 : D(a, [
		1,
		2,
		-1
	]), y = t === 0 ? de[0] : D(a, de), ee = t === 0 ? 0 : .15 + .25 * a(), b = y.map(([t, n]) => t === "r" ? null : fe(a, e.motifs[t], n === "ans" ? v : n, ee));
	return {
		index: t,
		set: f,
		progression: m,
		progression2: h,
		scale: g,
		answer: v,
		key: he(e, t),
		melody: b,
		cadence: t % 2 == 0 ? 4 : 0,
		breath: me(e, t),
		orchestration: me(e, t - 1) ? "tutti" : pe(e, "orch", t) ? "brass" : "choir"
	};
}
var _e = {
	ostinato: 3,
	taiko: 5,
	brass: 7
};
function ve(e, t, n) {
	let r = _e[t], i = Math.floor(n / r), a = x(S(e.seed + "|" + t + "|" + i));
	return {
		first: i === 0,
		r: a(),
		r2: a(),
		last: n % r === r - 1
	};
}
function ye(e, t, n, r, i, a, o) {
	let s = e.melody[Math.floor(t / 2)];
	if (!s) return [];
	let c = t % 2, l = be(n, r, 0).map((e) => (e % 12 + 12) % 12), u = [];
	for (let r of s) {
		if (Math.floor(r.step / 16) !== c) continue;
		let s = r.deg;
		t === 7 && r.step >= 24 && (s = e.cadence);
		let d = ie(i, n + a, s);
		d > o && (d -= 12);
		let f = r.step % 16;
		if (f % 4 == 0) {
			for (let e of [
				0,
				-1,
				1,
				-2,
				2
			]) if (l.includes(((d + e) % 12 + 12) % 12)) {
				d += e;
				break;
			}
		}
		u.push({
			step: f,
			len: r.len,
			midi: d
		});
	}
	return u;
}
function be(e, [t, n], r) {
	let i = e + r + t;
	return t > 6 && (i -= 12), T[n].map((e) => i + e);
}
var xe = 4 / 3, Se = 8 / 3, Ce = [
	0,
	4,
	8,
	12
], we = [
	0,
	2,
	4,
	6,
	8,
	10,
	12,
	14
], Te = [...Array(16).keys()], Ee = Ce.flatMap((e) => [
	e,
	e + xe,
	e + Se
]), De = Ce.flatMap((e) => [e, e + Se]), Oe = {
	jig: {
		bass: [[.5, Ce], [.15, [0, 8]]],
		backing: {
			normal: De,
			busy: Ee
		},
		drums: {
			main: Ce,
			busy: Ce.map((e) => e + Se)
		},
		backbeat: [4, 12]
	},
	reel: {
		bass: [[.5, Ce], [.15, [0, 8]]],
		backing: {
			normal: we,
			busy: Te
		},
		drums: {
			main: Ce,
			busy: [
				2,
				6,
				10,
				14
			]
		},
		backbeat: [4, 12]
	},
	stroll: {
		bass: [[.4, [0, 8]]],
		backing: {
			normal: Ce,
			busy: we
		},
		drums: {
			main: [0, 8],
			busy: [4, 12]
		},
		backbeat: [4, 12]
	},
	drift: {
		bass: [[.6, [0, 8]]],
		backing: {
			normal: [
				0,
				3,
				6,
				10
			],
			busy: [
				0,
				2,
				3,
				6,
				8,
				10,
				11,
				14
			]
		},
		drums: {
			main: [0],
			busy: [8]
		},
		backbeat: []
	},
	swing: {
		bass: [[.1, Ce]],
		backing: {
			normal: [
				0,
				Se + 4,
				8,
				Se + 12
			],
			busy: De
		},
		drums: {
			main: [0, 8],
			busy: [Se + 4, Se + 12]
		},
		backbeat: [4, 12]
	}
}, ke = {
	folk: {
		bright: [
			[
				[0, "maj"],
				[10, "maj"],
				[5, "maj"],
				[0, "maj"]
			],
			[
				[0, "maj"],
				[5, "maj"],
				[0, "maj"],
				[7, "maj"]
			],
			[
				[0, "maj"],
				[7, "maj"],
				[5, "maj"],
				[0, "maj"]
			],
			[
				[0, "maj"],
				[2, "min"],
				[7, "maj"],
				[0, "maj"]
			]
		],
		heroic: [
			[
				[0, "min"],
				[5, "maj"],
				[0, "min"],
				[10, "maj"]
			],
			[
				[0, "min"],
				[10, "maj"],
				[5, "maj"],
				[0, "min"]
			],
			[
				[0, "min"],
				[3, "maj"],
				[10, "maj"],
				[0, "min"]
			]
		],
		neutral: [
			[
				[0, "min"],
				[10, "maj"],
				[8, "maj"],
				[10, "maj"]
			],
			[
				[0, "min"],
				[5, "min"],
				[10, "maj"],
				[0, "min"]
			],
			[
				[0, "min"],
				[8, "maj"],
				[10, "maj"],
				[0, "min"]
			]
		],
		dread: [[
			[0, "min"],
			[8, "maj"],
			[0, "min"],
			[7, "min"]
		], [
			[0, "min"],
			[1, "maj"],
			[0, "min"],
			[10, "min"]
		]]
	},
	hymn: {
		bright: [
			[
				[0, "maj"],
				[5, "maj"],
				[0, "maj"],
				[0, "maj"]
			],
			[
				[0, "maj"],
				[9, "min"],
				[5, "maj"],
				[0, "maj"]
			],
			[
				[0, "sus4"],
				[0, "maj"],
				[5, "maj"],
				[0, "maj"]
			],
			[
				[0, "maj"],
				[4, "min"],
				[5, "maj"],
				[0, "maj"]
			]
		],
		heroic: [
			[
				[0, "min"],
				[5, "min"],
				[0, "min"],
				[0, "min"]
			],
			[
				[0, "min"],
				[8, "maj"],
				[5, "min"],
				[0, "min"]
			],
			[
				[0, "sus2"],
				[0, "min"],
				[10, "maj"],
				[0, "min"]
			]
		],
		neutral: [[
			[0, "sus2"],
			[5, "sus2"],
			[0, "sus2"],
			[7, "sus4"]
		], [
			[0, "min"],
			[5, "min"],
			[3, "maj"],
			[0, "min"]
		]],
		dread: [[
			[0, "min"],
			[1, "maj"],
			[0, "min"],
			[0, "min"]
		], [
			[0, "sus2"],
			[1, "maj"],
			[6, "dim"],
			[0, "min"]
		]]
	},
	eerie: {
		bright: [[
			[0, "maj"],
			[8, "maj"],
			[0, "maj"],
			[1, "maj"]
		], [
			[0, "maj"],
			[4, "maj"],
			[8, "maj"],
			[0, "maj"]
		]],
		heroic: [[
			[0, "min"],
			[4, "maj"],
			[0, "min"],
			[8, "min"]
		]],
		neutral: [[
			[0, "min"],
			[3, "min"],
			[6, "dim"],
			[0, "min"]
		], [
			[0, "min"],
			[11, "dim"],
			[8, "maj"],
			[7, "maj"]
		]],
		dread: [
			[
				[0, "min"],
				[1, "maj"],
				[6, "dim"],
				[0, "min"]
			],
			[
				[0, "min"],
				[6, "dim"],
				[0, "min"],
				[6, "dim"]
			],
			[
				[0, "min"],
				[11, "maj"],
				[0, "min"],
				[1, "maj"]
			]
		]
	}
}, Ae = (e, t) => e < t ? e + 12 : e, je = (e, t = 93) => {
	for (; e > t;) e -= 12;
	return e;
}, Me = (e, t) => e.articulation === "plucked" ? 1 : e.articulation === "detached" ? t > 2 ? t : t * .6 : t, Ne = {
	bass: {
		gentle(e, t) {
			let { I: n, low: r } = t;
			if (n <= .05) return;
			let i = Ae(r[0], 33);
			t.add(e.inst, 0, n > .45 ? 8 : 16, [i], .4 + .35 * n), n > .45 && t.add(e.inst, 8, 8, [n > .7 ? Ae(r[2], 33) : i], .35 + .3 * n);
		},
		walking(e, t) {
			let { I: n, low: r, tonic: i, nextChord: a } = t;
			if (n <= .08) return;
			let o = be(i, a, 0)[0], s = [
				r[0],
				r[1],
				r[2],
				o + (o > r[2] ? -1 : 1)
			].map((e) => Ae(e, 31)), c = n > .25 ? [
				0,
				1,
				2,
				3
			] : [0, 2];
			for (let r of c) t.add(e.inst, r * 4, n > .25 ? 3 : 7, [s[r]], .45 + .3 * n + (r === 0 ? .08 : 0));
		}
	},
	backing: {
		arpeggio(e, t) {
			let { B: n, groove: r, pad: i, low: a, cycles: o } = t;
			if (n <= .04) return;
			let s = [
				Ae(a[0] + 12, 40),
				...i,
				i[0] + 12,
				i[1] + 12
			], c = [
				0,
				1,
				2,
				3,
				4,
				5,
				4,
				3,
				2,
				1
			], l = Math.floor(o.ostinato.r * 3);
			(n > .6 ? r.backing.busy : r.backing.normal).forEach((r, i) => t.add(e.inst, r, 4, [s[c[(i + l) % c.length]]], (i === 0 ? .62 : .42) * (.55 + .45 * n)));
		},
		strum(e, t) {
			let { B: n, groove: r, pad: i, low: a } = t;
			if (n <= .12) return;
			let o = [
				Ae(a[0] + 12, 40),
				...i,
				i[0] + 12
			];
			for (let i of n > .6 ? r.backing.busy : r.backing.normal) {
				let r = i % 4 == 0;
				(r ? o : [...o].reverse().slice(0, 3)).forEach((a, o) => t.add(e.inst, i + o * .06, 2, [a], (r ? .55 : .36) * (.5 + .5 * n)));
			}
		}
	},
	drums: { hand(e, t) {
		let { B: n, I: r, barInPhrase: i, groove: a, drumSteps: o, drop: s } = t;
		if (n > .18) {
			for (let r of o) t.add(e.inst, r, 1, [], (r === 0 ? .75 : .5) * (.6 + .4 * n), { low: r === 0 });
			if (n > .6) for (let r of a.drums.busy) t.add(e.inst, r, 1, [], .3 + .2 * n);
			if (i === 7 && r > .5 && !s) for (let n of a.backing.busy.filter((e) => e >= 12)) t.add(e.inst, n, 1, [], .45);
		}
		s && t.add(e.inst, 12, 1, [], .5);
	} },
	hats: { brushes(e, t) {
		let { B: n, groove: r } = t;
		if (n > .15) for (let i of r.backing.normal) t.add(e.inst, i, 1, [], (i % 4 == 0 ? .3 : .2) * (.6 + .5 * n));
	} },
	choir: { chant(e, t) {
		let { I: n, low: r, phrase: i, barInPhrase: a } = t;
		if (n <= .08 || a % 2) return;
		let o = Ae(r[0] + 12, 45), s = n > .5 ? [
			o,
			Ae(r[2] + 12, 45),
			o + 12
		] : [o, Ae(r[2] + 12, 45)];
		t.add(e.inst, 0, 30, s, .3 + .35 * n, { vowel: i.set === "bright" ? "ah" : "oo" });
	} },
	tune: { gentle(e, t) {
		let { I: n, phrase: r, barInPhrase: i, tonic: a, chord: o, scale: s, lead: c, rng: l } = t;
		if (!(n <= .05)) for (let e of ye(r, i, a, o, s, 24, 88)) n < .3 && e.len < 2 && e.step % 4 || t.add(c.inst, e.step, Me(c, e.len), [je(e.midi + (c.octave || 0))], .35 + .45 * n + (e.step === 0 ? .08 : 0) + .04 * l(), c.opt || {});
	} },
	sparkle: { chimes(e, t) {
		let { W: n, I: r, pad: i, material: a, bar: o } = t, s = E(.15 + .85 * n, 0, 1), c = x(S(a.seed + "|chimes|" + o));
		if (c() > s) return;
		let l = [
			i[0],
			i[1],
			i[2],
			i[0] + 12
		].map((e) => je(e + 24)), u = 1 + Math.round(s * (1 + 3 * r) * c());
		for (let n = 0; n < u; n++) {
			let n = Math.floor(c() * 8) * 2;
			t.add(e.inst, n, 6, [l[Math.floor(c() * l.length)]], .22 + .3 * s * c(), e.opt || {});
		}
	} }
}, Pe = {
	hey: {
		vowel: "eh",
		onset: "h"
	},
	ho: {
		vowel: "oh",
		onset: "h"
	},
	yo: {
		vowel: "oh",
		onset: "y"
	},
	heave: {
		vowel: "ee",
		onset: "h",
		to: "ee"
	},
	way: {
		vowel: "eh",
		onset: "w"
	},
	haul: {
		vowel: "ah",
		onset: "h",
		to: "oo"
	},
	a: {
		vowel: "uh",
		onset: null,
		to: "uh"
	}
}, Fe = {
	heyHo: [[
		0,
		4,
		"hey"
	], [
		8,
		6,
		"ho"
	]],
	yoHo: [[
		0,
		4,
		"yo"
	], [
		8,
		6,
		"ho"
	]],
	yoHoHo: [
		[
			0,
			4,
			"yo"
		],
		[
			8,
			4,
			"ho"
		],
		[
			16,
			8,
			"ho"
		]
	],
	heaveHo: [[
		0,
		8,
		"heave"
	], [
		16,
		8,
		"ho"
	]],
	wayHey: [[
		0,
		4,
		"way"
	], [
		8,
		6,
		"hey"
	]],
	haulAway: [
		[
			0,
			6,
			"haul"
		],
		[
			8,
			2,
			"a"
		],
		[
			12,
			8,
			"way"
		]
	]
}, Ie = {
	melodic: [
		"strings",
		"choir",
		"brass",
		"lead",
		"bass",
		"pizz",
		"reed",
		"tuba",
		"harp",
		"lute",
		"flute",
		"bells",
		"musicbox",
		"organ"
	],
	percussion: [
		"taiko",
		"tom",
		"snare",
		"hat",
		"shaker",
		"crash",
		"clank",
		"drip",
		"handdrum"
	]
}, Le = [
	0,
	2,
	4,
	6,
	8,
	10,
	12,
	14
], Re = [...Array(16).keys()], ze = {
	driving: {
		bass: [
			[.8, [
				0,
				2,
				3,
				4,
				6,
				7,
				8,
				10,
				11,
				12,
				14,
				15
			]],
			[.5, Le],
			[.3, [0, 8]]
		],
		backing: {
			normal: Le,
			busy: Re
		},
		drums: {
			main: "muse",
			busy: [3, 11]
		},
		backbeat: [4, 12]
	},
	gallop: {
		bass: [
			[.8, [
				0,
				2,
				3,
				4,
				6,
				7,
				8,
				10,
				11,
				12,
				14,
				15
			]],
			[.5, Le],
			[.3, [0, 8]]
		],
		backing: {
			normal: [
				0,
				2,
				4,
				6,
				8,
				10,
				12,
				14
			],
			busy: [
				0,
				2,
				3,
				4,
				6,
				7,
				8,
				10,
				11,
				12,
				14,
				15
			]
		},
		drums: {
			main: [
				0,
				2,
				3,
				8,
				10,
				11
			],
			busy: [3, 11]
		},
		backbeat: [4, 12]
	},
	halftime: {
		bass: [
			[.8, [
				0,
				2,
				3,
				4,
				6,
				7,
				8,
				10,
				11,
				12,
				14,
				15
			]],
			[.5, Le],
			[.3, [0, 8]]
		],
		backing: {
			normal: Le,
			busy: Le
		},
		drums: {
			main: [0, 10],
			busy: [3, 11]
		},
		backbeat: [8],
		backbeatVel: 1.25
	},
	limp: {
		bass: [[.6, [
			0,
			3,
			6,
			10,
			12,
			14
		]], [.3, [
			0,
			6,
			12
		]]],
		backing: {
			normal: Le,
			busy: Le
		},
		drums: {
			main: [
				0,
				6,
				12
			],
			busy: [
				3,
				9,
				14
			]
		},
		backbeat: [4, 12]
	},
	creep: {
		bass: [[.6, [
			0,
			6,
			10,
			14
		]], [.3, [0, 10]]],
		backing: {
			normal: Le,
			busy: Le
		},
		drums: {
			main: [0, 10],
			busy: [7, 14]
		},
		backbeat: [8]
	},
	scurry: {
		bass: [[.6, Le], [.3, [
			0,
			4,
			8,
			12
		]]],
		backing: {
			normal: Le,
			busy: Re
		},
		drums: {
			main: [
				0,
				4,
				8,
				12
			],
			busy: [
				2,
				10,
				14,
				15
			]
		},
		backbeat: [4, 12]
	},
	...Oe
}, Be = {
	orchestral: re,
	grimy: {
		heroic: [
			[
				[0, "min"],
				[5, "min"],
				[0, "min"],
				[7, "maj"]
			],
			[
				[0, "min"],
				[10, "maj"],
				[8, "maj"],
				[7, "maj"]
			],
			[
				[0, "min"],
				[3, "maj"],
				[5, "min"],
				[7, "maj"]
			]
		],
		neutral: [
			[
				[0, "min"],
				[8, "maj"],
				[7, "maj"],
				[0, "min"]
			],
			[
				[0, "min"],
				[0, "min"],
				[5, "min"],
				[7, "maj"]
			],
			[
				[0, "min"],
				[1, "maj"],
				[0, "min"],
				[7, "maj"]
			]
		],
		dread: [[
			[0, "min"],
			[1, "maj"],
			[0, "min"],
			[6, "dim"]
		], [
			[0, "min"],
			[6, "dim"],
			[5, "min"],
			[1, "maj"]
		]]
	},
	...ke
}, Ve = {
	dry: .2,
	room: .6,
	hall: 1,
	tunnel: 1.5,
	cavern: 2
}, He = [
	"takeTurns",
	"breath",
	"makeRoom",
	"slowDread",
	"climax"
], Ue = {
	pad: {
		chord(e, t) {
			let { pad: n, I: r, T: i } = t, a = r < .2 ? [
				n[0],
				n[2],
				n[0] + 12
			] : [...n, n[0] + 12];
			t.W > .35 && a.push(n[0] + 14), i > .85 && a.push(n[0] - 6), t.add(e.inst, 0, 16, a, .2 + .6 * r, { style: i > .5 ? "tremolo" : "legato" });
		},
		drone(e, t) {
			let { low: n, I: r, T: i } = t, a = [n[0] + 12, n[0] + 19];
			i > .85 && a.push(n[0] + 18), t.add(e.inst, 0, 16, a, .12 + .3 * r, { style: i > .5 ? "tremolo" : "legato" });
		}
	},
	ambience: { drips(e, t) {
		let { rng: n, T: r } = t;
		n() < .4 + .4 * r && t.add(e.inst, Math.floor(n() * 16), 1, [], .35 + .3 * n(), { pitch: .8 + .6 * n() }), r > .6 && n() < .5 && t.add(e.inst, Math.floor(n() * 16), 1, [], .3, { pitch: 1 + .5 * n() });
	} },
	bass: {
		orchestral(e, t) {
			let { I: n, T: r, tonic: i, low: a } = t;
			if (n <= .1) return;
			let o = t.bassPattern(), s = n > .5 ? 1.5 : o.length === 1 ? 16 : 8, c = r > .6 ? i : a[0];
			for (let r of o) t.add(e.inst, r, s, [c + (n > .65 && r % 4 == 2 ? 12 : 0)], .6 + .3 * n + (r % 4 == 0 ? .1 : 0));
		},
		oompah(e, t) {
			let { I: n, tonic: r, low: i, nextChord: a } = t;
			if (n <= .1) return;
			let o = t.bassPattern(), s = be(r, a, 0)[0];
			for (let r of o) {
				let a = r % 8 == 6 && o.length > 3 ? i[2] - 12 : i[0];
				r === o.at(-1) && r >= 10 && n > .3 && s !== i[0] && (a = s + (s > i[0] ? -1 : 1)), a < 28 && (a += 12);
				let c = o.length === 1 ? 12 : r === 0 ? 2.5 : 1.5;
				t.add(e.inst, r, c, [a], .55 + .35 * n + (r === 0 ? .1 : 0));
			}
		}
	},
	backing: {
		ostinato(e, t) {
			let { B: n, groove: r, pad: i, material: a } = t;
			if (n <= .25) return;
			let o = [...i, i[0] + 12], s = a.ostinatos[t.variant(t.cycles.ostinato, a.ostinatos.length)];
			for (let i of n < .55 ? r.backing.normal : r.backing.busy) t.add(e.inst, i, 1, [o[s[i]] ?? o[0]], (i % 4 == 0 ? .75 : .5) * (.45 + .55 * n), { style: "spiccato" });
		},
		picking(e, t) {
			let { B: n, T: r, groove: i, pad: a, material: o, barInPhrase: s, drop: c, drumSteps: l } = t;
			if (n <= .25) return;
			let u = [...a, a[0] + 12], d = o.ostinatos[t.cycles.ostinato.r < .6 ? 0 : 1];
			for (let a of n > .7 ? i.backing.busy : i.backing.normal) {
				let i = u[d[a]] ?? u[0];
				a % 4 == 3 && r > .3 && (i += 1), t.add(e.inst, a, 1, [i], (l.includes(a) ? .85 : .5) * (.45 + .55 * n));
			}
			if (n > .65 && (s === 3 || s === 7) && !c) for (let [n, r] of [
				12,
				13,
				14,
				15
			].entries()) t.add(e.inst, r, 1, [a[0] + 12 - 4 + n], .6 + .08 * n);
		}
	},
	drums: {
		war(e, t) {
			let { B: n, I: r, barInPhrase: i, groove: a, drumSteps: o, cycles: s, drop: c } = t;
			if (n > .35) {
				let n = i === 7 && r > .6, c = s.drums.last && !n && s.drums.r2 < .6 && r > .5;
				for (let r of o) !(n && r >= 12) && !(c && r >= 14) && t.add(e.inst, r, 1, [], r === 0 ? 1 : .75);
				if (r > .75) for (let n of a.drums.busy) o.includes(n) || t.add(e.inst, n, 1, [], .55);
				if (n) for (let n of [
					12,
					13,
					14,
					15
				]) t.add(e.inst, n, 1, [], .6 + .1 * (n - 12));
				if (c) for (let n of [14, 15]) t.add(e.inst, n, 1, [], .7);
			}
			if (c) for (let n of [
				13,
				14,
				15
			]) t.add(e.inst, n, 1, [], .55 + .15 * (n - 13));
		},
		pots(e, t) {
			let { B: n, barInPhrase: r, groove: i, drumSteps: a, drop: o } = t;
			if (n > .35) {
				for (let n of a) t.add(e.inst, n, 1, [], n === 0 ? .9 : .7, { low: n === 0 });
				if (n > .75) for (let n of i.drums.busy) t.add(e.inst, n, 1, [], .5);
				if (r === 7 && n > .6) for (let n of [
					12,
					13,
					14,
					15
				]) t.add(e.inst, n, 1, [], .5 + .12 * (n - 12));
			}
			if (o) for (let n of [
				13,
				14,
				15
			]) t.add(e.inst, n, 1, [], .55 + .15 * (n - 13));
		}
	},
	backbeat: {
		snare(e, t) {
			let { B: n, groove: r } = t;
			if (n > .55) for (let i of r.backbeat) t.add(e.inst, i, 1, [], (.5 + .3 * n) * (r.backbeatVel || 1));
		},
		clank(e, t) {
			let { B: n, groove: r, material: i, bar: a } = t;
			if (n <= .45) return;
			let o = .9 + .3 * ve(i, "taiko", a).r;
			for (let i of r.backbeat) t.add(e.inst, i, 1, [], .45 + .35 * n, { pitch: o });
			n > .85 && t.add(e.inst, 10, 1, [], .35, { pitch: o * 1.4 });
		}
	},
	hats: {
		straight(e, t) {
			let { B: n, choirOn: r } = t;
			if (n > .5) for (let i = 0; i < 16; i += n > .8 && !(t.tricks.makeRoom && r) ? 1 : 2) t.add(e.inst, i, 1, [], i % 4 == 0 ? .6 : .35);
		},
		swung(e, t) {
			let { B: n } = t;
			if (n > .5) for (let r = 0; r < 16; r += n > .8 ? 1 : 2) t.add(e.inst, r % 4 == 2 ? r + .35 : r, 1, [], r % 4 == 0 ? .35 : .22);
		}
	},
	accent: { phrase(e, t) {
		t.I > .6 && t.barInPhrase === 0 && t.add(e.inst, 0, e.len ?? 1, [], .8, e.opt || {});
	} },
	stabs: {
		orchestral(e, t) {
			let { brassOn: n, brassLight: r, material: i, pad: a, B: o, T: s } = t;
			if (!n) return;
			let c = r ? [0] : i.brass[t.variant(t.cycles.stabs, i.brass.length)];
			for (let n of c) t.add(e.inst, n, n === 0 ? 3 : 1.5, a.map((e) => e), (.4 + .6 * o) * (r ? .75 : 1));
			s > .8 && t.add(e.inst, 0, 16, [a[0] - 11], .45, { swell: !0 });
		},
		grunt(e, t) {
			let { B: n, low: r, drumSteps: i } = t;
			if (n > .75) for (let a of i.slice(0, 2)) t.add(e.inst, a, 1.5, [r[0], r[2]].map((e) => e < 34 ? e + 12 : e), .6 + .3 * n);
		}
	},
	choir: {
		orchestral(e, t) {
			let { choirOn: n, phrase: r, tonic: i, chord: a, T: o, I: s } = t;
			if (!n) return;
			let c = be(i, a, 12), l;
			r.set === "dread" ? (l = [c[0], c[0] + 12], c[2] - c[0] === 7 && l.push(c[2])) : (l = [...be(i, a, 24), c[0]], o > .7 && l.push(c[0] + 1)), t.add(e.inst, 0, 16, l, .5 + .3 * s, { vowel: r.set === "dread" || o > .6 ? "oo" : "ah" });
		},
		crew(e, t) {
			let { phrase: n, low: r, I: i, T: a, material: o, barInPhrase: s } = t;
			if (!(i > .7 || a > .5 && i > .4)) return;
			let c = r[0] + 12, l = [c, r[2] + 12];
			if (n.set === "dread") return t.add(e.inst, 0, 16, l, .35 + .2 * i, { vowel: "oo" });
			let u = s >> 2, d = s & 3, f = e.chants?.length ? e.chants : Object.keys(Fe), p = x(S(o.seed + "|chant|" + n.index + "|" + u))(), m = Fe[f[Math.floor(p * f.length) % f.length]] || Fe.heyHo, h = 4 - (Math.floor(Math.max(...m.map(([e]) => e)) / 16) + 1);
			for (let [n, r, a] of m) {
				if (d < h || Math.floor(n / 16) !== d - h) continue;
				let { vowel: o, onset: s, to: u } = Pe[a];
				t.add(e.inst, n % 16, r, [...l, c + 12], .5 + .45 * i, {
					vowel: o,
					onset: s,
					to: u,
					shout: !0
				});
			}
		}
	},
	tune: {
		soaring(e, t) {
			let { I: n, phrase: r, barInPhrase: i, tonic: a, chord: o, scale: s, lead: c, rng: l } = t;
			if (n <= .45) return;
			let u = t.tricks.climax && n > .9 && r.index % 2 ? 12 : 0;
			for (let e of ye(r, i, a, o, s, 24 + u, 90)) t.add(c.inst, e.step, We(c, e.len), [e.midi + (c.octave || 0)], .55 + .35 * n + (e.step === 0 ? .1 : 0) + .05 * l(), c.opt || {});
		},
		sly(e, t) {
			let { I: n, phrase: r, barInPhrase: i, tonic: a, chord: o, scale: s, lead: c, rng: l } = t;
			if (!(n <= .45)) for (let e of ye(r, i, a, o, s, 12, 76)) t.add(c.inst, e.step, We(c, e.len), [e.midi + (c.octave || 0)], .55 + .35 * n + .05 * l(), c.opt || {});
		}
	}
};
for (let [e, t] of Object.entries(Ne)) Ue[e] = {
	...Ue[e],
	...t
};
function We(e, t) {
	return e.articulation === "plucked" ? 1 : e.articulation === "detached" ? t > 2 ? t : t * .6 : t;
}
function Ge(e, t, n, r, i, a) {
	let o = t.tonic + n.key, s = E(i.intensity, 0, 1), c = E(i.tension, 0, 1), l = E(i.wonder ?? 0, 0, 1), u = r >= 4, d = e.tricks, f = d.slowDread && n.set === "dread", p = f ? n.progression : u ? n.progression2 : n.progression, m = f ? p[r >> 1] : p[r % 4], h = f ? p[(r + 1 >> 1) % 4] : p[(r + 1) % 4], g = n.index * 8 + r, _ = d.breath && r === 7 && n.breath && s > .5, v = _ ? Math.min(s, .3) : s, y = e.grooveTable[a.groove] || e.grooveTable[e.grooves[0]], ee = {
		ostinato: ve(t, "ostinato", g),
		drums: ve(t, "taiko", g),
		stabs: ve(t, "brass", g)
	}, b = (e, t) => e.first || e.r < .55 ? 0 : 1 + Math.floor((e.r - .55) / .45 * (t - 1)), C = y.drums.main === "muse" ? t.taiko[b(ee.drums, t.taiko.length)] : y.drums.main, te = n.orchestration === "tutti" || s >= .95, w = e.has.orchestralStabs && v > .6, T = d.takeTurns && w && !te, re = e.has.choir && (v > .7 || c > .5 && v > .4) && !(T && n.orchestration === "brass"), D = T && re, ie = [], ae = {
		tricks: d,
		material: t,
		phrase: n,
		barInPhrase: r,
		bar: g,
		tonic: o,
		I: s,
		T: c,
		W: l,
		B: v,
		drop: _,
		chord: m,
		nextChord: h,
		scale: ne[n.scale],
		pad: be(o, m, 12),
		low: be(o, m, 0),
		groove: y,
		cycles: ee,
		variant: b,
		drumSteps: C,
		lead: e.leadSpecs[a.lead] || e.leadSpecs[e.leads[0]],
		brassOn: w,
		brassLight: D,
		choirOn: re,
		rng: x(S(t.seed + "|" + e.salt + "bar|" + n.index + "|" + r)),
		add: (e, t, n, r, i, a = {}) => ie.push({
			inst: e,
			step: t,
			len: n,
			notes: r,
			vel: i,
			opt: a
		}),
		bassPattern: () => (y.bass.find(([e]) => s > e) || [0, [0]])[1]
	};
	for (let t of e.parts) Ue[t.part][t.style](t, ae);
	return !e.has.sparkle && l > .5 && Ue.sparkle.chimes({
		part: "sparkle",
		inst: "bells"
	}, {
		...ae,
		W: (l - .5) * 2
	}), {
		chord: m,
		events: ie
	};
}
var Ke = {
	hit: { at: "beat" },
	danger: { at: "beat" },
	victory: {
		at: "bar",
		ends: !0
	},
	discovery: { at: "beat" },
	ominous: { at: "beat" },
	critical: { at: "beat" },
	fumble: { at: "beat" },
	triumph: { at: "bar" },
	milestone: { at: "bar" },
	reveal: {
		at: "bar",
		hush: !0
	},
	defeat: {
		at: "bar",
		hush: !0
	},
	rest: {
		at: "bar",
		hush: !0
	}
}, qe = Object.keys(Ke), O = (e, t, n, r, i = .8) => ({
	role: e,
	step: t,
	len: n,
	notes: r,
	vel: i
}), Je = (e, t = .8, n = !1) => ({
	role: "hit",
	step: e,
	len: 1,
	notes: [],
	vel: t,
	big: n
}), Ye = {
	discovery: [
		...[
			0,
			7,
			12,
			14
		].map((e, t) => O("lead", t, t === 3 ? 6 : 1.5, [24 + e], .9 + .03 * t)),
		O("chord", 0, 8, [
			12,
			14,
			19
		], .7),
		O("bell", 3, 8, [26], .75)
	],
	ominous: [
		O("bass", 0, 14, [0, 1], .7),
		{
			...O("chord", 0, 14, [12, 18], .55),
			swell: !0
		},
		Je(0, .6)
	],
	critical: [
		...[
			0,
			4,
			7
		].map((e, t) => O("lead", t * .5, .5, [24 + e], .85)),
		O("lead", 1.5, 6, [36], .95),
		O("chord", 2, 6, [
			12,
			19,
			24
		], .8),
		Je(2, 1, !0)
	],
	fumble: [
		...[
			5,
			4,
			3
		].map((e, t) => O("lead", t * 2, 1.8, [24 + e], .95)),
		O("lead", 6, 8, [26], .9),
		O("bass", 6, 6, [0], .75)
	],
	triumph: [
		O("lead", 0, 2, [31], .85),
		O("lead", 2, 8, [36], .9),
		O("chord", 0, 2, [
			17,
			21,
			24
		], .75),
		O("chord", 2, 10, [
			12,
			16,
			19
		], .85),
		O("bass", 0, 2, [5], .75),
		O("bass", 2, 10, [0], .85),
		Je(0, .8),
		Je(2, 1, !0)
	],
	milestone: [
		...[
			0,
			7,
			12
		].map((e, t) => O("lead", t * 2, t === 2 ? 10 : 2, [24 + e], .85 + .05 * t)),
		O("chord", 4, 10, [
			12,
			19,
			24
		], .85),
		O("bass", 4, 10, [0], .85),
		Je(0, .7),
		Je(2, .8),
		Je(4, 1, !0),
		O("bell", 4, 10, [36], .7)
	],
	reveal: [
		Je(0, 1, !0),
		O("bass", 0, 14, [0], .9),
		{
			...O("chord", 0, 14, [
				12,
				13,
				19
			], .8),
			swell: !0
		},
		O("lead", 4, 4, [31], .8),
		O("lead", 8, 8, [30], .85)
	],
	defeat: [
		O("lead", 0, 4, [27], .7),
		O("lead", 4, 4, [26], .65),
		O("lead", 8, 8, [24], .6),
		O("chord", 0, 16, [
			12,
			15,
			19
		], .45),
		O("bass", 0, 16, [0], .55)
	],
	rest: [
		O("chord", 0, 8, [
			17,
			21,
			24
		], .5),
		O("chord", 8, 8, [
			12,
			19,
			24
		], .5),
		O("bass", 0, 8, [5], .5),
		O("bass", 8, 8, [0], .5),
		O("lead", 8, 8, [31], .45),
		O("bell", 8, 8, [31], .4)
	]
};
function Xe(e) {
	let t = (t) => e.parts.find((e) => e.part === t), n = e.leadSpecs[e.leads[0]], r = t("pad") || t("backing") || t("stabs"), i = t("drums") || t("accent");
	return {
		lead: {
			inst: n.inst,
			opt: n.opt || {}
		},
		chord: r ? {
			inst: r.inst,
			opt: r.inst === "strings" ? { style: "legato" } : {}
		} : {
			inst: n.inst,
			opt: n.opt || {}
		},
		bass: t("bass") ? {
			inst: t("bass").inst,
			opt: {}
		} : null,
		hit: i ? {
			inst: i.inst,
			opt: i.opt || {}
		} : null,
		bell: t("sparkle") ? {
			inst: t("sparkle").inst,
			opt: t("sparkle").opt || {}
		} : null
	};
}
function Ze(e, t) {
	let n = Ye[e];
	if (!n) return [];
	let r = Xe(t), i = [];
	for (let e of n) {
		let t = r[e.role];
		if (!t) continue;
		let n = {
			...t.opt,
			cue: !0
		};
		e.swell && (n.swell = !0), e.big && t.inst === "taiko" && (n.big = !0), e.big && (t.inst === "tom" || t.inst === "handdrum") && (n.low = !0), i.push({
			inst: t.inst,
			step: e.step,
			len: e.len,
			notes: e.notes,
			vel: e.vel,
			opt: n
		});
	}
	return i;
}
var Qe = [
	0,
	4,
	7
], $e = [
	5,
	9,
	12
], et = [
	7,
	11,
	14
], tt = (e, t) => e.map((e) => e + t), nt = [
	...[
		[0, 1.5],
		[2, 1.5],
		[4, 1.5]
	].map(([e, t]) => ({
		inst: "brass",
		step: e,
		len: t,
		notes: tt(Qe, 12),
		vel: .9
	})),
	{
		inst: "brass",
		step: 6,
		len: 4,
		notes: tt($e, 12),
		vel: .95
	},
	{
		inst: "brass",
		step: 10,
		len: 4,
		notes: tt(et, 12),
		vel: .95
	},
	{
		inst: "brass",
		step: 14,
		len: 18,
		notes: tt(Qe, 12),
		vel: 1
	},
	...[
		[0, 7],
		[2, 7],
		[4, 7],
		[6, 9],
		[10, 11],
		[14, 12]
	].map(([e, t], n) => ({
		inst: "lead",
		step: e,
		len: n === 5 ? 18 : e < 6 ? 1.5 : 4,
		notes: [24 + t],
		vel: .9
	})),
	{
		inst: "strings",
		step: 6,
		len: 4,
		notes: tt($e, 12),
		vel: .7
	},
	{
		inst: "strings",
		step: 10,
		len: 4,
		notes: tt(et, 12),
		vel: .75
	},
	{
		inst: "strings",
		step: 14,
		len: 20,
		notes: [...tt(Qe, 12), 24],
		vel: .85
	},
	{
		inst: "choir",
		step: 14,
		len: 20,
		notes: [...tt(Qe, 24), 12],
		vel: .8,
		opt: { vowel: "ah" }
	},
	...[
		0,
		6,
		10
	].map((e) => ({
		inst: "taiko",
		step: e,
		len: 1,
		vel: .8
	})),
	{
		inst: "taiko",
		step: 14,
		len: 1,
		vel: 1,
		opt: { big: !0 }
	},
	{
		inst: "crash",
		step: 14,
		len: 16,
		vel: 1
	},
	{
		inst: "bass",
		step: 6,
		len: 4,
		notes: [5],
		vel: .8
	},
	{
		inst: "bass",
		step: 10,
		len: 4,
		notes: [7],
		vel: .8
	},
	{
		inst: "bass",
		step: 14,
		len: 18,
		notes: [0],
		vel: .9
	}
], rt = {
	name: "Godslayer Philharmonic",
	description: "A big fantasy orchestra: strings, brass, choir and war drums. Fighting a god.",
	chords: "orchestral",
	grooves: [
		"driving",
		"gallop",
		"halftime"
	],
	leads: {
		brass: { inst: "lead" },
		strings: {
			inst: "strings",
			opt: { style: "legato" }
		}
	},
	parts: {
		pad: {
			inst: "strings",
			style: "chord"
		},
		bass: {
			inst: "bass",
			style: "orchestral"
		},
		backing: {
			inst: "strings",
			style: "ostinato"
		},
		drums: {
			inst: "taiko",
			style: "war"
		},
		backbeat: {
			inst: "snare",
			style: "snare"
		},
		hats: {
			inst: "hat",
			style: "straight"
		},
		accent: {
			inst: "crash",
			style: "phrase",
			len: 16
		},
		stabs: {
			inst: "brass",
			style: "orchestral"
		},
		choir: {
			inst: "choir",
			style: "orchestral"
		},
		tune: { style: "soaring" }
	},
	tricks: {
		takeTurns: !0,
		breath: !0,
		makeRoom: !0,
		slowDread: !0,
		climax: !0
	},
	presets: [
		"battle",
		"skirmish",
		"heroic",
		"boss",
		"dread",
		"chase"
	],
	tempo: 1,
	room: "hall",
	salt: "",
	stingers: {
		hit: [
			{
				inst: "taiko",
				step: 0,
				len: 1,
				vel: 1,
				opt: { big: !0 }
			},
			{
				inst: "crash",
				step: 0,
				len: 16,
				vel: 1
			},
			{
				inst: "brass",
				step: 0,
				len: 4,
				notes: [
					12,
					15,
					19,
					24
				],
				vel: 1
			},
			{
				inst: "strings",
				step: 0,
				len: 2,
				notes: [0, 12],
				vel: 1,
				opt: { style: "spiccato" }
			},
			{
				inst: "bass",
				step: 0,
				len: 4,
				notes: [0],
				vel: 1
			}
		],
		danger: [
			{
				inst: "brass",
				step: 0,
				len: 16,
				notes: [
					12,
					13,
					18
				],
				vel: .9,
				opt: { swell: !0 }
			},
			{
				inst: "choir",
				step: 0,
				len: 16,
				notes: [
					12,
					13,
					18
				],
				vel: .8,
				opt: {
					vowel: "oo",
					swell: !0
				}
			},
			...[
				12,
				13,
				14,
				15
			].map((e) => ({
				inst: "taiko",
				step: e,
				len: 1,
				vel: .5 + .12 * (e - 12)
			})),
			{
				inst: "taiko",
				step: 16,
				len: 1,
				vel: 1,
				opt: { big: !0 }
			}
		],
		victory: nt
	}
}, k = 4 / 3, it = {
	name: "Sewer Jacks",
	description: "A junk band in a wet tunnel: twangy plucked strings, tuba, washboard, pots and pipes, clinking bottles. Knee-deep in muck, fighting ratmen.",
	chords: "grimy",
	grooves: [
		{
			name: "stumble",
			bass: [[.5, [
				0,
				2 * k,
				8,
				8 + 2 * k
			]], [.2, [0, 8]]],
			backing: {
				normal: [
					0,
					2 * k,
					4 + 2 * k,
					8,
					12,
					12 + 2 * k
				],
				busy: [
					0,
					k,
					2 * k,
					4,
					4 + 2 * k,
					8,
					8 + k,
					8 + 2 * k,
					12,
					12 + 2 * k
				]
			},
			drums: {
				main: [
					0,
					4 + 2 * k,
					8 + 2 * k
				],
				busy: [2 * k, 12 + 2 * k]
			},
			backbeat: [4, 12]
		},
		"swing",
		"creep"
	],
	leads: {
		reed: {
			inst: "reed",
			articulation: "detached"
		},
		twang: {
			inst: "pizz",
			articulation: "plucked",
			octave: 12
		}
	},
	parts: {
		ambience: {
			inst: "drip",
			style: "drips"
		},
		bass: {
			inst: "tuba",
			style: "oompah"
		},
		backing: {
			inst: "pizz",
			style: "strum"
		},
		drums: {
			inst: "tom",
			style: "pots"
		},
		backbeat: {
			inst: "clank",
			style: "clank"
		},
		hats: {
			inst: "shaker",
			style: "brushes"
		},
		accent: {
			inst: "clank",
			style: "phrase",
			opt: { pitch: .55 }
		},
		stabs: {
			inst: "tuba",
			style: "grunt"
		},
		tune: { style: "sly" },
		sparkle: {
			inst: "musicbox",
			style: "chimes",
			opt: { detune: 25 }
		}
	},
	tricks: {
		takeTurns: !1,
		breath: !0,
		makeRoom: !1,
		slowDread: !0,
		climax: !1
	},
	presets: [
		"skirmish",
		"battle",
		"chase",
		"dread",
		"delve"
	],
	level: 1.5,
	tempo: .85,
	room: "tunnel",
	stingers: {
		hit: [
			{
				inst: "clank",
				step: 0,
				len: 1,
				vel: 1,
				opt: { pitch: .6 }
			},
			{
				inst: "tom",
				step: 0,
				len: 1,
				vel: 1,
				opt: { low: !0 }
			},
			{
				inst: "tuba",
				step: 0,
				len: 3,
				notes: [0, 7],
				vel: 1
			},
			{
				inst: "pizz",
				step: 0,
				len: 1,
				notes: [
					12,
					19,
					24
				],
				vel: 1
			}
		],
		danger: [
			{
				inst: "tuba",
				step: 0,
				len: 16,
				notes: [0, 1],
				vel: .8
			},
			{
				inst: "strings",
				step: 0,
				len: 16,
				notes: [
					12,
					13,
					18
				],
				vel: .7,
				opt: { style: "tremolo" }
			},
			...[
				0,
				5,
				9,
				12
			].map((e) => ({
				inst: "drip",
				step: e,
				len: 1,
				vel: .5,
				opt: { pitch: .7 + e * .04 }
			})),
			...[
				12,
				13,
				14,
				15
			].map((e) => ({
				inst: "tom",
				step: e,
				len: 1,
				vel: .5 + .12 * (e - 12)
			}))
		],
		victory: [
			...[
				[0, 7],
				[2, 7],
				[3, 9],
				[4, 11],
				[6, 12]
			].map(([e, t], n) => ({
				inst: "reed",
				step: e,
				len: n === 4 ? 8 : 1,
				notes: [24 + t],
				vel: .85
			})),
			{
				inst: "tuba",
				step: 0,
				len: 2,
				notes: [7],
				vel: .8
			},
			{
				inst: "tuba",
				step: 4,
				len: 2,
				notes: [5],
				vel: .8
			},
			{
				inst: "tuba",
				step: 6,
				len: 8,
				notes: [0],
				vel: .9
			},
			{
				inst: "pizz",
				step: 6,
				len: 1,
				notes: [
					12,
					16,
					19,
					24
				],
				vel: 1
			},
			{
				inst: "clank",
				step: 6,
				len: 1,
				vel: .8,
				opt: { pitch: 1.2 }
			},
			{
				inst: "tom",
				step: 6,
				len: 1,
				vel: .9,
				opt: { low: !0 }
			},
			{
				inst: "drip",
				step: 12,
				len: 1,
				vel: .5,
				opt: { pitch: 1.3 }
			}
		]
	}
}, at = 4 / 3, ot = [
	0,
	2 * at,
	4,
	4 + 2 * at,
	8,
	8 + 2 * at,
	12,
	12 + 2 * at
], st = {
	name: "The Bilge Rats",
	description: "A shanty crew below deck: squeezebox, fiddle, tin whistle, stomping boots, the ship's bell, and the whole crew shouting along.",
	chords: "folk",
	grooves: [
		{
			name: "heave",
			bass: [[.5, [0, 8]], [.15, [0]]],
			backing: {
				normal: [
					0,
					2 * at,
					8,
					8 + 2 * at
				],
				busy: ot
			},
			drums: {
				main: [0, 8],
				busy: [2 * at + 4, 2 * at + 12]
			},
			backbeat: [4, 12]
		},
		"jig",
		"reel"
	],
	leads: {
		fiddle: {
			inst: "strings",
			opt: { style: "legato" }
		},
		whistle: {
			inst: "flute",
			octave: 12
		}
	},
	parts: {
		ambience: {
			inst: "drip",
			style: "drips"
		},
		bass: {
			inst: "tuba",
			style: "gentle"
		},
		backing: {
			inst: "organ",
			style: "strum"
		},
		drums: {
			inst: "tom",
			style: "pots"
		},
		hats: {
			inst: "shaker",
			style: "brushes"
		},
		accent: {
			inst: "clank",
			style: "phrase",
			opt: { pitch: 1.8 }
		},
		choir: {
			inst: "choir",
			style: "crew"
		},
		tune: { style: "gentle" }
	},
	tricks: {
		takeTurns: !1,
		breath: !0,
		makeRoom: !1,
		slowDread: !0,
		climax: !1
	},
	presets: [
		"skirmish",
		"battle",
		"heroic",
		"chase",
		"festival",
		"tavern"
	],
	tempo: .95,
	room: "room",
	stingers: {
		hit: [
			{
				inst: "choir",
				step: 0,
				len: 2,
				notes: [
					12,
					19,
					24
				],
				vel: 1,
				opt: {
					vowel: "eh",
					shout: !0
				}
			},
			{
				inst: "tom",
				step: 0,
				len: 1,
				vel: 1,
				opt: { low: !0 }
			},
			{
				inst: "clank",
				step: 0,
				len: 1,
				vel: .8,
				opt: { pitch: 1.8 }
			},
			{
				inst: "organ",
				step: 0,
				len: 2,
				notes: [
					12,
					16,
					19
				],
				vel: .9
			}
		],
		danger: [
			{
				inst: "organ",
				step: 0,
				len: 16,
				notes: [
					0,
					1,
					6,
					12
				],
				vel: .8
			},
			...[
				0,
				4,
				8,
				12
			].map((e) => ({
				inst: "clank",
				step: e,
				len: 1,
				vel: .6 + e / 4 * .1,
				opt: { pitch: 1.8 }
			})),
			...[
				12,
				13,
				14,
				15
			].map((e) => ({
				inst: "tom",
				step: e,
				len: 1,
				vel: .5 + .12 * (e - 12)
			}))
		],
		victory: [
			...[
				7,
				9,
				11,
				12,
				14,
				16
			].map((e, t) => ({
				inst: "strings",
				step: t * .67,
				len: t === 5 ? 12 : .67,
				notes: [24 + e],
				vel: .85,
				opt: { style: "legato" }
			})),
			{
				inst: "choir",
				step: 4,
				len: 1.5,
				notes: [
					12,
					16,
					19
				],
				vel: 1,
				opt: {
					vowel: "oh",
					onset: "y",
					shout: !0
				}
			},
			{
				inst: "choir",
				step: 6,
				len: 1.5,
				notes: [
					12,
					16,
					19
				],
				vel: 1,
				opt: {
					vowel: "oh",
					onset: "h",
					shout: !0
				}
			},
			{
				inst: "choir",
				step: 8,
				len: 6,
				notes: [
					12,
					16,
					19,
					24
				],
				vel: 1,
				opt: {
					vowel: "oh",
					onset: "h",
					shout: !0
				}
			},
			{
				inst: "organ",
				step: 8,
				len: 10,
				notes: [
					0,
					12,
					16,
					19
				],
				vel: .9
			},
			{
				inst: "tom",
				step: 4,
				len: 1,
				vel: 1,
				opt: { low: !0 }
			},
			{
				inst: "tom",
				step: 8,
				len: 1,
				vel: 1,
				opt: { low: !0 }
			},
			{
				inst: "clank",
				step: 8,
				len: 1,
				vel: .9,
				opt: { pitch: 1.8 }
			}
		]
	}
}, ct = {
	name: "The Tipsy Wyvern",
	description: "The house band at a busy inn: fiddle, lute, tin whistle and a frame drum. Jigs and reels, feet stamping.",
	chords: "folk",
	grooves: ["jig", "reel"],
	leads: {
		fiddle: {
			inst: "strings",
			opt: { style: "legato" }
		},
		whistle: {
			inst: "flute",
			octave: 12
		}
	},
	parts: {
		bass: {
			inst: "pizz",
			style: "oompah"
		},
		backing: {
			inst: "lute",
			style: "strum"
		},
		drums: {
			inst: "handdrum",
			style: "hand"
		},
		hats: {
			inst: "shaker",
			style: "brushes"
		},
		tune: { style: "gentle" }
	},
	tricks: {
		takeTurns: !1,
		breath: !0,
		makeRoom: !1,
		slowDread: !0,
		climax: !1
	},
	presets: [
		"tavern",
		"town",
		"festival",
		"travel"
	],
	tempo: 1,
	room: "room",
	stingers: {
		hit: [
			{
				inst: "handdrum",
				step: 0,
				len: 1,
				vel: 1,
				opt: { low: !0 }
			},
			{
				inst: "lute",
				step: 0,
				len: 2,
				notes: [
					12,
					16,
					19,
					24
				],
				vel: .9
			},
			{
				inst: "pizz",
				step: 0,
				len: 1,
				notes: [0],
				vel: .9
			}
		],
		danger: [{
			inst: "strings",
			step: 0,
			len: 16,
			notes: [
				12,
				15,
				18
			],
			vel: .6,
			opt: { style: "tremolo" }
		}, ...[
			12,
			13,
			14,
			15
		].map((e) => ({
			inst: "handdrum",
			step: e,
			len: 1,
			vel: .45 + .12 * (e - 12)
		}))],
		victory: [
			...[
				[0, 7],
				[1, 9],
				[2, 11],
				[3, 12],
				[4, 14],
				[6, 12]
			].map(([e, t], n) => ({
				inst: "flute",
				step: e,
				len: n === 5 ? 10 : 1,
				notes: [24 + t],
				vel: .8
			})),
			{
				inst: "lute",
				step: 6,
				len: 4,
				notes: [
					12,
					16,
					19,
					24
				],
				vel: 1
			},
			{
				inst: "pizz",
				step: 6,
				len: 1,
				notes: [0],
				vel: 1
			},
			{
				inst: "handdrum",
				step: 6,
				len: 1,
				vel: 1,
				opt: { low: !0 }
			}
		]
	}
}, lt = {
	name: "The Wandering Minstrel",
	description: "One traveller with a lute and a recorder: unhurried and warm. For the road, the wilds and the campfire.",
	chords: "folk",
	grooves: ["stroll", "drift"],
	leads: {
		recorder: { inst: "flute" },
		lute: {
			inst: "lute",
			articulation: "plucked"
		}
	},
	parts: {
		bass: {
			inst: "lute",
			style: "gentle"
		},
		backing: {
			inst: "lute",
			style: "arpeggio"
		},
		tune: { style: "gentle" }
	},
	tricks: {
		takeTurns: !1,
		breath: !0,
		makeRoom: !1,
		slowDread: !0,
		climax: !1
	},
	level: 1.9,
	presets: [
		"travel",
		"wilds",
		"campfire",
		"town",
		"sorrow"
	],
	tempo: .9,
	room: "room",
	stingers: "inn"
}, ut = {
	name: "The Ninefold Bell",
	description: "Organ, chanting monks and temple bells under a stone vault. For holy places, courts and funerals.",
	chords: "hymn",
	grooves: ["drift"],
	leads: {
		organ: { inst: "organ" },
		bells: {
			inst: "bells",
			articulation: "plucked"
		}
	},
	parts: {
		pad: {
			inst: "organ",
			style: "chord"
		},
		bass: {
			inst: "organ",
			style: "gentle"
		},
		choir: {
			inst: "choir",
			style: "chant"
		},
		tune: { style: "gentle" },
		sparkle: {
			inst: "bells",
			style: "chimes"
		}
	},
	tricks: {
		takeTurns: !1,
		breath: !1,
		makeRoom: !1,
		slowDread: !0,
		climax: !1
	},
	level: 1.3,
	presets: [
		"sacred",
		"court",
		"sorrow",
		"wonder"
	],
	tempo: .8,
	room: "cavern",
	stingers: {
		hit: [{
			inst: "bells",
			step: 0,
			len: 8,
			notes: [
				12,
				19,
				24
			],
			vel: 1
		}, {
			inst: "organ",
			step: 0,
			len: 4,
			notes: [0, 12],
			vel: .8
		}],
		danger: [{
			inst: "organ",
			step: 0,
			len: 16,
			notes: [
				0,
				1,
				7,
				12
			],
			vel: .7
		}, {
			inst: "choir",
			step: 0,
			len: 16,
			notes: [
				12,
				13,
				19
			],
			vel: .6,
			opt: {
				vowel: "oo",
				swell: !0
			}
		}],
		victory: [
			{
				inst: "organ",
				step: 0,
				len: 8,
				notes: [
					5,
					9,
					12,
					17
				],
				vel: .8
			},
			{
				inst: "choir",
				step: 0,
				len: 8,
				notes: [
					17,
					21,
					24
				],
				vel: .7,
				opt: { vowel: "ah" }
			},
			{
				inst: "organ",
				step: 8,
				len: 20,
				notes: [
					0,
					7,
					12,
					16
				],
				vel: .9
			},
			{
				inst: "choir",
				step: 8,
				len: 20,
				notes: [
					12,
					19,
					24
				],
				vel: .8,
				opt: { vowel: "ah" }
			},
			...[
				8,
				10,
				12,
				16
			].map((e, t) => ({
				inst: "bells",
				step: e,
				len: 8,
				notes: [[
					24,
					31,
					28,
					36
				][t]],
				vel: .8
			}))
		]
	}
}, dt = {
	name: "The Thistledown Court",
	description: "A fairy court in the woods: harp, flute, soft strings and glittering chimes. For wonder, magic and the wilds.",
	chords: "orchestral",
	grooves: ["drift", "stroll"],
	leads: {
		flute: {
			inst: "flute",
			octave: 12
		},
		harp: {
			inst: "harp",
			articulation: "plucked",
			octave: 12
		}
	},
	parts: {
		pad: {
			inst: "strings",
			style: "chord"
		},
		bass: {
			inst: "harp",
			style: "gentle"
		},
		backing: {
			inst: "harp",
			style: "arpeggio"
		},
		tune: { style: "gentle" },
		sparkle: {
			inst: "bells",
			style: "chimes"
		}
	},
	tricks: {
		takeTurns: !1,
		breath: !0,
		makeRoom: !1,
		slowDread: !0,
		climax: !1
	},
	level: 1.6,
	presets: [
		"wonder",
		"wilds",
		"court",
		"campfire"
	],
	tempo: .9,
	room: "hall",
	stingers: {
		hit: [...[
			12,
			16,
			19,
			24,
			28
		].map((e, t) => ({
			inst: "harp",
			step: t * .5,
			len: 6,
			notes: [e],
			vel: .9
		})), {
			inst: "bells",
			step: 2,
			len: 6,
			notes: [31],
			vel: .6
		}],
		danger: [{
			inst: "strings",
			step: 0,
			len: 16,
			notes: [
				12,
				13,
				18
			],
			vel: .55,
			opt: { style: "tremolo" }
		}, {
			inst: "bells",
			step: 0,
			len: 12,
			notes: [6],
			vel: .6
		}],
		victory: [
			...[
				0,
				4,
				7,
				12,
				16,
				19,
				24,
				28
			].map((e, t) => ({
				inst: "harp",
				step: t * .5,
				len: 12,
				notes: [12 + e],
				vel: .85
			})),
			{
				inst: "flute",
				step: 4,
				len: 14,
				notes: [36],
				vel: .7
			},
			...[
				4,
				5,
				7,
				9,
				12
			].map((e, t) => ({
				inst: "bells",
				step: e,
				len: 10,
				notes: [[
					24,
					28,
					31,
					36,
					40
				][t]],
				vel: .55
			})),
			{
				inst: "strings",
				step: 4,
				len: 18,
				notes: [
					12,
					16,
					19,
					24
				],
				vel: .6
			}
		]
	}
}, ft = {
	name: "The Lamplight Inquest",
	description: "A smoky back room after midnight: walking bass, brushes and a muted reed. For mysteries and sneaking.",
	chords: "grimy",
	grooves: ["swing", "creep"],
	leads: {
		reed: {
			inst: "reed",
			articulation: "detached"
		},
		flute: { inst: "flute" }
	},
	parts: {
		pad: {
			inst: "strings",
			style: "drone"
		},
		bass: {
			inst: "pizz",
			style: "walking"
		},
		drums: {
			inst: "handdrum",
			style: "hand"
		},
		hats: {
			inst: "shaker",
			style: "brushes"
		},
		tune: { style: "gentle" }
	},
	tricks: {
		takeTurns: !1,
		breath: !0,
		makeRoom: !1,
		slowDread: !0,
		climax: !1
	},
	level: 2,
	presets: [
		"mystery",
		"stealth",
		"delve",
		"town"
	],
	tempo: .9,
	room: "room",
	stingers: {
		hit: [
			{
				inst: "pizz",
				step: 0,
				len: 1,
				notes: [0, 12],
				vel: 1
			},
			{
				inst: "handdrum",
				step: 0,
				len: 1,
				vel: .9,
				opt: { low: !0 }
			},
			{
				inst: "reed",
				step: 0,
				len: 3,
				notes: [27],
				vel: .6
			}
		],
		danger: [{
			inst: "strings",
			step: 0,
			len: 16,
			notes: [
				12,
				13,
				18
			],
			vel: .55,
			opt: { style: "tremolo" }
		}, ...[
			0,
			4,
			8,
			12
		].map((e) => ({
			inst: "pizz",
			step: e,
			len: 1,
			notes: [1],
			vel: .7
		}))],
		victory: [
			...[
				[0, 15],
				[2, 14],
				[4, 10],
				[6, 12]
			].map(([e, t], n) => ({
				inst: "reed",
				step: e,
				len: n === 3 ? 12 : 2,
				notes: [12 + t],
				vel: .75
			})),
			{
				inst: "pizz",
				step: 6,
				len: 1,
				notes: [0, 12],
				vel: 1
			},
			{
				inst: "shaker",
				step: 6,
				len: 1,
				vel: .5
			}
		]
	}
}, pt = {
	name: "The Hollow Music Box",
	description: "A music box in an empty house, out of tune, with cold strings and voices that aren’t there. For haunts and horror.",
	chords: "eerie",
	grooves: ["drift", "creep"],
	leads: {
		musicbox: {
			inst: "musicbox",
			articulation: "plucked",
			opt: { detune: 14 }
		},
		voice: {
			inst: "choir",
			opt: { vowel: "oo" }
		}
	},
	parts: {
		pad: {
			inst: "strings",
			style: "drone"
		},
		ambience: {
			inst: "drip",
			style: "drips"
		},
		bass: {
			inst: "bass",
			style: "gentle"
		},
		choir: {
			inst: "choir",
			style: "chant"
		},
		tune: { style: "gentle" }
	},
	tricks: {
		takeTurns: !1,
		breath: !0,
		makeRoom: !1,
		slowDread: !0,
		climax: !1
	},
	presets: [
		"haunt",
		"delve",
		"sorrow",
		"mystery"
	],
	tempo: .85,
	room: "cavern",
	stingers: {
		hit: [{
			inst: "musicbox",
			step: 0,
			len: 2,
			notes: [
				12,
				13,
				24
			],
			vel: 1,
			opt: { detune: 30 }
		}, {
			inst: "tom",
			step: 0,
			len: 1,
			vel: .9,
			opt: { low: !0 }
		}],
		danger: [{
			inst: "choir",
			step: 0,
			len: 16,
			notes: [
				12,
				13,
				18
			],
			vel: .6,
			opt: {
				vowel: "oo",
				swell: !0
			}
		}, {
			inst: "strings",
			step: 0,
			len: 16,
			notes: [0, 1],
			vel: .5,
			opt: { style: "tremolo" }
		}],
		victory: [...[
			[0, 19],
			[2, 16],
			[5, 14],
			[9, 13],
			[14, 12]
		].map(([e, t]) => ({
			inst: "musicbox",
			step: e,
			len: 2,
			notes: [12 + t],
			vel: .7,
			opt: { detune: 10 }
		}))]
	}
}, mt, ht = globalThis[mt = /* @__PURE__ */ Symbol.for("procedural-music/bands")] ?? (globalThis[mt] = {}), gt = [
	"pad",
	"ambience",
	"bass",
	"backing",
	"drums",
	"backbeat",
	"hats",
	"accent",
	"stabs",
	"choir",
	"tune",
	"sparkle"
], _t = [
	"ambience",
	"drums",
	"backbeat",
	"hats",
	"accent"
], vt = (e) => typeof e == "string" ? [...e].flatMap((e, t) => e === "x" || e === "X" ? [t] : []) : e;
function yt(e) {
	let t = { ...e };
	return t.bass = (e.bass || []).map(([e, t]) => [e, vt(t)]), t.backing = {
		normal: vt(e.backing?.normal ?? [
			0,
			2,
			4,
			6,
			8,
			10,
			12,
			14
		]),
		busy: vt(e.backing?.busy ?? e.backing?.normal ?? [
			0,
			2,
			4,
			6,
			8,
			10,
			12,
			14
		])
	}, t.drums = {
		main: e.drums?.main === "muse" || e.drums?.main === "song" ? "muse" : vt(e.drums?.main ?? [0, 8]),
		busy: vt(e.drums?.busy ?? [])
	}, t.backbeat = vt(e.backbeat ?? [4, 12]), t;
}
function bt(e, t) {
	let n = (t) => {
		throw Error(`Band "${e}": ${t}`);
	}, r = [];
	for (let [e, i] of Object.entries(t.parts || {})) {
		Ue[e] || n(`unknown part "${e}". Parts: ${Object.keys(Ue).join(", ")}`);
		let t = typeof i == "string" ? { inst: i } : { ...i };
		t.part = e, t.style ??= Object.keys(Ue[e])[0], Ue[e][t.style] || n(`the ${e} can't play "${t.style}". Ways: ${Object.keys(Ue[e]).join(", ")}`);
		for (let e of t.chants || []) Fe[e] || n(`unknown chant "${e}". Chants: ${Object.keys(Fe).join(", ")}`);
		if (e !== "tune") {
			let r = _t.includes(e) ? "percussion" : "melodic";
			Ie[r].includes(t.inst) || n(`the ${e} needs a ${r} instrument (${Ie[r].join(", ")}), not "${t.inst}"`);
		}
		r.push(t);
	}
	r.sort((e, t) => gt.indexOf(e.part) - gt.indexOf(t.part)), r.length || n("it needs at least one part");
	let i = {};
	for (let e of t.grooves?.length ? t.grooves : ["driving"]) typeof e == "string" ? (ze[e] || n(`unknown groove "${e}". Grooves: ${Object.keys(ze).join(", ")}`), i[e] = yt(ze[e])) : e?.name ? i[e.name] = yt(e) : n("a custom groove needs a name");
	let a = { ...t.leads || { [r.find((e) => e.part !== "tune" && !_t.includes(e.part))?.inst || "lead"]: {} } };
	for (let [e, t] of Object.entries(a)) a[e] = typeof t == "string" ? { inst: t } : {
		inst: e,
		...t
	}, Ie.melodic.includes(a[e].inst) || n(`the "${e}" lead needs a melodic instrument, not "${a[e].inst}"`);
	let o = typeof t.chords == "string" ? Be[t.chords] : t.chords || Be.orchestral;
	o?.heroic && o?.neutral && o?.dread || n(`chords must be ${Object.keys(Be).join(" or ")}, or { heroic, neutral, dread } (bright optional)`);
	let s = typeof t.room == "number" ? t.room : Ve[t.room ?? "hall"];
	s ?? n(`unknown room "${t.room}". Rooms: ${Object.keys(Ve).join(", ")}, or a number`);
	let c = {
		id: e,
		name: t.name || e,
		description: t.description || "",
		grooves: Object.keys(i),
		leads: Object.keys(a),
		tricks: Object.fromEntries(He.map((e) => [e, t.tricks?.[e] ?? !0])),
		tempo: t.tempo ?? 1,
		level: t.level ?? 1,
		presets: t.presets ?? [],
		space: s,
		parts: r,
		grooveTable: i,
		leadSpecs: a,
		progressions: o,
		has: {
			orchestralStabs: r.some((e) => e.part === "stabs" && e.style === "orchestral"),
			choir: r.some((e) => e.part === "choir"),
			sparkle: r.some((e) => e.part === "sparkle")
		},
		salt: t.salt ?? e,
		stingers: t.stingers ?? "epic"
	};
	return ht[e] = c, c;
}
bt("epic", rt), bt("sewer", it), bt("pirates", st), bt("inn", ct), bt("minstrel", lt), bt("temple", ut), bt("fey", dt), bt("noir", ft), bt("ghosts", pt);
function xt(e) {
	let t = ht[e];
	if (!t) throw Error(`Unknown band "${e}". Bands: ${Object.keys(ht).join(", ")}`);
	return t;
}
function St(e, t = "epic", { groove: n, lead: r } = {}) {
	let i = xt(t), a = x(S((typeof e == "string" ? ue(e) : e).seed + "|cover|" + t)), o = (e) => e.length === 1 || a() < .5 ? e[0] : e[1 + Math.floor(a() * (e.length - 1))], s = o(i.grooves), c = o(i.leads);
	return {
		groove: n ?? s,
		lead: r ?? c
	};
}
function Ct(e, t, n, r, i = "epic", a) {
	let o = xt(i);
	return Ge(o, e, t, n, r, a || {
		groove: o.grooves[0],
		lead: o.leads[0]
	});
}
function wt(e, t, n = /* @__PURE__ */ new Set()) {
	let r = xt(e);
	return typeof r.stingers == "string" ? n.has(e) ? [] : (n.add(e), wt(r.stingers, t, n)) : r.stingers[t] || [];
}
function Tt(e, t) {
	let n = wt(e, t);
	return n.length ? n : Ze(t, xt(e));
}
var Et = (e, t, n = "epic") => Tt(n, e).map((e) => ({
	inst: e.inst,
	step: e.step,
	len: e.len ?? 1,
	notes: (e.notes || []).map((e) => t.tonic + e),
	vel: e.vel ?? .8,
	opt: e.opt || {}
})), Dt = (e, t = "epic") => Math.max(8, ...Tt(t, e).map((e) => e.step + (e.len ?? 1))), Ot = (e) => 440 * 2 ** ((e - 69) / 12);
function kt(e, t) {
	let n = new Float32Array(t.length + 1);
	return t.forEach((e, t) => n[t + 1] = e), e.createPeriodicWave(new Float32Array(t.length + 1), n);
}
var At = [
	1,
	.75,
	.45,
	.4,
	0,
	.18,
	0,
	.22
], jt = {
	harp: [
		.34,
		-.3,
		.55
	],
	lute: [
		.3,
		-.2,
		.35
	],
	flute: [
		.24,
		.15,
		.45
	],
	bells: [
		.15,
		.3,
		.75
	],
	musicbox: [
		.16,
		.25,
		.6
	],
	organ: [
		.15,
		0,
		.6
	],
	handdrum: [
		.6,
		-.05,
		.3
	]
}, Mt = {
	harp(e, t, n, r) {
		let i = this.ctx, a;
		for (let n of e) {
			let e = Math.min(3.2, Math.max(1.2, 2.6 - (n - 60) * .03)), o = i.createBiquadFilter();
			o.type = "lowpass", o.frequency.setValueAtTime((2200 + 3e3 * r) * this.tone, t), o.frequency.exponentialRampToValueAtTime(700, t + e * .5);
			let s = i.createGain();
			s.gain.setValueAtTime(0, t), s.gain.linearRampToValueAtTime(r * .5, t + .003), s.gain.exponentialRampToValueAtTime(.001, t + e), this.osc("triangle", Ot(n), t, t + e).connect(o);
			let c = this.ctx.createGain();
			c.gain.value = .3, (a = this.osc("sine", Ot(n) * 2, t, t + e)).connect(c).connect(o), o.connect(s), this.send(s, this.ch.harp, a);
		}
	},
	lute(e, t, n, r) {
		let i = this.ctx, a = .9, o = this.voices(e, this.waves.strings, [-3, 3], 2, t, t + a), s = i.createBiquadFilter();
		s.type = "peaking", s.frequency.value = 320, s.gain.value = 5;
		let c = i.createBiquadFilter();
		c.type = "lowpass", c.Q.value = 2, c.frequency.setValueAtTime((1800 + 2400 * r) * this.tone, t), c.frequency.exponentialRampToValueAtTime(520, t + .45);
		let l = i.createGain();
		l.gain.setValueAtTime(0, t), l.gain.linearRampToValueAtTime(r * .42, t + .004), l.gain.exponentialRampToValueAtTime(.001, t + a);
		for (let e of o) e.connect(s);
		s.connect(c).connect(l), this.send(l, this.ch.lute, o[0]);
	},
	flute(e, t, n, r) {
		let i = this.ctx, a = t + n, o = a + .12, s = i.createGain(), c = [];
		for (let n of e) {
			c.push(this.osc("sine", Ot(n), t, o));
			let e = this.osc("triangle", Ot(n), t, o), r = i.createGain();
			r.gain.value = .2, e.connect(r).connect(s), c.push(e);
		}
		for (let e of c.filter((e, t) => t % 2 == 0)) e.connect(s);
		let l = this.noiseSource(t, Math.min(n, .4)), u = i.createBiquadFilter();
		u.type = "bandpass", u.frequency.value = Ot(e[0]) * 2, u.Q.value = 2;
		let d = i.createGain();
		d.gain.setValueAtTime(r * .12, t), d.gain.exponentialRampToValueAtTime(r * .03, t + .15), l.connect(u).connect(d).connect(s);
		let f = i.createGain();
		s.connect(f);
		let p = Math.min(t + .06, a);
		f.gain.setValueAtTime(0, t), f.gain.linearRampToValueAtTime(r * .4, p), f.gain.setValueAtTime(r * .4, Math.max(p, a)), f.gain.linearRampToValueAtTime(0, Math.max(p, a) + .1), n > .3 && this.vibrato(t, o, c, 5, 12, .2), this.send(f, this.ch.flute, c[0]);
	},
	bells(e, t, n, r) {
		let i = this.ctx, a = 3.5, o;
		for (let n of e) {
			let e = Ot(n), s = this.osc("sine", e, t, t + a), c = this.osc("sine", e * 3.5, t, t + a), l = i.createGain();
			l.gain.setValueAtTime(e * 2.2 * r, t), l.gain.exponentialRampToValueAtTime(e * .1, t + 1.4), c.connect(l).connect(s.frequency);
			let u = i.createGain();
			u.gain.setValueAtTime(0, t), u.gain.linearRampToValueAtTime(r * .4, t + .002), u.gain.exponentialRampToValueAtTime(.001, t + a), s.connect(u), this.send(u, this.ch.bells, o = s);
		}
		return o;
	},
	musicbox(e, t, n, r, { detune: i = 6 } = {}) {
		let a = this.ctx, o = 1.4;
		for (let n of e) {
			let e = Ot(n + 12), s = this.osc("sine", e, t, t + o, (Math.random() - .5) * 2 * i), c = this.osc("sine", e * 4, t, t + o), l = a.createGain();
			l.gain.setValueAtTime(e * .8, t), l.gain.exponentialRampToValueAtTime(e * .02, t + .25), c.connect(l).connect(s.frequency);
			let u = a.createGain();
			u.gain.setValueAtTime(0, t), u.gain.linearRampToValueAtTime(r * .35, t + .002), u.gain.exponentialRampToValueAtTime(.001, t + o), s.connect(u), this.send(u, this.ch.musicbox, s);
		}
	},
	organ(e, t, n, r) {
		var i;
		let a = this.ctx;
		(i = this.waves).organ ?? (i.organ = kt(a, At));
		let o = t + n, s = o + .2, c = this.voices(e, this.waves.organ, [0], 2, t, s), l = a.createBiquadFilter();
		l.type = "lowpass", l.frequency.value = (1800 + 2600 * r) * this.tone;
		let u = a.createGain();
		for (let e of c) e.connect(l);
		l.connect(u);
		let d = Math.min(t + .04, o);
		u.gain.setValueAtTime(0, t), u.gain.linearRampToValueAtTime(r * .3, d), u.gain.setValueAtTime(r * .3, Math.max(d, o)), u.gain.linearRampToValueAtTime(0, Math.max(d, o) + .18), this.vibrato(t, s, c, 5.5, 5, .3), this.send(u, this.ch.organ, c[0]);
	},
	handdrum(e, t, { low: n = !1 } = {}) {
		let r = this.ctx, i = n ? .45 : .28, a = this.osc("sine", 120, e, e + i);
		a.frequency.setValueAtTime(n ? 105 : 150, e), a.frequency.exponentialRampToValueAtTime(n ? 62 : 90, e + .08);
		let o = r.createGain();
		o.gain.setValueAtTime(t * .8, e), o.gain.exponentialRampToValueAtTime(.001, e + i), a.connect(o), this.send(o, this.ch.handdrum, a);
		let s = this.noiseSource(e, .06), c = r.createBiquadFilter();
		c.type = "bandpass", c.frequency.value = n ? 700 : 1300, c.Q.value = 1.4;
		let l = r.createGain();
		l.gain.setValueAtTime(t * .35, e), l.gain.exponentialRampToValueAtTime(.001, e + .05), s.connect(c).connect(l), this.send(l, this.ch.handdrum, s);
	}
}, Nt = (e) => 440 * 2 ** ((e - 69) / 12);
function Pt(e, t) {
	let n = e.createBuffer(1, Math.floor(e.sampleRate * t), e.sampleRate), r = n.getChannelData(0);
	for (let e = 0; e < r.length; e++) r[e] = Math.random() * 2 - 1;
	return n;
}
function Ft(e, t, n = 2.2) {
	let r = e.sampleRate, i = Math.floor(r * t), a = e.createBuffer(2, i, r);
	for (let e = 0; e < 2; e++) {
		let t = a.getChannelData(e), o = 0;
		for (let e = 0; e < i; e++) {
			let i = e / r;
			o += (Math.random() * 2 - 1 - o) * (.85 * Math.exp(-i * 1.5) + .08), t[e] = o * Math.exp(-i * n) * (e < r * .01 ? e / (r * .01) : 1);
		}
	}
	return a;
}
function It(e, t) {
	let n = new Float32Array(t.length + 1);
	return t.forEach((e, t) => n[t + 1] = e), e.createPeriodicWave(new Float32Array(t.length + 1), n);
}
var Lt = Array.from({ length: 24 }, (e, t) => t < 6 ? [
	1,
	.95,
	.85,
	.7,
	.55,
	.42
][t] : .42 * (6 / (t + 1)) ** 1.6), Rt = Array.from({ length: 40 }, (e, t) => [
	1,
	.8,
	1.15,
	.6,
	1,
	.7,
	.9,
	.5
][t % 8] / (t + 1)), zt = Array.from({ length: 20 }, (e, t) => ((t + 1) % 2 ? 1 : .35) / (t + 1) ** .9);
function Bt(e, t = 48) {
	let n = 2048, r = Array.from({ length: n }, (e, t) => w((t + 1) % n / n) - w(t / n)), i = new Float32Array(t + 1), a = new Float32Array(t + 1);
	for (let e = 1; e <= t; e++) for (let t = 0; t < n; t++) {
		let o = 2 * Math.PI * e * t / n;
		i[e] += r[t] * Math.cos(o), a[e] += r[t] * Math.sin(o);
	}
	return e.createPeriodicWave(i, a);
}
var Vt = [
	{
		note: ({ lo: e }) => e - 12 >= 36 ? e - 12 : e,
		throat: .88,
		breath: 1,
		chest: .75,
		rough: 1.3,
		loud: 1,
		pan: 0
	},
	{
		note: ({ hi: e }) => e,
		throat: 1.06,
		breath: .9,
		chest: .4,
		rough: 1,
		loud: .85,
		pan: .5
	},
	{
		note: ({ mid: e }) => e + 12 <= 84 ? e + 12 : e,
		throat: 1.2,
		breath: 1.6,
		chest: .2,
		rough: .75,
		loud: .8,
		pan: -.5
	}
];
function Ht(e, t, n, r, i, a) {
	let o = Math.max(t + .001, Math.min(t + n, i));
	return e.setValueAtTime(0, t), e.linearRampToValueAtTime(r, o), e.setValueAtTime(r, Math.max(o, i)), e.linearRampToValueAtTime(0, Math.max(o, i) + a), Math.max(o, i) + a;
}
var Ut = class {
	constructor(e, t, { space: n = 1 } = {}) {
		this.ctx = e, this.master = e.createGain();
		let r = e.createDynamicsCompressor();
		r.threshold.value = -14, r.knee.value = 10, r.ratio.value = 3, r.attack.value = .005, r.release.value = .2;
		let i = e.createDynamicsCompressor();
		i.threshold.value = -3, i.knee.value = 0, i.ratio.value = 20, i.attack.value = .001, i.release.value = .1, this.master.connect(r), r.connect(i), i.connect(t), this.compressor = r, this.limiter = i, this.expr = e.createGain(), this.expr.gain.value = .8, this.tone = 1, this.expr.connect(this.master), this.band = e.createGain(), this.band.connect(this.expr), this.reverbBus = e.createGain(), this.reverb = e.createConvolver(), this.reverb.buffer = Ft(e, 2), this.roomOut = e.createGain(), this.reverbBus.connect(this.reverb), this.reverb.connect(this.roomOut).connect(this.expr), this.waves = {
			brass: It(e, Lt),
			strings: It(e, Rt),
			reed: It(e, zt)
		}, this.noise = Pt(e, 2);
		let a = (t, r, i, a = this.band) => {
			let o = e.createGain();
			o.gain.value = t;
			let s = e.createStereoPanner();
			s.pan.value = r;
			let c = e.createGain();
			return c.gain.value = i * n, o.connect(s), s.connect(a), s.connect(c), c.connect(this.reverbBus), o.mix = {
				gain: t,
				pan: r,
				send: i
			}, o;
		};
		this.makeChannel = a, this.ch = {
			strings: a(.22, -.25, .45),
			choir: a(.5, .2, .6),
			brass: a(.2, .15, .4),
			lead: a(.2, .05, .4),
			bass: a(.32, 0, .1),
			taiko: a(.9, 0, .45),
			snare: a(.35, .1, .3),
			hat: a(.1, .3, .15),
			crash: a(.22, -.2, .35),
			pizz: a(.3, -.3, .35),
			reed: a(.24, .1, .35),
			tuba: a(.34, 0, .2),
			tom: a(.7, -.1, .4),
			clank: a(.16, .35, .7),
			drip: a(.1, -.4, .9)
		};
		for (let [e, [t, n, r]] of Object.entries(jt)) this.ch[e] = a(t, n, r);
	}
	play(e, t, n) {
		let r = e.len * n, i = this[e.inst];
		if (!i) return;
		let a = this.ch;
		e.opt?.cue && (this.ch = new Proxy(a, { get: (e, t) => this.cueChannel(t, a) }));
		try {
			e.notes.length ? i.call(this, e.notes, t, r, e.vel, e.opt) : i.call(this, t, e.vel, e.opt);
		} finally {
			this.ch = a;
		}
	}
	cueChannel(e, t = this.ch) {
		if (this.cueCh ??= {}, !this.cueCh[e]) {
			let { gain: n, pan: r, send: i } = t[e].mix;
			this.cueCh[e] = this.makeChannel(n * 2, r, i, this.expr);
		}
		return this.cueCh[e];
	}
	duck(e, t) {
		this.band.gain.setTargetAtTime(.45, e, .03), this.band.gain.setTargetAtTime(1, e + t, .15);
	}
	express(e, t, n = 0) {
		this.expr.gain.setTargetAtTime(.5 + .5 * t, e, .6), this.tone = 1 + .45 * Math.min(0, n);
	}
	setSpace(e, t) {
		let n = t < .5 ? .25 + 1.5 * t : 1, r = t > .5 ? (t - .5) * 2 : 0;
		r > 0 && !this.hall && (this.hall = this.ctx.createConvolver(), this.hall.buffer = Ft(this.ctx, 4.5, .9), this.hallOut = this.ctx.createGain(), this.hallOut.gain.value = 0, this.reverbBus.connect(this.hall), this.hall.connect(this.hallOut).connect(this.expr)), this.roomOut.gain.setTargetAtTime(n * (1 - .35 * r), e, .8), this.hallOut?.gain.setTargetAtTime(.9 * r, e, .8);
	}
	dispose() {
		this.master.disconnect();
	}
	send(e, t, n) {
		e.connect(t), n.onended = () => e.disconnect();
	}
	osc(e, t, n, r, i = 0) {
		let a = this.ctx.createOscillator();
		return typeof e == "string" ? a.type = e : a.setPeriodicWave(e), a.frequency.value = t, a.detune.value = i, a.start(n), a.stop(r + .05), a;
	}
	vibrato(e, t, n, r, i, a) {
		let o = this.osc("sine", r, e, t), s = this.ctx.createGain();
		s.gain.setValueAtTime(0, e), s.gain.linearRampToValueAtTime(i, e + a), o.connect(s);
		for (let e of n) s.connect(e.detune);
	}
	noiseSource(e, t) {
		let n = this.ctx.createBufferSource();
		return n.buffer = this.noise, n.start(e, Math.random() * 1.5, Math.min(t, .45) + .05), n;
	}
	voices(e, t, n, r, i, a) {
		let o = [];
		for (let s of e) for (let e of n) o.push(this.osc(t, Nt(s), i, a, e + (Math.random() - .5) * r));
		return o;
	}
	strings(e, t, n, r, { style: i = "legato" } = {}) {
		let a = this.ctx, o = i === "spiccato", s = o ? t + Math.min(n, .09) : t + n, c = o ? .08 : .35, l = s + c, u = this.voices(e, this.waves.strings, o ? [-7, 7] : [-9, 8], 4, t, l), d = a.createBiquadFilter();
		d.type = "lowpass", d.frequency.value = (o ? 2e3 + 3e3 * r : 1100 + 2200 * r) * this.tone, d.Q.value = .6;
		let f = a.createGain();
		for (let e of u) e.connect(d);
		d.connect(f), Ht(f.gain, t, o ? .006 : Math.min(.3, n * .4), r * .33, s, c);
		let p = f;
		if (i === "tremolo") {
			let e = a.createGain();
			e.gain.value = .6;
			let n = a.createGain();
			n.gain.value = .4, this.osc("triangle", 13, t, l).connect(n).connect(e.gain), f.connect(e), p = e;
		} else o || this.vibrato(t, l, u, 5.2, 7, .4);
		this.send(p, this.ch.strings, u[0]);
	}
	choir(e, t, n, r, { vowel: i = "ah", swell: a = !1, shout: o = !1, onset: s, to: c } = {}) {
		if (o) return this.shout(e, t, n, r, i, {
			onset: s,
			to: c
		});
		let l = this.ctx, u = e.reduce((e, t) => e + t, 0) / e.length, d = u < 52 ? .95 : u < 60 ? 1 : u < 67 ? 1.13 : 1.22, f = t + n, p = .7, m = f + p, h = l.createGain(), g = this.voices(e, "sawtooth", [-12, 12], 6, t, m);
		for (let e of g) e.connect(h);
		this.vibrato(t, m, g, 4.6 + Math.random() * .8, 16 * this.tone, .5);
		let _ = this.noiseSource(t, m - t), v = l.createGain();
		v.gain.value = .06, _.connect(v).connect(h);
		let y = l.createGain(), ee = b[i] || b.ah;
		[
			90,
			110,
			150
		].forEach((e, t) => {
			let n = l.createBiquadFilter();
			n.type = "bandpass", n.frequency.value = ee[t] * d, n.Q.value = ee[t] * d / e;
			let r = l.createGain();
			r.gain.value = [
				1,
				.8,
				.6 * this.tone
			][t], h.connect(n).connect(r).connect(y);
		}), Ht(y.gain, t, a ? n * .8 : .4, r * .9, f, p);
		let x = l.createBiquadFilter();
		x.type = "lowpass", x.frequency.value = 1200 + 2800 * this.tone, y.connect(x), this.send(x, this.ch.choir, g[0]);
	}
	shout(e, t, n, r, i = "oh", { onset: a = "h", to: o } = {}) {
		var s;
		let c = this.ctx, l = t + Math.max(n, .4), u = .18, d = l + .13 + u + .08, f = b[i] || b.oh, p = b[o ?? {
			eh: "ee",
			oh: "oo",
			ah: "uh"
		}[i]] || f, m = {
			y: b.ee,
			w: b.oo
		}[a], h = a === "h" ? .22 : a ? .05 : 0;
		(s = this.waves).glottal ?? (s.glottal = Bt(c));
		let g = c.createGain(), _ = [...e].sort((e, t) => e - t), v = _[0], y = _[Math.floor(_.length / 2)], ee = _.at(-1), x;
		for (let e of Vt) {
			let n = e.note({
				lo: v,
				mid: y,
				hi: ee
			}), i = Math.max(c.currentTime, t - .025 + Math.random() ** 1.5 * .15), a = Math.max(i + .15, l - .07 + Math.random() * .2), o = e.throat * (.97 + Math.random() * .06), s = e.loud * (.85 + Math.random() * .3), _ = (Math.random() - .5) * 14, b = 40 + Math.random() * 60, S = x = this.osc(this.waves.glottal, Nt(n), i, d, _ - b);
			S.detune.setTargetAtTime(_, i, .02 + Math.random() * .03), S.detune.setTargetAtTime(_ - 30 - Math.random() * 40, Math.max(i + .1, a - .06), .06), this.vibrato(i, d, [S], 4.5 + Math.random() * 2, 6, .15);
			let C = c.createBufferSource();
			C.buffer = this.noise, C.loop = !0, C.start(i, Math.random() * 1.8), C.stop(d);
			let te = c.createBiquadFilter();
			te.type = "lowpass", te.frequency.value = 35, C.connect(te);
			let w = c.createGain();
			w.gain.value = 380 * e.rough, te.connect(w).connect(S.detune);
			let T = c.createBiquadFilter();
			T.type = "lowpass", T.frequency.value = 2e3 + 800 * r, T.Q.value = .5;
			let ne = c.createGain();
			S.connect(T).connect(ne);
			let re = c.createBiquadFilter();
			re.type = "highpass", re.frequency.value = 1200;
			let E = c.createGain();
			E.gain.value = 0;
			let D = c.createGain();
			D.gain.value = .09 * r * e.breath, C.connect(re).connect(E).connect(ne), S.connect(D).connect(E.gain);
			let ie = c.createGain();
			ie.gain.setValueAtTime(0, i), ie.gain.linearRampToValueAtTime(r * h * e.breath + 1e-4, i + .025), ie.gain.linearRampToValueAtTime(0, i + .1), re.connect(ie).connect(ne);
			let ae = i + Math.min(.06 + Math.random() * .06, (a - i) * .3), oe = c.createGain();
			[
				135,
				165,
				220
			].forEach((e, t) => {
				let n = c.createBiquadFilter();
				n.type = "bandpass", n.frequency.setValueAtTime((m ?? f)[t] * o, i), m && n.frequency.linearRampToValueAtTime(f[t] * o, ae), n.frequency.setValueAtTime(f[t] * o, Math.max(ae, i + (a - i) * (.4 + Math.random() * .2))), n.frequency.linearRampToValueAtTime(p[t] * o, a), n.Q.value = f[t] * o / e;
				let r = c.createGain();
				r.gain.value = [
					1.07,
					.73,
					.23 * this.tone
				][t], ne.connect(n).connect(r).connect(oe);
			});
			let se = c.createBiquadFilter();
			se.type = "lowpass", se.frequency.value = 380;
			let ce = c.createGain();
			ce.gain.value = e.chest, S.connect(se).connect(ce).connect(oe);
			let le = c.createGain(), ue = r * .9 * 1.15 * s, de = Math.max(i + .12, a);
			le.gain.setValueAtTime(0, i), le.gain.linearRampToValueAtTime(ue, i + .07), le.gain.setTargetAtTime(ue * .85, i + .1, .2), le.gain.setTargetAtTime(0, de, u / 3);
			let fe = c.createGain();
			fe.gain.value = .9;
			let pe = c.createGain();
			pe.gain.value = 2.2, te.connect(pe).connect(fe.gain);
			let me = c.createStereoPanner();
			me.pan.value = e.pan + (Math.random() - .5) * .1, oe.connect(le).connect(fe).connect(me).connect(g);
		}
		let S = c.createBiquadFilter();
		S.type = "lowpass", S.frequency.value = 1200 + 2e3 * this.tone, g.connect(S);
		let C = c.createDelay(.2);
		C.delayTime.value = .08 + Math.random() * .04;
		let te = c.createBiquadFilter();
		te.type = "lowpass", te.frequency.value = 1400;
		let w = c.createGain();
		w.gain.value = .15, S.connect(C).connect(te).connect(w);
		let T = c.createGain();
		S.connect(T), w.connect(T), T.connect(this.ch.choir), x.onended = () => setTimeout(() => T.disconnect(), 300);
	}
	brass(e, t, n, r, { swell: i = !1 } = {}, a = !1) {
		let o = this.ctx, s = t + n, c = a ? .2 : .12, l = s + c, u = this.voices(e, this.waves.brass, [-5, 5], 0, t, l);
		for (let e of u) {
			let n = e.detune.value;
			e.detune.setValueAtTime(n - 40, t), e.detune.linearRampToValueAtTime(n, t + .06);
		}
		let d = o.createBiquadFilter();
		d.type = "lowpass", d.Q.value = 1;
		let f = i ? n * .8 : .05;
		d.frequency.setValueAtTime(250, t), d.frequency.linearRampToValueAtTime(250 + 3200 * r * this.tone, t + f), d.frequency.setTargetAtTime(250 + 1500 * r * this.tone, t + f, .15);
		let p = o.createGain();
		for (let e of u) e.connect(d);
		d.connect(p), Ht(p.gain, t, i ? n * .8 : .025, r * .32, s, c), a && this.vibrato(t, l, u, 5.5, 12, .25), this.send(p, a ? this.ch.lead : this.ch.brass, u[0]);
	}
	lead(e, t, n, r, i) {
		this.brass(e, t, n, r, i, !0);
	}
	bass(e, t, n, r) {
		let i = this.ctx, a = t + n, o = a + .08, s = i.createBiquadFilter();
		s.type = "lowpass", s.Q.value = 3, s.frequency.setValueAtTime(400 + 1400 * r, t), s.frequency.setTargetAtTime(300 + 500 * r, t, .08);
		let c;
		for (let n of e) this.osc("sawtooth", Nt(n), t, o).connect(s), (c = this.osc("sine", Nt(n), t, o)).connect(s);
		let l = i.createGain();
		s.connect(l), Ht(l.gain, t, .005, r * .5, a, .08), this.send(l, this.ch.bass, c);
	}
	taiko(e, t, { big: n = !1 } = {}) {
		let r = this.ctx, i = n ? 1.3 : .6, a = this.osc("sine", 150, e, e + i);
		a.frequency.setValueAtTime(n ? 120 : 150, e), a.frequency.exponentialRampToValueAtTime(n ? 38 : 52, e + .15);
		let o = r.createGain();
		o.gain.setValueAtTime(t, e), o.gain.exponentialRampToValueAtTime(.001, e + i), a.connect(o), this.send(o, this.ch.taiko, a);
		let s = this.noiseSource(e, .1), c = r.createBiquadFilter();
		c.type = "lowpass", c.frequency.value = 900;
		let l = r.createGain();
		l.gain.setValueAtTime(t * .5, e), l.gain.exponentialRampToValueAtTime(.001, e + .08), s.connect(c).connect(l), this.send(l, this.ch.taiko, s);
	}
	snare(e, t) {
		let n = this.ctx, r = this.noiseSource(e, .2), i = n.createBiquadFilter();
		i.type = "bandpass", i.frequency.value = 2200, i.Q.value = .8;
		let a = n.createGain();
		a.gain.setValueAtTime(t, e), a.gain.exponentialRampToValueAtTime(.001, e + .16), r.connect(i).connect(a), this.send(a, this.ch.snare, r);
		let o = this.osc("triangle", 185, e, e + .1), s = n.createGain();
		s.gain.setValueAtTime(t * .6, e), s.gain.exponentialRampToValueAtTime(.001, e + .07), o.connect(s), this.send(s, this.ch.snare, o);
	}
	hat(e, t) {
		let n = this.ctx, r = this.noiseSource(e, .06), i = n.createBiquadFilter();
		i.type = "highpass", i.frequency.value = 7500;
		let a = n.createGain();
		a.gain.setValueAtTime(t, e), a.gain.exponentialRampToValueAtTime(.001, e + .035), r.connect(i).connect(a), this.send(a, this.ch.hat, r);
	}
	crash(e, t) {
		let n = this.ctx, r = n.createBufferSource();
		r.buffer = this.noise, r.start(e, Math.random() * .2, 1.9);
		let i = n.createBiquadFilter();
		i.type = "highpass", i.frequency.value = 3500;
		let a = n.createGain();
		a.gain.setValueAtTime(t, e), a.gain.exponentialRampToValueAtTime(.001, e + 1.8), r.connect(i).connect(a), this.send(a, this.ch.crash, r);
	}
	pizz(e, t, n, r) {
		let i = this.ctx, a = t + .35, o = this.voices(e, this.waves.strings, [-4, 4], 3, t, a), s = i.createBiquadFilter();
		s.type = "lowpass", s.Q.value = 1.5, s.frequency.setValueAtTime((900 + 2600 * r) * this.tone, t), s.frequency.exponentialRampToValueAtTime(260, t + .22);
		let c = i.createGain();
		c.gain.setValueAtTime(0, t), c.gain.linearRampToValueAtTime(r * .5, t + .004), c.gain.exponentialRampToValueAtTime(.001, t + .3);
		for (let e of o) e.connect(s);
		s.connect(c), this.send(c, this.ch.pizz, o[0]);
	}
	reed(e, t, n, r) {
		let i = this.ctx, a = t + n, o = a + .08, s = this.voices(e, this.waves.reed, [0], 3, t, o), c = i.createBiquadFilter();
		c.type = "peaking", c.frequency.value = 1100, c.gain.value = 6;
		let l = i.createBiquadFilter();
		l.type = "lowpass", l.frequency.value = (1400 + 1800 * r) * this.tone;
		let u = i.createGain();
		for (let e of s) e.connect(c);
		c.connect(l).connect(u), Ht(u.gain, t, .03, r * .45, a, .08), n > .25 && this.vibrato(t, o, s, 5, 9, .15), this.send(u, this.ch.reed, s[0]);
	}
	tuba(e, t, n, r) {
		let i = this.ctx, a = t + n, o = a + .1, s = this.voices(e, this.waves.brass, [-4, 4], 0, t, o), c = i.createBiquadFilter();
		c.type = "lowpass", c.Q.value = 2, c.frequency.setValueAtTime(140, t), c.frequency.linearRampToValueAtTime((180 + 900 * r) * this.tone, t + .04), c.frequency.setTargetAtTime((150 + 450 * r) * this.tone, t + .04, .12);
		let l = i.createGain();
		for (let e of s) e.connect(c);
		c.connect(l), Ht(l.gain, t, .02, r * .6, a, .1), this.send(l, this.ch.tuba, s[0]);
	}
	tom(e, t, { low: n = !1 } = {}) {
		let r = this.ctx, i = n ? .6 : .35, a = this.osc("sine", 180, e, e + i);
		a.frequency.setValueAtTime(n ? 120 : 190, e), a.frequency.exponentialRampToValueAtTime(n ? 55 : 95, e + .12);
		let o = r.createGain();
		o.gain.setValueAtTime(t, e), o.gain.exponentialRampToValueAtTime(.001, e + i), a.connect(o), this.send(o, this.ch.tom, a);
	}
	clank(e, t, { pitch: n = 1 } = {}) {
		let r = this.ctx, i = 380 * n, a = r.createGain(), o;
		[
			[
				1,
				.5,
				1
			],
			[
				2.76,
				.3,
				.6
			],
			[
				5.4,
				.18,
				.4
			],
			[
				8.93,
				.1,
				.25
			]
		].forEach(([n, s, c]) => {
			let l = o = this.osc("sine", i * n, e, e + .6), u = r.createGain();
			u.gain.setValueAtTime(t * c, e), u.gain.exponentialRampToValueAtTime(.001, e + s), l.connect(u).connect(a);
		});
		let s = this.noiseSource(e, .05), c = r.createBiquadFilter();
		c.type = "bandpass", c.frequency.value = 3200;
		let l = r.createGain();
		l.gain.setValueAtTime(t * .6, e), l.gain.exponentialRampToValueAtTime(.001, e + .04), s.connect(c).connect(l).connect(a), this.send(a, this.ch.clank, o);
	}
	drip(e, t, { pitch: n = 1 } = {}) {
		let r = this.ctx, i = this.osc("sine", 900 * n, e, e + .15);
		i.frequency.setValueAtTime(700 * n, e), i.frequency.exponentialRampToValueAtTime(1900 * n, e + .04);
		let a = r.createGain();
		a.gain.setValueAtTime(t, e), a.gain.exponentialRampToValueAtTime(.001, e + .1), i.connect(a), this.send(a, this.ch.drip, i);
	}
	shaker(e, t) {
		let n = this.ctx, r = this.noiseSource(e, .08), i = n.createBiquadFilter();
		i.type = "bandpass", i.frequency.value = 5500, i.Q.value = 1.2;
		let a = n.createGain();
		a.gain.setValueAtTime(.001, e), a.gain.linearRampToValueAtTime(t, e + .015), a.gain.exponentialRampToValueAtTime(.001, e + .07), r.connect(i).connect(a), this.send(a, this.ch.hat, r);
	}
};
Object.assign(Ut.prototype, Mt);
var Wt = (e, t, n) => Math.max(t, Math.min(n, e)), A = (e, t, n, r, i = 0, a = .5) => ({
	intensity: e,
	mood: t,
	tension: n,
	tempo: r,
	wonder: i,
	space: a
}), Gt = {
	skirmish: A(.45, .3, .2, 132),
	battle: A(.75, .2, .35, 144),
	heroic: A(.85, 1, .15, 140),
	boss: A(.95, -.3, .6, 152),
	dread: A(.5, -.9, .8, 112),
	chase: A(.8, 0, .55, 164, 0, .4),
	tavern: A(.55, .75, .1, 116, 0, .25),
	town: A(.4, .5, .15, 104, 0, .45),
	court: A(.45, .4, .2, 96, 0, .7),
	sacred: A(.3, .1, .1, 70, .5, .95),
	delve: A(.35, -.5, .5, 92, .2, .75),
	travel: A(.45, .45, .2, 100, .1, .7),
	wilds: A(.3, .25, .25, 84, .3, .85),
	campfire: A(.2, .35, .05, 72, .1, .35),
	mystery: A(.3, -.3, .55, 88, .35, .45),
	stealth: A(.2, -.2, .75, 96, .1, .3),
	sorrow: A(.2, -.75, .25, 66, .1, .6),
	wonder: A(.35, .55, .2, 80, .9, .8),
	haunt: A(.3, -.8, .7, 76, .6, .7),
	festival: A(.85, .95, .1, 132, .1, .4)
}, Kt = {
	intensity: .5,
	mood: 0,
	tension: .3,
	tempo: 140,
	wonder: 0,
	space: .5
}, qt = {
	intensity: [0, 1],
	mood: [-1, 1],
	tension: [0, 1],
	tempo: [60, 200],
	wonder: [0, 1],
	space: [0, 1]
}, Jt = class {
	constructor(e = {}) {
		this._ctx = e.context || null, this._dest = e.output || null, this._volume = e.volume ?? .7, this.playing = !1, this.target = { ...Kt }, this.current = { ...Kt }, this.bar = 0, this.smoothing = .6, this.lookahead = 1;
	}
	get context() {
		if (!this._ctx) {
			let e = globalThis.AudioContext || globalThis.webkitAudioContext;
			this._ctx = new e({ latencyHint: "playback" });
		}
		return this._ctx;
	}
	get volume() {
		return this._volume;
	}
	set volume(e) {
		this._volume = e, this._inst && this.playing && this._inst.master.gain.setTargetAtTime(e * ht[this.band].level, this.context.currentTime, .05);
	}
	play(e = {}) {
		xt(e.band || "epic"), this.playing && this.stop({ fade: .3 });
		let t = this.context;
		t.state === "suspended" && t.resume().catch(() => {}), this._keepAwake(t), this.muse = String(e.muse ?? e.song ?? "battle"), this.band = e.band || "epic", this.material = ue(this.muse);
		let { groove: n, lead: r } = St(this.material, this.band, e);
		return this.groove = n, this.lead = r, this.onBar = e.onBar || null, this.set(e, { immediate: !0 }), this._inst = new Ut(t, this._dest || t.destination, { space: ht[this.band].space }), this._inst.master.gain.value = this._volume * ht[this.band].level, this.bar = 0, this._bars = [], this._pending = [], this._nextBar = t.currentTime + .1, this.playing = !0, this._timer = setInterval(() => this._tick(), 25), this._tick(), this;
	}
	set(e = {}, { immediate: t = !1 } = {}) {
		for (let n of Object.keys(qt)) e[n] != null && (this.target[n] = Wt(Number(e[n]), ...qt[n]), t && (this.current[n] = this.target[n]));
		return this;
	}
	stinger(e) {
		if (!this.playing || !qe.includes(e)) return null;
		if (Ke[e].at === "bar") return this._pending.push(e), this._nextBar;
		let t = this.context.currentTime + .03;
		for (let n of this._bars) for (let r = 0; r < 4; r++) {
			let i = n.time + r * 4 * n.step;
			if (i >= t) return this._playCue(e, i, n.step), i;
		}
		return this._pending.push(e), this._nextBar;
	}
	stop({ fade: e = 1.5 } = {}) {
		if (!this._inst) return;
		clearInterval(this._timer), this.playing = !1;
		let t = this._inst, n = this.context.currentTime;
		t.master.gain.cancelScheduledValues(n), t.master.gain.setValueAtTime(t.master.gain.value, n), t.master.gain.linearRampToValueAtTime(0, n + Math.max(.01, e)), setTimeout(() => t.dispose(), (e + 3) * 1e3), this._inst = null;
	}
	_keepAwake(e) {
		if (this._awake) return;
		this._awake = !0;
		let t = () => {
			this.playing && e.state !== "running" && e.state !== "closed" && e.resume().catch(() => {});
		};
		if (e.addEventListener?.("statechange", t), globalThis.document) for (let e of [
			"pointerdown",
			"keydown",
			"visibilitychange"
		]) document.addEventListener(e, t, !0);
	}
	_here() {
		return {
			...this.material,
			tonic: this.material.tonic + (this.phrase?.key || 0)
		};
	}
	_tick() {
		let e = this.context;
		for (this._nextBar < e.currentTime && (this._nextBar = e.currentTime + .05); this.playing && this._nextBar < e.currentTime + this.lookahead;) this._scheduleBar();
	}
	_scheduleBar() {
		let e = this.current, t = this.smoothing;
		for (let n of Object.keys(qt)) e[n] += (this.target[n] - e[n]) * t;
		let n = 60 / (e.tempo * ht[this.band].tempo * (.96 + .08 * e.intensity)) / 4, r = this._nextBar, i = this.bar % 8;
		i !== 0 && this.phrase || (this.phrase = ge(this.material, Math.floor(this.bar / 8), e, ht[this.band])), this._inst.express(r, e.intensity, e.mood), this._inst.setSpace(r, Math.min(1, e.space + .2 * e.wonder));
		let a = this._pending.splice(0), o = a.includes("victory"), s = [];
		if (o) {
			this._playEvents(Et("victory", this._here(), this.band), r, n), this.playing = !1, clearInterval(this._timer);
			let e = this._inst;
			setTimeout(() => e?.dispose(), (r - this.context.currentTime + Dt("victory", this.band) * n + 4) * 1e3);
		} else {
			let { chord: t, events: o } = Ct(this.material, this.phrase, i, e, this.band, {
				groove: this.groove,
				lead: this.lead
			}), c = a.some((e) => Ke[e]?.hush);
			c || this._playEvents(o, r, n), s = c ? [] : [...new Set(o.map((e) => e.inst))];
			for (let e of a) this._playCue(e, r, n);
			this.lastChord = t;
		}
		if (this._bars.push({
			time: r,
			step: n
		}), this._bars.length > 3 && this._bars.shift(), this.onBar) {
			let t = {
				bar: this.bar,
				band: this.band,
				muse: this.muse,
				groove: this.groove,
				lead: this.lead,
				phrase: this.phrase.index,
				set: this.phrase.set,
				scale: this.phrase.scale,
				params: { ...e },
				layers: s,
				victory: o
			};
			setTimeout(() => this.onBar(t.bar, t), Math.max(0, (r - this.context.currentTime) * 1e3));
		}
		this._nextBar = r + 16 * n, this.bar++;
	}
	_playCue(e, t, n) {
		e in Ye && this._inst.duck(t, Dt(e, this.band) * n), this._playEvents(Et(e, this._here(), this.band), t, n);
	}
	_playEvents(e, t, n) {
		for (let r of e) this._inst.play(r, t + r.step * n, n);
	}
}, Yt = () => Object.keys(Gt), Xt = (e) => e.charAt(0).toUpperCase() + e.slice(1), Zt = () => Object.fromEntries(Object.values(ht).map((e) => [e.id, {
	grooves: e.grooves,
	leads: e.leads
}])), Qt = (e, t) => St(e, t);
function $t(e, t) {
	let { groove: n, lead: r, ...i } = t;
	e.play({
		...i,
		...n ? { groove: n } : {},
		...r ? { lead: r } : {}
	});
}
// src/module/foundry/music/player.ts
var en = class {
	#e = null;
	#t = null;
	#n = null;
	#r;
	#i = .5;
	constructor(e) {
		this.#r = e;
	}
	get #a() {
		return this.#i * this.#r;
	}
	apply(e) {
		this.#t = e, this.#i = e.volume, this.#e && (this.#e.volume = this.#a), game?.audio.unlock.then(() => this.#o());
	}
	stinger(e) {
		this.#e?.playing && this.#e.stinger(e);
	}
	set volume(e) {
		this.#r = e, this.#e && (this.#e.volume = this.#a);
	}
	#o() {
		let e = this.#t, t = this.#s();
		if (!e || !t) return;
		if (!e.playing) {
			t.playing && (e.ending === "victory" ? t.stinger("victory") : t.stop({ fade: 2 })), this.#n = null;
			return;
		}
		let n = this.#n;
		if (t.playing && n?.muse === e.muse && n.band === e.band && n.groove === e.groove && n.lead === e.lead) {
			t.set(s(e));
			return;
		}
		let { muse: r, band: i, groove: a, lead: o } = e;
		$t(t, {
			muse: r,
			band: i,
			groove: a,
			lead: o,
			...s(e)
		}), this.#n = {
			muse: r,
			band: i,
			groove: a,
			lead: o
		};
	}
	#s() {
		let e = game?.audio.music;
		return e ? (this.#e ??= new Jt({
			context: e,
			output: e.gainNode,
			volume: this.#a
		}), this.#e) : (this.#l(), null);
	}
	#c = !1;
	#l() {
		if (this.#c) return;
		this.#c = !0;
		let e = "Procedural Music can't play here: Foundry has no music audio channel in this browser.";
		console.error(e), ui.notifications.error(e, { permanent: !0 });
	}
}, j = {
	state: "state",
	saved: "saved",
	followCombat: "followCombat",
	cueRolls: "cueRolls",
	cueScenes: "cueScenes",
	seenScenes: "seenScenes",
	volume: "volume",
	controlsExpanded: "controlsExpanded"
}, tn = (t) => game?.settings.get(e, t);
function nn(t) {
	let n = game?.settings;
	if (!n) throw Error("Foundry settings are unavailable during music setting registration.");
	n.register(e, j.state, {
		scope: "world",
		config: !1,
		type: Object,
		default: i,
		onChange: t.onState
	}), n.register(e, j.saved, {
		scope: "world",
		config: !1,
		type: Object,
		default: {
			songs: [],
			jams: []
		},
		onChange: t.onSaved
	});
	for (let r of [
		j.followCombat,
		j.cueRolls,
		j.cueScenes
	]) n.register(e, r, {
		scope: "world",
		config: !1,
		type: Boolean,
		default: !0,
		onChange: t.onSaved
	});
	n.register(e, j.seenScenes, {
		scope: "world",
		config: !1,
		type: Array,
		default: []
	}), n.register(e, j.volume, {
		name: "Procedural Music Volume",
		hint: "Your own preference: scales the volume the GM sets for the procedural music (100% hears it as the GM intended). The Playlists sidebar music volume applies too.",
		scope: "client",
		config: !0,
		type: Number,
		range: {
			min: 0,
			max: 1,
			step: .05
		},
		default: 1,
		onChange: (e) => t.onVolume(Number(e))
	}), n.register(e, j.controlsExpanded, {
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0
	});
}
// src/module/foundry/music/controller.ts
var rn = `module.${e}`, an = () => ({
	bands: Zt(),
	presets: Yt()
}), on = () => foundry.utils.randomID(), M = new class {
	player = new en(1);
	#e = /* @__PURE__ */ new Set();
	#t = /* @__PURE__ */ new Set();
	register() {
		nn({
			onState: (e) => this.#i(e),
			onVolume: (e) => this.player.volume = e,
			onSaved: () => this.#t.forEach((e) => e())
		});
	}
	start() {
		this.player.volume = Number(tn(j.volume) ?? 1), game?.socket.on(rn, (e) => this.#a(e));
		let e = this.state();
		e.playing && this.player.apply(e);
	}
	state() {
		return a(tn(j.state), i, an());
	}
	subscribe(e) {
		return this.#e.add(e), () => this.#e.delete(e);
	}
	subscribeSaved(e) {
		return this.#t.add(e), () => this.#t.delete(e);
	}
	async update(t) {
		this.#r();
		let n = this.state(), r = d(t, n, an());
		if (r) throw Error(`Procedural Music: ${r}`);
		let i = a(u(n, f(t, t.preset ? Gt[t.preset] : void 0)), n, an());
		await game.settings.set(e, j.state, i);
	}
	async stinger(e) {
		if (this.#r(), !qe.includes(e)) throw Error(`Procedural Music: unknown cue "${e}". Cues: ${qe.join(", ")}.`);
		if (e === "victory") {
			this.state().playing && await this.update({
				playing: !1,
				ending: "victory"
			});
			return;
		}
		let t = {
			type: "stinger",
			name: e
		};
		game.socket.emit(rn, t), this.player.stinger(e);
	}
	newMuse() {
		return l(Math.random);
	}
	museChoice(e, t) {
		return Qt(e, t);
	}
	option(e) {
		return tn(j[e]) !== !1;
	}
	async setOption(t, n) {
		this.#r(), await game.settings.set(e, j[t], n);
	}
	async firstVisit(t) {
		let n = tn(j.seenScenes), r = Array.isArray(n) ? n : [];
		return !r.includes(t) && (await game.settings.set(e, j.seenScenes, [...r, t]), !0);
	}
	saved() {
		return m(tn(j.saved), an());
	}
	async saveSong(e) {
		let t = this.state(), n = this.saved(), r = h(t, Qt(t.muse, t.band), e, on());
		await this.#n({
			...n,
			songs: [...n.songs, r]
		});
	}
	async saveJam(e) {
		let t = this.saved(), n = g(this.state(), e, on());
		await this.#n({
			...t,
			jams: [...t.jams, n]
		});
	}
	async deleteSaved(e) {
		await this.#n(y(this.saved(), e));
	}
	async playSaved(e, t) {
		let { songs: n, jams: r } = this.saved(), i = n.find((t) => t.id === e);
		if (i) return this.update(_(i, Gt[i.preset]));
		let a = r.find((t) => t.id === e);
		if (!a) throw Error("That saved song or jam no longer exists.");
		let o = t?.trim() || game?.scenes.active?.name?.trim() || this.newMuse();
		return this.update(v(a, Gt[a.preset], o));
	}
	async #n(t) {
		this.#r(), await game.settings.set(e, j.saved, t);
	}
	#r() {
		if (!game?.user.isGM) throw Error("Only a GM can change the procedural music.");
	}
	#i(e) {
		let t = a(e, i, an());
		this.player.apply(t);
		for (let e of this.#e) e(t);
	}
	#a(e) {
		let t = e, n = t?.name;
		t?.type === "stinger" && n && n !== "victory" && qe.includes(n) && this.player.stinger(n);
	}
}();
// src/module/functions/importer/references.ts
function sn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
Object.values([])[0];
// src/module/foundry/folders/queue.ts
var cn = /* @__PURE__ */ new WeakMap();
async function ln(e, t) {
	let n = (cn.get(e) ?? Promise.resolve()).catch(() => void 0).then(async () => {
		let e = globalThis.navigator?.locks;
		return e ? await e.request("foundry:folder-tidy", t) : t();
	});
	cn.set(e, n);
	try {
		return await n;
	} finally {
		cn.get(e) === n && cn.delete(e);
	}
}
// src/module/functions/settings-presets/values.ts
function un(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function dn(e, t) {
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => dn(e, t[n]));
	if (un(e) && un(t)) {
		let n = Object.keys(e);
		return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && dn(e[n], t[n]));
	}
	return e === t;
}
function fn(e, t) {
	if (!un(t)) throw Error("A merged preset value must be an object of fields.");
	return un(e) ? {
		...e,
		...t
	} : t;
}
function pn(e, t = /* @__PURE__ */ new Set()) {
	if (e === null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" && Number.isFinite(e)) return e;
	if (typeof e != "object" || !e) throw Error("Value cannot be represented completely in JSON");
	if (t.has(e)) throw Error("Value contains a circular reference");
	let n = new Set(t).add(e);
	if (Array.isArray(e)) return Array.from(e, (e) => pn(e, n));
	let r = Object.getPrototypeOf(e);
	if (r !== Object.prototype && r !== null) throw Error("Value is not a plain JSON object");
	if (Object.getOwnPropertySymbols(e).length) throw Error("Value contains properties JSON cannot preserve");
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, pn(t, n)]));
}
// src/module/functions/settings-presets/wfrp.ts
function mn(e, t) {
	return t === "wfrp4e" ? [...e].sort((e, t) => Number(hn(e)) - Number(hn(t))) : [...e];
}
function hn({ namespace: e, key: t }) {
	return e === "wfrp4e" && t === "useGroupAdvantage";
}
function gn({ namespace: e, key: t }) {
	return e === "wfrp4e" && ["homebrew", "customCursor"].includes(t) || e === "wfrp4e-rnhd" && ["showClock", "syncClock"].includes(t);
}
function _n({ namespace: e, key: t, value: n }) {
	return e !== "wfrp4e" || t !== "tableSettings" || !n || typeof n != "object" ? [] : [...new Set(Object.values(n).flatMap((e) => String(e).split(",").filter(Boolean)))];
}
// src/module/foundry/settings/preset-runtime/values.ts
function vn(e, t) {
	return t instanceof foundry.abstract.DataModel ? t = t.toObject() : e.type instanceof foundry.data.fields.DataField && (t = e.type.toObject(t)), pn(t);
}
function yn(e, t) {
	let n = e.type, r = pn(t);
	if (n instanceof foundry.data.fields.DataField) r = pn(n.clean(r)), n.validate(r, {
		fallback: !1,
		strict: !0
	});
	else if (typeof n == "function" && n.prototype instanceof foundry.abstract.DataModel) r = pn(n.fromSource(r, { strict: !0 }).toObject());
	else if (n === String && typeof r != "string" || n === Number && typeof r != "number" || n === Boolean && typeof r != "boolean" || n === Array && !Array.isArray(r) || n === Object && (typeof r != "object" || !r || Array.isArray(r))) throw Error("Preset value does not match this world's setting type.");
	if (!dn(t, r)) throw Error("Preset value does not match this world's setting schema.");
}
// src/module/foundry/settings/preset-runtime/coordination.ts
function bn() {
	let e = [...game?.modules.values() ?? []].filter((e) => e.active).map((e) => e.api?.settingsPresetCoordinator).filter((e) => e?.version === 1);
	if (e.length > 1) throw Error("Multiple settings coordinators are active; disable the duplicate before applying presets.");
	return e[0];
}
function xn(e, t) {
	return bn()?.plan(e, t) ?? {
		entries: t,
		excluded: [],
		conflicts: []
	};
}
async function Sn(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
	return await bn()?.resolve(e, t) ?? !0;
}
// src/module/foundry/settings/preset-runtime/engine.ts
function Cn(e) {
	return e === "core" || e === game?.system.id || game?.modules.get(e)?.active === !0;
}
function wn(e) {
	return e?.scope === "world" || e?.scope === "user";
}
function Tn(e, t, n) {
	let r = game?.system.id === "wfrp4e";
	e.requiresReload ||= !!t.requiresReload || r && (gn(n) || hn(n)), e.automaticReload ||= r && hn(n);
}
function En(e) {
	let t = (game?.settings)?.storage?.get("world");
	if (typeof t?.getSetting != "function") throw Error("Foundry's world settings storage is unavailable.");
	return t.getSetting(e, null) ?? void 0;
}
function Dn(e) {
	let t = e._source?.value ?? e.value ?? null;
	if (typeof t != "string") return t ?? null;
	try {
		return JSON.parse(t);
	} catch {
		return t;
	}
}
function On(e, t, n = []) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to inspect settings presets.");
	let r = xn(e, t), i = {
		changes: [],
		removals: [],
		unchanged: [],
		skipped: [],
		failed: [],
		conflicts: r.conflicts,
		excluded: r.excluded,
		missingTables: [],
		requiresReload: !1,
		automaticReload: !1
	};
	for (let e of r.entries) {
		let t = `${e.namespace}.${e.key}`, n = game.settings.settings?.get(t), r = Cn(e.namespace) ? n ? wn(n) ? void 0 : "Setting is no longer a world or user setting" : `${e.namespace} no longer registers this setting` : `${e.namespace} is not active in this world`;
		if (r || !n) i.skipped.push({
			id: t,
			reason: r ?? "Setting is unavailable"
		});
		else {
			try {
				yn(n, e.value);
			} catch (e) {
				i.skipped.push({
					id: t,
					reason: `Preset value no longer fits this setting: ${e instanceof Error ? e.message : String(e)}`
				});
				continue;
			}
			try {
				game.system.id === "wfrp4e" && i.missingTables.push(..._n(e).filter((e) => !(game?.collections?.get("RollTable"))?.get(e)));
				let r = vn(n, game.settings.get(e.namespace, e.key));
				if (dn(r, e.value)) {
					i.unchanged.push(t);
					continue;
				}
				i.changes.push({
					...e,
					current: r,
					label: n.name ? game.i18n.localize(n.name) : t
				}), Tn(i, n, e);
			} catch (e) {
				i.failed.push({
					id: t,
					reason: `Could not read the current value: ${e instanceof Error ? e.message : String(e)}`
				});
			}
		}
	}
	let a = new Set([...r.entries, ...t].map(({ namespace: e, key: t }) => `${e}.${t}`));
	for (let e of n) {
		let t = `${e.namespace}.${e.key}`;
		if (a.has(t)) i.skipped.push({
			id: t,
			reason: "The preset also sets this setting, so it is not removed"
		});
		else try {
			let n = En(t);
			if (!n) {
				i.unchanged.push(t);
				continue;
			}
			let r = game.settings.settings?.get(t), a = r?.scope === "world" && Cn(e.namespace);
			i.removals.push({
				...e,
				registered: a,
				label: a && r.name ? game.i18n.localize(r.name) : t,
				current: a ? vn(r, game.settings.get(e.namespace, e.key)) : Dn(n)
			}), i.requiresReload ||= a && !!r.requiresReload;
		} catch (e) {
			i.failed.push({
				id: t,
				reason: `Could not read the stored value: ${e instanceof Error ? e.message : String(e)}`
			});
		}
	}
	return i.missingTables = [...new Set(i.missingTables)], i;
}
function kn(e) {
	return !!(e.failed.length || e.conflicts.length || e.missingTables.length);
}
var An = !1;
async function jn(e, t, n = []) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to apply settings presets.");
	if (An) throw Error("A settings preset is already being applied.");
	An = !0;
	try {
		let r = On(e, t, n), i = {
			...r,
			updated: [],
			removed: [],
			blocked: kn(r),
			requiresReload: !1,
			automaticReload: !1
		};
		if (i.blocked) return i;
		for (let n of mn(r.changes, game.system.id)) {
			let r = `${n.namespace}.${n.key}`;
			try {
				if (!game.user?.isGM || !Cn(n.namespace)) throw Error("Preset permissions or availability changed.");
				let a = xn(e, t), o = a.entries.find((e) => e.namespace === n.namespace && e.key === n.key);
				if (a.conflicts.length || !o || !dn(o.value, n.value)) throw Error("Preset choices changed; review the remaining settings again.");
				let s = game.settings.settings?.get(r);
				if (!wn(s)) throw Error("World or user setting is unavailable.");
				if (yn(s, n.value), await game.settings.set(n.namespace, n.key, structuredClone(n.value)), Tn(i, s, n), !dn(vn(s, game.settings.get(n.namespace, n.key)), n.value)) throw Error("Foundry did not retain the complete preset value.");
				i.updated.push(r);
			} catch (e) {
				i.failed.push({
					id: r,
					reason: e instanceof Error ? e.message : String(e)
				});
				break;
			}
		}
		for (let e of i.failed.length ? [] : r.removals) {
			let t = `${e.namespace}.${e.key}`;
			try {
				if (!game.user?.isGM) throw Error("Preset permissions changed.");
				let n = En(t);
				if (n && await n.delete(), En(t)) throw Error("Foundry kept the stored setting.");
				let r = game.settings.settings?.get(t);
				i.requiresReload ||= e.registered && !!r?.requiresReload, i.removed.push(t);
			} catch (e) {
				i.failed.push({
					id: t,
					reason: e instanceof Error ? e.message : String(e)
				});
				break;
			}
		}
		return i;
	} finally {
		An = !1;
	}
}
// src/module/foundry/settings/preset-runtime/export.ts
function Mn(e, t, n = !1) {
	if (!game?.user?.isGM) throw Error("Only a GM can export settings.");
	if (!Cn(e)) throw Error("The selected system or module is not active.");
	if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error("Invalid settings namespace.");
	if (!t.length) throw Error("Select at least one setting to export.");
	let r = Object.fromEntries([...new Set(t)].map((t) => {
		let r = game?.settings.settings?.get(`${e}.${t}`);
		if (!r || r.scope !== "world" || !r.config && !n) throw Error(`${e}.${t} is not an available selected world setting.`);
		try {
			return [t, vn(r, game?.settings.get(e, t))];
		} catch (n) {
			throw Error(`${e}.${t}: ${n instanceof Error ? n.message : String(n)}`, { cause: n });
		}
	}));
	return {
		namespace: e,
		filename: `${e}.json`,
		values: r
	};
}
// src/module/functions/settings-presets/removals.ts
function Nn(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Settings removals must be an object of namespaces and setting keys.");
	return Object.fromEntries(Object.entries(e).map(([e, n]) => {
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error(`Invalid settings removal namespace: ${e}`);
		if (!Array.isArray(n) || !n.length) throw Error(`Settings removals for ${e} must be a non-empty list of keys.`);
		let r = /* @__PURE__ */ new Set();
		for (let i of n) {
			if (typeof i != "string" || !i.trim()) throw Error(`Settings removals for ${e} contain an empty or invalid key.`);
			if (r.has(i)) throw Error(`Duplicate settings removal: ${e}.${i}`);
			if (t[e] && Object.hasOwn(t[e], i)) throw Error(`${e}.${i} cannot be both set and removed by a preset.`);
			r.add(i);
		}
		return [e, [...r]];
	}));
}
function Pn(e, t = []) {
	return t.map((t) => ({
		namespace: e,
		key: t
	}));
}
// src/campaign/settings-presets.json
var Fn = {};
// src/module/functions/settings-presets/sources.ts
function In(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => {
		let n = e.slice(e.lastIndexOf("/") + 1);
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/.test(n)) throw Error(`Invalid settings preset namespace filename: ${e}`);
		if (!t || typeof t != "object" || Array.isArray(t)) throw Error(`Settings preset ${e} must be an object of setting values.`);
		let r = Object.fromEntries(Object.entries(t).map(([t, n]) => {
			if (!t.trim()) throw Error(`Settings preset ${e} contains an empty setting key.`);
			return [t, pn(n)];
		}));
		return [n.slice(0, -5), r];
	}));
}
// src/module/functions/settings-presets/metadata.ts
function Ln(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Settings preset metadata must be an object.");
	return Object.fromEntries(Object.entries(e).map(([e, n]) => {
		if (!t.includes(e)) throw Error(`Metadata has no settings source: ${e}`);
		if (!n || typeof n != "object" || Array.isArray(n)) throw Error(`Invalid metadata for ${e}`);
		let r = n;
		for (let [t, n] of Object.entries(r)) if (t === "promptOnStartup" ? typeof n != "boolean" : t === "mergeKeys" ? !Array.isArray(n) || !n.every((e) => typeof e == "string" && e) : !["title", "description"].includes(t) || typeof n != "string") throw Error(`Invalid preset metadata: ${e}.${t}`);
		return [e, r];
	}));
}
// src/module/foundry/settings/sources.ts
var Rn = In(/* #__PURE__ */ Object.assign({})), zn = Nn(Object.values([])[0] ?? {}, Rn), Bn = Ln(Object.values([Fn])[0] ?? {}, [.../* @__PURE__ */ new Set([...Object.keys(Rn), ...Object.keys(zn)])]);
// src/module/foundry/settings/provider.ts
function Vn(e, t, n) {
	if (!Bn[e]?.mergeKeys?.includes(t) || !game?.settings) return n;
	let r = game.settings.settings?.get(`${e}.${t}`);
	return !r || !Cn(e) ? n : fn(vn(r, game.settings.get(e, t)), n);
}
function Hn() {
	return [.../* @__PURE__ */ new Set([...Object.keys(Rn), ...Object.keys(zn)])];
}
function Un() {
	return Hn().map((e) => {
		let { mergeKeys: t, ...n } = Bn[e] ?? {};
		return {
			namespace: e,
			title: n.title ?? e,
			...n,
			entries: Object.entries(Rn[e] ?? {}).map(([t, n]) => ({
				namespace: e,
				key: t,
				value: Vn(e, t, n)
			})),
			removals: Pn(e, zn[e])
		};
	});
}
function Wn(e) {
	if (e !== void 0 && !Hn().includes(e)) throw Error(`No campaign settings source exists for ${e}.`);
	return Un().filter((t) => e === void 0 || e === t.namespace);
}
function Gn(e) {
	return Wn(e).flatMap((e) => e.entries);
}
function Kn(e) {
	return Wn(e).flatMap((e) => e.removals ?? []);
}
var qn = {
	version: 1,
	getPresets: () => Un().filter((e) => Cn(e.namespace)),
	inspect: (t) => On(e, Gn(t), Kn(t)),
	apply: async (t) => jn(e, Gn(t), Kn(t)),
	resolve: async (t) => Sn(e, Gn(t)),
	capture: Mn
};
Promise.resolve(), qn.apply, qn.inspect, Promise.resolve();
// src/module/foundry/api/create-package-api.ts
function Jn() {
	return {
		music: {
			state: () => M.state(),
			update: (e) => M.update(e),
			play: (e = {}) => M.update({
				...e,
				playing: !0
			}),
			stop: (e = "fade") => M.update({
				playing: !1,
				ending: e
			}),
			stinger: (e) => M.stinger(e),
			newMuse: () => M.newMuse(),
			saved: () => M.saved(),
			playSaved: (e) => M.playSaved(e),
			showControls: () => ui.playlists?.activate()
		},
		openPreviewNotice() {
			console.log("Procedural Music API is available.");
		}
	};
}
// src/module/foundry/api/register-package-api.ts
function Yn() {
	if (!game) throw Error("Foundry game global is unavailable during module API registration.");
	let t = game.modules.get(e);
	if (!t) throw Error(`Foundry module registry entry was not found for ${e}.`);
	t.api = Jn();
}
// src/module/foundry/compendiums/settings.ts
var Xn = "keepCompendiumsTidy";
function Zn() {
	if (!game?.user) throw Error("Foundry user is unavailable during Compendium tidy setting registration.");
	game.settings.register(e, Xn, {
		config: game.user.isGM === !0,
		default: !1,
		hint: "Restore this module's Compendium sidebar folders and pack locations when the active GM opens the world.",
		name: `Keep ${t} Compendiums Tidy?`,
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/compendiums/merge.ts
async function Qn(e, t, n, r) {
	for (let [, n] of r.entries()) if (n.folder?.id === e.id && (await n.setFolder(t), n.folder?.id !== t.id)) throw Error(`Could not move a pack out of ${e.name}.`);
	for (let r of n.filter((t) => t.folder?.id === e.id)) if (await r.update({ folder: t.id }), r.folder?.id !== t.id) throw Error(`Could not move folder ${r.name}.`);
	if (!await e.delete({
		deleteSubfolders: !1,
		deleteContents: !1
	})) throw Error(`Could not delete empty duplicate folder ${e.name}.`);
	n.splice(n.indexOf(e), 1);
}
async function $n(e, t, n, r) {
	for (let [e, i] of t.entries()) if (i.folder && n.has(i.folder.id) && !r.has(e) && (await i.setFolder(null), i.folder)) throw Error(`Could not move unrelated pack ${e} to the sidebar root.`);
	for (let t of e) if (t.folder && n.has(t.folder.id) && !n.has(t.id) && (await t.update({ folder: null }), t.folder)) throw Error(`Could not move unrelated folder ${t.name} to the sidebar root.`);
}
// src/module/functions/compendiums/folders.ts
function er(e, t) {
	return t.filter((t) => t.folder?.id === e.id);
}
function tr(e, t) {
	let n = /* @__PURE__ */ new Set([e.id]);
	for (let r of er(e, t)) for (let e of tr(r, t)) n.add(e);
	return n;
}
function nr(e, t) {
	let n = new Set(e.packs.map((e) => `${t}.${e}`));
	for (let r of e.folders) for (let e of nr(r, t)) n.add(e);
	return n;
}
function rr(e, t, n, r) {
	let i = tr(e, t), a = !1;
	for (let [e, t] of n.entries()) t.folder && i.has(t.folder.id) && r.has(e) && (a = !0);
	return a;
}
function ir(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	function r(e, i) {
		let a = `${i}/${e.name}`;
		if (t.has(a)) throw Error(`Duplicate Compendium folder declaration: ${a}`);
		t.add(a);
		for (let t of e.packs) {
			if (n.has(t)) throw Error(`Duplicate Compendium pack declaration: ${t}`);
			n.add(t);
		}
		for (let t of e.folders) r(t, a);
	}
	for (let t of e) r(t, "");
}
// src/module/foundry/compendiums/tidy.ts
async function ar(e, t) {
	await ln(e, () => or(e, t));
}
async function or(t, n) {
	if (t.user.isGM !== !0 || t.user.isActiveGM !== !0) return;
	let r = t.modules.get(e);
	if (!r) throw Error(`Foundry module registry entry was not found for ${e}.`);
	let i = Array.from(r.packFolders ?? []);
	if (ir(i), i.length === 0) return;
	for (let n of i) for (let r of nr(n, e)) if (!t.packs.has(r)) throw Error(`Declared Compendium ${r} was not found.`);
	let a = Array.from(t.folders).filter((e) => e.type === "Compendium"), o = /* @__PURE__ */ new Set();
	async function s(r, i) {
		let c = nr(r, e), l = a.filter((e) => e.name === r.name && !o.has(e.id) && (!i || !tr(e, a).has(i.id))).sort((e, n) => Number(rr(n, a, t.packs, c)) - Number(rr(e, a, t.packs, c)) || e.id.localeCompare(n.id)), u = l.find((e) => (e.folder?.id ?? null) === (i?.id ?? null));
		if (!u) {
			if (u = l.find((e) => rr(e, a, t.packs, c) && (!i || !tr(e, a).has(i.id))), u) {
				if (i && tr(u, a).has(i.id)) throw Error(`Moving ${r.name} under ${i.name} would make a folder cycle.`);
				let e = i?.id ?? null;
				if (await u.update({ folder: e }) === void 0 && (u.folder?.id ?? null) !== e) throw Error(`Could not move Compendium folder ${r.name}; the update was not applied.`);
			} else {
				if (u = await n({
					name: r.name,
					type: "Compendium",
					folder: i?.id ?? null,
					sorting: r.sorting,
					...r.color ? { color: r.color } : {}
				}), !u) throw Error(`Could not create Compendium folder ${r.name}.`);
				a.push(u);
			}
		}
		o.add(u.id);
		for (let e of l) if (e.id !== u.id && ((e.folder?.id ?? null) === (i?.id ?? null) || rr(e, a, t.packs, c))) {
			if (tr(e, a).has(u.id)) throw Error(`Cannot merge ancestor folder ${e.name} into its descendant.`);
			await Qn(e, u, a, t.packs);
		}
		let d = {};
		if (u.sorting !== r.sorting && (d.sorting = r.sorting), r.color !== void 0 && u.color !== r.color && (d.color = r.color), Object.keys(d).length > 0 && await u.update(d) === void 0 && (u.sorting !== r.sorting || r.color !== void 0 && u.color !== r.color)) throw Error(`Could not configure Compendium folder ${r.name}; the update was not applied.`);
		for (let n of r.packs) {
			let r = `${e}.${n}`, i = t.packs.get(r);
			if (!i) throw Error(`Declared Compendium ${r} was not found.`);
			i.folder?.id !== u.id && await i.setFolder(u);
		}
		for (let e of r.folders) await s(e, u);
	}
	for (let e of i) await s(e, null);
	let c = new Set(i.flatMap((t) => [...nr(t, e)]));
	await $n(a, t.packs, o, c);
}
async function sr() {
	game?.user.isGM && game.user.isActiveGM && game.settings.get("procedural-music", "keepCompendiumsTidy") === !0 && await ar(game, (e) => CONFIG.Folder.documentClass.create(e));
}
// src/module/functions/imported-content/folders.ts
function cr(e, t, n, r) {
	let i = new Map(e.map((e) => [e.id, e])), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
	function s(e) {
		if (e === null) return [];
		let t = a.get(e);
		if (t) return t;
		let n = i.get(e);
		if (!n) return [];
		if (o.has(e)) throw Error(`Cycle in world folder ancestry at ${e}.`);
		o.add(e);
		let r = [...s(n.folder?.id ?? null), n];
		return o.delete(e), a.set(e, r), r;
	}
	let c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
	for (let e of t) for (let t of s(e.folderId)) (e.imported ? c : l).add(t.id);
	let u = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = s(t.id);
		for (let r of e) u.set(r.id, Math.max(u.get(r.id) ?? 0, e.length)), c.has(t.id) && t.id !== n || l.add(r.id);
	}
	let d = /* @__PURE__ */ new Map(), f = [];
	for (let e of t) {
		if (!e.imported) continue;
		let t = s(e.folderId);
		if (t.some(({ id: e }) => e === n)) continue;
		let i = t.findIndex(({ id: e }) => !l.has(e) && (u.get(e) ?? 0) < r);
		i === -1 ? f.push({
			id: e.id,
			path: t
		}) : d.set(t[i], t.slice(0, i));
	}
	return {
		branches: d,
		documents: f
	};
}
// src/module/functions/imported-content/source.ts
function lr(e, t) {
	return typeof e == "string" && e.startsWith(`Compendium.${t}.`);
}
function ur(e, t) {
	let n = e.flags ?? {};
	for (let [e, r] of Object.entries(n)) if (e !== t && r && typeof r == "object" && Object.hasOwn(r, "initialization-folder")) return e;
	let r = n["warhammer-lib"]?.source;
	return typeof r == "string" && r !== t ? r : void 0;
}
function dr(e, t) {
	let n = e._stats?.compendiumSource;
	if (n?.startsWith("Compendium.")) return lr(n, t);
	let r = e.flags?.core;
	return lr(r?.sourceId, t);
}
function fr(e, t) {
	return dr(e, t) && !ur(e, t);
}
function pr(e, t) {
	return dr(e, t) && !!ur(e, t);
}
// src/module/foundry/imported-content/settings.ts
var mr = "keepImportedContentTidy";
function hr(n) {
	game?.settings.register(e, mr, {
		config: game.user.isGM === !0,
		default: !1,
		hint: "Group this module's imported documents under a module folder in each world directory.",
		name: `Keep ${t} Imported Content Tidy?`,
		onChange: n,
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/imported-content/tidy.ts
var gr = "importedContentRoot", _r = 2, vr = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakSet();
function br(e, n) {
	yr.has(e) || (yr.add(e), console.warn(`${t}: ${n}`), ui.notifications.warn(`${t}: ${n}`, { console: !1 }));
}
function xr(e) {
	return e?.ready === !0 && e.user.isGM === !0 && e.user.isActiveGM === !0 && e.settings.get("procedural-music", "keepImportedContentTidy") === !0;
}
function Sr(t) {
	return t.flags?.[e]?.[gr] === !0;
}
async function Cr(e, t) {
	let n = t?.id ?? null;
	if ((e.folder?.id ?? null) === n) return;
	let r = vr.get(e) ?? 0;
	if (r >= _r) br(e, `Stopped organizing ${e.name} because something keeps moving it back, probably another folder organizer. Reload to try again.`);
	else if (vr.set(e, r + 1), await e.update({ folder: n }), (e.folder?.id ?? null) !== n) throw Error(`Could not move ${e.name}.`);
}
async function wr(n, r) {
	let i = (n.collections.get(r)?.contents ?? []).filter((e) => !e.pack && !e.parent), a = new Map(i.map((e) => [e.id, e])), o = i.map((t) => ({
		id: t.id,
		folderId: t.folder?.id ?? null,
		imported: fr(t, e)
	}));
	for (let n of i) pr(n, "procedural-music") && br(n, `Left ${n.name} in place because it still carries ${ur(n, e)} content flags. Remove those flags from the ${t} pack copy.`);
	if (!o.some((e) => e.imported)) return;
	let s = [...n.folders].filter((e) => e.type === r), c = s.filter(Sr), l = c.find((e) => !e.folder) ?? c[0];
	l?.folder && await Cr(l, null);
	let u = CONST.FOLDER_MAX_DEPTH, d = cr(s, o, l?.id, u);
	if (!d.branches.size && !d.documents.length) return;
	async function f(e) {
		let t = await CONFIG.Folder.documentClass.create({
			type: r,
			...e
		});
		if (!t) throw Error(`Could not create ${r} folder ${String(e.name)}.`);
		return s.push(t), t;
	}
	let p = l ?? await f({
		name: "Procedural Music",
		sorting: "a",
		flags: { "procedural-music": { [gr]: !0 } }
	});
	async function m(e) {
		let t = p, n = Math.min(e.length, u - 1);
		for (let r = 0; r < n; r++) {
			let n = e[r], i = r === u - 2 ? e.slice(r).map((e) => e.name).join("/") : n.name;
			t = s.find((e) => e.folder?.id === t.id && e.name === i) ?? await f({
				name: i,
				folder: t.id,
				sorting: n.sorting,
				color: n.color?.toString() ?? null
			});
		}
		return t;
	}
	for (let [e, t] of d.branches) await Cr(e, await m(t));
	for (let { id: e, path: t } of d.documents) await Cr(a.get(e), await m(t));
}
async function Tr() {
	let e = game;
	e && xr(e) && await ln(e, async () => {
		if (xr(e)) for (let t of CONST.FOLDER_DOCUMENT_TYPES) t !== "Compendium" && await wr(e, t);
	});
}
// src/module/hooks/imported-content.ts
var Er, Dr = !1, Or = !1;
function kr() {
	xr(game) && (Dr ? Or = !0 : (clearTimeout(Er), Er = setTimeout(() => void Ar(), 1e3)));
}
async function Ar() {
	Dr = !0, Or = !1;
	try {
		await Tr();
	} catch (e) {
		console.error(`${t}: Imported content cleanup failed.`, e), ui.notifications.error(`${t}: Imported content cleanup failed. See the console for details.`, {
			permanent: !0,
			console: !1
		});
	} finally {
		Dr = !1, Or && kr();
	}
}
function jr(e) {
	!e.pack && !e.parent && fr(e, "procedural-music") && kr();
}
function Mr() {
	Hooks.once("setup", () => hr(kr)), Hooks.once("ready", kr), Hooks.on("userConnected", kr), Hooks.on("updateUser", kr);
	for (let e of CONST.FOLDER_DOCUMENT_TYPES) e !== "Compendium" && (Hooks.on(`create${e}`, jr), Hooks.on(`update${e}`, (e, t) => {
		Object.hasOwn(t, "folder") && jr(e);
	}));
	Hooks.on("updateFolder", (e, t) => {
		e.type !== "Compendium" && !e.pack && Object.hasOwn(t, "folder") && kr();
	}), Hooks.on("deleteFolder", (e) => {
		e.type !== "Compendium" && !e.pack && kr();
	}), Hooks.on("preImportAdventure", (e, t, n, r) => {
		if (lr(e.uuid, "procedural-music")) for (let t of CONST.FOLDER_DOCUMENT_TYPES) for (let i of [...n[t] ?? [], ...r[t] ?? []]) {
			let t = i._stats;
			i._stats = {
				...sn(t) ? t : {},
				compendiumSource: e.uuid
			};
		}
	}), Hooks.on("importAdventure", kr);
}
// src/module/functions/music/fight.ts
var Nr = (e, t, n) => Math.max(t, Math.min(n, e)), Pr = (e) => e.length ? e.reduce((e, t) => e + t, 0) / e.length : 1, Fr = (e) => e.defeated ? 0 : Nr(e.health ?? 1, 0, 1), Ir = (e) => e.defeated || e.health === 0;
function Lr(e, t) {
	let n = e.filter((e) => e.side === "party"), r = e.filter((e) => e.side === "foe"), i = (e) => e.length ? e.filter(Ir).length / e.length : 0;
	return {
		round: Math.max(1, t),
		partyCount: n.length,
		foeCount: r.length,
		partyHealth: Pr(n.map(Fr)),
		foeHealth: Pr(r.map(Fr)),
		partyDown: i(n),
		foesDown: i(r),
		partyCritical: n.filter((e) => Fr(e) <= .25).length
	};
}
function Rr(e, t) {
	let n = 1 - t.partyHealth, r = Nr(e.intensity + Math.min(.15, .03 * (t.round - 1)) + .2 * n + .1 * (1 - t.foeHealth), 0, 1), i = Nr(e.tension + .4 * n + .3 * t.partyDown - .25 * t.foesDown, 0, 1);
	return {
		intensity: r,
		mood: Nr(e.mood + .6 * t.foesDown - .8 * t.partyDown - .3 * n, -1, 1),
		tension: i,
		tempo: Nr(Math.round(e.tempo + 12 * (r - e.intensity)), 60, 200),
		wonder: e.wonder,
		space: e.space
	};
}
function zr(e, t) {
	return t.partyDown > e.partyDown ? "defeat" : t.partyCritical > e.partyCritical ? "danger" : t.foesDown > e.foesDown || t.foeHealth < e.foeHealth - .001 ? "hit" : null;
}
var Br = (e) => e.foeCount > 0 && e.foesDown === 1;
function Vr(e, t) {
	return Math.abs(e.intensity - t.intensity) > .01 || Math.abs(e.mood - t.mood) > .01 || Math.abs(e.tension - t.tension) > .01 || Math.abs(e.tempo - t.tempo) >= 1 || Math.abs(e.wonder - t.wonder) > .01 || Math.abs(e.space - t.space) > .01;
}
// src/module/foundry/combat/snapshot.ts
var Hr = (e, t) => {
	let n = Number(e), r = Number(t);
	return Number.isFinite(n) && Number.isFinite(r) && r > 0 ? Math.max(0, Math.min(1, n / r)) : null;
}, Ur = { wfrp4e: (e) => {
	let t = e?.status?.wounds;
	return t ? Hr(t.value, t.max) : null;
} }, Wr = 1, Gr = -1;
function Kr(e) {
	if (e.actor?.hasPlayerOwner) return "party";
	let t = e.token?.disposition;
	return t === Wr ? "party" : t === Gr ? "foe" : "neutral";
}
function qr(e) {
	let t = Ur[game?.system.id ?? ""];
	return t && e ? t(e.system) : null;
}
function Jr(e) {
	return e.combatants.contents.map((e) => ({
		side: Kr(e),
		defeated: e.isDefeated,
		health: qr(e.actor)
	}));
}
// src/module/hooks/combat-music.ts
var Yr = /* @__PURE__ */ new Map(), Xr, Zr = () => game?.user.isActiveGM === !0 && M.option("followCombat"), Qr = (e) => Lr(Jr(e), e.round);
async function $r(e) {
	if (!Zr()) return;
	let t = M.state(), n = Qr(e);
	Yr.set(e.id, n);
	let r = Rr(Gt[t.preset], n);
	if (t.playing) return M.update(r);
	await M.update({
		playing: !0,
		muse: e.id,
		groove: null,
		lead: null,
		source: {
			kind: "combat",
			id: e.id
		},
		...r
	});
}
async function ei() {
	let e = game?.combats.contents.find((e) => e.started), t = M.state();
	if (!Zr() || !e || !t.playing) return;
	let n = Qr(e), r = Yr.get(e.id);
	Yr.set(e.id, n);
	let i = r ? zr(r, n) : null;
	i && await M.stinger(i);
	let a = Rr(Gt[t.preset], n);
	Vr(a, t) && await M.update(a);
}
function ti() {
	clearTimeout(Xr), Xr = setTimeout(() => void ei().catch(ri), 250);
}
async function ni(e) {
	let t = M.state();
	Yr.delete(e.id), Zr() && t.playing && (clearTimeout(Xr), t.source?.kind === "combat" && t.source.id === e.id ? Br(Qr(e)) ? await M.stinger("victory") : await M.update({
		playing: !1,
		ending: "fade"
	}) : await M.update({ ...Gt[t.preset] }));
}
function ri(e) {
	console.error("Procedural Music: combat music failed.", e);
}
function ii() {
	Hooks.on("combatStart", (e) => void $r(e).catch(ri)), Hooks.on("deleteCombat", (e) => void ni(e).catch(ri)), Hooks.on("updateCombat", ti), Hooks.on("createCombatant", ti), Hooks.on("updateCombatant", ti), Hooks.on("deleteCombatant", ti), Hooks.on("updateActor", ti), Hooks.on("updateToken", ti);
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function ai(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var N = {}, oi = [], si = () => {}, ci = () => !1, li = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), di = (e) => e.startsWith("onUpdate:"), P = Object.assign, fi = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, pi = Object.prototype.hasOwnProperty, F = (e, t) => pi.call(e, t), I = Array.isArray, mi = (e) => bi(e) === "[object Map]", hi = (e) => bi(e) === "[object Set]", gi = (e) => bi(e) === "[object Date]", L = (e) => typeof e == "function", R = (e) => typeof e == "string", _i = (e) => typeof e == "symbol", z = (e) => typeof e == "object" && !!e, vi = (e) => (z(e) || L(e)) && L(e.then) && L(e.catch), yi = Object.prototype.toString, bi = (e) => yi.call(e), xi = (e) => bi(e).slice(8, -1), Si = (e) => bi(e) === "[object Object]", Ci = (e) => R(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, wi = /* @__PURE__ */ ai(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), Ti = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, Ei = /-\w/g, Di = /* @__PURE__ */ Ti((e) => e.replace(Ei, (e) => e.slice(1).toUpperCase())), Oi = /\B([A-Z])/g, ki = /* @__PURE__ */ Ti((e) => e.replace(Oi, "-$1").toLowerCase()), Ai = /* @__PURE__ */ Ti((e) => e.charAt(0).toUpperCase() + e.slice(1)), ji = /* @__PURE__ */ Ti((e) => e ? `on${Ai(e)}` : ""), Mi = (e, t) => !Object.is(e, t), Ni = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, Pi = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Fi = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, Ii, Li = () => Ii ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Ri(e) {
	if (I(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = R(r) ? Hi(r) : Ri(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (R(e) || z(e)) return e;
}
var zi = /;(?![^(]*\))/g, Bi = /:([^]+)/, Vi = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Hi(e) {
	let t = {};
	return e.replace(Vi, (e) => e.startsWith("/*") ? "" : e).split(zi).forEach((e) => {
		if (e) {
			let n = e.split(Bi);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Ui(e) {
	let t = "";
	if (R(e)) t = e;
	else if (I(e)) for (let n = 0; n < e.length; n++) {
		let r = Ui(e[n]);
		r && (t += r + " ");
	}
	else if (z(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Wi = /* @__PURE__ */ ai("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Gi(e) {
	return !!e || e === "";
}
function Ki(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Xi(e[i], t[i], n);
	return r;
}
function qi(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Xi(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Ji(e, t, n) {
	let r = mi(e), i = mi(t);
	if (r || i || (r = hi(e), i = hi(t), r || i)) return r && i ? qi(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !Xi(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function Yi(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Xi(e, t, n) {
	if (e === t) return !0;
	let r = gi(e), i = gi(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _i(e), i = _i(t), r || i ? e === t : (r = I(e), i = I(t), r || i ? r && i ? Yi(e, t, n, Ki) : !1 : (r = z(e), i = z(t), r || i ? !r || !i ? !1 : Yi(e, t, n, Ji) : String(e) === String(t))));
}
var Zi = (e) => !!(e && e.__v_isRef === !0), Qi = (e) => R(e) ? e : e == null ? "" : I(e) || z(e) && (e.toString === yi || !L(e.toString)) ? Zi(e) ? Qi(e.value) : JSON.stringify(e, $i, 2) : String(e), $i = (e, t) => Zi(t) ? $i(e, t.value) : mi(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ea(t, r) + " =>"] = n, e), {}) } : hi(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ea(e)) } : _i(t) ? ea(t) : z(t) && !I(t) && !Si(t) ? String(t) : t, ea = (e, t = "") => _i(e) ? `Symbol(${e.description ?? t})` : e, B, ta = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && B && (B.active ? (this.parent = B, this.index = (B.scopes || (B.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = B;
			try {
				return B = this, e();
			} finally {
				B = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = B, B = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (B === this) B = this.prevScope;
			else {
				let e = B;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function na() {
	return B;
}
var V, ra = /* @__PURE__ */ new WeakSet(), ia = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, B && (B.active ? B.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, ra.has(this) && (ra.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ca(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, xa(this), da(this);
		let e = V, t = _a;
		V = this, _a = !0;
		try {
			return this.fn();
		} finally {
			fa(this), V = e, _a = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ha(e);
			this.deps = this.depsTail = void 0, xa(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? ra.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		pa(this) && this.run();
	}
	get dirty() {
		return pa(this);
	}
}, aa = 0, oa, sa;
function ca(e, t = !1) {
	e.flags |= 8, t ? (e.next = sa, sa = e) : (e.next = oa, oa = e);
}
function la() {
	aa++;
}
function ua() {
	if (--aa > 0) return;
	if (sa) {
		let e = sa;
		for (sa = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; oa;) {
		let t = oa;
		for (oa = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function da(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function fa(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ha(r), ga(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function pa(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ma(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ma(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Sa) || (e.globalVersion = Sa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !pa(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = V, r = _a;
	V = e, _a = !0;
	try {
		da(e);
		let n = e.fn(e._value);
		(t.version === 0 || Mi(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		V = n, _a = r, fa(e), e.flags &= -3;
	}
}
function ha(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ha(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function ga(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var _a = !0, va = [];
function ya() {
	va.push(_a), _a = !1;
}
function ba() {
	let e = va.pop();
	_a = e === void 0 || e;
}
function xa(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = V;
		V = void 0;
		try {
			t();
		} finally {
			V = e;
		}
	}
}
var Sa = 0, Ca = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, wa = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!V || !_a || V === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== V) t = this.activeLink = new Ca(V, this), V.deps ? (t.prevDep = V.depsTail, V.depsTail.nextDep = t, V.depsTail = t) : V.deps = V.depsTail = t, Ta(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = V.depsTail, t.nextDep = void 0, V.depsTail.nextDep = t, V.depsTail = t, V.deps === t && (V.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Sa++, this.notify(e);
	}
	notify(e) {
		la();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			ua();
		}
	}
};
function Ta(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ta(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Ea = /* @__PURE__ */ new WeakMap(), Da = /* @__PURE__ */ Symbol(""), Oa = /* @__PURE__ */ Symbol(""), ka = /* @__PURE__ */ Symbol("");
function H(e, t, n) {
	if (_a && V) {
		let t = Ea.get(e);
		t || Ea.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new wa()), r.map = t, r.key = n), r.track();
	}
}
function Aa(e, t, n, r, i, a) {
	let o = Ea.get(e);
	if (!o) {
		Sa++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (la(), t === "clear") o.forEach(s);
	else {
		let i = I(e), a = i && Ci(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ka || !_i(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ka)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Da)), mi(e) && s(o.get(Oa)));
				break;
			case "delete":
				i || (s(o.get(Da)), mi(e) && s(o.get(Oa)));
				break;
			case "set": mi(e) && s(o.get(Da));
		}
	}
	ua();
}
function ja(e) {
	let t = /* @__PURE__ */ U(e);
	return t === e || (H(t, "iterate", ka), /* @__PURE__ */ vo(e)) ? t : /* @__PURE__ */ _o(e) ? /* @__PURE__ */ go(e) ? t.map((e) => So(xo(e))) : t.map(So) : t.map(xo);
}
function Ma(e) {
	return H(e = /* @__PURE__ */ U(e), "iterate", ka), e;
}
function Na(e, t) {
	return /* @__PURE__ */ _o(e) ? So(/* @__PURE__ */ go(e) ? xo(t) : t) : xo(t);
}
var Pa = {
	__proto__: null,
	[Symbol.iterator]() {
		return Fa(this, Symbol.iterator, (e) => Na(this, e));
	},
	concat(...e) {
		return ja(this).concat(...e.map((e) => I(e) ? ja(e) : e));
	},
	entries() {
		return Fa(this, "entries", (e) => (e[1] = Na(this, e[1]), e));
	},
	every(e, t) {
		return Ra(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Ra(this, "filter", e, t, (e) => e.map((e) => Na(this, e)), arguments);
	},
	find(e, t) {
		return Ra(this, "find", e, t, (e) => Na(this, e), arguments);
	},
	findIndex(e, t) {
		return Ra(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Ra(this, "findLast", e, t, (e) => Na(this, e), arguments);
	},
	findLastIndex(e, t) {
		return Ra(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return Ra(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Ba(this, "includes", e);
	},
	indexOf(...e) {
		return Ba(this, "indexOf", e);
	},
	join(e) {
		return ja(this).join(e);
	},
	lastIndexOf(...e) {
		return Ba(this, "lastIndexOf", e);
	},
	map(e, t) {
		return Ra(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Va(this, "pop");
	},
	push(...e) {
		return Va(this, "push", e);
	},
	reduce(e, ...t) {
		return za(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return za(this, "reduceRight", e, t);
	},
	shift() {
		return Va(this, "shift");
	},
	some(e, t) {
		return Ra(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Va(this, "splice", e);
	},
	toReversed() {
		return ja(this).toReversed();
	},
	toSorted(e) {
		return ja(this).toSorted(e);
	},
	toSpliced(...e) {
		return ja(this).toSpliced(...e);
	},
	unshift(...e) {
		return Va(this, "unshift", e);
	},
	values() {
		return Fa(this, "values", (e) => Na(this, e));
	}
};
function Fa(e, t, n) {
	let r = Ma(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ vo(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Ia(a.next(), n), i !== La[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => Ia(a._next(), n);
	}
	return a;
}
function Ia(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var La = Array.prototype;
function Ra(e, t, n, r, i, a) {
	let o = Ma(e), s = o !== e && !/* @__PURE__ */ vo(e), c = o[t];
	if (c !== La[t]) {
		let t = c.apply(e, a);
		return s ? xo(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Na(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function za(e, t, n, r) {
	let i = Ma(e), a = i !== e && !/* @__PURE__ */ vo(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Na(e, t)), n.call(this, t, Na(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Na(e, c) : c;
}
function Ba(e, t, n) {
	let r = /* @__PURE__ */ U(e);
	H(r, "iterate", ka);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ yo(n[0]) ? (n[0] = /* @__PURE__ */ U(n[0]), r[t](...n)) : i;
}
function Va(e, t, n = []) {
	ya(), la();
	let r = (/* @__PURE__ */ U(e))[t].apply(e, n);
	return ua(), ba(), r;
}
var Ha = /* @__PURE__ */ ai("__proto__,__v_isRef,__isVue"), Ua = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_i));
function Wa(e) {
	_i(e) || (e = String(e));
	let t = /* @__PURE__ */ U(this);
	return H(t, "has", e), t.hasOwnProperty(e);
}
var Ga = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? lo : co : i ? so : oo).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = I(e);
		if (!r) {
			let e;
			if (a && (e = Pa[t])) return e;
			if (t === "hasOwnProperty") return Wa;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ W(e) ? e : n);
		if ((_i(t) ? Ua.has(t) : Ha(t)) || (r || H(e, "get", t), i)) return o;
		if (/* @__PURE__ */ W(o)) {
			let e = a && Ci(t) ? o : o.value;
			return r && z(e) ? /* @__PURE__ */ mo(e) : e;
		}
		return z(o) ? r ? /* @__PURE__ */ mo(o) : /* @__PURE__ */ fo(o) : o;
	}
}, Ka = class extends Ga {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = I(e) && Ci(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ _o(i);
			if (!/* @__PURE__ */ vo(n) && !/* @__PURE__ */ _o(n) && (i = /* @__PURE__ */ U(i), n = /* @__PURE__ */ U(n)), !a && /* @__PURE__ */ W(i) && !/* @__PURE__ */ W(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : F(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ W(e) ? e : r);
		return e === /* @__PURE__ */ U(r) && s && (o ? Mi(n, i) && Aa(e, "set", t, n, i) : Aa(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = F(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Aa(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _i(t) && Ua.has(t) || H(e, "has", t), n;
	}
	ownKeys(e) {
		return H(e, "iterate", I(e) ? "length" : Da), Reflect.ownKeys(e);
	}
}, qa = class extends Ga {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Ja = /* @__PURE__ */ new Ka(), Ya = /* @__PURE__ */ new qa(), Xa = /* @__PURE__ */ new Ka(!0), Za = (e) => e, Qa = (e) => Reflect.getPrototypeOf(e);
function $a(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ U(i), o = mi(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Za : t ? So : xo;
		return !t && H(a, "iterate", c ? Oa : Da), P(Object.create(l), { next() {
			let { value: e, done: t } = l.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [u(e[0]), u(e[1])] : u(e),
				done: t
			};
		} });
	};
}
function eo(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function to(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ U(r), a = /* @__PURE__ */ U(n);
			e || (Mi(n, a) && H(i, "get", n), H(i, "get", a));
			let { has: o } = Qa(i), s = t ? Za : e ? So : xo;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && H(/* @__PURE__ */ U(t), "iterate", Da), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ U(n), i = /* @__PURE__ */ U(t);
			return e || (Mi(t, i) && H(r, "has", t), H(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ U(a), s = t ? Za : e ? So : xo;
			return !e && H(o, "iterate", Da), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return P(n, e ? {
		add: eo("add"),
		set: eo("set"),
		delete: eo("delete"),
		clear: eo("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ U(this), r = Qa(n), i = /* @__PURE__ */ U(e), a = !t && !/* @__PURE__ */ vo(e) && !/* @__PURE__ */ _o(e) ? i : e;
			return r.has.call(n, a) || Mi(e, a) && r.has.call(n, e) || Mi(i, a) && r.has.call(n, i) || (n.add(a), Aa(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ vo(n) || /* @__PURE__ */ _o(n) || (n = /* @__PURE__ */ U(n));
			let r = /* @__PURE__ */ U(this), { has: i, get: a } = Qa(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ U(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Mi(n, s) && Aa(r, "set", e, n, s) : Aa(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ U(this), { has: n, get: r } = Qa(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ U(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Aa(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ U(this), t = e.size !== 0, n = e.clear();
			return t && Aa(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = $a(r, e, t);
	}), n;
}
function no(e, t) {
	let n = to(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(F(n, i) && i in r ? n : r, i, a);
}
var ro = { get: /* @__PURE__ */ no(!1, !1) }, io = { get: /* @__PURE__ */ no(!1, !0) }, ao = { get: /* @__PURE__ */ no(!0, !1) }, oo = /* @__PURE__ */ new WeakMap(), so = /* @__PURE__ */ new WeakMap(), co = /* @__PURE__ */ new WeakMap(), lo = /* @__PURE__ */ new WeakMap();
function uo(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function fo(e) {
	return /* @__PURE__ */ _o(e) ? e : ho(e, !1, Ja, ro, oo);
}
// @__NO_SIDE_EFFECTS__
function po(e) {
	return ho(e, !1, Xa, io, so);
}
// @__NO_SIDE_EFFECTS__
function mo(e) {
	return ho(e, !0, Ya, ao, co);
}
function ho(e, t, n, r, i) {
	if (!z(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = uo(xi(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function go(e) {
	return /* @__PURE__ */ _o(e) ? /* @__PURE__ */ go(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function _o(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function vo(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function yo(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function U(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ U(t) : e;
}
function bo(e) {
	return !F(e, "__v_skip") && Object.isExtensible(e) && Pi(e, "__v_skip", !0), e;
}
var xo = (e) => z(e) ? /* @__PURE__ */ fo(e) : e, So = (e) => z(e) ? /* @__PURE__ */ mo(e) : e;
// @__NO_SIDE_EFFECTS__
function W(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Co(e) {
	return wo(e, !1);
}
function wo(e, t) {
	return /* @__PURE__ */ W(e) ? e : new To(e, t);
}
var To = class {
	constructor(e, t) {
		this.dep = new wa(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ U(e), this._value = t ? e : xo(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ vo(e) || /* @__PURE__ */ _o(e);
		e = n ? e : /* @__PURE__ */ U(e), Mi(e, t) && (this._rawValue = e, this._value = n ? e : xo(e), this.dep.trigger());
	}
};
function Eo(e) {
	return /* @__PURE__ */ W(e) ? e.value : e;
}
var Do = {
	get: (e, t, n) => t === "__v_raw" ? e : Eo(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ W(i) && !/* @__PURE__ */ W(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Oo(e) {
	return /* @__PURE__ */ go(e) ? e : new Proxy(e, Do);
}
var ko = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new wa(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Sa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && V !== this) return ca(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ma(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Ao(e, t, n = !1) {
	let r, i;
	return L(e) ? r = e : (r = e.get, i = e.set), new ko(r, i, n);
}
var jo = {}, Mo = /* @__PURE__ */ new WeakMap(), No = void 0;
function Po(e, t = !1, n = No) {
	if (n) {
		let t = Mo.get(n);
		t || Mo.set(n, t = []), t.push(e);
	}
}
function Fo(e, t, n = N) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ vo(e) || i === !1 || i === 0 ? Io(e, 1) : Io(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ W(e) ? (d = () => e.value, m = /* @__PURE__ */ vo(e)) : /* @__PURE__ */ go(e) ? (d = () => l(e), m = !0) : I(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ go(e) || /* @__PURE__ */ vo(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ W(e)) return e.value;
		if (/* @__PURE__ */ go(e)) return l(e);
		if (L(e)) return c ? c(e, 2) : e();
	})) : d = L(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			ya();
			try {
				f();
			} finally {
				ba();
			}
		}
		let t = No;
		No = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			No = t;
		}
	} : si, t && i) {
		let e = d, t = i === !0 ? Infinity : i;
		d = () => Io(e(), t);
	}
	let g = na(), _ = () => {
		u.stop(), g && g.active && fi(g.effects, u);
	};
	if (a && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				_();
			}
		};
	}
	let v = h ? Array(e.length).fill(jo) : jo, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Mi(e, v[t])) : Mi(n, v))) {
					let e = No;
					ya();
					try {
						f && f(), No = u;
						let e = [
							n,
							v === jo ? void 0 : h && v[0] === jo ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						No = e, ba();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new ia(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => Po(e, !1, u), f = u.onStop = () => {
		let e = Mo.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Mo.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Io(e, t = Infinity, n) {
	if (t <= 0 || !z(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ W(e)) Io(e.value, t, n);
	else if (I(e)) for (let r = 0; r < e.length; r++) Io(e[r], t, n);
	else if (hi(e) || mi(e)) e.forEach((e) => {
		Io(e, t, n);
	});
	else if (Si(e)) {
		for (let r in e) Io(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Io(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Lo(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		zo(e, t, n);
	}
}
function Ro(e, t, n, r) {
	if (L(e)) {
		let i = Lo(e, t, n, r);
		return i && vi(i) && i.catch((e) => {
			zo(e, t, n, void 0, !0);
		}), i;
	}
	if (I(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Ro(e[a], t, n, r));
		return i;
	}
}
function zo(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || N;
	if (t) {
		let r = t.parent, a = t.proxy, s = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!i || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, a, s) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			ya(), Lo(o, null, 10, [
				e,
				a,
				s
			]), ba();
			return;
		}
	}
	Bo(e, n, a, r, s);
}
function Bo(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var G = [], Vo = -1, Ho = [], Uo = null, Wo = 0, Go = /* @__PURE__ */ Promise.resolve(), Ko = null;
function qo(e) {
	let t = Ko || Go;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Jo(e) {
	let t = Vo + 1, n = G.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = G[r], a = ns(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Yo(e) {
	if (!(e.flags & 1)) {
		let t = ns(e), n = G[G.length - 1];
		!n || !(e.flags & 2) && t >= ns(n) ? G.push(e) : G.splice(Jo(t), 0, e), e.flags |= 1, Xo();
	}
}
function Xo() {
	Ko ||= Go.then(rs);
}
function Zo(e) {
	if (!I(e)) Uo && e.id === -1 ? Uo.splice(Wo + 1, 0, e) : e.flags & 1 || (Ho.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Ho.push(e[t]);
	Xo();
}
function Qo(e, t, n, r = Vo + 1) {
	for (; r < G.length; r++) {
		let n = G[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			G.splice(r, 1), r = e ? r - 1 : Vo, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function $o(e, t, n = 0) {
	if (Ho.length) {
		let e = Ho, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Ho.length; i++) {
				let a = Ho[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Ho[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => ns(e) - ns(t));
		if (Ho.length = r, Uo) {
			for (let e = 0; e < i.length; e++) Uo.push(i[e]);
			return;
		}
		for (Uo = i, Wo = 0; Wo < Uo.length; Wo++) {
			let e = Uo[Wo];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Uo = null, Wo = 0;
	}
}
var es = !1;
function ts(e, t) {
	if (es) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Ho);
	e(), es = !0;
	try {
		Qo(void 0, t), $o(void 0, n, t);
	} finally {
		es = !1;
	}
}
var ns = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function rs(e) {
	try {
		for (Vo = 0; Vo < G.length; Vo++) {
			let e = G[Vo];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Lo(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Vo < G.length; Vo++) {
			let e = G[Vo];
			e && (e.flags &= -2);
		}
		Vo = -1, G.length = 0, $o(e), Ko = null, (G.length || Ho.length) && rs(e);
	}
}
var is = null, as = null;
function os(e) {
	let t = is;
	return is = e, as = e && e.type.__scopeId || null, t;
}
function ss(e, t = is, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && _l(-1);
		let i = os(t), a = pl.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = pl.length; e > a; e--) hl();
			os(i), r._d && _l(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function cs(e, t) {
	if (is === null) return e;
	let n = Ql(is), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = N] = t[e];
		i && (L(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && Io(a), r.push({
			dir: i,
			instance: n,
			value: a,
			oldValue: void 0,
			arg: o,
			modifiers: s
		}));
	}
	return e;
}
function ls(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let s = 0; s < a.length; s++) {
		let c = a[s];
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = P({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (ya(), Ro(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), ba());
	}
}
function us(e, t) {
	if ($) {
		let n = $.provides, r = $.parent && $.parent.provides;
		r === n && (n = $.provides = Object.create(r)), n[e] = t;
	}
}
function ds(e, t, n = !1) {
	let r = Rl();
	if (r || yc) {
		let i = yc ? yc._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && L(t) ? t.call(r && r.proxy) : t;
	}
}
var fs = /* @__PURE__ */ Symbol.for("v-scx"), ps = () => ds(fs);
function ms(e, t, n) {
	return hs(e, t, n);
}
function hs(e, t, n = N) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = P({}, n), c = t && r || !t && a !== "post", l;
	if (Wl) {
		if (a === "sync") {
			let e = ps();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = si, e.resume = si, e.pause = si, e;
		}
	}
	let u = $;
	s.call = (e, t, n) => Ro(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, q(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Yo(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Fo(e, t, s);
	return Wl && (l ? l.push(f) : c && f()), f;
}
function gs(e, t, n) {
	let r = this.proxy, i = R(e) ? e.includes(".") ? _s(r, e) : () => r[e] : e.bind(r, r), a;
	L(t) ? a = t : (a = t.handler, n = t);
	let o = Vl(this), s = hs(i, a.bind(r), n);
	return o(), s;
}
function _s(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var vs = /* @__PURE__ */ Symbol("_vte"), ys = (e) => e.__isTeleport, bs = /* @__PURE__ */ Symbol("_leaveCb");
function xs(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== dl) {
			t = n;
			break;
		}
	}
	return t;
}
function Ss(e) {
	if (!Ms(e)) return ys(e.type) && e.children ? xs(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && L(n.default)) return n.default();
	}
}
function Cs(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Cs(ys(n.type) && Ss(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Cs(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === J && I(e.children)) {
		let n = Ec(e.children, !1);
		n && Cs(n, t);
	}
}
function ws(e) {
	if (e.component) return ws(e.component.subTree);
	if (e.type === J) {
		let t = I(e.children) && Ec(e.children, !1);
		return t ? ws(t) : void 0;
	}
	if (e.type !== dl) return e;
}
// @__NO_SIDE_EFFECTS__
function Ts(e, t) {
	return L(e) ? /* @__PURE__ */ P({ name: e.name }, t, { setup: e }) : e;
}
function Es(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Ds(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Os = /* @__PURE__ */ new WeakMap();
function ks(e, t, n, r, i = !1) {
	if (I(e)) {
		e.forEach((e, a) => ks(e, t && (I(t) ? t[a] : t), n, r, i));
		return;
	}
	if (js(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && ks(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Ql(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === N ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ U(d), p = d === N ? ci : (e) => !Ds(u, e) && F(f, e), m = (e, t) => !(t && Ds(u, t));
	if (l != null && l !== c) {
		if (As(t), R(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ W(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (L(c)) Lo(c, s, 12, [o, u]);
	else {
		let t = R(c), r = /* @__PURE__ */ W(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) I(n) && fi(n, a);
					else if (I(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), Os.delete(e);
				};
				t.id = -1, Os.set(e, t), q(t, n);
			} else As(e), s();
		}
	}
}
function As(e) {
	let t = Os.get(e);
	t && (t.flags |= 8, Os.delete(e));
}
Li().requestIdleCallback, Li().cancelIdleCallback;
var js = (e) => !!e.type.__asyncLoader, Ms = (e) => e.type.__isKeepAlive;
function Ns(e, t) {
	Fs(e, "a", t);
}
function Ps(e, t) {
	Fs(e, "da", t);
}
function Fs(e, t, n = $) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Ls(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Ms(e.parent.vnode) && Is(r, t, n, e), e = e.parent;
	}
}
function Is(e, t, n, r) {
	let i = Ls(t, e, r, !0), a = Ls("um", () => fi(r[t], i), n);
	a.flags = 16;
}
function Ls(e, t, n = $, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ya();
			let i = Vl(n), a = Ro(t, n, e, r);
			return i(), ba(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Rs = (e) => (t, n = $) => {
	Wl && e !== "sp" || Ls(e, (...e) => t(...e), n);
}, zs = Rs("bm"), Bs = Rs("m"), Vs = Rs("bu"), Hs = Rs("u"), Us = Rs("bum"), Ws = Rs("um"), Gs = Rs("sp"), Ks = Rs("rtg"), qs = Rs("rtc");
function Js(e, t = $) {
	Ls("ec", e, t);
}
var Ys = /* @__PURE__ */ Symbol.for("v-ndc");
function Xs(e, t, n, r) {
	let i, a = n && n[r], o = I(e);
	if (o || R(e)) {
		let n = o && /* @__PURE__ */ go(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ vo(e), s = /* @__PURE__ */ _o(e), e = Ma(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? So(xo(e[n])) : xo(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (z(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var Zs = (e) => e ? Ul(e) ? Ql(e) : Zs(e.parent) : null, Qs = /* @__PURE__ */ P(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Zs(e.parent),
	$root: (e) => Zs(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => sc(e),
	$forceUpdate: (e) => e.f ||= () => {
		Yo(e.update);
	},
	$nextTick: (e) => e.n ||= qo.bind(e.proxy),
	$watch: (e) => gs.bind(e)
}), $s = (e, t) => e !== N && !e.__isScriptSetup && F(e, t), ec = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: a, accessCache: o, type: s, appContext: c } = e;
		if (t[0] !== "$") {
			let e = o[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return a[t];
			}
			else if ($s(r, t)) return o[t] = 1, r[t];
			else if (i !== N && F(i, t)) return o[t] = 2, i[t];
			else if (F(a, t)) return o[t] = 3, a[t];
			else if (n !== N && F(n, t)) return o[t] = 4, n[t];
			else nc && (o[t] = 0);
		}
		let l = Qs[t], u, d;
		if (l) return t === "$attrs" && H(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== N && F(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, F(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return $s(i, t) ? (i[t] = n, !0) : r !== N && F(r, t) ? (r[t] = n, !0) : F(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== N && s[0] !== "$" && F(e, s) || $s(t, s) || F(a, s) || F(r, s) || F(Qs, s) || F(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? F(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function tc(e) {
	return I(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var nc = !0;
function rc(e) {
	let t = sc(e), n = e.proxy, r = e.ctx;
	nc = !1, t.beforeCreate && ac(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: ee, render: b, renderTracked: x, renderTriggered: S, errorCaptured: C, serverPrefetch: te, expose: w, inheritAttrs: T, components: ne, directives: re, filters: E } = t;
	if (l && ic(l, r, null), o) for (let e in o) {
		let t = o[e];
		L(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		z(t) && (e.data = /* @__PURE__ */ fo(t));
	}
	if (nc = !0, a) for (let e in a) {
		let t = a[e], i = eu({
			get: L(t) ? t.bind(n, n) : L(t.get) ? t.get.bind(n, n) : si,
			set: !L(t) && L(t.set) ? t.set.bind(n) : si
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) oc(s[e], r, n, e);
	if (c) {
		let e = L(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			us(t, e[t]);
		});
	}
	u && ac(u, e, "c");
	function D(e, t) {
		I(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (D(zs, d), D(Bs, f), D(Vs, p), D(Hs, m), D(Ns, h), D(Ps, g), D(Js, C), D(qs, x), D(Ks, S), D(Us, v), D(Ws, ee), D(Gs, te), I(w)) {
		if (w.length) {
			let t = e.exposed ||= {};
			w.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	b && e.render === si && (e.render = b), T != null && (e.inheritAttrs = T), ne && (e.components = ne), re && (e.directives = re), te && Es(e);
}
function ic(e, t, n = si) {
	I(e) && (e = fc(e));
	for (let n in e) {
		let r = e[n], i;
		i = z(r) ? "default" in r ? ds(r.from || n, r.default, !0) : ds(r.from || n) : ds(r), /* @__PURE__ */ W(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ac(e, t, n) {
	Ro(I(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function oc(e, t, n, r) {
	let i = r.includes(".") ? _s(n, r) : () => n[r];
	if (R(e)) {
		let n = t[e];
		L(n) && ms(i, n);
	} else if (L(e)) ms(i, e.bind(n));
	else if (z(e)) {
		if (I(e)) e.forEach((e) => oc(e, t, n, r));
		else {
			let r = L(e.handler) ? e.handler.bind(n) : t[e.handler];
			L(r) && ms(i, r, e);
		}
	}
}
function sc(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => cc(c, e, o, !0)), cc(c, t, o)), z(t) && a.set(t, c), c;
}
function cc(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && cc(e, a, n, !0), i && i.forEach((t) => cc(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = lc[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var lc = {
	data: uc,
	props: mc,
	emits: mc,
	methods: pc,
	computed: pc,
	beforeCreate: K,
	created: K,
	beforeMount: K,
	mounted: K,
	beforeUpdate: K,
	updated: K,
	beforeDestroy: K,
	beforeUnmount: K,
	destroyed: K,
	unmounted: K,
	activated: K,
	deactivated: K,
	errorCaptured: K,
	serverPrefetch: K,
	components: pc,
	directives: pc,
	watch: hc,
	provide: uc,
	inject: dc
};
function uc(e, t) {
	return t ? e ? function() {
		return P(L(e) ? e.call(this, this) : e, L(t) ? t.call(this, this) : t);
	} : t : e;
}
function dc(e, t) {
	return pc(fc(e), fc(t));
}
function fc(e) {
	if (I(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function K(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function pc(e, t) {
	return e ? P(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function mc(e, t) {
	return e ? I(e) && I(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : P(/* @__PURE__ */ Object.create(null), tc(e), tc(t ?? {})) : t;
}
function hc(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = P(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = K(e[r], t[r]);
	return n;
}
function gc() {
	return {
		app: null,
		config: {
			isNativeTag: ci,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var _c = 0;
function vc(e, t) {
	return function(n, r = null) {
		L(n) || (n = P({}, n)), r != null && !z(r) && (r = null);
		let i = gc(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: _c++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: nu,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && L(e.install) ? (a.add(e), e.install(c, ...t)) : L(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || Q(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Ql(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Ro(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = yc;
				yc = c;
				try {
					return e();
				} finally {
					yc = t;
				}
			}
		};
		return c;
	};
}
var yc = null, bc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Di(t)}Modifiers`] || e[`${ki(t)}Modifiers`];
function xc(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || N, i = n, a = t.startsWith("update:"), o = a && bc(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => R(e) ? e.trim() : e)), o.number && (i = i.map(Fi)));
	let s, c = r[s = ji(t)] || r[s = ji(Di(t))];
	!c && a && (c = r[s = ji(ki(t))]), c && Ro(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Ro(l, e, 6, i);
	}
}
var Sc = /* @__PURE__ */ new WeakMap();
function Cc(e, t, n = !1) {
	let r = n ? Sc : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!L(e)) {
		let r = (e) => {
			let n = Cc(e, t, !0);
			n && (s = !0, P(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (z(e) && r.set(e, null), null) : (I(a) ? a.forEach((e) => o[e] = null) : P(o, a), z(e) && r.set(e, o), o);
}
function wc(e, t) {
	return !e || !li(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), F(e, t[0].toLowerCase() + t.slice(1)) || F(e, ki(t)) || F(e, t));
}
function Tc(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = os(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = kl(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = kl(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Dc(s);
		}
	} catch (t) {
		pl.length = 0, zo(t, e, 1), _ = Q(dl);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(di) && (v = Oc(v, a)), y = El(y, v, !1, !0));
	}
	return n.dirs && (y = El(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Cs(ys(y.type) && Ss(y) || y, n.transition), _ = y, os(g), _;
}
function Ec(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (bl(r)) {
			if (r.type !== dl || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Dc = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || li(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Oc = (e, t) => {
	let n = {};
	for (let r in e) di(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function kc(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ac(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (jc(o, r, n) && !wc(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ac(r, o, l) : !!o;
	return !1;
}
function Ac(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!F(e, a) || jc(t, e, a) && !wc(n, a)) return !0;
	}
	return !1;
}
function jc(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && z(r) && z(i) ? !Xi(r, i) : r !== i;
}
function Mc({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Nc = {}, Pc = () => Object.create(Nc), Fc = (e) => Object.getPrototypeOf(e) === Nc;
function Ic(e, t, n, r = !1) {
	let i = {}, a = Pc();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Rc(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ po(i) : e.type.props ? i : a, e.attrs = a;
}
function Lc(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ U(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (wc(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (F(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = Di(o);
						i[t] = zc(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Rc(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (F(t, a) || (r = ki(a)) !== a && F(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = zc(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && F(t, e) || (delete a[e], l = !0);
	}
	l && Aa(e.attrs, "set", "");
}
function Rc(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (wi(c)) continue;
		let l = t[c], u;
		i && F(i, u = Di(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : wc(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ U(n), r = s || N;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = zc(i, t, s, r[s], e, !F(r, s));
		}
	}
	return o;
}
function zc(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = F(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && L(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Vl(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ki(n)) && (r = !0));
	}
	return r;
}
var Bc = /* @__PURE__ */ new WeakMap();
function Vc(e, t, n = !1) {
	let r = n ? Bc : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!L(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Vc(e, t, !0);
			P(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return z(e) && r.set(e, oi), oi;
	if (I(a)) for (let e = 0; e < a.length; e++) {
		let t = Di(a[e]);
		Hc(t) && (o[t] = N);
	}
	else if (a) for (let e in a) {
		let t = Di(e);
		if (Hc(t)) {
			let n = a[e], r = o[t] = I(n) || L(n) ? { type: n } : P({}, n), i = r.type, c = !1, l = !0;
			if (I(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = L(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = L(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || F(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return z(e) && r.set(e, l), l;
}
function Hc(e) {
	return e[0] !== "$" && !wi(e);
}
var Uc = (e) => e === "_" || e === "_ctx" || e === "$stable", Wc = (e) => I(e) ? e.map(kl) : [kl(e)], Gc = (e, t, n) => {
	if (t._n) return t;
	let r = ss((...e) => Wc(t(...e)), n);
	return r._c = !1, r;
}, Kc = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Uc(n)) continue;
		let i = e[n];
		if (L(i)) t[n] = Gc(n, i, r);
		else if (i != null) {
			let e = Wc(i);
			t[n] = () => e;
		}
	}
}, qc = (e, t) => {
	let n = Wc(t);
	e.slots.default = () => n;
}, Jc = (e, t, n) => {
	for (let r in t) (n || !Uc(r)) && (e[r] = t[r]);
}, Yc = (e, t, n) => {
	let r = e.slots = Pc();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Jc(r, t, n), n && Pi(r, "_", e, !0)) : Kc(t, r);
	} else t && qc(e, t);
}, Xc = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = N;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Jc(i, t, n) : (a = !t.$stable, Kc(t, i)), o = t;
	} else t && (qc(e, t), o = { default: 1 });
	if (a) for (let e in i) !Uc(e) && o[e] == null && delete i[e];
}, q = ll;
function Zc(e) {
	return Qc(e);
}
function Qc(e, t) {
	let n = Li();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = si, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !xl(e, t) && (r = he(e), ue(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === oi && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case ul:
				g(e, t, n, r);
				break;
			case dl:
				_(e, t, n, r);
				break;
			case fl:
				e ?? v(t, n, r, o);
				break;
			case J:
				ne(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? b(e, t, n, r, i, a, o, s, c) : d & 6 ? re(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, _e);
		}
		u != null && i ? ks(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && ks(e.ref, null, a, e, !0);
	}, g = (e, t, n, i) => {
		if (e == null) r(t.el = s(t.children), n, i);
		else {
			let n = t.el = e.el;
			t.children !== e.children && l(n, t.children);
		}
	}, _ = (e, t, n, i) => {
		e == null ? r(t.el = c(t.children || ""), n, i) : t.el = e.el;
	}, v = (e, t, n, r) => {
		[e.el, e.anchor] = m(e.children, t, n, r, e.el, e.anchor);
	}, y = ({ el: e, anchor: t }, n, i) => {
		let a;
		for (; e && e !== t;) a = f(e), r(e, n, i), e = a;
		r(t, n, i);
	}, ee = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, b = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) x(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), te(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, x = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && C(e.children, f, null, i, s, $c(e, c), l, d), _ && ls(e, null, i, "created"), S(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !wi(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Nl(p, i, e);
		}
		_ && ls(e, null, i, "beforeMount");
		let v = tl(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[cl] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && q(() => {
			try {
				p && Nl(p, i, e), v && g.enter(f), _ && ls(e, null, i, "mounted");
			} finally {}
		}, s);
	}, S = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || sl(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				S(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, C = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Al(e[l]) : kl(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, te = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || N, m = t.props || N, h;
		if (n && el(n, !1), (h = m.onVnodeBeforeUpdate) && Nl(h, n, t, e), f && ls(t, e, n, "beforeUpdate"), n && el(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? w(e.dynamicChildren, d, c, n, r, $c(t, i), o) : s || oe(e, t, c, null, n, r, $c(t, i), o, !1), l > 0) {
			if (l & 16) T(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && T(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && q(() => {
			h && Nl(h, n, t, e), f && ls(t, e, n, "updated");
		}, r);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || ol(c), f = u && (c.type === J || !xl(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, T = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== N) for (let o in t) !wi(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (wi(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ne = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), C(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && nl(e, t, !0)) : oe(e, t, n, f, a, o, c, l, u);
	}, re = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : E(t, n, r, i, a, o, c) : D(e, t, c);
	}, E = (e, t, n, r, i, a, o) => {
		let s = e.component = Ll(e, r, i);
		if (Ms(e) && (s.ctx.renderer = _e), Gl(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ie, o, a), !e.el) {
				let r = s.subTree = Q(dl);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ie(s, e, t, n, i, a, o);
	}, D = (e, t, n) => {
		let r = t.component = e.component;
		if (kc(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ae(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ie = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = il(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? q(t, i) : l());
							};
							t.flags = 48, q(t, i);
						});
						return;
					}
				}
				let u = t, f;
				el(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && Ni(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Nl(f, s, t, c), el(e, !0);
				let p = Tc(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || ol(m)), he(m), e, i, a), t.el = p.el, u === null && Mc(e, p.el), r && q(r, i), (f = t.props && t.props.onVnodeUpdated) && q(() => Nl(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = js(t);
				if (el(e, !1), l && Ni(l), !m && (o = c && c.onVnodeBeforeMount) && Nl(o, d, t), el(e, !0), s && ye) {
					let t = () => {
						e.subTree = Tc(e), ye(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Tc(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && q(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					q(() => Nl(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && js(d.vnode) && d.vnode.shapeFlag & 256) && e.a && q(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new ia(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Yo(u), el(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Lc(e, t.props, r, n), Xc(e, t.children, n), ya(), Qo(e), ba();
	}, oe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				ce(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				se(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && me(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? ce(l, f, n, r, i, a, o, s, c) : me(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && C(f, n, r, i, a, o, s, c));
	}, se = (e, t, n, r, i, a, o, s, c) => {
		e ||= oi, t ||= oi;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Al(t[f]) : kl(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? me(e, i, a, !0, !1, d) : C(t, n, r, i, a, o, s, c, d);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Al(t[l]) : kl(t[l]);
			if (xl(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Al(t[f]) : kl(t[f]);
			if (xl(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Al(t[l]) : kl(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) ue(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Al(t[l]) : kl(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, ee = !1, b = 0, x = Array(y);
			for (l = 0; l < y; l++) x[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					ue(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (x[_ - m] === 0 && xl(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? ue(r, i, a, !0) : (x[u - m] = l + 1, u >= b ? b = u : ee = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let S = ee ? rl(x) : oi;
			for (_ = S.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || ol(f) : r;
				x[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : ee && (_ < 0 || l !== S[_] ? le(d, n, p, 2) : _--);
			}
		}
	}, le = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) le(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, _e);
		else if (c === J) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) le(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === fl) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[bs] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), q(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[bs];
					s._isLeaving && s[bs](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, ue = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ya(), ks(s, null, n, e, !0), ba()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !js(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Nl(_, t, e), u & 6) pe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && ls(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, _e, r) : l && !l.hasOnce && (a !== J || d > 0 && d & 64) ? me(l, t, n, !1, !0) : (a === J && d & 384 || !i && u & 16) && me(c, t, n), r && de(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && q(() => {
			_ && Nl(_, t, e), h && ls(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, de = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === J;
		if (o && !a) {
			fe(n, r);
			return;
		}
		if (t === fl) {
			ee(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? ws(e) : e, c = () => {
			o ? d(n) && fe(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, fe = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, pe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		al(c), al(l), r && Ni(r), i.stop(), a ? (a.flags |= 8, ue(o, e, t, n)) : o && (o.transition = e.vnode.transition, ue(o, e, t, n)), s && q(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, q(u, t);
	}, me = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ue(e[o], t, n, r, i);
	}, he = (e) => {
		if (e.shapeFlag & 6) return he(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[vs];
		return n ? f(n) : t;
	}, ge = (e, t, n) => {
		ts(() => {
			e == null ? t._vnode && ue(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Il());
	}, _e = {
		p: h,
		um: ue,
		m: le,
		r: de,
		mt: E,
		mc: C,
		pc: oe,
		pbc: w,
		n: he,
		o: e
	}, ve, ye;
	return t && ([ve, ye] = t(_e)), {
		render: ge,
		hydrate: ve,
		createApp: vc(ge, ve)
	};
}
function $c({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function el({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function tl(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function nl(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (I(r) && I(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Al(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && nl(t, a)), a.type === ul && (a.patchFlag === -1 && (a = i[e] = Al(a)), a.el = t.el), a.type === dl && !a.el && (a.el = t.el);
	}
}
function rl(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function il(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : il(t);
}
function al(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ol(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return ol(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? ol(n.activeBranch) : null;
}
var sl = (e) => e.__isSuspense, cl = /* @__PURE__ */ Symbol("_deferredEnter");
function ll(e, t) {
	t && t.pendingBranch ? I(e) ? t.effects.push(...e) : t.effects.push(e) : Zo(e);
}
var J = /* @__PURE__ */ Symbol.for("v-fgt"), ul = /* @__PURE__ */ Symbol.for("v-txt"), dl = /* @__PURE__ */ Symbol.for("v-cmt"), fl = /* @__PURE__ */ Symbol.for("v-stc"), pl = [], ml = null;
function Y(e = !1) {
	pl.push(ml = e ? null : []);
}
function hl() {
	pl.pop(), ml = pl[pl.length - 1] || null;
}
var gl = 1;
function _l(e, t = !1) {
	gl += e, e < 0 && ml && t && (ml.hasOnce = !0);
}
function vl(e) {
	return e.dynamicChildren = gl > 0 ? ml || oi : null, hl(), gl > 0 && ml && ml.push(e), e;
}
function X(e, t, n, r, i, a) {
	return vl(Z(e, t, n, r, i, a, !0));
}
function yl(e, t, n, r, i) {
	return vl(Q(e, t, n, r, i, !0));
}
function bl(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function xl(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Sl = ({ key: e }) => e ?? null, Cl = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : R(e) || /* @__PURE__ */ W(e) || L(e) ? {
	i: is,
	r: e,
	k: t,
	f: !!n
} : e);
function Z(e, t = null, n = null, r = 0, i = null, a = e === J ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Sl(t),
		ref: t && Cl(t),
		scopeId: as,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: is
	};
	return s ? (jl(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= R(n) ? 8 : 16), gl > 0 && !o && ml && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && ml.push(c), c;
}
var Q = wl;
function wl(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Ys || (e = dl), bl(e)) {
		let r = El(e, t, !0);
		return n && jl(r, n), gl > 0 && !a && ml && (r.shapeFlag & 6 ? ml[ml.indexOf(e)] = r : ml.push(r)), r.patchFlag = -2, r;
	}
	if ($l(e) && (e = e.__vccOpts), t) {
		t = Tl(t);
		let { class: e, style: n } = t;
		e && !R(e) && (t.class = Ui(e)), z(n) && (/* @__PURE__ */ yo(n) && !I(n) && (n = P({}, n)), t.style = Ri(n));
	}
	let o = R(e) ? 1 : sl(e) ? 128 : ys(e) ? 64 : z(e) ? 4 : L(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function Tl(e) {
	return e ? /* @__PURE__ */ yo(e) ? P({}, e) : Fc(e) ? P({}, e[Yl] || e) : e : null;
}
function El(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Ml(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Sl(l),
		ref: t && t.ref ? n && a ? I(a) ? a.concat(Cl(t)) : [a, Cl(t)] : Cl(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== J ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && El(e.ssContent),
		ssFallback: e.ssFallback && El(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Cs(u, c.clone(u)), u;
}
function Dl(e = " ", t = 0) {
	return Q(ul, null, e, t);
}
function Ol(e = "", t = !1) {
	return t ? (Y(), yl(dl, null, e)) : Q(dl, null, e);
}
function kl(e) {
	return e == null || typeof e == "boolean" ? Q(dl) : I(e) ? Q(J, null, e.slice()) : bl(e) ? Al(e) : Q(ul, null, String(e));
}
function Al(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : El(e);
}
function jl(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (I(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), jl(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Fc(t) ? t._ctx = is : r === 3 && is && (is.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (L(t)) {
		if (r & 65) {
			jl(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: is
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Dl(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Ml(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ui([t.class, r.class]));
		else if (e === "style") t.style = Ri([t.style, r.style]);
		else if (li(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(I(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !di(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Nl(e, t, n, r = null) {
	Ro(e, t, 7, [n, r]);
}
var Pl = /* @__PURE__ */ gc(), Fl = 0;
function Il() {
	return Fl;
}
function Ll(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Pl, a = {
		uid: Fl++,
		vnode: e,
		type: r,
		parent: t,
		appContext: i,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new ta(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(i.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Vc(r, i),
		emitsOptions: Cc(r, i),
		emit: null,
		emitted: null,
		propsDefaults: N,
		inheritAttrs: r.inheritAttrs,
		ctx: N,
		data: N,
		props: N,
		attrs: N,
		slots: N,
		refs: N,
		setupState: N,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = xc.bind(null, a), e.ce && e.ce(a), a;
}
var $ = null, Rl = () => $ || is, zl, Bl;
{
	let e = Li(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	zl = t("__VUE_INSTANCE_SETTERS__", (e) => $ = e), Bl = t("__VUE_SSR_SETTERS__", (e) => Wl = e);
}
var Vl = (e) => {
	let t = $;
	return zl(e), e.scope.on(), () => {
		e.scope.off(), zl(t);
	};
}, Hl = () => {
	$ && $.scope.off(), zl(null);
};
function Ul(e) {
	return e.vnode.shapeFlag & 4;
}
var Wl = !1;
function Gl(e, t = !1, n = !1) {
	t && Bl(t);
	let { props: r, children: i } = e.vnode, a = Ul(e);
	Ic(e, r, a, t), Yc(e, i, n || t);
	let o = a ? Kl(e, t) : void 0;
	return t && Bl(!1), o;
}
function Kl(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ec);
	let { setup: r } = n;
	if (r) {
		ya();
		let n = e.setupContext = r.length > 1 ? Zl(e) : null, i = Vl(e), a = Lo(r, e, 0, [e.props, n]), o = vi(a);
		if (ba(), i(), (o || e.sp) && !js(e) && Es(e), o) {
			if (a.then(Hl, Hl), t) return a.then((n) => {
				Bl(!0);
				try {
					ql(e, n, t);
				} finally {
					Bl(!1);
				}
			}).catch((t) => {
				zo(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else ql(e, a, t);
	} else Jl(e, t);
}
function ql(e, t, n) {
	L(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : z(t) && (e.setupState = Oo(t)), Jl(e, n);
}
function Jl(e, t, n) {
	let r = e.type;
	e.render ||= r.render || si;
	{
		let t = Vl(e);
		ya();
		try {
			rc(e);
		} finally {
			ba(), t();
		}
	}
}
var Yl = /* @__PURE__ */ Symbol(), Xl = { get(e, t) {
	return H(e, "get", ""), t === Yl ? e : e[t];
} };
function Zl(e) {
	return {
		attrs: new Proxy(e.attrs, Xl),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ql(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Oo(bo(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Qs) return Qs[n](e);
		},
		has(e, t) {
			return t in e || t in Qs;
		}
	}) : e.proxy;
}
function $l(e) {
	return L(e) && "__vccOpts" in e;
}
var eu = (e, t) => /* @__PURE__ */ Ao(e, t, Wl);
function tu(e, t, n) {
	try {
		_l(-1);
		let r = arguments.length;
		return r === 2 ? z(t) && !I(t) ? bl(t) ? Q(e, null, [t]) : Q(e, t) : Q(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && bl(n) && (n = [n]), Q(e, t, n));
	} finally {
		_l(1);
	}
}
var nu = "3.5.45", ru = void 0, iu = typeof window < "u" && window.trustedTypes;
if (iu) try {
	ru = /* @__PURE__ */ iu.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var au = ru ? (e) => ru.createHTML(e) : (e) => e, ou = "http://www.w3.org/2000/svg", su = "http://www.w3.org/1998/Math/MathML", cu = typeof document < "u" ? document : null, lu = cu && /* @__PURE__ */ cu.createElement("template"), uu = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? cu.createElementNS(ou, e) : t === "mathml" ? cu.createElementNS(su, e) : n ? cu.createElement(e, { is: n }) : cu.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => cu.createTextNode(e),
	createComment: (e) => cu.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => cu.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			lu.innerHTML = au(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = lu.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, du = /* @__PURE__ */ Symbol("_vtc");
function fu(e, t, n) {
	let r = e[du];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var pu = /* @__PURE__ */ Symbol("_vod"), mu = /* @__PURE__ */ Symbol("_vsh"), hu = /* @__PURE__ */ Symbol(""), gu = /(?:^|;)\s*display\s*:/;
function _u(e, t, n) {
	let r = e.style, i = R(n), a = !1;
	if (n && !i) {
		if (t) {
			if (R(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? yu(r, t, "");
			}
			else for (let e in t) n[e] ?? yu(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? yu(r, i, "") : Cu(e, i, !R(t) && t ? t[i] : void 0, o) || yu(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[hu];
			e && (n += ";" + e), r.cssText = n, a = gu.test(n);
		}
	} else t && e.removeAttribute("style");
	pu in e && (i && t === n || (e[pu] = a ? r.display : ""), e[mu] && (r.display = "none"));
}
var vu = /\s*!important$/;
function yu(e, t, n) {
	if (I(n)) n.forEach((n) => yu(e, t, n));
	else if (n ??= "", t.startsWith("--")) vu.test(n) ? e.setProperty(t, n.replace(vu, ""), "important") : e.setProperty(t, n);
	else {
		let r = Su(e, t);
		vu.test(n) ? e.setProperty(ki(r), n.replace(vu, ""), "important") : e[r] = n;
	}
}
var bu = [
	"Webkit",
	"Moz",
	"ms"
], xu = {};
function Su(e, t) {
	let n = xu[t];
	if (n) return n;
	let r = Di(t);
	if (r !== "filter" && r in e) return xu[t] = r;
	r = Ai(r);
	for (let n = 0; n < bu.length; n++) {
		let i = bu[n] + r;
		if (i in e) return xu[t] = i;
	}
	return t;
}
function Cu(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && R(r) && n === r;
}
var wu = "http://www.w3.org/1999/xlink";
function Tu(e, t, n, r, i, a = Wi(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(wu, t.slice(6, t.length)) : e.setAttributeNS(wu, t, n) : n == null || a && !Gi(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _i(n) ? String(n) : n);
}
function Eu(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? au(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = Gi(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Du(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ou(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var ku = /* @__PURE__ */ Symbol("_vei");
function Au(e, t, n, r, i = null) {
	let a = e[ku] || (e[ku] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Nu(t);
		r ? Du(e, n, a[t] = Lu(r, i), s) : o && (Ou(e, n, o, s), a[t] = void 0);
	}
}
var ju = /(Once|Passive|Capture)$/, Mu = /^on:?(?:Once|Passive|Capture)$/;
function Nu(e) {
	let t, n;
	for (; (n = e.match(ju)) && !Mu.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : ki(e.slice(2)), t];
}
var Pu = 0, Fu = /* @__PURE__ */ Promise.resolve(), Iu = () => Pu ||= (Fu.then(() => Pu = 0), Date.now());
function Lu(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (I(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Ro(e, t, 5, a);
			}
		} else Ro(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Iu(), n;
}
var Ru = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, zu = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? fu(e, r, o) : t === "style" ? _u(e, n, r) : li(t) ? di(t) || Au(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Bu(e, t, r, o)) ? (Eu(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Tu(e, t, r, o, a, t !== "value")) : e._isVueCE && (Vu(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !R(r))) ? Eu(e, Di(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Tu(e, t, r, o));
};
function Bu(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ru(t) && L(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ru(t) && R(n) ? !1 : t in e;
}
function Vu(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = Di(t);
	return Array.isArray(n) ? n.some((e) => Di(e) === r) : Object.keys(n).some((e) => Di(e) === r);
}
var Hu = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return I(t) ? (e) => Ni(t, e) : t;
};
function Uu(e) {
	e.target.composing = !0;
}
function Wu(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Gu = /* @__PURE__ */ Symbol("_assign"), Ku = /* @__PURE__ */ Symbol("_initialValue");
function qu(e, t, n) {
	return t && (e = e.trim()), n && (e = Fi(e)), e;
}
var Ju = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Ku] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Ku] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Gu] = Hu(i);
		let a = r || i.props && i.props.type === "number";
		Du(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Gu](qu(e.value, n, a));
		}), (n || a) && Du(e, "change", () => {
			e.value = qu(e.value, n, a);
		}), t || (Du(e, "compositionstart", Uu), Du(e, "compositionend", Wu), Du(e, "change", Wu));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Ku];
		delete e[Ku], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Gu](qu(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Gu] = Hu(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Fi(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Yu = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Xu = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => Yu.some((n) => e[`${n}Key`] && !t.includes(n))
}, Zu = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Xu[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Qu = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, $u = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = ki(n.key);
		if (t.some((e) => e === r || Qu[e] === r)) return e(n);
	}));
}, ed = /* @__PURE__ */ P({ patchProp: zu }, uu), td;
function nd() {
	return td ||= Zc(ed);
}
var rd = ((...e) => {
	let t = nd().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ad(e);
		if (!r) return;
		let i = t._component;
		L(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, id(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function id(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ad(e) {
	return R(e) ? document.querySelector(e) : e;
}
// src/module/apps/music-controls/view/MusicControls.vue?vue&type=script&setup=true&lang.ts
var od = ["aria-expanded"], sd = { class: "ellipsis" }, cd = {
	key: 0,
	class: "music-controls__now"
}, ld = ["aria-label", "data-tooltip"], ud = {
	id: "procedural-music-controls-body",
	class: "expandable"
}, dd = { class: "wrapper" }, fd = { class: "music-controls__tuning plain" }, pd = {
	class: "flexrow",
	"data-tooltip": "Quieter ↔ Louder, for everyone. Each player's own Procedural Music Volume setting scales it."
}, md = ["value"], hd = ["data-tooltip"], gd = ["value"], _d = ["value"], vd = { class: "flexrow" }, yd = ["value"], bd = ["value"], xd = { class: "flexrow" }, Sd = ["onKeydown"], Cd = { class: "flexrow" }, wd = ["value"], Td = { value: "" }, Ed = ["value"], Dd = { class: "flexrow" }, Od = ["value"], kd = { value: "" }, Ad = ["value"], jd = ["data-tooltip"], Md = ["for"], Nd = [
	"id",
	"min",
	"max",
	"step",
	"value",
	"onChange"
], Pd = { class: "music-controls__cue-buttons" }, Fd = [
	"disabled",
	"data-tooltip",
	"aria-label",
	"onClick"
], Id = ["data-tooltip"], Ld = ["checked", "onChange"], Rd = { class: "flexrow music-controls__save" }, zd = /* @__PURE__ */ Ts({
	__name: "MusicControls",
	props: { source: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ Co(t.source.state()), r = /* @__PURE__ */ Co(n.value.muse), i = /* @__PURE__ */ Co(t.source.expanded), a = /* @__PURE__ */ Co(t.source.options()), o = t.source.subscribe((e) => {
			e.muse !== n.value.muse && (r.value = e.muse), n.value = e;
		}), s = t.source.subscribeSaved(() => a.value = t.source.options()), c = [
			{
				key: "followCombat",
				label: "Follow combat",
				hint: "Combat steers the sliders and plays cues (hit, danger, defeat). With nothing playing, a combat starts the music."
			},
			{
				key: "cueRolls",
				label: "Cue critical rolls",
				hint: "A public critical or fumble in chat plays its cue (d20 systems: a natural 20 or 1; WFRP: the system's criticals and fumbles). Secret rolls never do."
			},
			{
				key: "cueScenes",
				label: "Cue new scenes",
				hint: "The first time a scene is activated, Discovery plays."
			}
		];
		Us(() => {
			o(), s();
		});
		let l = eu(() => t.source.bands.find((e) => e.id === n.value.band)), u = eu(() => t.source.museChoice(n.value.muse, n.value.band)), d = eu(() => {
			if (!n.value.playing) return "";
			let e = t.source.presets.find((e) => e.id === n.value.preset)?.label;
			return `${l.value?.name ?? n.value.band}: ${e ?? n.value.preset}`;
		}), f = [
			{
				key: "intensity",
				label: "Intensity",
				ends: "Calm ↔ Dramatic",
				min: 0,
				max: 1,
				step: .05
			},
			{
				key: "mood",
				label: "Mood",
				ends: "Gloomy ↔ Cheerful",
				min: -1,
				max: 1,
				step: .05
			},
			{
				key: "tension",
				label: "Tension",
				ends: "Settled ↔ Tense",
				min: 0,
				max: 1,
				step: .05
			},
			{
				key: "tempo",
				label: "Tempo",
				ends: "Slower ↔ Faster",
				min: 60,
				max: 200,
				step: 1
			},
			{
				key: "wonder",
				label: "Wonder",
				ends: "Mundane ↔ Magical",
				min: 0,
				max: 1,
				step: .05
			},
			{
				key: "space",
				label: "Space",
				ends: "Close ↔ Vast",
				min: 0,
				max: 1,
				step: .05
			}
		], p = [
			{
				label: "Fight",
				cues: [
					{
						name: "hit",
						label: "Hit: a blow lands",
						icon: "fa-burst"
					},
					{
						name: "danger",
						label: "Danger: something wrong swells up",
						icon: "fa-triangle-exclamation"
					},
					{
						name: "victory",
						label: "Victory: a fanfare, then the music ends",
						icon: "fa-trophy"
					}
				]
			},
			{
				label: "Rolls",
				cues: [{
					name: "critical",
					label: "Critical: a quick run to a bright landing",
					icon: "fa-star"
				}, {
					name: "fumble",
					label: "Fumble: wah, wah, wah, waaah",
					icon: "fa-face-dizzy"
				}]
			},
			{
				label: "Moments",
				cues: [
					{
						name: "discovery",
						label: "Discovery: a secret, a clue, treasure",
						icon: "fa-key"
					},
					{
						name: "ominous",
						label: "Ominous: something is very wrong",
						icon: "fa-skull"
					},
					{
						name: "reveal",
						label: "Reveal: a plot twist (the band stops dead)",
						icon: "fa-mask"
					},
					{
						name: "triumph",
						label: "Triumph: a win that isn't the end",
						icon: "fa-flag"
					},
					{
						name: "milestone",
						label: "Milestone: a level up",
						icon: "fa-medal"
					},
					{
						name: "defeat",
						label: "Defeat: a character falls (the band falls quiet)",
						icon: "fa-heart-crack"
					},
					{
						name: "rest",
						label: "Rest: camp, sleep, a safe haven",
						icon: "fa-moon"
					}
				]
			}
		], m = (e) => void e.catch(t.source.report), h = (e) => m(t.source.update(e)), g = (e) => e.target.value;
		function _() {
			i.value = !i.value, t.source.setExpanded(i.value);
		}
		function v() {
			n.value.playing ? h({
				playing: !1,
				ending: "fade"
			}) : h({
				playing: !0,
				muse: r.value
			});
		}
		let y = (e) => h({ preset: e });
		function ee() {
			r.value = t.source.newMuse(), h({ muse: r.value });
		}
		function b() {
			r.value.trim() && r.value !== n.value.muse && h({ muse: r.value });
		}
		return (t, o) => (Y(), X("div", { class: Ui(["music-controls global-control", { expanded: i.value }]) }, [Z("header", {
			class: "playlist-header",
			onClick: _
		}, [Z("button", {
			type: "button",
			class: "music-controls__toggle",
			"aria-expanded": i.value,
			"aria-controls": "procedural-music-controls-body",
			onClick: Zu(_, ["stop"])
		}, [o[9] ||= Z("i", {
			class: "expand fa-solid fa-angle-up",
			inert: ""
		}, null, -1), Z("strong", sd, [o[8] ||= Dl(" Procedural Music ", -1), d.value ? (Y(), X("span", cd, Qi(d.value), 1)) : Ol("", !0)])], 8, od), Z("button", {
			type: "button",
			class: Ui(["inline-control icon fa-solid", n.value.playing ? "fa-square" : "fa-play"]),
			"aria-label": n.value.playing ? "Stop" : "Play",
			"data-tooltip": n.value.playing ? "Stop" : "Play",
			onClick: Zu(v, ["stop"])
		}, null, 10, ld)]), Z("div", ud, [Z("div", dd, [Z("ol", fd, [
			Z("li", pd, [
				o[10] ||= Z("label", { for: "procedural-music-volume" }, "Volume", -1),
				Z("i", {
					class: Ui(["volume-icon fa-fw fa-solid", n.value.volume ? "fa-volume-low" : "fa-volume-xmark"]),
					inert: ""
				}, null, 2),
				Z("input", {
					id: "procedural-music-volume",
					type: "range",
					min: "0",
					max: "1",
					step: "0.05",
					value: n.value.volume,
					onChange: o[0] ||= (e) => h({ volume: Number(g(e)) })
				}, null, 40, md)
			]),
			Z("li", {
				class: "flexrow",
				"data-tooltip": l.value?.description
			}, [o[11] ||= Z("label", { for: "procedural-music-band" }, "Band", -1), Z("select", {
				id: "procedural-music-band",
				value: n.value.band,
				onChange: o[1] ||= (e) => h({ band: g(e) })
			}, [(Y(!0), X(J, null, Xs(e.source.bands, (e) => (Y(), X("option", {
				key: e.id,
				value: e.id
			}, Qi(e.name), 9, _d))), 128))], 40, gd)], 8, hd),
			Z("li", vd, [o[12] ||= Z("label", { for: "procedural-music-preset" }, "Preset", -1), Z("select", {
				id: "procedural-music-preset",
				value: n.value.preset,
				onChange: o[2] ||= (e) => y(g(e))
			}, [(Y(!0), X(J, null, Xs(e.source.presets, (e) => (Y(), X("option", {
				key: e.id,
				value: e.id
			}, Qi(e.label), 9, bd))), 128))], 40, yd)]),
			Z("li", xd, [
				o[13] ||= Z("label", {
					for: "procedural-music-muse",
					"data-tooltip": "The tune grows from this"
				}, "Muse", -1),
				cs(Z("input", {
					id: "procedural-music-muse",
					"onUpdate:modelValue": o[3] ||= (e) => r.value = e,
					type: "text",
					onChange: b,
					onKeydown: $u(Zu(b, ["prevent"]), ["enter"])
				}, null, 40, Sd), [[Ju, r.value]]),
				Z("button", {
					type: "button",
					class: "inline-control icon fa-solid fa-dice",
					"data-tooltip": "A new muse",
					"aria-label": "A new muse",
					onClick: ee
				})
			]),
			Z("li", Cd, [o[14] ||= Z("label", { for: "procedural-music-groove" }, "Groove", -1), Z("select", {
				id: "procedural-music-groove",
				value: n.value.groove ?? "",
				onChange: o[4] ||= (e) => h({ groove: g(e) || null })
			}, [Z("option", Td, "Muse's choice (" + Qi(u.value.groove) + ")", 1), (Y(!0), X(J, null, Xs(l.value?.grooves ?? [], (e) => (Y(), X("option", {
				key: e,
				value: e
			}, Qi(e), 9, Ed))), 128))], 40, wd)]),
			Z("li", Dd, [o[15] ||= Z("label", {
				for: "procedural-music-lead",
				"data-tooltip": "Who plays the tune"
			}, "Lead", -1), Z("select", {
				id: "procedural-music-lead",
				value: n.value.lead ?? "",
				onChange: o[5] ||= (e) => h({ lead: g(e) || null })
			}, [Z("option", kd, "Muse's choice (" + Qi(u.value.lead) + ")", 1), (Y(!0), X(J, null, Xs(l.value?.leads ?? [], (e) => (Y(), X("option", {
				key: e,
				value: e
			}, Qi(e), 9, Ad))), 128))], 40, Od)]),
			(Y(), X(J, null, Xs(f, (e) => Z("li", {
				key: e.key,
				class: "flexrow",
				"data-tooltip": e.ends
			}, [Z("label", { for: `procedural-music-${e.key}` }, Qi(e.label), 9, Md), Z("input", {
				id: `procedural-music-${e.key}`,
				type: "range",
				min: e.min,
				max: e.max,
				step: e.step,
				value: n.value[e.key],
				onChange: (t) => h({ [e.key]: Number(g(t)) })
			}, null, 40, Nd)], 8, jd)), 64)),
			(Y(), X(J, null, Xs(p, (t) => Z("li", {
				key: t.label,
				class: "flexrow music-controls__cues"
			}, [Z("label", null, Qi(t.label), 1), Z("span", Pd, [(Y(!0), X(J, null, Xs(t.cues, (t) => (Y(), X("button", {
				key: t.name,
				type: "button",
				class: Ui(["inline-control icon fa-solid", t.icon]),
				disabled: !n.value.playing,
				"data-tooltip": t.label,
				"aria-label": t.label,
				onClick: (n) => m(e.source.stinger(t.name))
			}, null, 10, Fd))), 128))])])), 64)),
			(Y(), X(J, null, Xs(c, (t) => Z("li", {
				key: t.key,
				class: "flexrow"
			}, [Z("label", {
				class: "music-controls__check",
				"data-tooltip": t.hint
			}, [Z("input", {
				type: "checkbox",
				checked: a.value[t.key],
				onChange: (n) => m(e.source.setOption(t.key, n.target.checked))
			}, null, 40, Ld), Dl(" " + Qi(t.label), 1)], 8, Id)])), 64)),
			Z("li", Rd, [Z("button", {
				type: "button",
				onClick: o[6] ||= (t) => m(e.source.saveSong())
			}, [...o[16] ||= [Z("i", {
				class: "fa-solid fa-music",
				inert: ""
			}, null, -1), Dl(" Save song ", -1)]]), Z("button", {
				type: "button",
				"data-tooltip": "Band and preset: plays a new song on the active scene's name",
				onClick: o[7] ||= (t) => m(e.source.saveJam())
			}, [...o[17] ||= [Z("i", {
				class: "fa-solid fa-guitar",
				inert: ""
			}, null, -1), Dl(" Save jam ", -1)]])])
		])])])], 2));
	}
}), Bd = {
	key: 0,
	class: "saved-music plain"
}, Vd = ["data-tooltip"], Hd = { class: "saved-music__name ellipsis" }, Ud = ["aria-label", "onClick"], Wd = [
	"aria-label",
	"data-tooltip",
	"onClick"
], Gd = /* @__PURE__ */ Ts({
	__name: "SavedList",
	props: { source: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ Co(t.source.state()), r = /* @__PURE__ */ Co(t.source.saved()), i = t.source.subscribe((e) => n.value = e), a = t.source.subscribeSaved(() => r.value = t.source.saved());
		Us(() => {
			i(), a();
		});
		let o = (e) => t.source.bands.find((t) => t.id === e)?.name ?? e, s = (e) => t.source.presets.find((t) => t.id === e)?.label ?? e, c = eu(() => [...r.value.songs.map((e) => ({
			...e,
			kind: "song",
			icon: "fa-music",
			detail: e.muse
		})), ...r.value.jams.map((e) => ({
			...e,
			kind: "jam",
			icon: "fa-guitar",
			detail: "jam"
		}))]), l = (e) => n.value.playing && n.value.source?.id === e, u = (e) => void e.catch(t.source.report);
		function d(e) {
			l(e) ? u(t.source.update({
				playing: !1,
				ending: "fade"
			})) : u(t.source.playSaved(e));
		}
		return (t, n) => c.value.length ? (Y(), X("ol", Bd, [(Y(!0), X(J, null, Xs(c.value, (t) => (Y(), X("li", {
			key: t.id,
			class: Ui(["saved-music__entry", { playing: l(t.id) }]),
			"data-tooltip": `${o(t.band)}, ${s(t.preset)}, ${t.detail}`
		}, [
			Z("i", {
				class: Ui(["fa-solid", t.icon]),
				inert: ""
			}, null, 2),
			Z("span", Hd, Qi(t.name), 1),
			Z("button", {
				type: "button",
				class: "inline-control icon fa-solid fa-trash",
				"aria-label": `Delete ${t.name}`,
				"data-tooltip": "Delete",
				onClick: (n) => u(e.source.deleteSaved(t.id))
			}, null, 8, Ud),
			Z("button", {
				type: "button",
				class: Ui(["inline-control icon fa-solid", l(t.id) ? "fa-square" : "fa-play"]),
				"aria-label": `${l(t.id) ? "Stop" : "Play"} ${t.name}`,
				"data-tooltip": l(t.id) ? "Stop" : "Play",
				onClick: (e) => d(t.id)
			}, null, 10, Wd)
		], 10, Vd))), 128))])) : Ol("", !0);
	}
}), Kd = /* @__PURE__ */ Ts({
	__name: "MusicSidebar",
	props: { source: {} },
	setup(e) {
		return (t, n) => (Y(), X(J, null, [Q(zd, { source: e.source }, null, 8, ["source"]), Q(Gd, { source: e.source }, null, 8, ["source"])], 64));
	}
}), qd = (e) => foundry.utils.escapeHTML(e);
async function Jd(e, t) {
	let n = await foundry.applications.api.DialogV2.input({
		window: { title: e },
		content: `<div class="form-group"><label>Name</label><div class="form-fields"><input type="text" name="name" value="${qd(t)}" autofocus></div></div>`,
		ok: { label: "Save" }
	});
	return (typeof n?.name == "string" ? n.name.trim() : "") || null;
}
async function Yd(e) {
	return await foundry.applications.api.DialogV2.confirm({
		window: { title: "Delete" },
		content: `<p>Delete <strong>${qd(e)}</strong>?</p>`
	}) === !0;
}
// src/module/foundry/music/sidebar-controls.ts
var Xd = `${e}-controls`, Zd = /* @__PURE__ */ new Map();
function Qd() {
	let n = (e) => ht[e]?.name ?? e;
	return {
		bands: Object.values(ht).map(({ id: e, name: t, description: n, grooves: r, leads: i }) => ({
			id: e,
			name: t,
			description: n,
			grooves: r,
			leads: i
		})),
		presets: Yt().map((e) => ({
			id: e,
			label: Xt(e),
			sliders: Gt[e]
		})),
		state: () => M.state(),
		subscribe: (e) => M.subscribe(e),
		update: (e) => M.update(e),
		stinger: (e) => M.stinger(e),
		newMuse: () => M.newMuse(),
		museChoice: (e, t) => M.museChoice(e, t),
		saved: () => M.saved(),
		subscribeSaved: (e) => M.subscribeSaved(e),
		saveSong: async () => {
			let e = await Jd("Save song", ee(M.state().muse));
			e && await M.saveSong(e);
		},
		saveJam: async () => {
			let { band: e, preset: t } = M.state(), r = await Jd("Save jam", `${n(e)}: ${Xt(t)}`);
			r && await M.saveJam(r);
		},
		playSaved: (e) => M.playSaved(e),
		deleteSaved: async (e) => {
			let { songs: t, jams: n } = M.saved(), r = [...t, ...n].find((t) => t.id === e);
			r && await Yd(r.name) && await M.deleteSaved(e);
		},
		options: () => ({
			followCombat: M.option("followCombat"),
			cueRolls: M.option("cueRolls"),
			cueScenes: M.option("cueScenes")
		}),
		setOption: (e, t) => M.setOption(e, t),
		expanded: tn(j.controlsExpanded) !== !1,
		setExpanded: (t) => {
			game?.settings.set(e, j.controlsExpanded, t);
		},
		report: (e) => {
			console.error(`${t}:`, e), ui.notifications.error(e instanceof Error ? e.message : String(e));
		}
	};
}
function $d(t) {
	for (let [e, t] of Zd) e.isConnected || (t.unmount(), Zd.delete(e));
	if (t.querySelector(`.${Xd}`)) return;
	let n = t.querySelector("[data-application-part=\"controls\"]");
	if (!n) return;
	let r = document.createElement("div");
	r.classList.add(Xd, `${e}-root`), n.after(r);
	let i = Qd(), a = rd({ render: () => tu(Kd, { source: i }) });
	a.mount(r), Zd.set(r, a);
}
// src/module/hooks/playlist-controls.ts
function ef() {
	Hooks.on("renderPlaylistDirectory", (e, t) => {
		game?.user.isGM && $d(t);
	});
}
// src/module/hooks/jam-scene.ts
function tf() {
	Hooks.on("updateScene", (e, t) => {
		if (t.active !== !0 || !game?.user.isActiveGM) return;
		let n = M.state();
		n.playing && n.source?.kind === "jam" && M.playSaved(n.source.id, e.name).catch((e) => {
			console.error("Procedural Music: the jam couldn't follow the scene.", e);
		});
	});
}
// src/module/functions/music/rolls.ts
function nf(e) {
	let t = e.filter((e) => e.faces === 20);
	if (t.length !== 1 || t[0].kept.length !== 1) return null;
	let n = t[0].kept[0];
	return n === 20 ? "critical" : n === 1 ? "fumble" : null;
}
function rf(e) {
	return e?.critical ? "critical" : e?.fumble ? "fumble" : null;
}
// src/module/hooks/table-cues.ts
var af = () => game?.user.isActiveGM === !0;
function of(e) {
	console.error("Procedural Music: a table cue failed.", e);
}
function sf(e) {
	if (e.whisper?.length || e.blind) return null;
	if (game?.system.id === "wfrp4e") {
		let t = e.system?.testData;
		return rf(t?.result);
	}
	for (let t of e.rolls ?? []) {
		let e = nf(t.dice.map((e) => ({
			faces: e.faces ?? 0,
			kept: e.results.filter((e) => e.active).map((e) => e.result)
		})));
		if (e) return e;
	}
	return null;
}
function cf() {
	Hooks.on("createChatMessage", (e) => {
		if (!af() || !M.option("cueRolls") || !M.state().playing) return;
		let t = sf(e);
		t && M.stinger(t).catch(of);
	}), Hooks.on("updateScene", (e, t) => {
		t.active === !0 && af() && M.firstVisit(e.id).then((e) => {
			e && M.option("cueScenes") && setTimeout(() => {
				M.state().playing && M.stinger("discovery").catch(of);
			}, 1500);
		}).catch(of);
	});
}
// src/module/init/register-hooks.ts
function lf() {
	Hooks.once("init", Yn), Hooks.once("init", () => M.register()), Hooks.once("setup", Zn), Mr(), ii(), ef(), tf(), cf(), Hooks.once("ready", async () => {
		M.start();
		try {
			await sr();
		} catch (e) {
			console.error("Compendium sidebar tidy-up failed.", e), ui.notifications.error(`${t}: Compendium cleanup failed and may be incomplete. See the console for details.`, {
				permanent: !0,
				console: !1
			});
		}
	});
}
// src/module/init/index.ts
lf();
