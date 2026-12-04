import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ConfirmButton } from "@/components/admin/ui/ConfirmButton";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { mediaItem } from "@/lib/admin/media-items";
import { savedByLine } from "@/lib/admin/saved-by";
import { deletePost, savePost } from "../actions";
import { authorOptions, todayInNewYork } from "../options";
import { PostForm } from "../PostForm";

export default async function EditPostPage(props: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  await requireUser();
  const id = Number((await props.params).id);
  const { created } = await props.searchParams;
  const [row] = Number.isInteger(id) ? await db.select().from(schema.posts).where(eq(schema.posts.id, id)).limit(1) : [];
  if (!row) notFound();
  const [cover, authors, savedBy] = await Promise.all([mediaItem(row.coverMediaId), authorOptions(), savedByLine(row.updatedBy, row.updatedAt)]);
  return (
    <div>
      <Link href="/admin/posts" className="text-primary underline underline-offset-4">← Blog posts</Link>
      <div className="mt-4"><PageHeader title={row.title} /></div>
      <PostForm action={savePost.bind(null, id)} values={row} cover={cover} authorOptions={authors} today={todayInNewYork()} savedBy={savedBy} initialMessage={created ? "Saved." : undefined} />
      <form action={deletePost.bind(null, id)} className="mt-8 bg-white p-5 shadow-card">
        <h2 className="mb-3 font-semibold">Delete this post</h2>
        <ConfirmButton message="Delete this post? This cannot be undone.">Delete post</ConfirmButton>
      </form>
    </div>
  );
}
