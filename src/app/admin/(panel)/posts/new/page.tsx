import Link from "next/link";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireUser } from "@/lib/admin/guard";
import { savePost } from "../actions";
import { authorOptions, todayInNewYork } from "../options";
import { PostForm } from "../PostForm";

export default async function NewPostPage() {
  await requireUser();
  return (
    <div>
      <Link href="/admin/posts" className="text-primary underline underline-offset-4">← Blog posts</Link>
      <div className="mt-4"><PageHeader title="Write a post" intro="Saved as a draft: preview it, then publish when it is ready." /></div>
      <PostForm action={savePost.bind(null, null)} values={null} cover={null} authorOptions={await authorOptions()} today={todayInNewYork()} />
    </div>
  );
}
