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
	space: .5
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
		space: n(r(a.space, t.space), 0, 1)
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
// src/module/functions/music/saved.ts
var d = (e) => typeof e == "string" && e.trim() ? e.trim() : null;
function f(e, t) {
	let n = e && typeof e == "object" ? e : {}, r = (e) => Array.isArray(e) ? e.filter((e) => e && typeof e == "object") : [], i = (e) => {
		let n = d(e.id), r = d(e.name), i = d(e.band), a = d(e.preset);
		return !n || !r || !i || !(i in t.bands) || !a || !t.presets.includes(a) ? null : {
			id: n,
			name: r,
			band: i,
			preset: a
		};
	}, a = [];
	for (let e of r(n.songs)) {
		let n = i(e), r = d(e.muse), o = d(e.groove), s = d(e.lead);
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
function p(e, t, n, r) {
	return {
		id: r,
		name: n,
		band: e.band,
		preset: e.preset,
		muse: e.muse,
		groove: e.groove ?? t.groove,
		lead: e.lead ?? t.lead
	};
}
var m = (e, t, n) => ({
	id: n,
	name: t,
	band: e.band,
	preset: e.preset
}), h = (e, t) => ({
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
	...t
}), g = (e, t, n) => ({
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
	...t
}), _ = (e, t) => ({
	songs: e.songs.filter((e) => e.id !== t),
	jams: e.jams.filter((e) => e.id !== t)
}), v = (e) => e.split(/[-_\s]+/).filter(Boolean).map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" "), y = {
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
Object.keys(y);
function b(e) {
	let t = e >>> 0;
	return function() {
		t = t + 1831565813 | 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function x(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
var S = .45, C = .16;
function w(e) {
	let t = S, n = C;
	return e < t ? .5 - .5 * Math.cos(Math.PI * e / t) : e < t + n ? Math.cos(Math.PI * (e - t) / (2 * n)) : 0;
}
var ee = {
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
}, te = {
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
}, T = {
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
function ne(e, t, n) {
	return t + 12 * Math.floor(n / 7) + e[(n % 7 + 7) % 7];
}
var O = [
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
function re(e, t) {
	let n = [], r = 0, i = t;
	for (; r < 24;) {
		let t = r === 0 ? D(e, [
			[4],
			[3, 1],
			[2, 2],
			[6, 2]
		]) : D(e, O);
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
function ie(e) {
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
var ae = [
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
function oe(e) {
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
function se(e = "battle") {
	let t = b(x("music|" + e)), n = 38 + Math.floor(t() * 7), r = [
		ie(t),
		ie(t),
		ie(t)
	], i = [...ae].sort(() => t() - .5).slice(0, 2), a = [oe(t), oe(t)], o = D(t, [
		0,
		2,
		4
	]), s = [re(t, o), re(t, o === 4 ? 2 : 4)];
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
var ce = [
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
function le(e, t, n, r) {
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
var ue = (e, t, n) => b(x(e.seed + "|" + t + "|" + n))() < .5, de = (e, t) => t > 0 && b(x(e.seed + "|breath|" + t))() < .35;
function fe(e, t) {
	let n = Math.floor(t / 4) % 4;
	return n === 0 ? 0 : D(b(x(e.seed + "|key|" + n)), [
		2,
		3,
		5,
		-2,
		-3
	]);
}
function pe(e, t, n, r = {}) {
	let i = r.progressions || T, a = b(x(e.seed + "|phrase|" + t)), o = n.mood, s = E(n.wonder ?? 0, 0, 1), c = E(o + .3, 0, 1.3), l = E((o - .3) / .6, 0, 1), u = {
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
	let p = i[f] || T[f], m = D(a, p), h = a() < .5 ? m : D(a, p), g = f === "dread" ? "phrygian" : f === "neutral" ? "harmonic" : f === "bright" ? "ionian" : a() < .3 ? "dorian" : "aeolian", _ = b(x(e.seed + "|colour|" + t));
	f === "bright" && _() < .3 && (g = "mixolydian"), _() < s * s * 1.2 && (g = f === "bright" || f === "heroic" ? "lydian" : "hungarian");
	let v = f === "heroic" || f === "bright" ? 2 : f === "dread" ? -1 : D(a, [
		1,
		2,
		-1
	]), y = t === 0 ? ce[0] : D(a, ce), S = t === 0 ? 0 : .15 + .25 * a(), C = y.map(([t, n]) => t === "r" ? null : le(a, e.motifs[t], n === "ans" ? v : n, S));
	return {
		index: t,
		set: f,
		progression: m,
		progression2: h,
		scale: g,
		answer: v,
		key: fe(e, t),
		melody: C,
		cadence: t % 2 == 0 ? 4 : 0,
		breath: de(e, t),
		orchestration: de(e, t - 1) ? "tutti" : ue(e, "orch", t) ? "brass" : "choir"
	};
}
var me = {
	ostinato: 3,
	taiko: 5,
	brass: 7
};
function he(e, t, n) {
	let r = me[t], i = Math.floor(n / r), a = b(x(e.seed + "|" + t + "|" + i));
	return {
		first: i === 0,
		r: a(),
		r2: a(),
		last: n % r === r - 1
	};
}
function ge(e, t, n, r, i, a, o) {
	let s = e.melody[Math.floor(t / 2)];
	if (!s) return [];
	let c = t % 2, l = _e(n, r, 0).map((e) => (e % 12 + 12) % 12), u = [];
	for (let r of s) {
		if (Math.floor(r.step / 16) !== c) continue;
		let s = r.deg;
		t === 7 && r.step >= 24 && (s = e.cadence);
		let d = ne(i, n + a, s);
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
function _e(e, [t, n], r) {
	let i = e + r + t;
	return t > 6 && (i -= 12), ee[n].map((e) => i + e);
}
var ve = 4 / 3, ye = 8 / 3, be = [
	0,
	4,
	8,
	12
], xe = [
	0,
	2,
	4,
	6,
	8,
	10,
	12,
	14
], Se = [...Array(16).keys()], Ce = be.flatMap((e) => [
	e,
	e + ve,
	e + ye
]), we = be.flatMap((e) => [e, e + ye]), Te = {
	jig: {
		bass: [[.5, be], [.15, [0, 8]]],
		backing: {
			normal: we,
			busy: Ce
		},
		drums: {
			main: be,
			busy: be.map((e) => e + ye)
		},
		backbeat: [4, 12]
	},
	reel: {
		bass: [[.5, be], [.15, [0, 8]]],
		backing: {
			normal: xe,
			busy: Se
		},
		drums: {
			main: be,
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
			normal: be,
			busy: xe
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
		bass: [[.1, be]],
		backing: {
			normal: [
				0,
				ye + 4,
				8,
				ye + 12
			],
			busy: we
		},
		drums: {
			main: [0, 8],
			busy: [ye + 4, ye + 12]
		},
		backbeat: [4, 12]
	}
}, Ee = {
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
}, De = (e, t) => e < t ? e + 12 : e, Oe = (e, t = 93) => {
	for (; e > t;) e -= 12;
	return e;
}, ke = (e, t) => e.articulation === "plucked" ? 1 : e.articulation === "detached" ? t > 2 ? t : t * .6 : t, Ae = {
	bass: {
		gentle(e, t) {
			let { I: n, low: r } = t;
			if (n <= .05) return;
			let i = De(r[0], 33);
			t.add(e.inst, 0, n > .45 ? 8 : 16, [i], .4 + .35 * n), n > .45 && t.add(e.inst, 8, 8, [n > .7 ? De(r[2], 33) : i], .35 + .3 * n);
		},
		walking(e, t) {
			let { I: n, low: r, tonic: i, nextChord: a } = t;
			if (n <= .08) return;
			let o = _e(i, a, 0)[0], s = [
				r[0],
				r[1],
				r[2],
				o + (o > r[2] ? -1 : 1)
			].map((e) => De(e, 31)), c = n > .25 ? [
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
				De(a[0] + 12, 40),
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
				De(a[0] + 12, 40),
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
		let o = De(r[0] + 12, 45), s = n > .5 ? [
			o,
			De(r[2] + 12, 45),
			o + 12
		] : [o, De(r[2] + 12, 45)];
		t.add(e.inst, 0, 30, s, .3 + .35 * n, { vowel: i.set === "bright" ? "ah" : "oo" });
	} },
	tune: { gentle(e, t) {
		let { I: n, phrase: r, barInPhrase: i, tonic: a, chord: o, scale: s, lead: c, rng: l } = t;
		if (!(n <= .05)) for (let e of ge(r, i, a, o, s, 24, 88)) n < .3 && e.len < 2 && e.step % 4 || t.add(c.inst, e.step, ke(c, e.len), [Oe(e.midi + (c.octave || 0))], .35 + .45 * n + (e.step === 0 ? .08 : 0) + .04 * l(), c.opt || {});
	} },
	sparkle: { chimes(e, t) {
		let { W: n, I: r, pad: i, material: a, bar: o } = t, s = E(.15 + .85 * n, 0, 1), c = b(x(a.seed + "|chimes|" + o));
		if (c() > s) return;
		let l = [
			i[0],
			i[1],
			i[2],
			i[0] + 12
		].map((e) => Oe(e + 24)), u = 1 + Math.round(s * (1 + 3 * r) * c());
		for (let n = 0; n < u; n++) {
			let n = Math.floor(c() * 8) * 2;
			t.add(e.inst, n, 6, [l[Math.floor(c() * l.length)]], .22 + .3 * s * c(), e.opt || {});
		}
	} }
}, je = {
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
}, Me = {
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
}, Ne = {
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
}, Pe = [
	0,
	2,
	4,
	6,
	8,
	10,
	12,
	14
], Fe = [...Array(16).keys()], Ie = {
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
			[.5, Pe],
			[.3, [0, 8]]
		],
		backing: {
			normal: Pe,
			busy: Fe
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
			[.5, Pe],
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
			[.5, Pe],
			[.3, [0, 8]]
		],
		backing: {
			normal: Pe,
			busy: Pe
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
			normal: Pe,
			busy: Pe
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
			normal: Pe,
			busy: Pe
		},
		drums: {
			main: [0, 10],
			busy: [7, 14]
		},
		backbeat: [8]
	},
	scurry: {
		bass: [[.6, Pe], [.3, [
			0,
			4,
			8,
			12
		]]],
		backing: {
			normal: Pe,
			busy: Fe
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
	...Te
}, Le = {
	orchestral: T,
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
	...Ee
}, Re = {
	dry: .2,
	room: .6,
	hall: 1,
	tunnel: 1.5,
	cavern: 2
}, ze = [
	"takeTurns",
	"breath",
	"makeRoom",
	"slowDread",
	"climax"
], Be = {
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
			let o = t.bassPattern(), s = _e(r, a, 0)[0];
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
			let o = .9 + .3 * he(i, "taiko", a).r;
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
			let c = _e(i, a, 12), l;
			r.set === "dread" ? (l = [c[0], c[0] + 12], c[2] - c[0] === 7 && l.push(c[2])) : (l = [..._e(i, a, 24), c[0]], o > .7 && l.push(c[0] + 1)), t.add(e.inst, 0, 16, l, .5 + .3 * s, { vowel: r.set === "dread" || o > .6 ? "oo" : "ah" });
		},
		crew(e, t) {
			let { phrase: n, low: r, I: i, T: a, material: o, barInPhrase: s } = t;
			if (!(i > .7 || a > .5 && i > .4)) return;
			let c = r[0] + 12, l = [c, r[2] + 12];
			if (n.set === "dread") return t.add(e.inst, 0, 16, l, .35 + .2 * i, { vowel: "oo" });
			let u = s >> 2, d = s & 3, f = e.chants?.length ? e.chants : Object.keys(Me), p = b(x(o.seed + "|chant|" + n.index + "|" + u))(), m = Me[f[Math.floor(p * f.length) % f.length]] || Me.heyHo, h = 4 - (Math.floor(Math.max(...m.map(([e]) => e)) / 16) + 1);
			for (let [n, r, a] of m) {
				if (d < h || Math.floor(n / 16) !== d - h) continue;
				let { vowel: o, onset: s, to: u } = je[a];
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
			for (let e of ge(r, i, a, o, s, 24 + u, 90)) t.add(c.inst, e.step, Ve(c, e.len), [e.midi + (c.octave || 0)], .55 + .35 * n + (e.step === 0 ? .1 : 0) + .05 * l(), c.opt || {});
		},
		sly(e, t) {
			let { I: n, phrase: r, barInPhrase: i, tonic: a, chord: o, scale: s, lead: c, rng: l } = t;
			if (!(n <= .45)) for (let e of ge(r, i, a, o, s, 12, 76)) t.add(c.inst, e.step, Ve(c, e.len), [e.midi + (c.octave || 0)], .55 + .35 * n + .05 * l(), c.opt || {});
		}
	}
};
for (let [e, t] of Object.entries(Ae)) Be[e] = {
	...Be[e],
	...t
};
function Ve(e, t) {
	return e.articulation === "plucked" ? 1 : e.articulation === "detached" ? t > 2 ? t : t * .6 : t;
}
function He(e, t, n, r, i, a) {
	let o = t.tonic + n.key, s = E(i.intensity, 0, 1), c = E(i.tension, 0, 1), l = E(i.wonder ?? 0, 0, 1), u = r >= 4, d = e.tricks, f = d.slowDread && n.set === "dread", p = f ? n.progression : u ? n.progression2 : n.progression, m = f ? p[r >> 1] : p[r % 4], h = f ? p[(r + 1 >> 1) % 4] : p[(r + 1) % 4], g = n.index * 8 + r, _ = d.breath && r === 7 && n.breath && s > .5, v = _ ? Math.min(s, .3) : s, y = e.grooveTable[a.groove] || e.grooveTable[e.grooves[0]], S = {
		ostinato: he(t, "ostinato", g),
		drums: he(t, "taiko", g),
		stabs: he(t, "brass", g)
	}, C = (e, t) => e.first || e.r < .55 ? 0 : 1 + Math.floor((e.r - .55) / .45 * (t - 1)), w = y.drums.main === "muse" ? t.taiko[C(S.drums, t.taiko.length)] : y.drums.main, ee = n.orchestration === "tutti" || s >= .95, T = e.has.orchestralStabs && v > .6, D = d.takeTurns && T && !ee, ne = e.has.choir && (v > .7 || c > .5 && v > .4) && !(D && n.orchestration === "brass"), O = D && ne, re = [], ie = {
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
		scale: te[n.scale],
		pad: _e(o, m, 12),
		low: _e(o, m, 0),
		groove: y,
		cycles: S,
		variant: C,
		drumSteps: w,
		lead: e.leadSpecs[a.lead] || e.leadSpecs[e.leads[0]],
		brassOn: T,
		brassLight: O,
		choirOn: ne,
		rng: b(x(t.seed + "|" + e.salt + "bar|" + n.index + "|" + r)),
		add: (e, t, n, r, i, a = {}) => re.push({
			inst: e,
			step: t,
			len: n,
			notes: r,
			vel: i,
			opt: a
		}),
		bassPattern: () => (y.bass.find(([e]) => s > e) || [0, [0]])[1]
	};
	for (let t of e.parts) Be[t.part][t.style](t, ie);
	return !e.has.sparkle && l > .5 && Be.sparkle.chimes({
		part: "sparkle",
		inst: "bells"
	}, {
		...ie,
		W: (l - .5) * 2
	}), {
		chord: m,
		events: re
	};
}
var Ue = [
	0,
	4,
	7
], We = [
	5,
	9,
	12
], Ge = [
	7,
	11,
	14
], Ke = (e, t) => e.map((e) => e + t), qe = [
	...[
		[0, 1.5],
		[2, 1.5],
		[4, 1.5]
	].map(([e, t]) => ({
		inst: "brass",
		step: e,
		len: t,
		notes: Ke(Ue, 12),
		vel: .9
	})),
	{
		inst: "brass",
		step: 6,
		len: 4,
		notes: Ke(We, 12),
		vel: .95
	},
	{
		inst: "brass",
		step: 10,
		len: 4,
		notes: Ke(Ge, 12),
		vel: .95
	},
	{
		inst: "brass",
		step: 14,
		len: 18,
		notes: Ke(Ue, 12),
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
		notes: Ke(We, 12),
		vel: .7
	},
	{
		inst: "strings",
		step: 10,
		len: 4,
		notes: Ke(Ge, 12),
		vel: .75
	},
	{
		inst: "strings",
		step: 14,
		len: 20,
		notes: [...Ke(Ue, 12), 24],
		vel: .85
	},
	{
		inst: "choir",
		step: 14,
		len: 20,
		notes: [...Ke(Ue, 24), 12],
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
], Je = {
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
		victory: qe
	}
}, k = 4 / 3, Ye = {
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
}, Xe = 4 / 3, Ze = [
	0,
	2 * Xe,
	4,
	4 + 2 * Xe,
	8,
	8 + 2 * Xe,
	12,
	12 + 2 * Xe
], Qe = {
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
					2 * Xe,
					8,
					8 + 2 * Xe
				],
				busy: Ze
			},
			drums: {
				main: [0, 8],
				busy: [2 * Xe + 4, 2 * Xe + 12]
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
}, $e = {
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
}, et = {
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
}, tt = {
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
}, nt = {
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
}, rt = {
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
}, it = {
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
}, at, ot = globalThis[at = /* @__PURE__ */ Symbol.for("procedural-music/bands")] ?? (globalThis[at] = {}), st = [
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
], ct = [
	"ambience",
	"drums",
	"backbeat",
	"hats",
	"accent"
], lt = (e) => typeof e == "string" ? [...e].flatMap((e, t) => e === "x" || e === "X" ? [t] : []) : e;
function ut(e) {
	let t = { ...e };
	return t.bass = (e.bass || []).map(([e, t]) => [e, lt(t)]), t.backing = {
		normal: lt(e.backing?.normal ?? [
			0,
			2,
			4,
			6,
			8,
			10,
			12,
			14
		]),
		busy: lt(e.backing?.busy ?? e.backing?.normal ?? [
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
		main: e.drums?.main === "muse" || e.drums?.main === "song" ? "muse" : lt(e.drums?.main ?? [0, 8]),
		busy: lt(e.drums?.busy ?? [])
	}, t.backbeat = lt(e.backbeat ?? [4, 12]), t;
}
function dt(e, t) {
	let n = (t) => {
		throw Error(`Band "${e}": ${t}`);
	}, r = [];
	for (let [e, i] of Object.entries(t.parts || {})) {
		Be[e] || n(`unknown part "${e}". Parts: ${Object.keys(Be).join(", ")}`);
		let t = typeof i == "string" ? { inst: i } : { ...i };
		t.part = e, t.style ??= Object.keys(Be[e])[0], Be[e][t.style] || n(`the ${e} can't play "${t.style}". Ways: ${Object.keys(Be[e]).join(", ")}`);
		for (let e of t.chants || []) Me[e] || n(`unknown chant "${e}". Chants: ${Object.keys(Me).join(", ")}`);
		if (e !== "tune") {
			let r = ct.includes(e) ? "percussion" : "melodic";
			Ne[r].includes(t.inst) || n(`the ${e} needs a ${r} instrument (${Ne[r].join(", ")}), not "${t.inst}"`);
		}
		r.push(t);
	}
	r.sort((e, t) => st.indexOf(e.part) - st.indexOf(t.part)), r.length || n("it needs at least one part");
	let i = {};
	for (let e of t.grooves?.length ? t.grooves : ["driving"]) typeof e == "string" ? (Ie[e] || n(`unknown groove "${e}". Grooves: ${Object.keys(Ie).join(", ")}`), i[e] = ut(Ie[e])) : e?.name ? i[e.name] = ut(e) : n("a custom groove needs a name");
	let a = { ...t.leads || { [r.find((e) => e.part !== "tune" && !ct.includes(e.part))?.inst || "lead"]: {} } };
	for (let [e, t] of Object.entries(a)) a[e] = typeof t == "string" ? { inst: t } : {
		inst: e,
		...t
	}, Ne.melodic.includes(a[e].inst) || n(`the "${e}" lead needs a melodic instrument, not "${a[e].inst}"`);
	let o = typeof t.chords == "string" ? Le[t.chords] : t.chords || Le.orchestral;
	o?.heroic && o?.neutral && o?.dread || n(`chords must be ${Object.keys(Le).join(" or ")}, or { heroic, neutral, dread } (bright optional)`);
	let s = typeof t.room == "number" ? t.room : Re[t.room ?? "hall"];
	s ?? n(`unknown room "${t.room}". Rooms: ${Object.keys(Re).join(", ")}, or a number`);
	let c = {
		id: e,
		name: t.name || e,
		description: t.description || "",
		grooves: Object.keys(i),
		leads: Object.keys(a),
		tricks: Object.fromEntries(ze.map((e) => [e, t.tricks?.[e] ?? !0])),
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
	return ot[e] = c, c;
}
dt("epic", Je), dt("sewer", Ye), dt("pirates", Qe), dt("inn", $e), dt("minstrel", et), dt("temple", tt), dt("fey", nt), dt("noir", rt), dt("ghosts", it);
function ft(e) {
	let t = ot[e];
	if (!t) throw Error(`Unknown band "${e}". Bands: ${Object.keys(ot).join(", ")}`);
	return t;
}
function pt(e, t = "epic", { groove: n, lead: r } = {}) {
	let i = ft(t), a = b(x((typeof e == "string" ? se(e) : e).seed + "|cover|" + t)), o = (e) => e.length === 1 || a() < .5 ? e[0] : e[1 + Math.floor(a() * (e.length - 1))], s = o(i.grooves), c = o(i.leads);
	return {
		groove: n ?? s,
		lead: r ?? c
	};
}
function mt(e, t, n, r, i = "epic", a) {
	let o = ft(i);
	return He(o, e, t, n, r, a || {
		groove: o.grooves[0],
		lead: o.leads[0]
	});
}
function ht(e, t, n = /* @__PURE__ */ new Set()) {
	let r = ft(e);
	return typeof r.stingers == "string" ? n.has(e) ? [] : (n.add(e), ht(r.stingers, t, n)) : r.stingers[t] || [];
}
var gt = (e, t, n = "epic") => ht(n, e).map((e) => ({
	inst: e.inst,
	step: e.step,
	len: e.len ?? 1,
	notes: (e.notes || []).map((e) => t.tonic + e),
	vel: e.vel ?? .8,
	opt: e.opt || {}
})), _t = (e, t = "epic") => Math.max(8, ...ht(t, e).map((e) => e.step + (e.len ?? 1))), vt = (e) => 440 * 2 ** ((e - 69) / 12);
function yt(e, t) {
	let n = new Float32Array(t.length + 1);
	return t.forEach((e, t) => n[t + 1] = e), e.createPeriodicWave(new Float32Array(t.length + 1), n);
}
var bt = [
	1,
	.75,
	.45,
	.4,
	0,
	.18,
	0,
	.22
], xt = {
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
}, St = {
	harp(e, t, n, r) {
		let i = this.ctx, a;
		for (let n of e) {
			let e = Math.min(3.2, Math.max(1.2, 2.6 - (n - 60) * .03)), o = i.createBiquadFilter();
			o.type = "lowpass", o.frequency.setValueAtTime((2200 + 3e3 * r) * this.tone, t), o.frequency.exponentialRampToValueAtTime(700, t + e * .5);
			let s = i.createGain();
			s.gain.setValueAtTime(0, t), s.gain.linearRampToValueAtTime(r * .5, t + .003), s.gain.exponentialRampToValueAtTime(.001, t + e), this.osc("triangle", vt(n), t, t + e).connect(o);
			let c = this.ctx.createGain();
			c.gain.value = .3, (a = this.osc("sine", vt(n) * 2, t, t + e)).connect(c).connect(o), o.connect(s), this.send(s, this.ch.harp, a);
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
			c.push(this.osc("sine", vt(n), t, o));
			let e = this.osc("triangle", vt(n), t, o), r = i.createGain();
			r.gain.value = .2, e.connect(r).connect(s), c.push(e);
		}
		for (let e of c.filter((e, t) => t % 2 == 0)) e.connect(s);
		let l = this.noiseSource(t, Math.min(n, .4)), u = i.createBiquadFilter();
		u.type = "bandpass", u.frequency.value = vt(e[0]) * 2, u.Q.value = 2;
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
			let e = vt(n), s = this.osc("sine", e, t, t + a), c = this.osc("sine", e * 3.5, t, t + a), l = i.createGain();
			l.gain.setValueAtTime(e * 2.2 * r, t), l.gain.exponentialRampToValueAtTime(e * .1, t + 1.4), c.connect(l).connect(s.frequency);
			let u = i.createGain();
			u.gain.setValueAtTime(0, t), u.gain.linearRampToValueAtTime(r * .4, t + .002), u.gain.exponentialRampToValueAtTime(.001, t + a), s.connect(u), this.send(u, this.ch.bells, o = s);
		}
		return o;
	},
	musicbox(e, t, n, r, { detune: i = 6 } = {}) {
		let a = this.ctx, o = 1.4;
		for (let n of e) {
			let e = vt(n + 12), s = this.osc("sine", e, t, t + o, (Math.random() - .5) * 2 * i), c = this.osc("sine", e * 4, t, t + o), l = a.createGain();
			l.gain.setValueAtTime(e * .8, t), l.gain.exponentialRampToValueAtTime(e * .02, t + .25), c.connect(l).connect(s.frequency);
			let u = a.createGain();
			u.gain.setValueAtTime(0, t), u.gain.linearRampToValueAtTime(r * .35, t + .002), u.gain.exponentialRampToValueAtTime(.001, t + o), s.connect(u), this.send(u, this.ch.musicbox, s);
		}
	},
	organ(e, t, n, r) {
		var i;
		let a = this.ctx;
		(i = this.waves).organ ?? (i.organ = yt(a, bt));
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
}, Ct = (e) => 440 * 2 ** ((e - 69) / 12);
function wt(e, t) {
	let n = e.createBuffer(1, Math.floor(e.sampleRate * t), e.sampleRate), r = n.getChannelData(0);
	for (let e = 0; e < r.length; e++) r[e] = Math.random() * 2 - 1;
	return n;
}
function Tt(e, t, n = 2.2) {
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
function Et(e, t) {
	let n = new Float32Array(t.length + 1);
	return t.forEach((e, t) => n[t + 1] = e), e.createPeriodicWave(new Float32Array(t.length + 1), n);
}
var Dt = Array.from({ length: 24 }, (e, t) => t < 6 ? [
	1,
	.95,
	.85,
	.7,
	.55,
	.42
][t] : .42 * (6 / (t + 1)) ** 1.6), Ot = Array.from({ length: 40 }, (e, t) => [
	1,
	.8,
	1.15,
	.6,
	1,
	.7,
	.9,
	.5
][t % 8] / (t + 1)), kt = Array.from({ length: 20 }, (e, t) => ((t + 1) % 2 ? 1 : .35) / (t + 1) ** .9);
function At(e, t = 48) {
	let n = 2048, r = Array.from({ length: n }, (e, t) => w((t + 1) % n / n) - w(t / n)), i = new Float32Array(t + 1), a = new Float32Array(t + 1);
	for (let e = 1; e <= t; e++) for (let t = 0; t < n; t++) {
		let o = 2 * Math.PI * e * t / n;
		i[e] += r[t] * Math.cos(o), a[e] += r[t] * Math.sin(o);
	}
	return e.createPeriodicWave(i, a);
}
var jt = [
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
function Mt(e, t, n, r, i, a) {
	let o = Math.max(t + .001, Math.min(t + n, i));
	return e.setValueAtTime(0, t), e.linearRampToValueAtTime(r, o), e.setValueAtTime(r, Math.max(o, i)), e.linearRampToValueAtTime(0, Math.max(o, i) + a), Math.max(o, i) + a;
}
var Nt = class {
	constructor(e, t, { space: n = 1 } = {}) {
		this.ctx = e, this.master = e.createGain();
		let r = e.createDynamicsCompressor();
		r.threshold.value = -14, r.knee.value = 10, r.ratio.value = 3, r.attack.value = .005, r.release.value = .2;
		let i = e.createDynamicsCompressor();
		i.threshold.value = -3, i.knee.value = 0, i.ratio.value = 20, i.attack.value = .001, i.release.value = .1, this.master.connect(r), r.connect(i), i.connect(t), this.compressor = r, this.limiter = i, this.expr = e.createGain(), this.expr.gain.value = .8, this.tone = 1, this.expr.connect(this.master), this.reverbBus = e.createGain(), this.reverb = e.createConvolver(), this.reverb.buffer = Tt(e, 2), this.roomOut = e.createGain(), this.reverbBus.connect(this.reverb), this.reverb.connect(this.roomOut).connect(this.expr), this.waves = {
			brass: Et(e, Dt),
			strings: Et(e, Ot),
			reed: Et(e, kt)
		}, this.noise = wt(e, 2);
		let a = (t, r, i) => {
			let a = e.createGain();
			a.gain.value = t;
			let o = e.createStereoPanner();
			o.pan.value = r;
			let s = e.createGain();
			return s.gain.value = i * n, a.connect(o), o.connect(this.expr), o.connect(s), s.connect(this.reverbBus), a;
		};
		this.ch = {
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
		for (let [e, [t, n, r]] of Object.entries(xt)) this.ch[e] = a(t, n, r);
	}
	play(e, t, n) {
		let r = e.len * n, i = this[e.inst];
		i && (e.notes.length ? i.call(this, e.notes, t, r, e.vel, e.opt) : i.call(this, t, e.vel, e.opt));
	}
	express(e, t, n = 0) {
		this.expr.gain.setTargetAtTime(.5 + .5 * t, e, .6), this.tone = 1 + .45 * Math.min(0, n);
	}
	setSpace(e, t) {
		let n = t < .5 ? .25 + 1.5 * t : 1, r = t > .5 ? (t - .5) * 2 : 0;
		r > 0 && !this.hall && (this.hall = this.ctx.createConvolver(), this.hall.buffer = Tt(this.ctx, 4.5, .9), this.hallOut = this.ctx.createGain(), this.hallOut.gain.value = 0, this.reverbBus.connect(this.hall), this.hall.connect(this.hallOut).connect(this.expr)), this.roomOut.gain.setTargetAtTime(n * (1 - .35 * r), e, .8), this.hallOut?.gain.setTargetAtTime(.9 * r, e, .8);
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
		for (let s of e) for (let e of n) o.push(this.osc(t, Ct(s), i, a, e + (Math.random() - .5) * r));
		return o;
	}
	strings(e, t, n, r, { style: i = "legato" } = {}) {
		let a = this.ctx, o = i === "spiccato", s = o ? t + Math.min(n, .09) : t + n, c = o ? .08 : .35, l = s + c, u = this.voices(e, this.waves.strings, o ? [-7, 7] : [-9, 8], 4, t, l), d = a.createBiquadFilter();
		d.type = "lowpass", d.frequency.value = (o ? 2e3 + 3e3 * r : 1100 + 2200 * r) * this.tone, d.Q.value = .6;
		let f = a.createGain();
		for (let e of u) e.connect(d);
		d.connect(f), Mt(f.gain, t, o ? .006 : Math.min(.3, n * .4), r * .33, s, c);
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
		let b = l.createGain(), x = y[i] || y.ah;
		[
			90,
			110,
			150
		].forEach((e, t) => {
			let n = l.createBiquadFilter();
			n.type = "bandpass", n.frequency.value = x[t] * d, n.Q.value = x[t] * d / e;
			let r = l.createGain();
			r.gain.value = [
				1,
				.8,
				.6 * this.tone
			][t], h.connect(n).connect(r).connect(b);
		}), Mt(b.gain, t, a ? n * .8 : .4, r * .9, f, p);
		let S = l.createBiquadFilter();
		S.type = "lowpass", S.frequency.value = 1200 + 2800 * this.tone, b.connect(S), this.send(S, this.ch.choir, g[0]);
	}
	shout(e, t, n, r, i = "oh", { onset: a = "h", to: o } = {}) {
		var s;
		let c = this.ctx, l = t + Math.max(n, .4), u = .18, d = l + .13 + u + .08, f = y[i] || y.oh, p = y[o ?? {
			eh: "ee",
			oh: "oo",
			ah: "uh"
		}[i]] || f, m = {
			y: y.ee,
			w: y.oo
		}[a], h = a === "h" ? .22 : a ? .05 : 0;
		(s = this.waves).glottal ?? (s.glottal = At(c));
		let g = c.createGain(), _ = [...e].sort((e, t) => e - t), v = _[0], b = _[Math.floor(_.length / 2)], x = _.at(-1), S;
		for (let e of jt) {
			let n = e.note({
				lo: v,
				mid: b,
				hi: x
			}), i = Math.max(c.currentTime, t - .025 + Math.random() ** 1.5 * .15), a = Math.max(i + .15, l - .07 + Math.random() * .2), o = e.throat * (.97 + Math.random() * .06), s = e.loud * (.85 + Math.random() * .3), _ = (Math.random() - .5) * 14, y = 40 + Math.random() * 60, C = S = this.osc(this.waves.glottal, Ct(n), i, d, _ - y);
			C.detune.setTargetAtTime(_, i, .02 + Math.random() * .03), C.detune.setTargetAtTime(_ - 30 - Math.random() * 40, Math.max(i + .1, a - .06), .06), this.vibrato(i, d, [C], 4.5 + Math.random() * 2, 6, .15);
			let w = c.createBufferSource();
			w.buffer = this.noise, w.loop = !0, w.start(i, Math.random() * 1.8), w.stop(d);
			let ee = c.createBiquadFilter();
			ee.type = "lowpass", ee.frequency.value = 35, w.connect(ee);
			let te = c.createGain();
			te.gain.value = 380 * e.rough, ee.connect(te).connect(C.detune);
			let T = c.createBiquadFilter();
			T.type = "lowpass", T.frequency.value = 2e3 + 800 * r, T.Q.value = .5;
			let E = c.createGain();
			C.connect(T).connect(E);
			let D = c.createBiquadFilter();
			D.type = "highpass", D.frequency.value = 1200;
			let ne = c.createGain();
			ne.gain.value = 0;
			let O = c.createGain();
			O.gain.value = .09 * r * e.breath, w.connect(D).connect(ne).connect(E), C.connect(O).connect(ne.gain);
			let re = c.createGain();
			re.gain.setValueAtTime(0, i), re.gain.linearRampToValueAtTime(r * h * e.breath + 1e-4, i + .025), re.gain.linearRampToValueAtTime(0, i + .1), D.connect(re).connect(E);
			let ie = i + Math.min(.06 + Math.random() * .06, (a - i) * .3), ae = c.createGain();
			[
				135,
				165,
				220
			].forEach((e, t) => {
				let n = c.createBiquadFilter();
				n.type = "bandpass", n.frequency.setValueAtTime((m ?? f)[t] * o, i), m && n.frequency.linearRampToValueAtTime(f[t] * o, ie), n.frequency.setValueAtTime(f[t] * o, Math.max(ie, i + (a - i) * (.4 + Math.random() * .2))), n.frequency.linearRampToValueAtTime(p[t] * o, a), n.Q.value = f[t] * o / e;
				let r = c.createGain();
				r.gain.value = [
					1.07,
					.73,
					.23 * this.tone
				][t], E.connect(n).connect(r).connect(ae);
			});
			let oe = c.createBiquadFilter();
			oe.type = "lowpass", oe.frequency.value = 380;
			let se = c.createGain();
			se.gain.value = e.chest, C.connect(oe).connect(se).connect(ae);
			let ce = c.createGain(), le = r * .9 * 1.15 * s, ue = Math.max(i + .12, a);
			ce.gain.setValueAtTime(0, i), ce.gain.linearRampToValueAtTime(le, i + .07), ce.gain.setTargetAtTime(le * .85, i + .1, .2), ce.gain.setTargetAtTime(0, ue, u / 3);
			let de = c.createGain();
			de.gain.value = .9;
			let fe = c.createGain();
			fe.gain.value = 2.2, ee.connect(fe).connect(de.gain);
			let pe = c.createStereoPanner();
			pe.pan.value = e.pan + (Math.random() - .5) * .1, ae.connect(ce).connect(de).connect(pe).connect(g);
		}
		let C = c.createBiquadFilter();
		C.type = "lowpass", C.frequency.value = 1200 + 2e3 * this.tone, g.connect(C);
		let w = c.createDelay(.2);
		w.delayTime.value = .08 + Math.random() * .04;
		let ee = c.createBiquadFilter();
		ee.type = "lowpass", ee.frequency.value = 1400;
		let te = c.createGain();
		te.gain.value = .15, C.connect(w).connect(ee).connect(te);
		let T = c.createGain();
		C.connect(T), te.connect(T), T.connect(this.ch.choir), S.onended = () => setTimeout(() => T.disconnect(), 300);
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
		d.connect(p), Mt(p.gain, t, i ? n * .8 : .025, r * .32, s, c), a && this.vibrato(t, l, u, 5.5, 12, .25), this.send(p, a ? this.ch.lead : this.ch.brass, u[0]);
	}
	lead(e, t, n, r, i) {
		this.brass(e, t, n, r, i, !0);
	}
	bass(e, t, n, r) {
		let i = this.ctx, a = t + n, o = a + .08, s = i.createBiquadFilter();
		s.type = "lowpass", s.Q.value = 3, s.frequency.setValueAtTime(400 + 1400 * r, t), s.frequency.setTargetAtTime(300 + 500 * r, t, .08);
		let c;
		for (let n of e) this.osc("sawtooth", Ct(n), t, o).connect(s), (c = this.osc("sine", Ct(n), t, o)).connect(s);
		let l = i.createGain();
		s.connect(l), Mt(l.gain, t, .005, r * .5, a, .08), this.send(l, this.ch.bass, c);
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
		c.connect(l).connect(u), Mt(u.gain, t, .03, r * .45, a, .08), n > .25 && this.vibrato(t, o, s, 5, 9, .15), this.send(u, this.ch.reed, s[0]);
	}
	tuba(e, t, n, r) {
		let i = this.ctx, a = t + n, o = a + .1, s = this.voices(e, this.waves.brass, [-4, 4], 0, t, o), c = i.createBiquadFilter();
		c.type = "lowpass", c.Q.value = 2, c.frequency.setValueAtTime(140, t), c.frequency.linearRampToValueAtTime((180 + 900 * r) * this.tone, t + .04), c.frequency.setTargetAtTime((150 + 450 * r) * this.tone, t + .04, .12);
		let l = i.createGain();
		for (let e of s) e.connect(c);
		c.connect(l), Mt(l.gain, t, .02, r * .6, a, .1), this.send(l, this.ch.tuba, s[0]);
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
Object.assign(Nt.prototype, St);
var Pt = (e, t, n) => Math.max(t, Math.min(n, e)), A = (e, t, n, r, i = 0, a = .5) => ({
	intensity: e,
	mood: t,
	tension: n,
	tempo: r,
	wonder: i,
	space: a
}), Ft = {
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
}, It = {
	intensity: .5,
	mood: 0,
	tension: .3,
	tempo: 140,
	wonder: 0,
	space: .5
}, Lt = {
	intensity: [0, 1],
	mood: [-1, 1],
	tension: [0, 1],
	tempo: [60, 200],
	wonder: [0, 1],
	space: [0, 1]
}, Rt = class {
	constructor(e = {}) {
		this._ctx = e.context || null, this._dest = e.output || null, this._volume = e.volume ?? .7, this.playing = !1, this.target = { ...It }, this.current = { ...It }, this.bar = 0, this.smoothing = .6, this.lookahead = 1;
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
		this._volume = e, this._inst && this.playing && this._inst.master.gain.setTargetAtTime(e * ot[this.band].level, this.context.currentTime, .05);
	}
	play(e = {}) {
		ft(e.band || "epic"), this.playing && this.stop({ fade: .3 });
		let t = this.context;
		t.state === "suspended" && t.resume().catch(() => {}), this._keepAwake(t), this.muse = String(e.muse ?? e.song ?? "battle"), this.band = e.band || "epic", this.material = se(this.muse);
		let { groove: n, lead: r } = pt(this.material, this.band, e);
		return this.groove = n, this.lead = r, this.onBar = e.onBar || null, this.set(e, { immediate: !0 }), this._inst = new Nt(t, this._dest || t.destination, { space: ot[this.band].space }), this._inst.master.gain.value = this._volume * ot[this.band].level, this.bar = 0, this._bars = [], this._pending = [], this._nextBar = t.currentTime + .1, this.playing = !0, this._timer = setInterval(() => this._tick(), 25), this._tick(), this;
	}
	set(e = {}, { immediate: t = !1 } = {}) {
		for (let n of Object.keys(Lt)) e[n] != null && (this.target[n] = Pt(Number(e[n]), ...Lt[n]), t && (this.current[n] = this.target[n]));
		return this;
	}
	stinger(e) {
		if (!this.playing || ![
			"hit",
			"danger",
			"victory"
		].includes(e)) return null;
		if (e === "victory") return this._pending.push(e), this._nextBar;
		let t = this.context.currentTime + .03;
		for (let n of this._bars) for (let r = 0; r < 4; r++) {
			let i = n.time + r * 4 * n.step;
			if (i >= t) return this._playEvents(gt(e, this._here(), this.band), i, n.step), i;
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
		for (let n of Object.keys(Lt)) e[n] += (this.target[n] - e[n]) * t;
		let n = 60 / (e.tempo * ot[this.band].tempo * (.96 + .08 * e.intensity)) / 4, r = this._nextBar, i = this.bar % 8;
		i !== 0 && this.phrase || (this.phrase = pe(this.material, Math.floor(this.bar / 8), e, ot[this.band])), this._inst.express(r, e.intensity, e.mood), this._inst.setSpace(r, Math.min(1, e.space + .2 * e.wonder));
		let a = this._pending.splice(0), o = a.includes("victory"), s = [];
		if (o) {
			this._playEvents(gt("victory", this._here(), this.band), r, n), this.playing = !1, clearInterval(this._timer);
			let e = this._inst;
			setTimeout(() => e?.dispose(), (r - this.context.currentTime + _t("victory", this.band) * n + 4) * 1e3);
		} else {
			let { chord: t, events: o } = mt(this.material, this.phrase, i, e, this.band, {
				groove: this.groove,
				lead: this.lead
			});
			this._playEvents(o, r, n), s = [...new Set(o.map((e) => e.inst))];
			for (let e of a) this._playEvents(gt(e, this._here(), this.band), r, n);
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
	_playEvents(e, t, n) {
		for (let r of e) this._inst.play(r, t + r.step * n, n);
	}
}, zt = () => Object.keys(Ft), Bt = (e) => e.charAt(0).toUpperCase() + e.slice(1), Vt = () => Object.fromEntries(Object.values(ot).map((e) => [e.id, {
	grooves: e.grooves,
	leads: e.leads
}])), Ht = (e, t) => pt(e, t);
function Ut(e, t) {
	let { groove: n, lead: r, ...i } = t;
	e.play({
		...i,
		...n ? { groove: n } : {},
		...r ? { lead: r } : {}
	});
}
// src/module/foundry/music/player.ts
var Wt = class {
	#e = null;
	#t = null;
	#n = null;
	#r;
	constructor(e) {
		this.#r = e;
	}
	apply(e) {
		this.#t = e, game?.audio.unlock.then(() => this.#i());
	}
	stinger(e) {
		this.#e?.playing && this.#e.stinger(e);
	}
	set volume(e) {
		this.#r = e, this.#e && (this.#e.volume = e);
	}
	#i() {
		let e = this.#t, t = this.#a();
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
		Ut(t, {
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
	#a() {
		let e = game?.audio.music;
		return e ? (this.#e ??= new Rt({
			context: e,
			output: e.gainNode,
			volume: this.#r
		}), this.#e) : null;
	}
}, j = {
	state: "state",
	saved: "saved",
	followCombat: "followCombat",
	volume: "volume",
	controlsExpanded: "controlsExpanded"
}, Gt = (t) => game?.settings.get(e, t);
function Kt(t) {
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
	}), n.register(e, j.followCombat, {
		scope: "world",
		config: !1,
		type: Boolean,
		default: !0,
		onChange: t.onSaved
	}), n.register(e, j.volume, {
		name: "Procedural Music Volume",
		hint: "How loud the procedural music is on this device, under the Playlists sidebar music volume.",
		scope: "client",
		config: !0,
		type: Number,
		range: {
			min: 0,
			max: 1,
			step: .05
		},
		default: .7,
		onChange: (e) => t.onVolume(Number(e))
	}), n.register(e, j.controlsExpanded, {
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0
	});
}
// src/module/foundry/music/controller.ts
var qt = `module.${e}`, Jt = () => ({
	bands: Vt(),
	presets: zt()
}), Yt = () => foundry.utils.randomID(), M = new class {
	player = new Wt(.7);
	#e = /* @__PURE__ */ new Set();
	#t = /* @__PURE__ */ new Set();
	register() {
		Kt({
			onState: (e) => this.#i(e),
			onVolume: (e) => this.player.volume = e,
			onSaved: () => this.#t.forEach((e) => e())
		});
	}
	start() {
		this.player.volume = Number(Gt(j.volume) ?? .7), game?.socket.on(qt, (e) => this.#a(e));
		let e = this.state();
		e.playing && this.player.apply(e);
	}
	state() {
		return a(Gt(j.state), i, Jt());
	}
	subscribe(e) {
		return this.#e.add(e), () => this.#e.delete(e);
	}
	subscribeSaved(e) {
		return this.#t.add(e), () => this.#t.delete(e);
	}
	async update(t) {
		this.#r();
		let n = this.state(), r = a(u(n, t), n, Jt());
		await game.settings.set(e, j.state, r);
	}
	async stinger(e) {
		if (this.#r(), e === "victory") {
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
		game.socket.emit(qt, t), this.player.stinger(e);
	}
	newMuse() {
		return l(Math.random);
	}
	museChoice(e, t) {
		return Ht(e, t);
	}
	followsCombat() {
		return Gt(j.followCombat) !== !1;
	}
	async setFollowsCombat(t) {
		this.#r(), await game.settings.set(e, j.followCombat, t);
	}
	saved() {
		return f(Gt(j.saved), Jt());
	}
	async saveSong(e) {
		let t = this.state(), n = this.saved(), r = p(t, Ht(t.muse, t.band), e, Yt());
		await this.#n({
			...n,
			songs: [...n.songs, r]
		});
	}
	async saveJam(e) {
		let t = this.saved(), n = m(this.state(), e, Yt());
		await this.#n({
			...t,
			jams: [...t.jams, n]
		});
	}
	async deleteSaved(e) {
		await this.#n(_(this.saved(), e));
	}
	async playSaved(e, t) {
		let { songs: n, jams: r } = this.saved(), i = n.find((t) => t.id === e);
		if (i) return this.update(h(i, Ft[i.preset]));
		let a = r.find((t) => t.id === e);
		if (!a) throw Error("That saved song or jam no longer exists.");
		let o = t?.trim() || game?.scenes.active?.name?.trim() || this.newMuse();
		return this.update(g(a, Ft[a.preset], o));
	}
	async #n(t) {
		this.#r(), await game.settings.set(e, j.saved, t);
	}
	#r() {
		if (!game?.user.isGM) throw Error("Only a GM can change the procedural music.");
	}
	#i(e) {
		let t = a(e, i, Jt());
		this.player.apply(t);
		for (let e of this.#e) e(t);
	}
	#a(e) {
		let t = e;
		t?.type === "stinger" && (t.name === "hit" || t.name === "danger") && this.player.stinger(t.name);
	}
}();
// src/module/functions/importer/references.ts
function Xt(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
Object.values([])[0];
// src/module/foundry/folders/queue.ts
var Zt = /* @__PURE__ */ new WeakMap();
async function Qt(e, t) {
	let n = (Zt.get(e) ?? Promise.resolve()).catch(() => void 0).then(async () => {
		let e = globalThis.navigator?.locks;
		return e ? await e.request("foundry:folder-tidy", t) : t();
	});
	Zt.set(e, n);
	try {
		return await n;
	} finally {
		Zt.get(e) === n && Zt.delete(e);
	}
}
// src/module/functions/settings-presets/values.ts
function $t(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function en(e, t) {
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => en(e, t[n]));
	if ($t(e) && $t(t)) {
		let n = Object.keys(e);
		return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && en(e[n], t[n]));
	}
	return e === t;
}
function tn(e, t) {
	if (!$t(t)) throw Error("A merged preset value must be an object of fields.");
	return $t(e) ? {
		...e,
		...t
	} : t;
}
function nn(e, t = /* @__PURE__ */ new Set()) {
	if (e === null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" && Number.isFinite(e)) return e;
	if (typeof e != "object" || !e) throw Error("Value cannot be represented completely in JSON");
	if (t.has(e)) throw Error("Value contains a circular reference");
	let n = new Set(t).add(e);
	if (Array.isArray(e)) return Array.from(e, (e) => nn(e, n));
	let r = Object.getPrototypeOf(e);
	if (r !== Object.prototype && r !== null) throw Error("Value is not a plain JSON object");
	if (Object.getOwnPropertySymbols(e).length) throw Error("Value contains properties JSON cannot preserve");
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, nn(t, n)]));
}
// src/module/functions/settings-presets/wfrp.ts
function rn(e, t) {
	return t === "wfrp4e" ? [...e].sort((e, t) => Number(an(e)) - Number(an(t))) : [...e];
}
function an({ namespace: e, key: t }) {
	return e === "wfrp4e" && t === "useGroupAdvantage";
}
function on({ namespace: e, key: t }) {
	return e === "wfrp4e" && ["homebrew", "customCursor"].includes(t) || e === "wfrp4e-rnhd" && ["showClock", "syncClock"].includes(t);
}
function sn({ namespace: e, key: t, value: n }) {
	return e !== "wfrp4e" || t !== "tableSettings" || !n || typeof n != "object" ? [] : [...new Set(Object.values(n).flatMap((e) => String(e).split(",").filter(Boolean)))];
}
// src/module/foundry/settings/preset-runtime/values.ts
function cn(e, t) {
	return t instanceof foundry.abstract.DataModel ? t = t.toObject() : e.type instanceof foundry.data.fields.DataField && (t = e.type.toObject(t)), nn(t);
}
function ln(e, t) {
	let n = e.type, r = nn(t);
	if (n instanceof foundry.data.fields.DataField) r = nn(n.clean(r)), n.validate(r, {
		fallback: !1,
		strict: !0
	});
	else if (typeof n == "function" && n.prototype instanceof foundry.abstract.DataModel) r = nn(n.fromSource(r, { strict: !0 }).toObject());
	else if (n === String && typeof r != "string" || n === Number && typeof r != "number" || n === Boolean && typeof r != "boolean" || n === Array && !Array.isArray(r) || n === Object && (typeof r != "object" || !r || Array.isArray(r))) throw Error("Preset value does not match this world's setting type.");
	if (!en(t, r)) throw Error("Preset value does not match this world's setting schema.");
}
// src/module/foundry/settings/preset-runtime/coordination.ts
function un() {
	let e = [...game?.modules.values() ?? []].filter((e) => e.active).map((e) => e.api?.settingsPresetCoordinator).filter((e) => e?.version === 1);
	if (e.length > 1) throw Error("Multiple settings coordinators are active; disable the duplicate before applying presets.");
	return e[0];
}
function dn(e, t) {
	return un()?.plan(e, t) ?? {
		entries: t,
		excluded: [],
		conflicts: []
	};
}
async function fn(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
	return await un()?.resolve(e, t) ?? !0;
}
// src/module/foundry/settings/preset-runtime/engine.ts
function pn(e) {
	return e === "core" || e === game?.system.id || game?.modules.get(e)?.active === !0;
}
function mn(e) {
	return e?.scope === "world" || e?.scope === "user";
}
function hn(e, t, n) {
	let r = game?.system.id === "wfrp4e";
	e.requiresReload ||= !!t.requiresReload || r && (on(n) || an(n)), e.automaticReload ||= r && an(n);
}
function gn(e) {
	let t = (game?.settings)?.storage?.get("world");
	if (typeof t?.getSetting != "function") throw Error("Foundry's world settings storage is unavailable.");
	return t.getSetting(e, null) ?? void 0;
}
function _n(e) {
	let t = e._source?.value ?? e.value ?? null;
	if (typeof t != "string") return t ?? null;
	try {
		return JSON.parse(t);
	} catch {
		return t;
	}
}
function vn(e, t, n = []) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to inspect settings presets.");
	let r = dn(e, t), i = {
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
		let t = `${e.namespace}.${e.key}`, n = game.settings.settings?.get(t), r = pn(e.namespace) ? n ? mn(n) ? void 0 : "Setting is no longer a world or user setting" : `${e.namespace} no longer registers this setting` : `${e.namespace} is not active in this world`;
		if (r || !n) i.skipped.push({
			id: t,
			reason: r ?? "Setting is unavailable"
		});
		else {
			try {
				ln(n, e.value);
			} catch (e) {
				i.skipped.push({
					id: t,
					reason: `Preset value no longer fits this setting: ${e instanceof Error ? e.message : String(e)}`
				});
				continue;
			}
			try {
				game.system.id === "wfrp4e" && i.missingTables.push(...sn(e).filter((e) => !(game?.collections?.get("RollTable"))?.get(e)));
				let r = cn(n, game.settings.get(e.namespace, e.key));
				if (en(r, e.value)) {
					i.unchanged.push(t);
					continue;
				}
				i.changes.push({
					...e,
					current: r,
					label: n.name ? game.i18n.localize(n.name) : t
				}), hn(i, n, e);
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
			let n = gn(t);
			if (!n) {
				i.unchanged.push(t);
				continue;
			}
			let r = game.settings.settings?.get(t), a = r?.scope === "world" && pn(e.namespace);
			i.removals.push({
				...e,
				registered: a,
				label: a && r.name ? game.i18n.localize(r.name) : t,
				current: a ? cn(r, game.settings.get(e.namespace, e.key)) : _n(n)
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
function yn(e) {
	return !!(e.failed.length || e.conflicts.length || e.missingTables.length);
}
var bn = !1;
async function xn(e, t, n = []) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to apply settings presets.");
	if (bn) throw Error("A settings preset is already being applied.");
	bn = !0;
	try {
		let r = vn(e, t, n), i = {
			...r,
			updated: [],
			removed: [],
			blocked: yn(r),
			requiresReload: !1,
			automaticReload: !1
		};
		if (i.blocked) return i;
		for (let n of rn(r.changes, game.system.id)) {
			let r = `${n.namespace}.${n.key}`;
			try {
				if (!game.user?.isGM || !pn(n.namespace)) throw Error("Preset permissions or availability changed.");
				let a = dn(e, t), o = a.entries.find((e) => e.namespace === n.namespace && e.key === n.key);
				if (a.conflicts.length || !o || !en(o.value, n.value)) throw Error("Preset choices changed; review the remaining settings again.");
				let s = game.settings.settings?.get(r);
				if (!mn(s)) throw Error("World or user setting is unavailable.");
				if (ln(s, n.value), await game.settings.set(n.namespace, n.key, structuredClone(n.value)), hn(i, s, n), !en(cn(s, game.settings.get(n.namespace, n.key)), n.value)) throw Error("Foundry did not retain the complete preset value.");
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
				let n = gn(t);
				if (n && await n.delete(), gn(t)) throw Error("Foundry kept the stored setting.");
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
		bn = !1;
	}
}
// src/module/foundry/settings/preset-runtime/export.ts
function Sn(e, t, n = !1) {
	if (!game?.user?.isGM) throw Error("Only a GM can export settings.");
	if (!pn(e)) throw Error("The selected system or module is not active.");
	if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error("Invalid settings namespace.");
	if (!t.length) throw Error("Select at least one setting to export.");
	let r = Object.fromEntries([...new Set(t)].map((t) => {
		let r = game?.settings.settings?.get(`${e}.${t}`);
		if (!r || r.scope !== "world" || !r.config && !n) throw Error(`${e}.${t} is not an available selected world setting.`);
		try {
			return [t, cn(r, game?.settings.get(e, t))];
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
function Cn(e, t) {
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
function wn(e, t = []) {
	return t.map((t) => ({
		namespace: e,
		key: t
	}));
}
// src/campaign/settings-presets.json
var Tn = {};
// src/module/functions/settings-presets/sources.ts
function En(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => {
		let n = e.slice(e.lastIndexOf("/") + 1);
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/.test(n)) throw Error(`Invalid settings preset namespace filename: ${e}`);
		if (!t || typeof t != "object" || Array.isArray(t)) throw Error(`Settings preset ${e} must be an object of setting values.`);
		let r = Object.fromEntries(Object.entries(t).map(([t, n]) => {
			if (!t.trim()) throw Error(`Settings preset ${e} contains an empty setting key.`);
			return [t, nn(n)];
		}));
		return [n.slice(0, -5), r];
	}));
}
// src/module/functions/settings-presets/metadata.ts
function Dn(e, t) {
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
var On = En(/* #__PURE__ */ Object.assign({})), kn = Cn(Object.values([])[0] ?? {}, On), An = Dn(Object.values([Tn])[0] ?? {}, [.../* @__PURE__ */ new Set([...Object.keys(On), ...Object.keys(kn)])]);
// src/module/foundry/settings/provider.ts
function jn(e, t, n) {
	if (!An[e]?.mergeKeys?.includes(t) || !game?.settings) return n;
	let r = game.settings.settings?.get(`${e}.${t}`);
	return !r || !pn(e) ? n : tn(cn(r, game.settings.get(e, t)), n);
}
function Mn() {
	return [.../* @__PURE__ */ new Set([...Object.keys(On), ...Object.keys(kn)])];
}
function Nn() {
	return Mn().map((e) => {
		let { mergeKeys: t, ...n } = An[e] ?? {};
		return {
			namespace: e,
			title: n.title ?? e,
			...n,
			entries: Object.entries(On[e] ?? {}).map(([t, n]) => ({
				namespace: e,
				key: t,
				value: jn(e, t, n)
			})),
			removals: wn(e, kn[e])
		};
	});
}
function Pn(e) {
	if (e !== void 0 && !Mn().includes(e)) throw Error(`No campaign settings source exists for ${e}.`);
	return Nn().filter((t) => e === void 0 || e === t.namespace);
}
function Fn(e) {
	return Pn(e).flatMap((e) => e.entries);
}
function In(e) {
	return Pn(e).flatMap((e) => e.removals ?? []);
}
var Ln = {
	version: 1,
	getPresets: () => Nn().filter((e) => pn(e.namespace)),
	inspect: (t) => vn(e, Fn(t), In(t)),
	apply: async (t) => xn(e, Fn(t), In(t)),
	resolve: async (t) => fn(e, Fn(t)),
	capture: Sn
};
Promise.resolve(), Ln.apply, Ln.inspect, Promise.resolve();
// src/module/foundry/api/create-package-api.ts
function Rn() {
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
function zn() {
	if (!game) throw Error("Foundry game global is unavailable during module API registration.");
	let t = game.modules.get(e);
	if (!t) throw Error(`Foundry module registry entry was not found for ${e}.`);
	t.api = Rn();
}
// src/module/foundry/compendiums/settings.ts
var Bn = "keepCompendiumsTidy";
function Vn() {
	if (!game?.user) throw Error("Foundry user is unavailable during Compendium tidy setting registration.");
	game.settings.register(e, Bn, {
		config: game.user.isGM === !0,
		default: !1,
		hint: "Restore this module's Compendium sidebar folders and pack locations when the active GM opens the world.",
		name: `Keep ${t} Compendiums Tidy?`,
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/compendiums/merge.ts
async function Hn(e, t, n, r) {
	for (let [, n] of r.entries()) if (n.folder?.id === e.id && (await n.setFolder(t), n.folder?.id !== t.id)) throw Error(`Could not move a pack out of ${e.name}.`);
	for (let r of n.filter((t) => t.folder?.id === e.id)) if (await r.update({ folder: t.id }), r.folder?.id !== t.id) throw Error(`Could not move folder ${r.name}.`);
	if (!await e.delete({
		deleteSubfolders: !1,
		deleteContents: !1
	})) throw Error(`Could not delete empty duplicate folder ${e.name}.`);
	n.splice(n.indexOf(e), 1);
}
async function Un(e, t, n, r) {
	for (let [e, i] of t.entries()) if (i.folder && n.has(i.folder.id) && !r.has(e) && (await i.setFolder(null), i.folder)) throw Error(`Could not move unrelated pack ${e} to the sidebar root.`);
	for (let t of e) if (t.folder && n.has(t.folder.id) && !n.has(t.id) && (await t.update({ folder: null }), t.folder)) throw Error(`Could not move unrelated folder ${t.name} to the sidebar root.`);
}
// src/module/functions/compendiums/folders.ts
function Wn(e, t) {
	return t.filter((t) => t.folder?.id === e.id);
}
function Gn(e, t) {
	let n = /* @__PURE__ */ new Set([e.id]);
	for (let r of Wn(e, t)) for (let e of Gn(r, t)) n.add(e);
	return n;
}
function Kn(e, t) {
	let n = new Set(e.packs.map((e) => `${t}.${e}`));
	for (let r of e.folders) for (let e of Kn(r, t)) n.add(e);
	return n;
}
function qn(e, t, n, r) {
	let i = Gn(e, t), a = !1;
	for (let [e, t] of n.entries()) t.folder && i.has(t.folder.id) && r.has(e) && (a = !0);
	return a;
}
function Jn(e) {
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
async function Yn(e, t) {
	await Qt(e, () => Xn(e, t));
}
async function Xn(t, n) {
	if (t.user.isGM !== !0 || t.user.isActiveGM !== !0) return;
	let r = t.modules.get(e);
	if (!r) throw Error(`Foundry module registry entry was not found for ${e}.`);
	let i = Array.from(r.packFolders ?? []);
	if (Jn(i), i.length === 0) return;
	for (let n of i) for (let r of Kn(n, e)) if (!t.packs.has(r)) throw Error(`Declared Compendium ${r} was not found.`);
	let a = Array.from(t.folders).filter((e) => e.type === "Compendium"), o = /* @__PURE__ */ new Set();
	async function s(r, i) {
		let c = Kn(r, e), l = a.filter((e) => e.name === r.name && !o.has(e.id) && (!i || !Gn(e, a).has(i.id))).sort((e, n) => Number(qn(n, a, t.packs, c)) - Number(qn(e, a, t.packs, c)) || e.id.localeCompare(n.id)), u = l.find((e) => (e.folder?.id ?? null) === (i?.id ?? null));
		if (!u) {
			if (u = l.find((e) => qn(e, a, t.packs, c) && (!i || !Gn(e, a).has(i.id))), u) {
				if (i && Gn(u, a).has(i.id)) throw Error(`Moving ${r.name} under ${i.name} would make a folder cycle.`);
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
		for (let e of l) if (e.id !== u.id && ((e.folder?.id ?? null) === (i?.id ?? null) || qn(e, a, t.packs, c))) {
			if (Gn(e, a).has(u.id)) throw Error(`Cannot merge ancestor folder ${e.name} into its descendant.`);
			await Hn(e, u, a, t.packs);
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
	let c = new Set(i.flatMap((t) => [...Kn(t, e)]));
	await Un(a, t.packs, o, c);
}
async function Zn() {
	game?.user.isGM && game.user.isActiveGM && game.settings.get("procedural-music", "keepCompendiumsTidy") === !0 && await Yn(game, (e) => CONFIG.Folder.documentClass.create(e));
}
// src/module/functions/imported-content/folders.ts
function Qn(e, t, n, r) {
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
function $n(e, t) {
	return typeof e == "string" && e.startsWith(`Compendium.${t}.`);
}
function er(e, t) {
	let n = e.flags ?? {};
	for (let [e, r] of Object.entries(n)) if (e !== t && r && typeof r == "object" && Object.hasOwn(r, "initialization-folder")) return e;
	let r = n["warhammer-lib"]?.source;
	return typeof r == "string" && r !== t ? r : void 0;
}
function tr(e, t) {
	let n = e._stats?.compendiumSource;
	if (n?.startsWith("Compendium.")) return $n(n, t);
	let r = e.flags?.core;
	return $n(r?.sourceId, t);
}
function nr(e, t) {
	return tr(e, t) && !er(e, t);
}
function rr(e, t) {
	return tr(e, t) && !!er(e, t);
}
// src/module/foundry/imported-content/settings.ts
var ir = "keepImportedContentTidy";
function ar(n) {
	game?.settings.register(e, ir, {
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
var or = "importedContentRoot", sr = 2, cr = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakSet();
function ur(e, n) {
	lr.has(e) || (lr.add(e), console.warn(`${t}: ${n}`), ui.notifications.warn(`${t}: ${n}`, { console: !1 }));
}
function dr(e) {
	return e?.ready === !0 && e.user.isGM === !0 && e.user.isActiveGM === !0 && e.settings.get("procedural-music", "keepImportedContentTidy") === !0;
}
function fr(t) {
	return t.flags?.[e]?.[or] === !0;
}
async function pr(e, t) {
	let n = t?.id ?? null;
	if ((e.folder?.id ?? null) === n) return;
	let r = cr.get(e) ?? 0;
	if (r >= sr) ur(e, `Stopped organizing ${e.name} because something keeps moving it back, probably another folder organizer. Reload to try again.`);
	else if (cr.set(e, r + 1), await e.update({ folder: n }), (e.folder?.id ?? null) !== n) throw Error(`Could not move ${e.name}.`);
}
async function mr(n, r) {
	let i = (n.collections.get(r)?.contents ?? []).filter((e) => !e.pack && !e.parent), a = new Map(i.map((e) => [e.id, e])), o = i.map((t) => ({
		id: t.id,
		folderId: t.folder?.id ?? null,
		imported: nr(t, e)
	}));
	for (let n of i) rr(n, "procedural-music") && ur(n, `Left ${n.name} in place because it still carries ${er(n, e)} content flags. Remove those flags from the ${t} pack copy.`);
	if (!o.some((e) => e.imported)) return;
	let s = [...n.folders].filter((e) => e.type === r), c = s.filter(fr), l = c.find((e) => !e.folder) ?? c[0];
	l?.folder && await pr(l, null);
	let u = CONST.FOLDER_MAX_DEPTH, d = Qn(s, o, l?.id, u);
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
		flags: { "procedural-music": { [or]: !0 } }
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
	for (let [e, t] of d.branches) await pr(e, await m(t));
	for (let { id: e, path: t } of d.documents) await pr(a.get(e), await m(t));
}
async function hr() {
	let e = game;
	e && dr(e) && await Qt(e, async () => {
		if (dr(e)) for (let t of CONST.FOLDER_DOCUMENT_TYPES) t !== "Compendium" && await mr(e, t);
	});
}
// src/module/hooks/imported-content.ts
var gr, _r = !1, vr = !1;
function yr() {
	dr(game) && (_r ? vr = !0 : (clearTimeout(gr), gr = setTimeout(() => void br(), 1e3)));
}
async function br() {
	_r = !0, vr = !1;
	try {
		await hr();
	} catch (e) {
		console.error(`${t}: Imported content cleanup failed.`, e), ui.notifications.error(`${t}: Imported content cleanup failed. See the console for details.`, {
			permanent: !0,
			console: !1
		});
	} finally {
		_r = !1, vr && yr();
	}
}
function xr(e) {
	!e.pack && !e.parent && nr(e, "procedural-music") && yr();
}
function Sr() {
	Hooks.once("setup", () => ar(yr)), Hooks.once("ready", yr), Hooks.on("userConnected", yr), Hooks.on("updateUser", yr);
	for (let e of CONST.FOLDER_DOCUMENT_TYPES) e !== "Compendium" && (Hooks.on(`create${e}`, xr), Hooks.on(`update${e}`, (e, t) => {
		Object.hasOwn(t, "folder") && xr(e);
	}));
	Hooks.on("updateFolder", (e, t) => {
		e.type !== "Compendium" && !e.pack && Object.hasOwn(t, "folder") && yr();
	}), Hooks.on("deleteFolder", (e) => {
		e.type !== "Compendium" && !e.pack && yr();
	}), Hooks.on("preImportAdventure", (e, t, n, r) => {
		if ($n(e.uuid, "procedural-music")) for (let t of CONST.FOLDER_DOCUMENT_TYPES) for (let i of [...n[t] ?? [], ...r[t] ?? []]) {
			let t = i._stats;
			i._stats = {
				...Xt(t) ? t : {},
				compendiumSource: e.uuid
			};
		}
	}), Hooks.on("importAdventure", yr);
}
// src/module/functions/music/fight.ts
var Cr = (e, t, n) => Math.max(t, Math.min(n, e)), wr = (e) => e.length ? e.reduce((e, t) => e + t, 0) / e.length : 1, Tr = (e) => e.defeated ? 0 : Cr(e.health ?? 1, 0, 1), Er = (e) => e.defeated || e.health === 0;
function Dr(e, t) {
	let n = e.filter((e) => e.side === "party"), r = e.filter((e) => e.side === "foe"), i = (e) => e.length ? e.filter(Er).length / e.length : 0;
	return {
		round: Math.max(1, t),
		partyCount: n.length,
		foeCount: r.length,
		partyHealth: wr(n.map(Tr)),
		foeHealth: wr(r.map(Tr)),
		partyDown: i(n),
		foesDown: i(r),
		partyCritical: n.filter((e) => Tr(e) <= .25).length
	};
}
function Or(e, t) {
	let n = 1 - t.partyHealth, r = Cr(e.intensity + Math.min(.15, .03 * (t.round - 1)) + .2 * n + .1 * (1 - t.foeHealth), 0, 1), i = Cr(e.tension + .4 * n + .3 * t.partyDown - .25 * t.foesDown, 0, 1);
	return {
		intensity: r,
		mood: Cr(e.mood + .6 * t.foesDown - .8 * t.partyDown - .3 * n, -1, 1),
		tension: i,
		tempo: Cr(Math.round(e.tempo + 12 * (r - e.intensity)), 60, 200),
		wonder: e.wonder,
		space: e.space
	};
}
function kr(e, t) {
	return t.partyCritical > e.partyCritical || t.partyDown > e.partyDown ? "danger" : t.foesDown > e.foesDown || t.foeHealth < e.foeHealth - .001 ? "hit" : null;
}
var Ar = (e) => e.foeCount > 0 && e.foesDown === 1;
function jr(e, t) {
	return Math.abs(e.intensity - t.intensity) > .01 || Math.abs(e.mood - t.mood) > .01 || Math.abs(e.tension - t.tension) > .01 || Math.abs(e.tempo - t.tempo) >= 1 || Math.abs(e.wonder - t.wonder) > .01 || Math.abs(e.space - t.space) > .01;
}
// src/module/foundry/combat/snapshot.ts
var Mr = (e, t) => {
	let n = Number(e), r = Number(t);
	return Number.isFinite(n) && Number.isFinite(r) && r > 0 ? Math.max(0, Math.min(1, n / r)) : null;
}, Nr = { wfrp4e: (e) => {
	let t = e?.status?.wounds;
	return t ? Mr(t.value, t.max) : null;
} }, Pr = 1, Fr = -1;
function Ir(e) {
	if (e.actor?.hasPlayerOwner) return "party";
	let t = e.token?.disposition;
	return t === Pr ? "party" : t === Fr ? "foe" : "neutral";
}
function Lr(e) {
	let t = Nr[game?.system.id ?? ""];
	return t && e ? t(e.system) : null;
}
function Rr(e) {
	return e.combatants.contents.map((e) => ({
		side: Ir(e),
		defeated: e.isDefeated,
		health: Lr(e.actor)
	}));
}
// src/module/hooks/combat-music.ts
var zr = /* @__PURE__ */ new Map(), Br, Vr = () => game?.user.isActiveGM === !0 && M.followsCombat(), Hr = (e) => Dr(Rr(e), e.round);
async function Ur(e) {
	if (!Vr()) return;
	let t = M.state(), n = Hr(e);
	zr.set(e.id, n);
	let r = Or(Ft[t.preset], n);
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
async function Wr() {
	let e = game?.combats.contents.find((e) => e.started), t = M.state();
	if (!Vr() || !e || !t.playing) return;
	let n = Hr(e), r = zr.get(e.id);
	zr.set(e.id, n);
	let i = r ? kr(r, n) : null;
	i && await M.stinger(i);
	let a = Or(Ft[t.preset], n);
	jr(a, t) && await M.update(a);
}
function Gr() {
	clearTimeout(Br), Br = setTimeout(() => void Wr().catch(qr), 250);
}
async function Kr(e) {
	let t = M.state();
	zr.delete(e.id), Vr() && t.playing && (clearTimeout(Br), t.source?.kind === "combat" && t.source.id === e.id ? Ar(Hr(e)) ? await M.stinger("victory") : await M.update({
		playing: !1,
		ending: "fade"
	}) : await M.update({ ...Ft[t.preset] }));
}
function qr(e) {
	console.error("Procedural Music: combat music failed.", e);
}
function Jr() {
	Hooks.on("combatStart", (e) => void Ur(e).catch(qr)), Hooks.on("deleteCombat", (e) => void Kr(e).catch(qr)), Hooks.on("updateCombat", Gr), Hooks.on("createCombatant", Gr), Hooks.on("updateCombatant", Gr), Hooks.on("deleteCombatant", Gr), Hooks.on("updateActor", Gr), Hooks.on("updateToken", Gr);
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Yr(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var N = {}, Xr = [], Zr = () => {}, Qr = () => !1, $r = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ei = (e) => e.startsWith("onUpdate:"), P = Object.assign, ti = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, ni = Object.prototype.hasOwnProperty, F = (e, t) => ni.call(e, t), I = Array.isArray, ri = (e) => li(e) === "[object Map]", ii = (e) => li(e) === "[object Set]", ai = (e) => li(e) === "[object Date]", L = (e) => typeof e == "function", R = (e) => typeof e == "string", oi = (e) => typeof e == "symbol", z = (e) => typeof e == "object" && !!e, si = (e) => (z(e) || L(e)) && L(e.then) && L(e.catch), ci = Object.prototype.toString, li = (e) => ci.call(e), di = (e) => li(e).slice(8, -1), fi = (e) => li(e) === "[object Object]", pi = (e) => R(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, mi = /* @__PURE__ */ Yr(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), hi = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, gi = /-\w/g, _i = /* @__PURE__ */ hi((e) => e.replace(gi, (e) => e.slice(1).toUpperCase())), vi = /\B([A-Z])/g, yi = /* @__PURE__ */ hi((e) => e.replace(vi, "-$1").toLowerCase()), bi = /* @__PURE__ */ hi((e) => e.charAt(0).toUpperCase() + e.slice(1)), xi = /* @__PURE__ */ hi((e) => e ? `on${bi(e)}` : ""), Si = (e, t) => !Object.is(e, t), Ci = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, wi = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Ti = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, Ei, Di = () => Ei ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Oi(e) {
	if (I(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = R(r) ? Mi(r) : Oi(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (R(e) || z(e)) return e;
}
var ki = /;(?![^(]*\))/g, Ai = /:([^]+)/, ji = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Mi(e) {
	let t = {};
	return e.replace(ji, (e) => e.startsWith("/*") ? "" : e).split(ki).forEach((e) => {
		if (e) {
			let n = e.split(Ai);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Ni(e) {
	let t = "";
	if (R(e)) t = e;
	else if (I(e)) for (let n = 0; n < e.length; n++) {
		let r = Ni(e[n]);
		r && (t += r + " ");
	}
	else if (z(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Pi = /* @__PURE__ */ Yr("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Fi(e) {
	return !!e || e === "";
}
function Ii(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Bi(e[i], t[i], n);
	return r;
}
function Li(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Bi(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Ri(e, t, n) {
	let r = ri(e), i = ri(t);
	if (r || i || (r = ii(e), i = ii(t), r || i)) return r && i ? Li(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !Bi(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function zi(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Bi(e, t, n) {
	if (e === t) return !0;
	let r = ai(e), i = ai(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = oi(e), i = oi(t), r || i ? e === t : (r = I(e), i = I(t), r || i ? r && i ? zi(e, t, n, Ii) : !1 : (r = z(e), i = z(t), r || i ? !r || !i ? !1 : zi(e, t, n, Ri) : String(e) === String(t))));
}
var Vi = (e) => !!(e && e.__v_isRef === !0), Hi = (e) => R(e) ? e : e == null ? "" : I(e) || z(e) && (e.toString === ci || !L(e.toString)) ? Vi(e) ? Hi(e.value) : JSON.stringify(e, Ui, 2) : String(e), Ui = (e, t) => Vi(t) ? Ui(e, t.value) : ri(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Wi(t, r) + " =>"] = n, e), {}) } : ii(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Wi(e)) } : oi(t) ? Wi(t) : z(t) && !I(t) && !fi(t) ? String(t) : t, Wi = (e, t = "") => oi(e) ? `Symbol(${e.description ?? t})` : e, B, Gi = class {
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
function Ki() {
	return B;
}
var V, qi = /* @__PURE__ */ new WeakSet(), Ji = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, B && (B.active ? B.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, qi.has(this) && (qi.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Qi(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, da(this), ta(this);
		let e = V, t = sa;
		V = this, sa = !0;
		try {
			return this.fn();
		} finally {
			na(this), V = e, sa = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) aa(e);
			this.deps = this.depsTail = void 0, da(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? qi.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ra(this) && this.run();
	}
	get dirty() {
		return ra(this);
	}
}, Yi = 0, Xi, Zi;
function Qi(e, t = !1) {
	e.flags |= 8, t ? (e.next = Zi, Zi = e) : (e.next = Xi, Xi = e);
}
function $i() {
	Yi++;
}
function ea() {
	if (--Yi > 0) return;
	if (Zi) {
		let e = Zi;
		for (Zi = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Xi;) {
		let t = Xi;
		for (Xi = void 0; t;) {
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
function ta(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function na(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), aa(r), oa(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ra(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ia(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ia(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === fa) || (e.globalVersion = fa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ra(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = V, r = sa;
	V = e, sa = !0;
	try {
		ta(e);
		let n = e.fn(e._value);
		(t.version === 0 || Si(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		V = n, sa = r, na(e), e.flags &= -3;
	}
}
function aa(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) aa(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function oa(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var sa = !0, ca = [];
function la() {
	ca.push(sa), sa = !1;
}
function ua() {
	let e = ca.pop();
	sa = e === void 0 || e;
}
function da(e) {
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
var fa = 0, pa = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, ma = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!V || !sa || V === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== V) t = this.activeLink = new pa(V, this), V.deps ? (t.prevDep = V.depsTail, V.depsTail.nextDep = t, V.depsTail = t) : V.deps = V.depsTail = t, ha(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = V.depsTail, t.nextDep = void 0, V.depsTail.nextDep = t, V.depsTail = t, V.deps === t && (V.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, fa++, this.notify(e);
	}
	notify(e) {
		$i();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			ea();
		}
	}
};
function ha(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) ha(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var ga = /* @__PURE__ */ new WeakMap(), _a = /* @__PURE__ */ Symbol(""), va = /* @__PURE__ */ Symbol(""), ya = /* @__PURE__ */ Symbol("");
function H(e, t, n) {
	if (sa && V) {
		let t = ga.get(e);
		t || ga.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new ma()), r.map = t, r.key = n), r.track();
	}
}
function ba(e, t, n, r, i, a) {
	let o = ga.get(e);
	if (!o) {
		fa++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if ($i(), t === "clear") o.forEach(s);
	else {
		let i = I(e), a = i && pi(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ya || !oi(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ya)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(_a)), ri(e) && s(o.get(va)));
				break;
			case "delete":
				i || (s(o.get(_a)), ri(e) && s(o.get(va)));
				break;
			case "set": ri(e) && s(o.get(_a));
		}
	}
	ea();
}
function xa(e) {
	let t = /* @__PURE__ */ U(e);
	return t === e || (H(t, "iterate", ya), /* @__PURE__ */ so(e)) ? t : /* @__PURE__ */ oo(e) ? /* @__PURE__ */ ao(e) ? t.map((e) => fo(uo(e))) : t.map(fo) : t.map(uo);
}
function Sa(e) {
	return H(e = /* @__PURE__ */ U(e), "iterate", ya), e;
}
function Ca(e, t) {
	return /* @__PURE__ */ oo(e) ? fo(/* @__PURE__ */ ao(e) ? uo(t) : t) : uo(t);
}
var wa = {
	__proto__: null,
	[Symbol.iterator]() {
		return Ta(this, Symbol.iterator, (e) => Ca(this, e));
	},
	concat(...e) {
		return xa(this).concat(...e.map((e) => I(e) ? xa(e) : e));
	},
	entries() {
		return Ta(this, "entries", (e) => (e[1] = Ca(this, e[1]), e));
	},
	every(e, t) {
		return Oa(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Oa(this, "filter", e, t, (e) => e.map((e) => Ca(this, e)), arguments);
	},
	find(e, t) {
		return Oa(this, "find", e, t, (e) => Ca(this, e), arguments);
	},
	findIndex(e, t) {
		return Oa(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Oa(this, "findLast", e, t, (e) => Ca(this, e), arguments);
	},
	findLastIndex(e, t) {
		return Oa(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return Oa(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Aa(this, "includes", e);
	},
	indexOf(...e) {
		return Aa(this, "indexOf", e);
	},
	join(e) {
		return xa(this).join(e);
	},
	lastIndexOf(...e) {
		return Aa(this, "lastIndexOf", e);
	},
	map(e, t) {
		return Oa(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ja(this, "pop");
	},
	push(...e) {
		return ja(this, "push", e);
	},
	reduce(e, ...t) {
		return ka(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ka(this, "reduceRight", e, t);
	},
	shift() {
		return ja(this, "shift");
	},
	some(e, t) {
		return Oa(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ja(this, "splice", e);
	},
	toReversed() {
		return xa(this).toReversed();
	},
	toSorted(e) {
		return xa(this).toSorted(e);
	},
	toSpliced(...e) {
		return xa(this).toSpliced(...e);
	},
	unshift(...e) {
		return ja(this, "unshift", e);
	},
	values() {
		return Ta(this, "values", (e) => Ca(this, e));
	}
};
function Ta(e, t, n) {
	let r = Sa(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ so(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Ea(a.next(), n), i !== Da[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => Ea(a._next(), n);
	}
	return a;
}
function Ea(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Da = Array.prototype;
function Oa(e, t, n, r, i, a) {
	let o = Sa(e), s = o !== e && !/* @__PURE__ */ so(e), c = o[t];
	if (c !== Da[t]) {
		let t = c.apply(e, a);
		return s ? uo(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Ca(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ka(e, t, n, r) {
	let i = Sa(e), a = i !== e && !/* @__PURE__ */ so(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Ca(e, t)), n.call(this, t, Ca(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Ca(e, c) : c;
}
function Aa(e, t, n) {
	let r = /* @__PURE__ */ U(e);
	H(r, "iterate", ya);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ co(n[0]) ? (n[0] = /* @__PURE__ */ U(n[0]), r[t](...n)) : i;
}
function ja(e, t, n = []) {
	la(), $i();
	let r = (/* @__PURE__ */ U(e))[t].apply(e, n);
	return ea(), ua(), r;
}
var Ma = /* @__PURE__ */ Yr("__proto__,__v_isRef,__isVue"), Na = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(oi));
function Pa(e) {
	oi(e) || (e = String(e));
	let t = /* @__PURE__ */ U(this);
	return H(t, "has", e), t.hasOwnProperty(e);
}
var Fa = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? $a : Qa : i ? Za : Xa).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = I(e);
		if (!r) {
			let e;
			if (a && (e = wa[t])) return e;
			if (t === "hasOwnProperty") return Pa;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ W(e) ? e : n);
		if ((oi(t) ? Na.has(t) : Ma(t)) || (r || H(e, "get", t), i)) return o;
		if (/* @__PURE__ */ W(o)) {
			let e = a && pi(t) ? o : o.value;
			return r && z(e) ? /* @__PURE__ */ ro(e) : e;
		}
		return z(o) ? r ? /* @__PURE__ */ ro(o) : /* @__PURE__ */ to(o) : o;
	}
}, Ia = class extends Fa {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = I(e) && pi(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ oo(i);
			if (!/* @__PURE__ */ so(n) && !/* @__PURE__ */ oo(n) && (i = /* @__PURE__ */ U(i), n = /* @__PURE__ */ U(n)), !a && /* @__PURE__ */ W(i) && !/* @__PURE__ */ W(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : F(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ W(e) ? e : r);
		return e === /* @__PURE__ */ U(r) && s && (o ? Si(n, i) && ba(e, "set", t, n, i) : ba(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = F(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ba(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return oi(t) && Na.has(t) || H(e, "has", t), n;
	}
	ownKeys(e) {
		return H(e, "iterate", I(e) ? "length" : _a), Reflect.ownKeys(e);
	}
}, La = class extends Fa {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Ra = /* @__PURE__ */ new Ia(), za = /* @__PURE__ */ new La(), Ba = /* @__PURE__ */ new Ia(!0), Va = (e) => e, Ha = (e) => Reflect.getPrototypeOf(e);
function Ua(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ U(i), o = ri(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Va : t ? fo : uo;
		return !t && H(a, "iterate", c ? va : _a), P(Object.create(l), { next() {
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
function Wa(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Ga(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ U(r), a = /* @__PURE__ */ U(n);
			e || (Si(n, a) && H(i, "get", n), H(i, "get", a));
			let { has: o } = Ha(i), s = t ? Va : e ? fo : uo;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && H(/* @__PURE__ */ U(t), "iterate", _a), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ U(n), i = /* @__PURE__ */ U(t);
			return e || (Si(t, i) && H(r, "has", t), H(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ U(a), s = t ? Va : e ? fo : uo;
			return !e && H(o, "iterate", _a), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return P(n, e ? {
		add: Wa("add"),
		set: Wa("set"),
		delete: Wa("delete"),
		clear: Wa("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ U(this), r = Ha(n), i = /* @__PURE__ */ U(e), a = !t && !/* @__PURE__ */ so(e) && !/* @__PURE__ */ oo(e) ? i : e;
			return r.has.call(n, a) || Si(e, a) && r.has.call(n, e) || Si(i, a) && r.has.call(n, i) || (n.add(a), ba(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ so(n) || /* @__PURE__ */ oo(n) || (n = /* @__PURE__ */ U(n));
			let r = /* @__PURE__ */ U(this), { has: i, get: a } = Ha(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ U(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Si(n, s) && ba(r, "set", e, n, s) : ba(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ U(this), { has: n, get: r } = Ha(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ U(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ba(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ U(this), t = e.size !== 0, n = e.clear();
			return t && ba(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Ua(r, e, t);
	}), n;
}
function Ka(e, t) {
	let n = Ga(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(F(n, i) && i in r ? n : r, i, a);
}
var qa = { get: /* @__PURE__ */ Ka(!1, !1) }, Ja = { get: /* @__PURE__ */ Ka(!1, !0) }, Ya = { get: /* @__PURE__ */ Ka(!0, !1) }, Xa = /* @__PURE__ */ new WeakMap(), Za = /* @__PURE__ */ new WeakMap(), Qa = /* @__PURE__ */ new WeakMap(), $a = /* @__PURE__ */ new WeakMap();
function eo(e) {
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
function to(e) {
	return /* @__PURE__ */ oo(e) ? e : io(e, !1, Ra, qa, Xa);
}
// @__NO_SIDE_EFFECTS__
function no(e) {
	return io(e, !1, Ba, Ja, Za);
}
// @__NO_SIDE_EFFECTS__
function ro(e) {
	return io(e, !0, za, Ya, Qa);
}
function io(e, t, n, r, i) {
	if (!z(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = eo(di(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function ao(e) {
	return /* @__PURE__ */ oo(e) ? /* @__PURE__ */ ao(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function oo(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function so(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function co(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function U(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ U(t) : e;
}
function lo(e) {
	return !F(e, "__v_skip") && Object.isExtensible(e) && wi(e, "__v_skip", !0), e;
}
var uo = (e) => z(e) ? /* @__PURE__ */ to(e) : e, fo = (e) => z(e) ? /* @__PURE__ */ ro(e) : e;
// @__NO_SIDE_EFFECTS__
function W(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function po(e) {
	return mo(e, !1);
}
function mo(e, t) {
	return /* @__PURE__ */ W(e) ? e : new ho(e, t);
}
var ho = class {
	constructor(e, t) {
		this.dep = new ma(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ U(e), this._value = t ? e : uo(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ so(e) || /* @__PURE__ */ oo(e);
		e = n ? e : /* @__PURE__ */ U(e), Si(e, t) && (this._rawValue = e, this._value = n ? e : uo(e), this.dep.trigger());
	}
};
function go(e) {
	return /* @__PURE__ */ W(e) ? e.value : e;
}
var _o = {
	get: (e, t, n) => t === "__v_raw" ? e : go(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ W(i) && !/* @__PURE__ */ W(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function vo(e) {
	return /* @__PURE__ */ ao(e) ? e : new Proxy(e, _o);
}
var yo = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new ma(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = fa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && V !== this) return Qi(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ia(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function bo(e, t, n = !1) {
	let r, i;
	return L(e) ? r = e : (r = e.get, i = e.set), new yo(r, i, n);
}
var xo = {}, So = /* @__PURE__ */ new WeakMap(), Co = void 0;
function wo(e, t = !1, n = Co) {
	if (n) {
		let t = So.get(n);
		t || So.set(n, t = []), t.push(e);
	}
}
function To(e, t, n = N) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ so(e) || i === !1 || i === 0 ? Eo(e, 1) : Eo(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ W(e) ? (d = () => e.value, m = /* @__PURE__ */ so(e)) : /* @__PURE__ */ ao(e) ? (d = () => l(e), m = !0) : I(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ ao(e) || /* @__PURE__ */ so(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ W(e)) return e.value;
		if (/* @__PURE__ */ ao(e)) return l(e);
		if (L(e)) return c ? c(e, 2) : e();
	})) : d = L(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			la();
			try {
				f();
			} finally {
				ua();
			}
		}
		let t = Co;
		Co = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			Co = t;
		}
	} : Zr, t && i) {
		let e = d, t = i === !0 ? Infinity : i;
		d = () => Eo(e(), t);
	}
	let g = Ki(), _ = () => {
		u.stop(), g && g.active && ti(g.effects, u);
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
	let v = h ? Array(e.length).fill(xo) : xo, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Si(e, v[t])) : Si(n, v))) {
					let e = Co;
					la();
					try {
						f && f(), Co = u;
						let e = [
							n,
							v === xo ? void 0 : h && v[0] === xo ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Co = e, ua();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new Ji(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => wo(e, !1, u), f = u.onStop = () => {
		let e = So.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			So.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Eo(e, t = Infinity, n) {
	if (t <= 0 || !z(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ W(e)) Eo(e.value, t, n);
	else if (I(e)) for (let r = 0; r < e.length; r++) Eo(e[r], t, n);
	else if (ii(e) || ri(e)) e.forEach((e) => {
		Eo(e, t, n);
	});
	else if (fi(e)) {
		for (let r in e) Eo(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Eo(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Do(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ko(e, t, n);
	}
}
function Oo(e, t, n, r) {
	if (L(e)) {
		let i = Do(e, t, n, r);
		return i && si(i) && i.catch((e) => {
			ko(e, t, n, void 0, !0);
		}), i;
	}
	if (I(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Oo(e[a], t, n, r));
		return i;
	}
}
function ko(e, t, n, r = !0, i = !1) {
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
			la(), Do(o, null, 10, [
				e,
				a,
				s
			]), ua();
			return;
		}
	}
	Ao(e, n, a, r, s);
}
function Ao(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var G = [], jo = -1, Mo = [], No = null, Po = 0, Fo = /* @__PURE__ */ Promise.resolve(), Io = null;
function Lo(e) {
	let t = Io || Fo;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ro(e) {
	let t = jo + 1, n = G.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = G[r], a = Ko(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function zo(e) {
	if (!(e.flags & 1)) {
		let t = Ko(e), n = G[G.length - 1];
		!n || !(e.flags & 2) && t >= Ko(n) ? G.push(e) : G.splice(Ro(t), 0, e), e.flags |= 1, Bo();
	}
}
function Bo() {
	Io ||= Fo.then(qo);
}
function Vo(e) {
	if (!I(e)) No && e.id === -1 ? No.splice(Po + 1, 0, e) : e.flags & 1 || (Mo.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Mo.push(e[t]);
	Bo();
}
function Ho(e, t, n, r = jo + 1) {
	for (; r < G.length; r++) {
		let n = G[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			G.splice(r, 1), r = e ? r - 1 : jo, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Uo(e, t, n = 0) {
	if (Mo.length) {
		let e = Mo, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Mo.length; i++) {
				let a = Mo[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Mo[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Ko(e) - Ko(t));
		if (Mo.length = r, No) {
			for (let e = 0; e < i.length; e++) No.push(i[e]);
			return;
		}
		for (No = i, Po = 0; Po < No.length; Po++) {
			let e = No[Po];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		No = null, Po = 0;
	}
}
var Wo = !1;
function Go(e, t) {
	if (Wo) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Mo);
	e(), Wo = !0;
	try {
		Ho(void 0, t), Uo(void 0, n, t);
	} finally {
		Wo = !1;
	}
}
var Ko = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function qo(e) {
	try {
		for (jo = 0; jo < G.length; jo++) {
			let e = G[jo];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Do(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; jo < G.length; jo++) {
			let e = G[jo];
			e && (e.flags &= -2);
		}
		jo = -1, G.length = 0, Uo(e), Io = null, (G.length || Mo.length) && qo(e);
	}
}
var Jo = null, Yo = null;
function Xo(e) {
	let t = Jo;
	return Jo = e, Yo = e && e.type.__scopeId || null, t;
}
function Zo(e, t = Jo, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && sl(-1);
		let i = Xo(t), a = rl.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = rl.length; e > a; e--) al();
			Xo(i), r._d && sl(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Qo(e, t) {
	if (Jo === null) return e;
	let n = Hl(Jo), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = N] = t[e];
		i && (L(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && Eo(a), r.push({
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
function $o(e, t, n, r) {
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
		l && (la(), Oo(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), ua());
	}
}
function es(e, t) {
	if ($) {
		let n = $.provides, r = $.parent && $.parent.provides;
		r === n && (n = $.provides = Object.create(r)), n[e] = t;
	}
}
function ts(e, t, n = !1) {
	let r = Ol();
	if (r || lc) {
		let i = lc ? lc._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && L(t) ? t.call(r && r.proxy) : t;
	}
}
var ns = /* @__PURE__ */ Symbol.for("v-scx"), rs = () => ts(ns);
function is(e, t, n) {
	return as(e, t, n);
}
function as(e, t, n = N) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = P({}, n), c = t && r || !t && a !== "post", l;
	if (Pl) {
		if (a === "sync") {
			let e = rs();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = Zr, e.resume = Zr, e.pause = Zr, e;
		}
	}
	let u = $;
	s.call = (e, t, n) => Oo(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, q(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : zo(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = To(e, t, s);
	return Pl && (l ? l.push(f) : c && f()), f;
}
function os(e, t, n) {
	let r = this.proxy, i = R(e) ? e.includes(".") ? ss(r, e) : () => r[e] : e.bind(r, r), a;
	L(t) ? a = t : (a = t.handler, n = t);
	let o = jl(this), s = as(i, a.bind(r), n);
	return o(), s;
}
function ss(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var cs = /* @__PURE__ */ Symbol("_vte"), ls = (e) => e.__isTeleport, us = /* @__PURE__ */ Symbol("_leaveCb");
function ds(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== tl) {
			t = n;
			break;
		}
	}
	return t;
}
function fs(e) {
	if (!Ss(e)) return ls(e.type) && e.children ? ds(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && L(n.default)) return n.default();
	}
}
function ps(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		ps(ls(n.type) && fs(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && ps(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === J && I(e.children)) {
		let n = gc(e.children, !1);
		n && ps(n, t);
	}
}
function ms(e) {
	if (e.component) return ms(e.component.subTree);
	if (e.type === J) {
		let t = I(e.children) && gc(e.children, !1);
		return t ? ms(t) : void 0;
	}
	if (e.type !== tl) return e;
}
// @__NO_SIDE_EFFECTS__
function hs(e, t) {
	return L(e) ? /* @__PURE__ */ P({ name: e.name }, t, { setup: e }) : e;
}
function gs(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function _s(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var vs = /* @__PURE__ */ new WeakMap();
function ys(e, t, n, r, i = !1) {
	if (I(e)) {
		e.forEach((e, a) => ys(e, t && (I(t) ? t[a] : t), n, r, i));
		return;
	}
	if (xs(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && ys(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Hl(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === N ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ U(d), p = d === N ? Qr : (e) => !_s(u, e) && F(f, e), m = (e, t) => !(t && _s(u, t));
	if (l != null && l !== c) {
		if (bs(t), R(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ W(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (L(c)) Do(c, s, 12, [o, u]);
	else {
		let t = R(c), r = /* @__PURE__ */ W(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) I(n) && ti(n, a);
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
					s(), vs.delete(e);
				};
				t.id = -1, vs.set(e, t), q(t, n);
			} else bs(e), s();
		}
	}
}
function bs(e) {
	let t = vs.get(e);
	t && (t.flags |= 8, vs.delete(e));
}
Di().requestIdleCallback, Di().cancelIdleCallback;
var xs = (e) => !!e.type.__asyncLoader, Ss = (e) => e.type.__isKeepAlive;
function Cs(e, t) {
	Ts(e, "a", t);
}
function ws(e, t) {
	Ts(e, "da", t);
}
function Ts(e, t, n = $) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Ds(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Ss(e.parent.vnode) && Es(r, t, n, e), e = e.parent;
	}
}
function Es(e, t, n, r) {
	let i = Ds(t, e, r, !0), a = Ds("um", () => ti(r[t], i), n);
	a.flags = 16;
}
function Ds(e, t, n = $, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			la();
			let i = jl(n), a = Oo(t, n, e, r);
			return i(), ua(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Os = (e) => (t, n = $) => {
	Pl && e !== "sp" || Ds(e, (...e) => t(...e), n);
}, ks = Os("bm"), As = Os("m"), js = Os("bu"), Ms = Os("u"), Ns = Os("bum"), Ps = Os("um"), Fs = Os("sp"), Is = Os("rtg"), Ls = Os("rtc");
function Rs(e, t = $) {
	Ds("ec", e, t);
}
var zs = /* @__PURE__ */ Symbol.for("v-ndc");
function Bs(e, t, n, r) {
	let i, a = n && n[r], o = I(e);
	if (o || R(e)) {
		let n = o && /* @__PURE__ */ ao(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ so(e), s = /* @__PURE__ */ oo(e), e = Sa(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? fo(uo(e[n])) : uo(e[n]) : e[n], n, void 0, a && a[n]);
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
var Vs = (e) => e ? Nl(e) ? Hl(e) : Vs(e.parent) : null, Hs = /* @__PURE__ */ P(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Vs(e.parent),
	$root: (e) => Vs(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Zs(e),
	$forceUpdate: (e) => e.f ||= () => {
		zo(e.update);
	},
	$nextTick: (e) => e.n ||= Lo.bind(e.proxy),
	$watch: (e) => os.bind(e)
}), Us = (e, t) => e !== N && !e.__isScriptSetup && F(e, t), Ws = {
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
			else if (Us(r, t)) return o[t] = 1, r[t];
			else if (i !== N && F(i, t)) return o[t] = 2, i[t];
			else if (F(a, t)) return o[t] = 3, a[t];
			else if (n !== N && F(n, t)) return o[t] = 4, n[t];
			else Ks && (o[t] = 0);
		}
		let l = Hs[t], u, d;
		if (l) return t === "$attrs" && H(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== N && F(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, F(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Us(i, t) ? (i[t] = n, !0) : r !== N && F(r, t) ? (r[t] = n, !0) : F(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== N && s[0] !== "$" && F(e, s) || Us(t, s) || F(a, s) || F(r, s) || F(Hs, s) || F(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? F(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Gs(e) {
	return I(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Ks = !0;
function qs(e) {
	let t = Zs(e), n = e.proxy, r = e.ctx;
	Ks = !1, t.beforeCreate && Ys(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: S, renderTriggered: C, errorCaptured: w, serverPrefetch: ee, expose: te, inheritAttrs: T, components: E, directives: D, filters: ne } = t;
	if (l && Js(l, r, null), o) for (let e in o) {
		let t = o[e];
		L(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		z(t) && (e.data = /* @__PURE__ */ to(t));
	}
	if (Ks = !0, a) for (let e in a) {
		let t = a[e], i = Wl({
			get: L(t) ? t.bind(n, n) : L(t.get) ? t.get.bind(n, n) : Zr,
			set: !L(t) && L(t.set) ? t.set.bind(n) : Zr
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) Xs(s[e], r, n, e);
	if (c) {
		let e = L(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			es(t, e[t]);
		});
	}
	u && Ys(u, e, "c");
	function O(e, t) {
		I(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (O(ks, d), O(As, f), O(js, p), O(Ms, m), O(Cs, h), O(ws, g), O(Rs, w), O(Ls, S), O(Is, C), O(Ns, v), O(Ps, b), O(Fs, ee), I(te)) {
		if (te.length) {
			let t = e.exposed ||= {};
			te.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	x && e.render === Zr && (e.render = x), T != null && (e.inheritAttrs = T), E && (e.components = E), D && (e.directives = D), ee && gs(e);
}
function Js(e, t, n = Zr) {
	I(e) && (e = nc(e));
	for (let n in e) {
		let r = e[n], i;
		i = z(r) ? "default" in r ? ts(r.from || n, r.default, !0) : ts(r.from || n) : ts(r), /* @__PURE__ */ W(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Ys(e, t, n) {
	Oo(I(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Xs(e, t, n, r) {
	let i = r.includes(".") ? ss(n, r) : () => n[r];
	if (R(e)) {
		let n = t[e];
		L(n) && is(i, n);
	} else if (L(e)) is(i, e.bind(n));
	else if (z(e)) {
		if (I(e)) e.forEach((e) => Xs(e, t, n, r));
		else {
			let r = L(e.handler) ? e.handler.bind(n) : t[e.handler];
			L(r) && is(i, r, e);
		}
	}
}
function Zs(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Qs(c, e, o, !0)), Qs(c, t, o)), z(t) && a.set(t, c), c;
}
function Qs(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Qs(e, a, n, !0), i && i.forEach((t) => Qs(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = $s[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var $s = {
	data: ec,
	props: ic,
	emits: ic,
	methods: rc,
	computed: rc,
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
	components: rc,
	directives: rc,
	watch: ac,
	provide: ec,
	inject: tc
};
function ec(e, t) {
	return t ? e ? function() {
		return P(L(e) ? e.call(this, this) : e, L(t) ? t.call(this, this) : t);
	} : t : e;
}
function tc(e, t) {
	return rc(nc(e), nc(t));
}
function nc(e) {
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
function rc(e, t) {
	return e ? P(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ic(e, t) {
	return e ? I(e) && I(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : P(/* @__PURE__ */ Object.create(null), Gs(e), Gs(t ?? {})) : t;
}
function ac(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = P(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = K(e[r], t[r]);
	return n;
}
function oc() {
	return {
		app: null,
		config: {
			isNativeTag: Qr,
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
var sc = 0;
function cc(e, t) {
	return function(n, r = null) {
		L(n) || (n = P({}, n)), r != null && !z(r) && (r = null);
		let i = oc(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: sc++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Kl,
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
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Hl(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Oo(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = lc;
				lc = c;
				try {
					return e();
				} finally {
					lc = t;
				}
			}
		};
		return c;
	};
}
var lc = null, uc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${_i(t)}Modifiers`] || e[`${yi(t)}Modifiers`];
function dc(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || N, i = n, a = t.startsWith("update:"), o = a && uc(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => R(e) ? e.trim() : e)), o.number && (i = i.map(Ti)));
	let s, c = r[s = xi(t)] || r[s = xi(_i(t))];
	!c && a && (c = r[s = xi(yi(t))]), c && Oo(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Oo(l, e, 6, i);
	}
}
var fc = /* @__PURE__ */ new WeakMap();
function pc(e, t, n = !1) {
	let r = n ? fc : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!L(e)) {
		let r = (e) => {
			let n = pc(e, t, !0);
			n && (s = !0, P(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (z(e) && r.set(e, null), null) : (I(a) ? a.forEach((e) => o[e] = null) : P(o, a), z(e) && r.set(e, o), o);
}
function mc(e, t) {
	return !e || !$r(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), F(e, t[0].toLowerCase() + t.slice(1)) || F(e, yi(t)) || F(e, t));
}
function hc(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Xo(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = yl(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = yl(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : _c(s);
		}
	} catch (t) {
		rl.length = 0, ko(t, e, 1), _ = Q(tl);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(ei) && (v = vc(v, a)), y = gl(y, v, !1, !0));
	}
	return n.dirs && (y = gl(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && ps(ls(y.type) && fs(y) || y, n.transition), _ = y, Xo(g), _;
}
function gc(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (ul(r)) {
			if (r.type !== tl || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var _c = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || $r(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, vc = (e, t) => {
	let n = {};
	for (let r in e) ei(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function yc(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? bc(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (xc(o, r, n) && !mc(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || bc(r, o, l) : !!o;
	return !1;
}
function bc(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!F(e, a) || xc(t, e, a) && !mc(n, a)) return !0;
	}
	return !1;
}
function xc(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && z(r) && z(i) ? !Bi(r, i) : r !== i;
}
function Sc({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Cc = {}, wc = () => Object.create(Cc), Tc = (e) => Object.getPrototypeOf(e) === Cc;
function Ec(e, t, n, r = !1) {
	let i = {}, a = wc();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Oc(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ no(i) : e.type.props ? i : a, e.attrs = a;
}
function Dc(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ U(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (mc(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (F(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = _i(o);
						i[t] = kc(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Oc(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (F(t, a) || (r = yi(a)) !== a && F(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = kc(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && F(t, e) || (delete a[e], l = !0);
	}
	l && ba(e.attrs, "set", "");
}
function Oc(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (mi(c)) continue;
		let l = t[c], u;
		i && F(i, u = _i(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : mc(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ U(n), r = s || N;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = kc(i, t, s, r[s], e, !F(r, s));
		}
	}
	return o;
}
function kc(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = F(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && L(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = jl(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === yi(n)) && (r = !0));
	}
	return r;
}
var Ac = /* @__PURE__ */ new WeakMap();
function jc(e, t, n = !1) {
	let r = n ? Ac : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!L(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = jc(e, t, !0);
			P(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return z(e) && r.set(e, Xr), Xr;
	if (I(a)) for (let e = 0; e < a.length; e++) {
		let t = _i(a[e]);
		Mc(t) && (o[t] = N);
	}
	else if (a) for (let e in a) {
		let t = _i(e);
		if (Mc(t)) {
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
function Mc(e) {
	return e[0] !== "$" && !mi(e);
}
var Nc = (e) => e === "_" || e === "_ctx" || e === "$stable", Pc = (e) => I(e) ? e.map(yl) : [yl(e)], Fc = (e, t, n) => {
	if (t._n) return t;
	let r = Zo((...e) => Pc(t(...e)), n);
	return r._c = !1, r;
}, Ic = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Nc(n)) continue;
		let i = e[n];
		if (L(i)) t[n] = Fc(n, i, r);
		else if (i != null) {
			let e = Pc(i);
			t[n] = () => e;
		}
	}
}, Lc = (e, t) => {
	let n = Pc(t);
	e.slots.default = () => n;
}, Rc = (e, t, n) => {
	for (let r in t) (n || !Nc(r)) && (e[r] = t[r]);
}, zc = (e, t, n) => {
	let r = e.slots = wc();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Rc(r, t, n), n && wi(r, "_", e, !0)) : Ic(t, r);
	} else t && Lc(e, t);
}, Bc = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = N;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Rc(i, t, n) : (a = !t.$stable, Ic(t, i)), o = t;
	} else t && (Lc(e, t), o = { default: 1 });
	if (a) for (let e in i) !Nc(e) && o[e] == null && delete i[e];
}, q = $c;
function Vc(e) {
	return Hc(e);
}
function Hc(e, t) {
	let n = Di();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = Zr, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !dl(e, t) && (r = me(e), le(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Xr && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case el:
				g(e, t, n, r);
				break;
			case tl:
				_(e, t, n, r);
				break;
			case nl:
				e ?? v(t, n, r, o);
				break;
			case J:
				E(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? D(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ge);
		}
		u != null && i ? ys(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && ys(e.ref, null, a, e, !0);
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
	}, b = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, x = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) S(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ee(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, S = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && w(e.children, f, null, i, s, Uc(e, c), l, d), _ && $o(e, null, i, "created"), C(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !mi(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Cl(p, i, e);
		}
		_ && $o(e, null, i, "beforeMount");
		let v = Gc(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[Qc] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && q(() => {
			try {
				p && Cl(p, i, e), v && g.enter(f), _ && $o(e, null, i, "mounted");
			} finally {}
		}, s);
	}, C = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Zc(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				C(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, w = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? bl(e[l]) : yl(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ee = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || N, m = t.props || N, h;
		if (n && Wc(n, !1), (h = m.onVnodeBeforeUpdate) && Cl(h, n, t, e), f && $o(t, e, n, "beforeUpdate"), n && Wc(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? te(e.dynamicChildren, d, c, n, r, Uc(t, i), o) : s || ae(e, t, c, null, n, r, Uc(t, i), o, !1), l > 0) {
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
			h && Cl(h, n, t, e), f && $o(t, e, n, "updated");
		}, r);
	}, te = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Xc(c), f = u && (c.type === J || !dl(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, T = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== N) for (let o in t) !mi(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (mi(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, E = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), w(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (te(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Kc(e, t, !0)) : ae(e, t, n, f, a, o, c, l, u);
	}, D = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ne(t, n, r, i, a, o, c) : O(e, t, c);
	}, ne = (e, t, n, r, i, a, o) => {
		let s = e.component = Dl(e, r, i);
		if (Ss(e) && (s.ctx.renderer = ge), Fl(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, re, o, a), !e.el) {
				let r = s.subTree = Q(tl);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else re(s, e, t, n, i, a, o);
	}, O = (e, t, n) => {
		let r = t.component = e.component;
		if (yc(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ie(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, re = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Jc(e);
					if (n) {
						t && (t.el = c.el, ie(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? q(t, i) : l());
							};
							t.flags = 48, q(t, i);
						});
						return;
					}
				}
				let u = t, f;
				Wc(e, !1), t ? (t.el = c.el, ie(e, t, o)) : t = c, n && Ci(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Cl(f, s, t, c), Wc(e, !0);
				let p = hc(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || Xc(m)), me(m), e, i, a), t.el = p.el, u === null && Sc(e, p.el), r && q(r, i), (f = t.props && t.props.onVnodeUpdated) && q(() => Cl(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = xs(t);
				if (Wc(e, !1), l && Ci(l), !m && (o = c && c.onVnodeBeforeMount) && Cl(o, d, t), Wc(e, !0), s && ve) {
					let t = () => {
						e.subTree = hc(e), ve(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = hc(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && q(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					q(() => Cl(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && xs(d.vnode) && d.vnode.shapeFlag & 256) && e.a && q(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ji(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => zo(u), Wc(e, !0), l();
	}, ie = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Dc(e, t.props, r, n), Bc(e, t.children, n), la(), Ho(e), ua();
	}, ae = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				se(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				oe(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && pe(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? se(l, f, n, r, i, a, o, s, c) : pe(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && w(f, n, r, i, a, o, s, c));
	}, oe = (e, t, n, r, i, a, o, s, c) => {
		e ||= Xr, t ||= Xr;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? bl(t[f]) : yl(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? pe(e, i, a, !0, !1, d) : w(t, n, r, i, a, o, s, c, d);
	}, se = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? bl(t[l]) : yl(t[l]);
			if (dl(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? bl(t[f]) : yl(t[f]);
			if (dl(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? bl(t[l]) : yl(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) le(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? bl(t[l]) : yl(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, S = Array(y);
			for (l = 0; l < y; l++) S[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					le(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && dl(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? le(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let C = b ? qc(S) : Xr;
			for (_ = C.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Xc(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== C[_] ? ce(d, n, p, 2) : _--);
			}
		}
	}, ce = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ce(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, ge);
		else if (c === J) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ce(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === nl) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[us] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), q(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[us];
					s._isLeaving && s[us](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, le = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (la(), ys(s, null, n, e, !0), ua()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !xs(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Cl(_, t, e), u & 6) fe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && $o(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ge, r) : l && !l.hasOnce && (a !== J || d > 0 && d & 64) ? pe(l, t, n, !1, !0) : (a === J && d & 384 || !i && u & 16) && pe(c, t, n), r && ue(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && q(() => {
			_ && Cl(_, t, e), h && $o(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ue = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === J;
		if (o && !a) {
			de(n, r);
			return;
		}
		if (t === nl) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? ms(e) : e, c = () => {
			o ? d(n) && de(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, de = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, fe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Yc(c), Yc(l), r && Ci(r), i.stop(), a ? (a.flags |= 8, le(o, e, t, n)) : o && (o.transition = e.vnode.transition, le(o, e, t, n)), s && q(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, q(u, t);
	}, pe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) le(e[o], t, n, r, i);
	}, me = (e) => {
		if (e.shapeFlag & 6) return me(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[cs];
		return n ? f(n) : t;
	}, he = (e, t, n) => {
		Go(() => {
			e == null ? t._vnode && le(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : El());
	}, ge = {
		p: h,
		um: le,
		m: ce,
		r: ue,
		mt: ne,
		mc: w,
		pc: ae,
		pbc: te,
		n: me,
		o: e
	}, _e, ve;
	return t && ([_e, ve] = t(ge)), {
		render: he,
		hydrate: _e,
		createApp: cc(he, _e)
	};
}
function Uc({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Wc({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Gc(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Kc(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (I(r) && I(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = bl(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Kc(t, a)), a.type === el && (a.patchFlag === -1 && (a = i[e] = bl(a)), a.el = t.el), a.type === tl && !a.el && (a.el = t.el);
	}
}
function qc(e) {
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
function Jc(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Jc(t);
}
function Yc(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Xc(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Xc(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Xc(n.activeBranch) : null;
}
var Zc = (e) => e.__isSuspense, Qc = /* @__PURE__ */ Symbol("_deferredEnter");
function $c(e, t) {
	t && t.pendingBranch ? I(e) ? t.effects.push(...e) : t.effects.push(e) : Vo(e);
}
var J = /* @__PURE__ */ Symbol.for("v-fgt"), el = /* @__PURE__ */ Symbol.for("v-txt"), tl = /* @__PURE__ */ Symbol.for("v-cmt"), nl = /* @__PURE__ */ Symbol.for("v-stc"), rl = [], il = null;
function Y(e = !1) {
	rl.push(il = e ? null : []);
}
function al() {
	rl.pop(), il = rl[rl.length - 1] || null;
}
var ol = 1;
function sl(e, t = !1) {
	ol += e, e < 0 && il && t && (il.hasOnce = !0);
}
function cl(e) {
	return e.dynamicChildren = ol > 0 ? il || Xr : null, al(), ol > 0 && il && il.push(e), e;
}
function X(e, t, n, r, i, a) {
	return cl(Z(e, t, n, r, i, a, !0));
}
function ll(e, t, n, r, i) {
	return cl(Q(e, t, n, r, i, !0));
}
function ul(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function dl(e, t) {
	return e.type === t.type && e.key === t.key;
}
var fl = ({ key: e }) => e ?? null, pl = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : R(e) || /* @__PURE__ */ W(e) || L(e) ? {
	i: Jo,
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
		key: t && fl(t),
		ref: t && pl(t),
		scopeId: Yo,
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
		ctx: Jo
	};
	return s ? (xl(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= R(n) ? 8 : 16), ol > 0 && !o && il && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && il.push(c), c;
}
var Q = ml;
function ml(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== zs || (e = tl), ul(e)) {
		let r = gl(e, t, !0);
		return n && xl(r, n), ol > 0 && !a && il && (r.shapeFlag & 6 ? il[il.indexOf(e)] = r : il.push(r)), r.patchFlag = -2, r;
	}
	if (Ul(e) && (e = e.__vccOpts), t) {
		t = hl(t);
		let { class: e, style: n } = t;
		e && !R(e) && (t.class = Ni(e)), z(n) && (/* @__PURE__ */ co(n) && !I(n) && (n = P({}, n)), t.style = Oi(n));
	}
	let o = R(e) ? 1 : Zc(e) ? 128 : ls(e) ? 64 : z(e) ? 4 : L(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function hl(e) {
	return e ? /* @__PURE__ */ co(e) ? P({}, e) : Tc(e) ? P({}, e[zl] || e) : e : null;
}
function gl(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Sl(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && fl(l),
		ref: t && t.ref ? n && a ? I(a) ? a.concat(pl(t)) : [a, pl(t)] : pl(t) : a,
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
		ssContent: e.ssContent && gl(e.ssContent),
		ssFallback: e.ssFallback && gl(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && ps(u, c.clone(u)), u;
}
function _l(e = " ", t = 0) {
	return Q(el, null, e, t);
}
function vl(e = "", t = !1) {
	return t ? (Y(), ll(tl, null, e)) : Q(tl, null, e);
}
function yl(e) {
	return e == null || typeof e == "boolean" ? Q(tl) : I(e) ? Q(J, null, e.slice()) : ul(e) ? bl(e) : Q(el, null, String(e));
}
function bl(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : gl(e);
}
function xl(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (I(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), xl(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Tc(t) ? t._ctx = Jo : r === 3 && Jo && (Jo.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (L(t)) {
		if (r & 65) {
			xl(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Jo
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [_l(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Sl(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ni([t.class, r.class]));
		else if (e === "style") t.style = Oi([t.style, r.style]);
		else if ($r(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(I(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !ei(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Cl(e, t, n, r = null) {
	Oo(e, t, 7, [n, r]);
}
var wl = /* @__PURE__ */ oc(), Tl = 0;
function El() {
	return Tl;
}
function Dl(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || wl, a = {
		uid: Tl++,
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
		scope: new Gi(!0),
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
		propsOptions: jc(r, i),
		emitsOptions: pc(r, i),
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = dc.bind(null, a), e.ce && e.ce(a), a;
}
var $ = null, Ol = () => $ || Jo, kl, Al;
{
	let e = Di(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	kl = t("__VUE_INSTANCE_SETTERS__", (e) => $ = e), Al = t("__VUE_SSR_SETTERS__", (e) => Pl = e);
}
var jl = (e) => {
	let t = $;
	return kl(e), e.scope.on(), () => {
		e.scope.off(), kl(t);
	};
}, Ml = () => {
	$ && $.scope.off(), kl(null);
};
function Nl(e) {
	return e.vnode.shapeFlag & 4;
}
var Pl = !1;
function Fl(e, t = !1, n = !1) {
	t && Al(t);
	let { props: r, children: i } = e.vnode, a = Nl(e);
	Ec(e, r, a, t), zc(e, i, n || t);
	let o = a ? Il(e, t) : void 0;
	return t && Al(!1), o;
}
function Il(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ws);
	let { setup: r } = n;
	if (r) {
		la();
		let n = e.setupContext = r.length > 1 ? Vl(e) : null, i = jl(e), a = Do(r, e, 0, [e.props, n]), o = si(a);
		if (ua(), i(), (o || e.sp) && !xs(e) && gs(e), o) {
			if (a.then(Ml, Ml), t) return a.then((n) => {
				Al(!0);
				try {
					Ll(e, n, t);
				} finally {
					Al(!1);
				}
			}).catch((t) => {
				ko(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Ll(e, a, t);
	} else Rl(e, t);
}
function Ll(e, t, n) {
	L(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : z(t) && (e.setupState = vo(t)), Rl(e, n);
}
function Rl(e, t, n) {
	let r = e.type;
	e.render ||= r.render || Zr;
	{
		let t = jl(e);
		la();
		try {
			qs(e);
		} finally {
			ua(), t();
		}
	}
}
var zl = /* @__PURE__ */ Symbol(), Bl = { get(e, t) {
	return H(e, "get", ""), t === zl ? e : e[t];
} };
function Vl(e) {
	return {
		attrs: new Proxy(e.attrs, Bl),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Hl(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(vo(lo(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Hs) return Hs[n](e);
		},
		has(e, t) {
			return t in e || t in Hs;
		}
	}) : e.proxy;
}
function Ul(e) {
	return L(e) && "__vccOpts" in e;
}
var Wl = (e, t) => /* @__PURE__ */ bo(e, t, Pl);
function Gl(e, t, n) {
	try {
		sl(-1);
		let r = arguments.length;
		return r === 2 ? z(t) && !I(t) ? ul(t) ? Q(e, null, [t]) : Q(e, t) : Q(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && ul(n) && (n = [n]), Q(e, t, n));
	} finally {
		sl(1);
	}
}
var Kl = "3.5.45", ql = void 0, Jl = typeof window < "u" && window.trustedTypes;
if (Jl) try {
	ql = /* @__PURE__ */ Jl.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Yl = ql ? (e) => ql.createHTML(e) : (e) => e, Xl = "http://www.w3.org/2000/svg", Zl = "http://www.w3.org/1998/Math/MathML", Ql = typeof document < "u" ? document : null, $l = Ql && /* @__PURE__ */ Ql.createElement("template"), eu = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Ql.createElementNS(Xl, e) : t === "mathml" ? Ql.createElementNS(Zl, e) : n ? Ql.createElement(e, { is: n }) : Ql.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Ql.createTextNode(e),
	createComment: (e) => Ql.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Ql.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			$l.innerHTML = Yl(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = $l.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, tu = /* @__PURE__ */ Symbol("_vtc");
function nu(e, t, n) {
	let r = e[tu];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var ru = /* @__PURE__ */ Symbol("_vod"), iu = /* @__PURE__ */ Symbol("_vsh"), au = /* @__PURE__ */ Symbol(""), ou = /(?:^|;)\s*display\s*:/;
function su(e, t, n) {
	let r = e.style, i = R(n), a = !1;
	if (n && !i) {
		if (t) {
			if (R(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? lu(r, t, "");
			}
			else for (let e in t) n[e] ?? lu(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? lu(r, i, "") : pu(e, i, !R(t) && t ? t[i] : void 0, o) || lu(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[au];
			e && (n += ";" + e), r.cssText = n, a = ou.test(n);
		}
	} else t && e.removeAttribute("style");
	ru in e && (i && t === n || (e[ru] = a ? r.display : ""), e[iu] && (r.display = "none"));
}
var cu = /\s*!important$/;
function lu(e, t, n) {
	if (I(n)) n.forEach((n) => lu(e, t, n));
	else if (n ??= "", t.startsWith("--")) cu.test(n) ? e.setProperty(t, n.replace(cu, ""), "important") : e.setProperty(t, n);
	else {
		let r = fu(e, t);
		cu.test(n) ? e.setProperty(yi(r), n.replace(cu, ""), "important") : e[r] = n;
	}
}
var uu = [
	"Webkit",
	"Moz",
	"ms"
], du = {};
function fu(e, t) {
	let n = du[t];
	if (n) return n;
	let r = _i(t);
	if (r !== "filter" && r in e) return du[t] = r;
	r = bi(r);
	for (let n = 0; n < uu.length; n++) {
		let i = uu[n] + r;
		if (i in e) return du[t] = i;
	}
	return t;
}
function pu(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && R(r) && n === r;
}
var mu = "http://www.w3.org/1999/xlink";
function hu(e, t, n, r, i, a = Pi(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(mu, t.slice(6, t.length)) : e.setAttributeNS(mu, t, n) : n == null || a && !Fi(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : oi(n) ? String(n) : n);
}
function gu(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Yl(n) : n);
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
		r === "boolean" ? n = Fi(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function _u(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function vu(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var yu = /* @__PURE__ */ Symbol("_vei");
function bu(e, t, n, r, i = null) {
	let a = e[yu] || (e[yu] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Cu(t);
		r ? _u(e, n, a[t] = Du(r, i), s) : o && (vu(e, n, o, s), a[t] = void 0);
	}
}
var xu = /(Once|Passive|Capture)$/, Su = /^on:?(?:Once|Passive|Capture)$/;
function Cu(e) {
	let t, n;
	for (; (n = e.match(xu)) && !Su.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : yi(e.slice(2)), t];
}
var wu = 0, Tu = /* @__PURE__ */ Promise.resolve(), Eu = () => wu ||= (Tu.then(() => wu = 0), Date.now());
function Du(e, t) {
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
				e && Oo(e, t, 5, a);
			}
		} else Oo(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Eu(), n;
}
var Ou = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ku = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? nu(e, r, o) : t === "style" ? su(e, n, r) : $r(t) ? ei(t) || bu(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Au(e, t, r, o)) ? (gu(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || hu(e, t, r, o, a, t !== "value")) : e._isVueCE && (ju(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !R(r))) ? gu(e, _i(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), hu(e, t, r, o));
};
function Au(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ou(t) && L(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ou(t) && R(n) ? !1 : t in e;
}
function ju(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = _i(t);
	return Array.isArray(n) ? n.some((e) => _i(e) === r) : Object.keys(n).some((e) => _i(e) === r);
}
var Mu = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return I(t) ? (e) => Ci(t, e) : t;
};
function Nu(e) {
	e.target.composing = !0;
}
function Pu(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Fu = /* @__PURE__ */ Symbol("_assign"), Iu = /* @__PURE__ */ Symbol("_initialValue");
function Lu(e, t, n) {
	return t && (e = e.trim()), n && (e = Ti(e)), e;
}
var Ru = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Iu] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Iu] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Fu] = Mu(i);
		let a = r || i.props && i.props.type === "number";
		_u(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Fu](Lu(e.value, n, a));
		}), (n || a) && _u(e, "change", () => {
			e.value = Lu(e.value, n, a);
		}), t || (_u(e, "compositionstart", Nu), _u(e, "compositionend", Pu), _u(e, "change", Pu));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Iu];
		delete e[Iu], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Fu](Lu(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Fu] = Mu(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Ti(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, zu = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Bu = {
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
	exact: (e, t) => zu.some((n) => e[`${n}Key`] && !t.includes(n))
}, Vu = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Bu[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Hu = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, Uu = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = yi(n.key);
		if (t.some((e) => e === r || Hu[e] === r)) return e(n);
	}));
}, Wu = /* @__PURE__ */ P({ patchProp: ku }, eu), Gu;
function Ku() {
	return Gu ||= Vc(Wu);
}
var qu = ((...e) => {
	let t = Ku().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Yu(e);
		if (!r) return;
		let i = t._component;
		L(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ju(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ju(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Yu(e) {
	return R(e) ? document.querySelector(e) : e;
}
// src/module/apps/music-controls/view/MusicControls.vue?vue&type=script&setup=true&lang.ts
var Xu = { class: "ellipsis" }, Zu = {
	key: 0,
	class: "music-controls__now"
}, Qu = ["aria-label", "data-tooltip"], $u = { class: "expandable" }, ed = { class: "wrapper" }, td = { class: "music-controls__tuning plain" }, nd = ["data-tooltip"], rd = ["value"], id = ["value"], ad = { class: "flexrow" }, od = ["value"], sd = ["value"], cd = { class: "flexrow" }, ld = ["onKeydown"], ud = { class: "flexrow" }, dd = ["value"], fd = { value: "" }, pd = ["value"], md = { class: "flexrow" }, hd = ["value"], gd = { value: "" }, _d = ["value"], vd = ["data-tooltip"], yd = ["for"], bd = [
	"id",
	"min",
	"max",
	"step",
	"value",
	"onChange"
], xd = { class: "flexrow music-controls__cues" }, Sd = [
	"disabled",
	"data-tooltip",
	"aria-label",
	"onClick"
], Cd = { class: "flexrow" }, wd = {
	class: "music-controls__check",
	"data-tooltip": "Combat steers the sliders and plays cues. With nothing playing, a combat starts the music."
}, Td = ["checked"], Ed = { class: "flexrow music-controls__save" }, Dd = /* @__PURE__ */ hs({
	__name: "MusicControls",
	props: { source: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ po(t.source.state()), r = /* @__PURE__ */ po(n.value.muse), i = /* @__PURE__ */ po(t.source.expanded), a = /* @__PURE__ */ po(t.source.followsCombat()), o = t.source.subscribe((e) => {
			n.value = e, r.value = e.muse;
		}), s = t.source.subscribeSaved(() => a.value = t.source.followsCombat());
		Ns(() => {
			o(), s();
		});
		let c = Wl(() => t.source.bands.find((e) => e.id === n.value.band)), l = Wl(() => t.source.museChoice(n.value.muse, n.value.band)), u = Wl(() => {
			if (!n.value.playing) return "";
			let e = t.source.presets.find((e) => e.id === n.value.preset)?.label;
			return `${c.value?.name ?? n.value.band}: ${e ?? n.value.preset}`;
		}), d = [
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
		], f = [
			{
				name: "hit",
				label: "Hit",
				icon: "fa-burst"
			},
			{
				name: "danger",
				label: "Danger",
				icon: "fa-triangle-exclamation"
			},
			{
				name: "victory",
				label: "Victory (ends the music)",
				icon: "fa-trophy"
			}
		], p = (e) => void e.catch(t.source.report), m = (e) => p(t.source.update(e)), h = (e) => e.target.value;
		function g() {
			i.value = !i.value, t.source.setExpanded(i.value);
		}
		function _() {
			n.value.playing ? m({
				playing: !1,
				ending: "fade"
			}) : m({
				playing: !0,
				muse: r.value
			});
		}
		function v(e) {
			let n = t.source.presets.find((t) => t.id === e);
			n && m({
				preset: n.id,
				...n.sliders
			});
		}
		function y() {
			r.value = t.source.newMuse(), m({ muse: r.value });
		}
		function b() {
			r.value.trim() && r.value !== n.value.muse && m({ muse: r.value });
		}
		return (t, o) => (Y(), X("div", { class: Ni(["music-controls global-control", { expanded: i.value }]) }, [Z("header", {
			class: "playlist-header",
			onClick: g
		}, [
			o[9] ||= Z("i", {
				class: "expand fa-solid fa-angle-up",
				inert: ""
			}, null, -1),
			Z("strong", Xu, [o[8] ||= _l(" Procedural Music ", -1), u.value ? (Y(), X("span", Zu, Hi(u.value), 1)) : vl("", !0)]),
			Z("button", {
				type: "button",
				class: Ni(["inline-control icon fa-solid", n.value.playing ? "fa-square" : "fa-play"]),
				"aria-label": n.value.playing ? "Stop" : "Play",
				"data-tooltip": n.value.playing ? "Stop" : "Play",
				onClick: Vu(_, ["stop"])
			}, null, 10, Qu)
		]), Z("div", $u, [Z("div", ed, [Z("ol", td, [
			Z("li", {
				class: "flexrow",
				"data-tooltip": c.value?.description
			}, [o[10] ||= Z("label", { for: "procedural-music-band" }, "Band", -1), Z("select", {
				id: "procedural-music-band",
				value: n.value.band,
				onChange: o[0] ||= (e) => m({ band: h(e) })
			}, [(Y(!0), X(J, null, Bs(e.source.bands, (e) => (Y(), X("option", {
				key: e.id,
				value: e.id
			}, Hi(e.name), 9, id))), 128))], 40, rd)], 8, nd),
			Z("li", ad, [o[11] ||= Z("label", { for: "procedural-music-preset" }, "Preset", -1), Z("select", {
				id: "procedural-music-preset",
				value: n.value.preset,
				onChange: o[1] ||= (e) => v(h(e))
			}, [(Y(!0), X(J, null, Bs(e.source.presets, (e) => (Y(), X("option", {
				key: e.id,
				value: e.id
			}, Hi(e.label), 9, sd))), 128))], 40, od)]),
			Z("li", cd, [
				o[12] ||= Z("label", {
					for: "procedural-music-muse",
					"data-tooltip": "The tune grows from this"
				}, "Muse", -1),
				Qo(Z("input", {
					id: "procedural-music-muse",
					"onUpdate:modelValue": o[2] ||= (e) => r.value = e,
					type: "text",
					onChange: b,
					onKeydown: Uu(Vu(b, ["prevent"]), ["enter"])
				}, null, 40, ld), [[Ru, r.value]]),
				Z("button", {
					type: "button",
					class: "inline-control icon fa-solid fa-dice",
					"data-tooltip": "A new muse",
					"aria-label": "A new muse",
					onClick: y
				})
			]),
			Z("li", ud, [o[13] ||= Z("label", { for: "procedural-music-groove" }, "Groove", -1), Z("select", {
				id: "procedural-music-groove",
				value: n.value.groove ?? "",
				onChange: o[3] ||= (e) => m({ groove: h(e) || null })
			}, [Z("option", fd, "Muse's choice (" + Hi(l.value.groove) + ")", 1), (Y(!0), X(J, null, Bs(c.value?.grooves ?? [], (e) => (Y(), X("option", {
				key: e,
				value: e
			}, Hi(e), 9, pd))), 128))], 40, dd)]),
			Z("li", md, [o[14] ||= Z("label", {
				for: "procedural-music-lead",
				"data-tooltip": "Who plays the tune"
			}, "Lead", -1), Z("select", {
				id: "procedural-music-lead",
				value: n.value.lead ?? "",
				onChange: o[4] ||= (e) => m({ lead: h(e) || null })
			}, [Z("option", gd, "Muse's choice (" + Hi(l.value.lead) + ")", 1), (Y(!0), X(J, null, Bs(c.value?.leads ?? [], (e) => (Y(), X("option", {
				key: e,
				value: e
			}, Hi(e), 9, _d))), 128))], 40, hd)]),
			(Y(), X(J, null, Bs(d, (e) => Z("li", {
				key: e.key,
				class: "flexrow",
				"data-tooltip": e.ends
			}, [Z("label", { for: `procedural-music-${e.key}` }, Hi(e.label), 9, yd), Z("input", {
				id: `procedural-music-${e.key}`,
				type: "range",
				min: e.min,
				max: e.max,
				step: e.step,
				value: n.value[e.key],
				onChange: (t) => m({ [e.key]: Number(h(t)) })
			}, null, 40, bd)], 8, vd)), 64)),
			Z("li", xd, [o[15] ||= Z("label", null, "Cues", -1), (Y(), X(J, null, Bs(f, (t) => Z("button", {
				key: t.name,
				type: "button",
				class: Ni(["inline-control icon fa-solid", t.icon]),
				disabled: !n.value.playing,
				"data-tooltip": t.label,
				"aria-label": t.label,
				onClick: (n) => p(e.source.stinger(t.name))
			}, null, 10, Sd)), 64))]),
			Z("li", Cd, [Z("label", wd, [Z("input", {
				type: "checkbox",
				checked: a.value,
				onChange: o[5] ||= (t) => p(e.source.setFollowsCombat(t.target.checked))
			}, null, 40, Td), o[16] ||= _l(" Follow combat ", -1)])]),
			Z("li", Ed, [Z("button", {
				type: "button",
				onClick: o[6] ||= (t) => p(e.source.saveSong())
			}, [...o[17] ||= [Z("i", {
				class: "fa-solid fa-music",
				inert: ""
			}, null, -1), _l(" Save song ", -1)]]), Z("button", {
				type: "button",
				"data-tooltip": "Band and preset: plays a new song on the active scene's name",
				onClick: o[7] ||= (t) => p(e.source.saveJam())
			}, [...o[18] ||= [Z("i", {
				class: "fa-solid fa-guitar",
				inert: ""
			}, null, -1), _l(" Save jam ", -1)]])])
		])])])], 2));
	}
}), Od = {
	key: 0,
	class: "saved-music plain"
}, kd = ["data-tooltip"], Ad = { class: "saved-music__name ellipsis" }, jd = ["aria-label", "onClick"], Md = [
	"aria-label",
	"data-tooltip",
	"onClick"
], Nd = /* @__PURE__ */ hs({
	__name: "SavedList",
	props: { source: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ po(t.source.state()), r = /* @__PURE__ */ po(t.source.saved()), i = t.source.subscribe((e) => n.value = e), a = t.source.subscribeSaved(() => r.value = t.source.saved());
		Ns(() => {
			i(), a();
		});
		let o = (e) => t.source.bands.find((t) => t.id === e)?.name ?? e, s = (e) => t.source.presets.find((t) => t.id === e)?.label ?? e, c = Wl(() => [...r.value.songs.map((e) => ({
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
		return (t, n) => c.value.length ? (Y(), X("ol", Od, [(Y(!0), X(J, null, Bs(c.value, (t) => (Y(), X("li", {
			key: t.id,
			class: Ni(["saved-music__entry", { playing: l(t.id) }]),
			"data-tooltip": `${o(t.band)}, ${s(t.preset)}, ${t.detail}`
		}, [
			Z("i", {
				class: Ni(["fa-solid", t.icon]),
				inert: ""
			}, null, 2),
			Z("span", Ad, Hi(t.name), 1),
			Z("button", {
				type: "button",
				class: "inline-control icon fa-solid fa-trash",
				"aria-label": `Delete ${t.name}`,
				"data-tooltip": "Delete",
				onClick: (n) => u(e.source.deleteSaved(t.id))
			}, null, 8, jd),
			Z("button", {
				type: "button",
				class: Ni(["inline-control icon fa-solid", l(t.id) ? "fa-square" : "fa-play"]),
				"aria-label": `${l(t.id) ? "Stop" : "Play"} ${t.name}`,
				"data-tooltip": l(t.id) ? "Stop" : "Play",
				onClick: (e) => d(t.id)
			}, null, 10, Md)
		], 10, kd))), 128))])) : vl("", !0);
	}
}), Pd = /* @__PURE__ */ hs({
	__name: "MusicSidebar",
	props: { source: {} },
	setup(e) {
		return (t, n) => (Y(), X(J, null, [Q(Dd, { source: e.source }, null, 8, ["source"]), Q(Nd, { source: e.source }, null, 8, ["source"])], 64));
	}
}), Fd = (e) => foundry.utils.escapeHTML(e);
async function Id(e, t) {
	let n = await foundry.applications.api.DialogV2.input({
		window: { title: e },
		content: `<div class="form-group"><label>Name</label><div class="form-fields"><input type="text" name="name" value="${Fd(t)}" autofocus></div></div>`,
		ok: { label: "Save" }
	});
	return (typeof n?.name == "string" ? n.name.trim() : "") || null;
}
async function Ld(e) {
	return await foundry.applications.api.DialogV2.confirm({
		window: { title: "Delete" },
		content: `<p>Delete <strong>${Fd(e)}</strong>?</p>`
	}) === !0;
}
// src/module/foundry/music/sidebar-controls.ts
var Rd = `${e}-controls`, zd = /* @__PURE__ */ new Map();
function Bd() {
	let n = (e) => ot[e]?.name ?? e;
	return {
		bands: Object.values(ot).map(({ id: e, name: t, description: n, grooves: r, leads: i }) => ({
			id: e,
			name: t,
			description: n,
			grooves: r,
			leads: i
		})),
		presets: zt().map((e) => ({
			id: e,
			label: Bt(e),
			sliders: Ft[e]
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
			let e = await Id("Save song", v(M.state().muse));
			e && await M.saveSong(e);
		},
		saveJam: async () => {
			let { band: e, preset: t } = M.state(), r = await Id("Save jam", `${n(e)}: ${Bt(t)}`);
			r && await M.saveJam(r);
		},
		playSaved: (e) => M.playSaved(e),
		deleteSaved: async (e) => {
			let { songs: t, jams: n } = M.saved(), r = [...t, ...n].find((t) => t.id === e);
			r && await Ld(r.name) && await M.deleteSaved(e);
		},
		followsCombat: () => M.followsCombat(),
		setFollowsCombat: (e) => M.setFollowsCombat(e),
		expanded: Gt(j.controlsExpanded) !== !1,
		setExpanded: (t) => {
			game?.settings.set(e, j.controlsExpanded, t);
		},
		report: (e) => {
			console.error(`${t}:`, e), ui.notifications.error(e instanceof Error ? e.message : String(e));
		}
	};
}
function Vd(t) {
	for (let [e, t] of zd) e.isConnected || (t.unmount(), zd.delete(e));
	if (t.querySelector(`.${Rd}`)) return;
	let n = t.querySelector("[data-application-part=\"controls\"]");
	if (!n) return;
	let r = document.createElement("div");
	r.classList.add(Rd, `${e}-root`), n.after(r);
	let i = Bd(), a = qu({ render: () => Gl(Pd, { source: i }) });
	a.mount(r), zd.set(r, a);
}
// src/module/hooks/playlist-controls.ts
function Hd() {
	Hooks.on("renderPlaylistDirectory", (e, t) => {
		game?.user.isGM && Vd(t);
	});
}
// src/module/hooks/jam-scene.ts
function Ud() {
	Hooks.on("updateScene", (e, t) => {
		if (t.active !== !0 || !game?.user.isActiveGM) return;
		let n = M.state();
		n.playing && n.source?.kind === "jam" && M.playSaved(n.source.id, e.name).catch((e) => {
			console.error("Procedural Music: the jam couldn't follow the scene.", e);
		});
	});
}
// src/module/init/register-hooks.ts
function Wd() {
	Hooks.once("init", zn), Hooks.once("init", () => M.register()), Hooks.once("setup", Vn), Sr(), Jr(), Hd(), Ud(), Hooks.once("ready", async () => {
		M.start();
		try {
			await Zn();
		} catch (e) {
			console.error("Compendium sidebar tidy-up failed.", e), ui.notifications.error(`${t}: Compendium cleanup failed and may be incomplete. See the console for details.`, {
				permanent: !0,
				console: !1
			});
		}
	});
}
// src/module/init/index.ts
Wd();
