import { readFileSync } from "node:fs";

const encodePath = (p) => p.split("/").map(encodeURIComponent).join("/");
const escapeAttr = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default function (eleventyConfig) {
  // Files copied to the site as they are. Only web-ready images are published;
  // the original PNG/JPG/GIF files stay in the repo but are not uploaded.
  eleventyConfig.addPassthroughCopy("Assets/ico");
  eleventyConfig.addPassthroughCopy("Assets/**/*.{webp,svg}");
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("CNAME");

  // All visible projects, in the order given by `order:` in each file.
  eleventyConfig.addCollection("projects", (api) =>
    api
      .getFilteredByGlob("src/projects/*.md")
      .filter((p) => !p.data.hidden)
      .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999))
  );

  // "/theforagerstrail.html" -> "/theforagerstrail", "/index.html" -> "/"
  // (hidden pages have no URL, so `url` can be false)
  eleventyConfig.addFilter("cleanUrl", (url) =>
    typeof url === "string" ? url.replace(/index\.html$/, "").replace(/\.html$/, "") : ""
  );

  eleventyConfig.addFilter("encodePath", encodePath);

  // {% img "/Assets/x.webp", "Alt text", "extra classes", true %}
  // Adds width/height (from `npm run images`) and lazy loading.
  eleventyConfig.addShortcode("img", (src, alt = "", cls = "", eager = false) => {
    const sizes = JSON.parse(readFileSync("src/_data/imageSizes.json", "utf8"));
    const size = sizes[src];
    const dims = size ? ` width="${size.width}" height="${size.height}"` : "";
    const loading = eager ? "" : ` loading="lazy"`;
    return `<img src="${encodePath(src)}" alt="${escapeAttr(alt)}" class="img-fluid ${cls}"${dims}${loading} decoding="async">`;
  });

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
