import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { load } from "cheerio";

const read = file => readFileSync(`_site/${file}`, "utf8");
const site = "https://jakubkozera.github.io/limodeli/";

test("Published pages have working project links and canonical SEO metadata", () => {
  const sitemap = load(read("sitemap.xml"), { xml: true });
  const indexed = new Set(sitemap("loc").map((_, loc) => sitemap(loc).text()).get());
  const titles = new Set();
  for (const file of readdirSync("_site", { recursive: true }).filter(name => name.endsWith(".html"))) {
    const $ = load(read(file));
    const url = site + file.replace(/index\.html$/, "");
    assert.equal($("link[rel=canonical]").attr("href"), url);
    assert.equal($("h1").length, 1, file);
    assert.ok($("meta[name=description]").attr("content"), file);
    assert.ok(!titles.has($("title").text()), file);
    titles.add($("title").text());
    const hidden = $("meta[name=robots]").attr("content").includes("noindex");
    assert.equal(indexed.delete(url), !hidden, url);
    if (!hidden) {
      const schema = JSON.parse($("script[type='application/ld+json']").text());
      assert.equal(schema.url, url);
      assert.equal(schema.offers, undefined);
    }
    for (const element of $("a[href], img[src], link[rel=stylesheet], link[rel=icon], script[src]")) {
      const target = element.attribs.href ?? element.attribs.src;
      if (/^(https:|#)/.test(target)) continue;
      assert.ok(target.startsWith("/limodeli/"), `${file}: ${target}`);
      const path = target.split("#")[0].replace("/limodeli/", "_site/");
      assert.ok(existsSync(path.endsWith("/") ? path + "index.html" : path), path);
    }
  }
  assert.equal(indexed.size, 0, "Sitemap contains missing pages");
});

test("Wedding collection includes both types of jewellery; placeholders cannot be purchased or indexed", () => {
  const $ = load(read("kolekcja-slubna/index.html"));
  assert.match($("article").text(), /Kolczyki/);
  assert.match($("article").text(), /Naszyjnik/);
  const shop = load(read("sklep/index.html"));
  for (const link of shop("article a:has(.badge)")) {
    const detail = load(read(link.attribs.href.slice("/limodeli/".length) + "index.html"));
    assert.match(detail("meta[name=robots]").attr("content"), /noindex/);
    assert.equal(detail("#cart button:disabled").length, 1);
    assert.equal(detail("form").length, 0);
  }
});
