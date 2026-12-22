const PROJECT_ID = "qq2kwtv4";
const DATASET = "production";
const API_VERSION = "2025-02-19";

const QUERY = `*[_type == "post" && defined(slug.current)]
  | order(coalesce(publishedAt, "0000") desc, undatedOrder asc) {
  title, cardTitle, category, summary, publishedAt, _updatedAt, seoTitle, seoDescription,
  "slug": slug.current,
  "image": image.asset->url,
  body[]{..., _type == "image" => {alt, "url": asset->url}}
}`;

module.exports = async function () {
  const { toHTML, escapeHTML, uriLooksSafe } = await import("@portabletext/to-html");

  const components = {
    types: {
      image: ({ value }) =>
        value.url
          ? `<p><img src="${escapeHTML(value.url)}?w=1640&fit=max&auto=format" alt="${escapeHTML(value.alt || "")}" loading="lazy"></p>`
          : "",
    },
    block: {
      blockquote: ({ children }) => `<blockquote><p>${children}</p></blockquote>`,
    },
    list: {
      bullet: ({ children }) => `<ul class="post-list">${children}</ul>`,
      number: ({ children }) => `<ol class="post-list">${children}</ol>`,
    },
    marks: {
      link: ({ children, value }) =>
        uriLooksSafe(value?.href || "")
          ? `<a href="${escapeHTML(value.href)}">${children}</a>`
          : children,
    },
  };

  const url = `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}?perspective=published&query=${encodeURIComponent(QUERY)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Sanity returned ${response.status}: ${await response.text()}`);
  const { result } = await response.json();
  // An empty answer must stop the build, or the deploy would remove every post from the live site.
  if (!result?.length) throw new Error("Sanity returned no blog posts");

  return result.map((post) => ({
    ...post,
    image: post.image && `${post.image}?w=640&h=640&fit=max&auto=format`,
    dateLabel:
      post.publishedAt &&
      new Date(`${post.publishedAt}T00:00:00Z`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      }),
    html: toHTML(post.body || [], { components }).replaceAll("</blockquote><blockquote>", ""),
  }));
};
