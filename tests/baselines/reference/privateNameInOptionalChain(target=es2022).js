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
class C {
    #f = 1;
    #m() { return this; }
    get #a() { return 2; }
    static #s = 3;
    d;
    test(o, n, f) {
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
    invalid(o) {
        delete o?.#f;
        o?.#f = 2;
    }
}
