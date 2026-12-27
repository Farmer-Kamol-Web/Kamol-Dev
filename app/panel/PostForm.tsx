import { db } from "@/lib/db";
import { deletePost, savePost } from "./postActions";

export default async function PostForm({ editId }: { editId: number }) {
  const posts = await db.post.findMany({ orderBy: { createdAt: "desc" } });
  const post = posts.find((p) => p.id === editId);
  const input = "w-full rounded-lg border border-gray-300 px-3 py-2";
  const panel = `/${process.env.ADMIN_PATH}?tab=blog`;

  return (
    <div className="space-y-6">
      <form action={savePost} className="space-y-3">
        <h2 className="font-bold">{post ? "লেখা সম্পাদনা" : "নতুন লেখা"}</h2>
        <input type="hidden" name="id" value={post?.id ?? 0} />
        <input name="titleBn" required defaultValue={post?.titleBn} placeholder="শিরোনাম (বাংলা)" className={input} />
        <textarea name="contentBn" required rows={6} defaultValue={post?.contentBn} placeholder="লেখা (বাংলা)" className={input} />
        <input name="titleEn" required defaultValue={post?.titleEn} placeholder="Title (English)" className={input} />
        <textarea name="contentEn" required rows={6} defaultValue={post?.contentEn} placeholder="Content (English)" className={input} />
        <label className="block text-sm">ছবি (JPG/PNG/WEBP, ১.৫ MB পর্যন্ত)
          <input type="file" name="image" accept="image/jpeg,image/png,image/webp" className="mt-1 block w-full" />
        </label>
        <label className="flex items-center gap-2"><input type="checkbox" name="published" defaultChecked={post?.published} /> প্রকাশ করুন</label>
        <button className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white">সেভ করুন</button>
        {post && <a href={panel} className="block text-center text-sm underline">বাতিল</a>}
      </form>
      {posts.map((p) => (
        <div key={p.id} className="rounded-lg border p-3">
          <p className="font-semibold">{p.titleBn}</p>
          <p className="text-sm text-gray-500">{p.published ? "প্রকাশিত" : "ড্রাফট"}</p>
          <a href={`${panel}&edit=${p.id}`} className="text-sm text-teal-700 underline">সম্পাদনা</a>
          <form action={deletePost} className="mt-2 flex items-center gap-2 text-sm">
            <input type="hidden" name="id" value={p.id} />
            <label><input type="checkbox" name="sure" required /> নিশ্চিত</label>
            <button className="text-red-600 underline">মুছুন</button>
          </form>
        </div>
      ))}
    </div>
  );
}
