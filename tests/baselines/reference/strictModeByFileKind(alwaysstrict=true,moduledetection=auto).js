//// [tests/cases/compiler/strictModeByFileKind.ts] ////

//// [sloppy.js]
var o = {};
with (o) {}
var n = 010;

//// [script.cjs]
with (o) {}
var m = 010;

//// [directive.js]
"use strict";
with (o) {}
var d = 010;

//// [module.js]
export {};
with (o) {}
var e = 010;

//// [module.mjs]
with (o) {}
var f = 010;

//// [script.ts]
with (o) {}
var g = 010;


//// [sloppy.js]
var o = {};
with (o) { }
var n = 8;
//// [script.cjs]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
with (o) { }
var m = 8;
//// [directive.js]
"use strict";
with (o) { }
var d = 8;
//// [module.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
with (o) { }
var e = 8;
//// [module.mjs]
with (o) { }
var f = 8;
export {};
//// [script.js]
"use strict";
with (o) { }
var g = 8;
