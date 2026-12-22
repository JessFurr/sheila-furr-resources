const escapeAttr = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

module.exports = {
  eleventyComputed: {
    title: ({ post }) => escapeAttr(`${post.seoTitle || post.title} | Dr. Sheila Cohen Furr, Ph.D.`),
    description: ({ post }) => escapeAttr(post.seoDescription || post.summary || ""),
    schema: ({ post, site }) => {
      const url = `${site.baseUrl}/blog/${post.slug}/`;
      const person = { "@type": "Person", name: "Sheila Cohen Furr, Ph.D." };
      const data = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.seoTitle || post.title,
        description: post.seoDescription || post.summary,
        author: person,
        publisher: person,
        url,
        mainEntityOfPage: url,
        ...(post.publishedAt && { datePublished: post.publishedAt }),
      };
      return JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
    },
  },
};
