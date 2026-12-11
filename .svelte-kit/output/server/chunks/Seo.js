import { G as head, K as attr } from "./index2.js";
import { m as escape_html } from "./context.js";
function Seo($$renderer, $$props) {
  let {
    title,
    description,
    path = "/",
    image = "https://joshnicholas.com/blueyellow.jpg",
    noindex = false
  } = $$props;
  const url = `https://joshnicholas.com${path}`;
  head("gsrl61", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>${escape_html(title)}</title>`);
    });
    $$renderer2.push(`<meta name="description"${attr("content", description)}/> <link rel="canonical"${attr("href", url)}/> `);
    if (noindex) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<meta name="robots" content="noindex, nofollow"/>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <meta property="og:type" content="website"/> <meta property="og:title"${attr("content", title)}/> <meta property="og:description"${attr("content", description)}/> <meta property="og:url"${attr("content", url)}/> <meta property="og:image"${attr("content", image)}/> <meta name="twitter:card" content="summary_large_image"/> <meta name="twitter:title"${attr("content", title)}/> <meta name="twitter:description"${attr("content", description)}/> <meta name="twitter:image"${attr("content", image)}/>`);
  });
}
export {
  Seo as S
};
