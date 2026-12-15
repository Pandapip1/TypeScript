//// [tests/cases/conformance/classes/propertyMemberDeclarations/escapedContextualKeywordClassElementName.ts] ////

//// [valid.js]
class C {
    g\u0065t
    a() { return 1; }
    static g\u0065t
    b() { return 2; }
    s\u0065t /*
    */ c = 3;
    st\u0061tic
    d() { return 4; }
    \u0061sync
    e() { return 5; }
    \u0061ccessor
    f = 6;
    static st\u0061tic
    #g = 7;
}
var o = { g\u0065t: 1, s\u0065t() { return 2; } };

//// [invalid.js]
class D {
    g\u0065t value() {}
    static st\u0061tic value() {}
}


//// [valid.js]
class C {
    g\u0065t;
    a() { return 1; }
    static g\u0065t;
    b() { return 2; }
    s\u0065t; /*
    */
    c = 3;
    st\u0061tic;
    d() { return 4; }
    \u0061sync;
    e() { return 5; }
    \u0061ccessor;
    f = 6;
    static st\u0061tic;
    #g = 7;
}
var o = { g\u0065t: 1, s\u0065t() { return 2; } };
//// [invalid.js]
class D {
    g\u0065t;
    value() { }
    static st\u0061tic;
    value() { }
}
