//// [tests/cases/conformance/es6/variableDeclarations/letWithNewlineInStatementPosition.ts] ////

//// [letWithNewlineInStatementPosition.js]
var let, x;

if (false) let // ASI
{}

if (false) let // ASI
x = 1;

if (false) {} else let
x = 1;

do let
while (false);

while (false) let
{}

for (; false; ) let
x = 1;

for (var k in {}) let
{}

for (var v of []) let
x = 1;

L1: let
{}

L2: let
x = 1;

// A lexical declaration is still parsed (and reported) where no expression statement can start
if (false) let a = 1;
if (false) let
[b] = [1];

// In a statement list, 'let' followed by a line break still starts a declaration
{
    let
    z = 1;
}

//// [letWithNewlineInStatementPositionStrict.ts]
// TypeScript files are strict mode code, where 'let' is a reserved word
var let: any, y: any;

if (false) let // ASI
{}

if (false) let // ASI
y = 1;

if (false) {} else let
y = 1;

do let
while (false);

while (false) let
{}

for (; false; ) let
y = 1;

for (var k2 in {}) let
{}

for (var v2 of []) let
y = 1;

L3: let
{}

L4: let
y = 1;

// A lexical declaration is still parsed (and reported) where no expression statement can start
if (false) let a2 = 1;
if (false) let
[b2] = [1];

// In a statement list, 'let' followed by a line break still starts a declaration
{
    let
    z2 = 1;
}


//// [letWithNewlineInStatementPosition.js]
var let, x;
if (false)
    let; // ASI
{ }
if (false)
    let; // ASI
x = 1;
if (false) { }
else
    let;
x = 1;
do
    let;
while (false);
while (false)
    let;
{ }
for (; false;)
    let;
x = 1;
for (var k in {})
    let;
{ }
for (var v of [])
    let;
x = 1;
L1: let;
{ }
L2: let;
x = 1;
// A lexical declaration is still parsed (and reported) where no expression statement can start
if (false)
    let a = 1;
if (false)
    let [b] = [1];
// In a statement list, 'let' followed by a line break still starts a declaration
{
    let z = 1;
}
//// [letWithNewlineInStatementPositionStrict.js]
"use strict";
// TypeScript files are strict mode code, where 'let' is a reserved word
var let, y;
if (false)
    let; // ASI
{ }
if (false)
    let; // ASI
y = 1;
if (false) { }
else
    let;
y = 1;
do
    let;
while (false);
while (false)
    let;
{ }
for (; false;)
    let;
y = 1;
for (var k2 in {})
    let;
{ }
for (var v2 of [])
    let;
y = 1;
L3: let;
{ }
L4: let;
y = 1;
// A lexical declaration is still parsed (and reported) where no expression statement can start
if (false)
    let a2 = 1;
if (false)
    let [b2] = [1];
// In a statement list, 'let' followed by a line break still starts a declaration
{
    let z2 = 1;
}
