import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { PostView } from "@/components/blog/PostView";
import { ListingView } from "@/components/listings/ListingView";
import { queryListingById } from "@/data/queries/listings";
import { queryPageById } from "@/data/queries/pages";
import { queryPostById } from "@/data/queries/posts";
import { currentUser } from "@/lib/admin/guard";

// Drafts, as the public site would show them, for signed-in dashboard users only. Read on every request (never
// cached) so it shows the latest save; hidden from search engines.
export const instant = false;
export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };

export default async function PreviewPage(props: { params: Promise<{ kind: string; id: string }> }) {
  if (!(await currentUser())) notFound();
  const { kind, id: rawId } = await props.params;
  const id = Number(rawId);
  if (!Number.isInteger(id)) notFound();
  const view =
    kind === "post" ? await queryPostById(id).then((p) => (p ? <PostView post={p} /> : null))
    : kind === "listing" ? await queryListingById(id).then((l) => (l ? <ListingView listing={l} /> : null))
    : kind === "page" ? await queryPageById(id).then((p) => (p ? <PageFromBlocks page={p} path={`/${p.slug}`} /> : null))
    : null;
  if (!view) notFound();
  return (
    <>
      <p className="fixed inset-x-0 bottom-0 z-50 bg-accent py-2 text-center font-semibold text-ink shadow-card md:bottom-auto md:top-0">
        Preview — not published
      </p>
      {view}
    </>
  );
}
