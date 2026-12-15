//// [tests/cases/compiler/topLevelReturnByGoal.ts] ////

//// [commonjs.cjs]
return;

//// [package.json]
{ "type": "commonjs" }

//// [commonjs.js]
return;

//// [commonjs.js]
return;

//// [module.mjs]
return;

//// [package.json]
{ "type": "module" }

//// [module.js]
return;

//// [module.js]
export {};
return;


//// [commonjs.cjs]
Object.defineProperty(exports, "__esModule", { value: true });
return;
//// [commonjs.js]
Object.defineProperty(exports, "__esModule", { value: true });
return;
//// [commonjs.js]
Object.defineProperty(exports, "__esModule", { value: true });
return;
//// [module.mjs]
return;
export {};
//// [module.js]
return;
export {};
//// [module.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
return;
