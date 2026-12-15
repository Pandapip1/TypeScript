//// [tests/cases/compiler/strictModeByFileKind.ts] ////

//// [script.cjs]
var o = {};
with (o) {}
var n = 010;
class C {
    m() {
        with (o) {}
        return 010;
    }
}
function f() {
    "use strict";
    with (o) {}
    return 010;
}

//// [directive.cjs]
"use strict";
var o = {};
with (o) {}
var n = 010;

//// [module.mjs]
var o = {};
with (o) {}
var n = 010;

//// [script.ts]
var o = {};
with (o) {}
var n = 010;

//// [module.mts]
var o = {};
with (o) {}
var n = 010;

//// [commonjs.cts]
var o = {};
with (o) {}
var n = 010;

//// [component.tsx]
var o = {};
with (o) {}
var n = 010;
var e = <div />;

//// [package.json]
{ "name": "react", "version": "1.0.0", "exports": { "./jsx-runtime": { "types": "./jsx-runtime.d.ts", "default": "./jsx-runtime.js" } } }

//// [jsx-runtime.d.ts]
export namespace JSX {
    interface IntrinsicElements {
        [name: string]: any;
    }
}
export declare function jsx(...args: any[]): any;
export declare function jsxs(...args: any[]): any;
export declare const Fragment: any;


//// [script.cjs]
Object.defineProperty(exports, "__esModule", { value: true });
var o = {};
with (o) { }
var n = 8;
class C {
    m() {
        with (o) { }
        return 8;
    }
}
function f() {
    "use strict";
    with (o) { }
    return 8;
}
//// [directive.cjs]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var o = {};
with (o) { }
var n = 8;
//// [script.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var o = {};
with (o) { }
var n = 8;
//// [commonjs.cjs]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var o = {};
with (o) { }
var n = 8;
//// [component.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
var o = {};
with (o) { }
var n = 8;
var e = (0, jsx_runtime_1.jsx)("div", {});
