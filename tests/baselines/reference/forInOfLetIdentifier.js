//// [tests/cases/conformance/statements/for-inStatements/forInOfLetIdentifier.ts] ////

//// [forInOfLetIdentifier.js]
var let, obj = {}, arr = [];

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

//// [forInOfLetIdentifierStrict.ts]
// TypeScript files are strict mode code, where 'let' is a reserved word
var let: any, obj2: any = {}, arr2: any[] = [];

// 'let' not followed by a binding identifier, '{' or '[' is an identifier
for (let in obj2);
for (let.x in obj2);
for (let; false;);
for (let = 0; let < 1; let++);
for ((let) of arr2);

// Still declarations
for (let of of arr2);
for (let k in obj2);
for (let [a] of arr2);
for (let
    b in obj2);


//// [forInOfLetIdentifier.js]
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
//// [forInOfLetIdentifierStrict.js]
"use strict";
// TypeScript files are strict mode code, where 'let' is a reserved word
var let, obj2 = {}, arr2 = [];
// 'let' not followed by a binding identifier, '{' or '[' is an identifier
for (let in obj2)
    ;
for (let.x in obj2)
    ;
for (let; false;)
    ;
for (let = 0; let < 1; let++)
    ;
for ((let) of arr2)
    ;
// Still declarations
for (let of of arr2)
    ;
for (let k in obj2)
    ;
for (let [a] of arr2)
    ;
for (let b in obj2)
    ;
