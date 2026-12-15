// @target: esnext
// @module: nodenext
// @moduleDetection: auto, legacy, force
// @ignoreDeprecations: 6.0
// @strict: false
// @alwaysStrict: false
// @isolatedModules: true, false
// @jsx: preserve, react-jsx
// @allowJs: true
// @outDir: out
// @noTypesAndSymbols: true

// Strict mode follows the file kind and the module goal only: no compiler option changes which strict mode errors are reported.

// @filename: /script.cjs
var o = {};
with (o) {}
var n = 010;
class C {
    m() {
        with (o) {}
        return 010;
    }
}
function f() {
    "use strict";
    with (o) {}
    return 010;
}

// @filename: /directive.cjs
"use strict";
var o = {};
with (o) {}
var n = 010;

// @filename: /module.mjs
var o = {};
with (o) {}
var n = 010;

// @filename: /script.ts
var o = {};
with (o) {}
var n = 010;

// @filename: /module.mts
var o = {};
with (o) {}
var n = 010;

// @filename: /commonjs.cts
var o = {};
with (o) {}
var n = 010;

// @filename: /component.tsx
var o = {};
with (o) {}
var n = 010;
var e = <div />;

// @filename: /node_modules/react/package.json
{ "name": "react", "version": "1.0.0", "exports": { "./jsx-runtime": { "types": "./jsx-runtime.d.ts", "default": "./jsx-runtime.js" } } }

// @filename: /node_modules/react/jsx-runtime.d.ts
export namespace JSX {
    interface IntrinsicElements {
        [name: string]: any;
    }
}
export declare function jsx(...args: any[]): any;
export declare function jsxs(...args: any[]): any;
export declare const Fragment: any;
