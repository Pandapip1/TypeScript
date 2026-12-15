// @target: esnext
// @strict: false
// @allowJs: true
// @outDir: out
// @noTypesAndSymbols: true

// @filename: forOfLetIdentifierDisallowed.js
var let, arr = [];

// A 'for...of' head may not start with 'let'
for (let.x of arr);
for (let().y of arr);
async function f() {
    for await (let.x of arr);
}
