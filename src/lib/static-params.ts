/**
 * Cache Components refuses a dynamic route whose generateStaticParams returns nothing. With no published items
 * yet (a new database, or every listing unpublished), one placeholder param prerenders the route's 404 page.
 */
export function atLeastOne<T>(params: T[], placeholder: T): T[] {
  return params.length > 0 ? params : [placeholder];
}
