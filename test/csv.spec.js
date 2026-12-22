import { strict as assert } from "assert";
import { parseCsv, csvPreview } from "../lib/csv.js";

describe("csv", function () {
  it("parses quoted fields with commas, newlines and doubled quotes", function () {
    assert.deepEqual(parseCsv('a,b\r\n"x, y","say ""hi""\nthere"\n1,\n'), [["a", "b"], ["x, y", 'say "hi"\nthere'], ["1", ""]]);
  });

  it("previews the header and first rows, and counts the rest", function () {
    const text = "h1,h2\n" + Array.from({ length: 30 }, (_, i) => `${i},v${i}`).join("\n");
    const preview = csvPreview(text, 5);
    assert.deepEqual(preview.header, ["h1", "h2"]);
    assert.equal(preview.rows.length, 5);
    assert.equal(preview.total, 30);
    assert.equal(csvPreview(undefined), null);
  });
});
