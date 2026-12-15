// @target: esnext
// @module: nodenext
// @moduleDetection: auto, legacy
// @ignoreDeprecations: 6.0
// @strict: false
// @alwaysStrict: true, false
// @allowJs: true
// @outDir: out

// @filename: sloppy.js
var o = {};
with (o) {}
var n = 010;

// @filename: script.cjs
with (o) {}
var m = 010;

// @filename: directive.js
"use strict";
with (o) {}
var d = 010;

// @filename: module.js
export {};
with (o) {}
var e = 010;

// @filename: module.mjs
with (o) {}
var f = 010;

// @filename: script.ts
with (o) {}
var g = 010;
