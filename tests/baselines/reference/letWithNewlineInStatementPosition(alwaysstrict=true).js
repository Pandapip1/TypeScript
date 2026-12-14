//// [tests/cases/conformance/es6/variableDeclarations/letWithNewlineInStatementPosition.ts] ////

//// [letWithNewlineInStatementPosition.ts]
var let: any, x: any;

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


//// [letWithNewlineInStatementPosition.js]
"use strict";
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
