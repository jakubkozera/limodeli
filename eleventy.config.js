import shop from "./src/_data/shop.js";

const site = new URL("https://jakubkozera.github.io/limodeli/");
const absolute = path => new URL(path.replace(/^\//, ""), site).href;

export default function (config) {
  config.addPassthroughCopy("src/img");
  config.addPassthroughCopy("src/assets");
  for (const name of ["dm-sans", "cormorant-garamond"]) {
    const source = `node_modules/@fontsource-variable/${name}`;
    config.addPassthroughCopy({ [`${source}/LICENSE`]: `fonts/${name}-LICENSE.txt` });
    for (const subset of ["latin", "latin-ext"]) {
      for (const style of name === "dm-sans" ? ["normal"] : ["normal", "italic"]) {
        const file = `${name}-${subset}-wght-${style}.woff2`;
        config.addPassthroughCopy({ [`${source}/files/${file}`]: `fonts/${file}` });
      }
    }
  }
  config.addFilter("absolute", absolute);
  config.addFilter("json", value => JSON.stringify(value).replaceAll("<", "\\u003c"));
  config.addFilter("schema", (path, product, group) => {
    const brand = { "@type": "Brand", name: "Li Modeli", url: site.href, sameAs: [shop.instagram] };
    const base = { "@context": "https://schema.org", url: absolute(path) };
    if (product) return {
      ...base, "@type": "Product", name: product.name, description: product.description,
      image: absolute(`img/${product.image}.webp`), brand
    };
    if (group) return {
      ...base, "@type": "CollectionPage", name: group.name, description: group.description,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: group.products.filter(p => !p.preview).map((p, i) => ({
          "@type": "ListItem", position: i + 1, name: p.name, url: absolute(p.url)
        }))
      }
    };
    return { ...base, "@type": path === "/" ? "WebSite" : "WebPage", name: "Li Modeli", about: brand };
  });
  return { dir: { input: "src" }, pathPrefix: site.pathname };
}
