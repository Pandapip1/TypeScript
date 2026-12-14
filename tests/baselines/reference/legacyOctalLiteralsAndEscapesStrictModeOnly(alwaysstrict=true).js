//// [tests/cases/compiler/legacyOctalLiteralsAndEscapesStrictModeOnly.ts] ////

//// [a.js]
var n1 = 010;
var n2 = 08;
var n3 = -010;
var n4 = 09.5;
var s1 = "\07";
var s2 = "\8";
var s3 = '\0\08\377\9';

// Strict mode code is still checked
function f() {
    "use strict";
    return 010;
}
function g() {
    "\07";
    "use strict";
}
class C {
    m() {
        return "\8" + 08;
    }
}

//// [b.ts]
var m1 = 010;
var m2 = 08;
var t1 = "\07";
var t2 = "\9";


//// [a.js]
"use strict";
var n1 = 8;
var n2 = 8;
var n3 = -8;
var n4 = 9.5;
var s1 = "\07";
var s2 = "\8";
var s3 = '\0\08\377\9';
// Strict mode code is still checked
function f() {
    "use strict";
    return 8;
}
function g() {
    "\07";
    "use strict";
}
class C {
    m() {
        return "\8" + 8;
    }
}
//// [b.js]
"use strict";
var m1 = 8;
var m2 = 8;
var t1 = "\07";
var t2 = "\9";
