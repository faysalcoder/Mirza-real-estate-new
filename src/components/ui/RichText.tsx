import clsx from "clsx";
import type { HTMLAttributes } from "react";
import { getSite } from "@/data";
import { fillTokens } from "@/lib/tokens";

/**
 * Rich-text HTML from the dashboard (sanitised when it was saved) with the {{tokens}} filled in.
 * `className` sets the paragraph type (callers keep their own sizes); `.rich-text` styles headings, lists, links.
 */
export async function RichText({ html, className, ...rest }: { html: string } & Omit<HTMLAttributes<HTMLDivElement>, "dangerouslySetInnerHTML">) {
  const site = await getSite();
  return <div {...rest} className={clsx("rich-text", className)} dangerouslySetInnerHTML={{ __html: fillTokens(html, site) }} />;
}

/** True when the HTML is one plain paragraph: a short intro the model sets in Bebas rather than body type. */
export function isSingleParagraph(html: string): boolean {
  return /^<p>(?:(?!<p>|<\/p>)[\s\S])*<\/p>$/.test(html.trim());
}
