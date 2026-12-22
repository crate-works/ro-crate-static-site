import { strict as assert } from "assert";
import { execFileSync } from "child_process";
import fs from "fs";

// renderSinglePage uses the precompiled template.js, not template.html. If template.js isn't rebuilt
// after template.html changes, the published library silently renders the old template.
describe("template.js", function () {
  it("is up to date with template.html (run npm run build)", function () {
    const built = execFileSync(process.execPath, ["precompile.js", "template.html"], { encoding: "utf8" });
    assert.ok(built === fs.readFileSync("template.js", "utf8"), "template.js is out of date: run `npm run build`");
  });
});
