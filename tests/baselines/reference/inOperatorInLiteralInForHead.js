//// [tests/cases/conformance/statements/forStatements/inOperatorInLiteralInForHead.ts] ////

//// [inOperatorInLiteralInForHead.js]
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


//// [inOperatorInLiteralInForHead.js]
var x, b = {}, c = {};
for (var a = [b in c]; false;)
    ;
for (var a = [, ...[b in c]]; false;)
    ;
for (var a = { ...(b in c ? {} : {}) }; false;)
    ;
for (var a = { ...b in c }; false;)
    ;
for ([x = 'x' in {}] of [[]])
    ;
for ({ x = 'x' in {} } of [{}])
    ;
for ([x = 'x' in {}] in {})
    ;
// Outside of a literal 'in' still ends a for-in head
for (var a = b in c)
    ;
