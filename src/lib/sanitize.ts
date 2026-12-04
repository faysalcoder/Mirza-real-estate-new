import sanitize from "sanitize-html";

/**
 * The one allow-list for rich text saved from the dashboard (plan Global Constraints): the editor's toolbar
 * formatting, links to http(s)/mailto/tel only, images from the media library only, nothing that runs code.
 * Every admin action that saves rich text passes it through here.
 */
export function sanitizeHtml(html: string): string {
  return sanitize(html, {
    allowedTags: ["p", "h2", "h3", "strong", "em", "a", "ul", "ol", "li", "blockquote", "img", "br"],
    allowedAttributes: { a: ["href"], img: ["src", "alt"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesAppliedToAttributes: ["href"],
    allowProtocolRelative: false,
    transformTags: { h1: "h2", b: "strong", i: "em" },
    exclusiveFilter: (frame) => frame.tag === "img" && !/^\/media\/[\w./-]+$/.test(frame.attribs.src ?? ""),
    selfClosing: ["img", "br"],
    parser: { lowerCaseTags: true },
  });
}
