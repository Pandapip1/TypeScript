// @target: esnext
// @module: nodenext
// @allowJs: true
// @checkJs: true
// @outDir: out
// @noTypesAndSymbols: true

// A top-level return is allowed only in a CommonJS module, which Node runs as the body of its module wrapper function.

// @filename: /commonjs.cjs
return;

// @filename: /cjs/package.json
{ "type": "commonjs" }

// @filename: /cjs/commonjs.js
return;

// @filename: /notype/commonjs.js
return;

// @filename: /module.mjs
return;

// @filename: /esm/package.json
{ "type": "module" }

// @filename: /esm/module.js
return;

// @filename: /notype/module.js
export {};
return;
