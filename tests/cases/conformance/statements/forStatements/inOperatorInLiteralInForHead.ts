// @target: esnext
// @allowJs: true
// @outDir: out
// @noTypesAndSymbols: true

// An array or object literal is AssignmentExpression[+In] inside, so 'in' is allowed there even in a for head.

// @filename: inOperatorInLiteralInForHead.js
var x, b = {}, c = {};

for (var a = [b in c]; false;);
for (var a = [, ...[b in c]]; false;);
for (var a = { ...(b in c ? {} : {}) }; false;);
for (var a = { ...b in c }; false;);

for ([ x = 'x' in {} ] of [[]]);
for ({ x = 'x' in {} } of [{}]);
for ([ x = 'x' in {} ] in {});

// Outside of a literal 'in' still ends a for-in head
for (var a = b in c);
