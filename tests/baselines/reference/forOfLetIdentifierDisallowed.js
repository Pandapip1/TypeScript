//// [tests/cases/conformance/statements/for-ofStatements/forOfLetIdentifierDisallowed.ts] ////

//// [forOfLetIdentifierDisallowed.ts]
var let: any, arr: any[] = [];

// A 'for...of' head may not start with 'let'
for (let.x of arr);
for (let().y of arr);
async function f() {
    for await (let.x of arr);
}


//// [forOfLetIdentifierDisallowed.js]
var let, arr = [];
// A 'for...of' head may not start with 'let'
for (let.x of arr)
    ;
for (let().y of arr)
    ;
async function f() {
    for await (let.x of arr)
        ;
}
