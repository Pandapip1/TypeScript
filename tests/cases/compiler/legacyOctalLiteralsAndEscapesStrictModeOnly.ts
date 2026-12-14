// @target: esnext
// @ignoreDeprecations: 6.0
// @strict: false
// @alwaysStrict: true, false
// @allowJs: true
// @outDir: out

// @filename: a.js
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

// @filename: b.ts
var m1 = 010;
var m2 = 08;
var t1 = "\07";
var t2 = "\9";
