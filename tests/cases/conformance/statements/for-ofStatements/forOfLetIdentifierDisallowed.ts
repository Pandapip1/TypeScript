// @target: esnext
// @ignoreDeprecations: 6.0
// @strict: false
// @alwaysStrict: false
// @noTypesAndSymbols: true

var let: any, arr: any[] = [];

// A 'for...of' head may not start with 'let'
for (let.x of arr);
for (let().y of arr);
async function f() {
    for await (let.x of arr);
}
