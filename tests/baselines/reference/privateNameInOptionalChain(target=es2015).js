//// [tests/cases/conformance/classes/members/privateNames/privateNameInOptionalChain.ts] ////

//// [privateNameInOptionalChain.ts]
// A private name may appear in an optional chain (OptionalChain: ?. PrivateIdentifier). Where private names are
// lowered, the null check of the chain is kept.

class C {
    #f = 1;
    #m() { return this; }
    get #a() { return 2; }
    static #s = 3;
    d?: C;

    test(o: C | undefined, n: { c?: C }, f: () => C | undefined) {
        o?.#f;
        o?.#m();
        o?.#m().#f;
        o?.#a;
        o?.d?.#f;
        o?.d.#m().#f;
        n.c?.#f;
        f()?.#f;
        f()?.#m()?.#m();
        this?.#f;
        C?.#s;
        o?.#m.call(o);
    }

    invalid(o: C | undefined) {
        delete o?.#f;
        o?.#f = 2;
    }
}


//// [privateNameInOptionalChain.js]
"use strict";
// A private name may appear in an optional chain (OptionalChain: ?. PrivateIdentifier). Where private names are
// lowered, the null check of the chain is kept.
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _C_instances, _a, _C_f, _C_m, _C_a_get, _C_s;
class C {
    constructor() {
        _C_instances.add(this);
        _C_f.set(this, 1);
    }
    test(o, n, f) {
        var _b, _c, _d, _e, _f, _g;
        o === null || o === void 0 ? void 0 : __classPrivateFieldGet(o, _C_f, "f");
        o === null || o === void 0 ? void 0 : __classPrivateFieldGet(o, _C_instances, "m", _C_m).call(o);
        o === null || o === void 0 ? void 0 : __classPrivateFieldGet(__classPrivateFieldGet(o, _C_instances, "m", _C_m).call(o), _C_f, "f");
        o === null || o === void 0 ? void 0 : __classPrivateFieldGet(o, _C_instances, "a", _C_a_get);
        (_b = o === null || o === void 0 ? void 0 : o.d) === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _C_f, "f");
        o === null || o === void 0 ? void 0 : __classPrivateFieldGet(__classPrivateFieldGet((_c = o.d), _C_instances, "m", _C_m).call(_c), _C_f, "f");
        (_d = n.c) === null || _d === void 0 ? void 0 : __classPrivateFieldGet(_d, _C_f, "f");
        (_e = f()) === null || _e === void 0 ? void 0 : __classPrivateFieldGet(_e, _C_f, "f");
        (_g = (_f = f()) === null || _f === void 0 ? void 0 : __classPrivateFieldGet(_f, _C_instances, "m", _C_m).call(_f)) === null || _g === void 0 ? void 0 : __classPrivateFieldGet(_g, _C_instances, "m", _C_m).call(_g);
        this === null || this === void 0 ? void 0 : __classPrivateFieldGet(this, _C_f, "f");
        _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "f", _C_s);
        o === null || o === void 0 ? void 0 : __classPrivateFieldGet(o, _C_instances, "m", _C_m).call(o);
    }
    invalid(o) {
        delete (o === null || o === void 0 ? void 0 : __classPrivateFieldGet(o, _C_f, "f"));
        __classPrivateFieldSet(o, _C_f, 2, "f");
    }
}
_a = C, _C_f = new WeakMap(), _C_instances = new WeakSet(), _C_m = function _C_m() { return this; }, _C_a_get = function _C_a_get() { return 2; };
_C_s = { value: 3 };
