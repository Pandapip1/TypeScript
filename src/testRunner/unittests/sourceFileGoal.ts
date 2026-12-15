import * as ts from "../_namespaces/ts.js";

describe("unittests:: sourceFileGoal", () => {
    function goalOf(fileName: string, text: string, options?: Partial<ts.CreateSourceFileOptions>) {
        return ts.createSourceFile(fileName, text, { languageVersion: ts.ScriptTarget.Latest, ...options }).goal;
    }

    it("follows the extension", () => {
        assert.strictEqual(goalOf("/a.mjs", "var x;"), "module");
        assert.strictEqual(goalOf("/a.mts", "var x;"), "module");
        assert.strictEqual(goalOf("/a.cjs", "export {};"), "commonjs");
        assert.strictEqual(goalOf("/a.cts", "export {};"), "commonjs");
    });

    it("follows the package.json type of other files", () => {
        assert.strictEqual(goalOf("/a.js", "var x;", { packageJsonType: "module" }), "module");
        assert.strictEqual(goalOf("/a.ts", "export {};", { packageJsonType: "commonjs" }), "commonjs");
    });

    it("detects module syntax without a package.json type", () => {
        assert.strictEqual(goalOf("/a.js", "var x;"), "commonjs");
        assert.strictEqual(goalOf("/a.js", "export {};"), "module");
        assert.strictEqual(goalOf("/a.js", "import x from 'x';"), "module");
        assert.strictEqual(goalOf("/a.js", "import.meta.url;"), "module");
        assert.strictEqual(goalOf("/a.js", "function f() { return import.meta; }"), "module");
        assert.strictEqual(goalOf("/a.js", "await 0;"), "module");
        assert.strictEqual(goalOf("/a.js", "for await (const x of []);"), "module");
        assert.strictEqual(goalOf("/a.js", "async function f() { await 0; }"), "commonjs");
        assert.strictEqual(goalOf("/a.js", "var o = await {};"), "module");
        assert.strictEqual(goalOf("/a.js", "await (0);"), "commonjs");
        assert.strictEqual(goalOf("/a.js", "const require = 1;"), "module");
        assert.strictEqual(goalOf("/a.js", "class exports {}"), "module");
        assert.strictEqual(goalOf("/a.js", "var require = 1;"), "commonjs");
        assert.strictEqual(goalOf("/a.ts", "import type { X } from 'x';"), "commonjs");
        assert.strictEqual(goalOf("/a.ts", "export = 1;"), "commonjs");
    });

    it("uses the goal the host gives", () => {
        assert.strictEqual(goalOf("/a.mjs", "var x;", { goal: "script" }), "script");
        assert.strictEqual(goalOf("/a.js", "export {};", { goal: "commonjs" }), "commonjs");
    });

    it("keeps the goal across incremental reparses", () => {
        const file = ts.createSourceFile("/a.js", "var x;", { languageVersion: ts.ScriptTarget.Latest, goal: "script" });
        const updated = ts.updateSourceFile(file, "export {};", { span: { start: 0, length: 6 }, newLength: 10 });
        assert.strictEqual(updated.goal, "script");
    });
});
