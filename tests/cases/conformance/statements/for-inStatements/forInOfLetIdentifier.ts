// @target: esnext
// @ignoreDeprecations: 6.0
// @strict: false
// @alwaysStrict: true, false
// @noTypesAndSymbols: true

var let: any, obj: any = {}, arr: any[] = [];

// 'let' not followed by a binding identifier, '{' or '[' is an identifier
for (let in obj);
for (let.x in obj);
for (let; false;);
for (let = 0; let < 1; let++);
for ((let) of arr);

// Still declarations
for (let of of arr);
for (let k in obj);
for (let [a] of arr);
for (let
    b in obj);
