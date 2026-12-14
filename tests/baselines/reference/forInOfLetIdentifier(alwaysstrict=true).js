//// [tests/cases/conformance/statements/for-inStatements/forInOfLetIdentifier.ts] ////

//// [forInOfLetIdentifier.ts]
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


//// [forInOfLetIdentifier.js]
"use strict";
var let, obj = {}, arr = [];
// 'let' not followed by a binding identifier, '{' or '[' is an identifier
for (let in obj)
    ;
for (let.x in obj)
    ;
for (let; false;)
    ;
for (let = 0; let < 1; let++)
    ;
for ((let) of arr)
    ;
// Still declarations
for (let of of arr)
    ;
for (let k in obj)
    ;
for (let [a] of arr)
    ;
for (let b in obj)
    ;
