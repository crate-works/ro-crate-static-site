import { strict as assert } from "assert";
import { renderSinglePage } from "../lib/preview.js";

// Layouts are passed in so the test needs no network
const layouts = {
  default: [{ name: "Default group", inputs: ["http://schema.org/name"] }],
  "https://example.org/profile": [
    { name: "About this collection", inputs: ["http://schema.org/name", "http://schema.org/description"] },
  ],
};

const crate = (conformsTo) => ({
  "@context": "https://w3id.org/ro/crate/1.1/context",
  "@graph": [
    { "@id": "ro-crate-metadata.json", "@type": "CreativeWork", conformsTo: { "@id": "https://w3id.org/ro/crate/1.1" }, about: { "@id": "./" } },
    { "@id": "./", "@type": "Dataset", name: "Test", description: "A test", ...(conformsTo ? { conformsTo: { "@id": conformsTo } } : {}) },
  ],
});

describe("renderSinglePage", function () {
  it("groups properties using the layout for the profile the root conforms to", async function () {
    const html = await renderSinglePage({ crate: crate("https://example.org/profile"), layouts });
    assert.match(html, /<div class="property-header-row">About this collection<\/div>/);
    assert.doesNotMatch(html, /Default group/);
  });

  it("uses the default layout when the root conforms to no known profile", async function () {
    const html = await renderSinglePage({ crate: crate("https://example.org/unknown"), layouts });
    assert.match(html, /<div class="property-header-row">Default group<\/div>/);
  });

  it("renders the root as the page and other entities as overlays", async function () {
    const html = await renderSinglePage({ crate: crate(), layouts });
    assert.match(html, /<div id="\.%2F" class="root-entity"/);
    assert.doesNotMatch(html, /<div id="\.%2F" class="entity"/);
    assert.match(html, /<div id="ro-crate-metadata.json" class="entity"/);
  });
});

describe("renderSinglePage file previews", function () {
  const files = {
    "data.csv": "name,note\nAlice,\"<b>bold</b>\"\n",
    "doc.pdf": "%PDF",
    "song.mp3": "",
  };
  const fileCrate = {
    "@context": "https://w3id.org/ro/crate/1.1/context",
    "@graph": [
      { "@id": "ro-crate-metadata.json", "@type": "CreativeWork", conformsTo: { "@id": "https://w3id.org/ro/crate/1.1" }, about: { "@id": "./" } },
      { "@id": "./", "@type": "Dataset", name: "Test", hasPart: Object.keys(files).map((id) => ({ "@id": id })) },
      ...Object.keys(files).map((id) => ({ "@id": id, "@type": "File", name: id })),
    ],
  };

  it("shows CSV files as an escaped table, PDFs in a frame and audio in a player", async function () {
    const html = await renderSinglePage({ crate: fileCrate, layouts, getFileContent: (id) => files[id] });
    assert.match(html, /<th>name<\/th><th>note<\/th>/);
    assert.match(html, /<td>Alice<\/td><td>&lt;b&gt;bold&lt;\/b&gt;<\/td>/);
    assert.match(html, /All 1 rows\./);
    assert.match(html, /<iframe class="file-frame file-frame-pdf" src="doc.pdf" loading="lazy"/);
    assert.match(html, /<audio class="file-audio" controls preload="none" src="song.mp3">/);
  });

  it("shows no CSV table when it can't read the file", async function () {
    const html = await renderSinglePage({ crate: fileCrate, layouts });
    assert.doesNotMatch(html, /<th>name<\/th>/);
  });
});
