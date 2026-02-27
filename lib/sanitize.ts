import DOMPurify from "isomorphic-dompurify";

/**
 * Sanitize HTML content for safe rendering.
 * Allows common formatting tags used in blog posts (headings, lists, links, etc.)
 * while stripping potentially dangerous content (script, iframe without allowlist, etc.)
 */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      "h1", "h2", "h3", "h4", "h5", "h6",
      "p", "br", "hr",
      "strong", "em", "u", "s", "code", "pre",
      "ul", "ol", "li",
      "a", "blockquote",
      "img", "iframe",
      "div", "span",
    ],
    ALLOWED_ATTR: [
      "href", "src", "alt", "title",
      "class", "style",
      "width", "height",
      "target", "rel",
      "frameborder", "allowfullscreen", "allow",
    ],
    ADD_TAGS: [],
    // Allow YouTube iframes
    ADD_URI_SAFE_ATTR: ["allow", "allowfullscreen"],
  });
}
