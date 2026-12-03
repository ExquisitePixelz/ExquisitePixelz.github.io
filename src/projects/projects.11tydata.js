// Settings shared by every project in this folder.
// `hidden: true` in a project's front matter keeps it off the site
// (no page, not on the home grid) until it's ready.
module.exports = {
  layout: "project.njk",
  eleventyComputed: {
    permalink: (data) => (data.hidden ? false : `/${data.page.fileSlug}.html`),
  },
};
