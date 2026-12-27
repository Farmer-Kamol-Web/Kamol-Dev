"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

type Post = { slug: string; titleBn: string; titleEn: string; contentBn: string; contentEn: string; image: string };

export function BlogList({ posts }: { posts: Post[] }) {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen py-12">
      <div className="container-custom">
        <h1 className="mb-8 text-center text-3xl font-bold">{t("ব্লগ", "Blog")}</h1>
        {!posts.length && <p className="text-center text-gray-600">{t("এখনো কোনো লেখা নেই।", "No posts yet.")}</p>}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">
              {p.image && <img src={p.image} alt="" className="h-48 w-full object-cover" />}
              <div className="p-5">
                <h2 className="mb-2 font-bold">{t(p.titleBn, p.titleEn)}</h2>
                <p className="line-clamp-3 text-sm text-gray-600">{t(p.contentBn, p.contentEn)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export function BlogPost({ post }: { post: Post }) {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen py-12">
      <article className="container-custom max-w-3xl">
        <Link href="/blog" className="text-sm text-teal-700">← {t("সব লেখা", "All posts")}</Link>
        <h1 className="my-4 text-3xl font-bold">{t(post.titleBn, post.titleEn)}</h1>
        {post.image && <img src={post.image} alt="" className="mb-6 w-full rounded-2xl" />}
        <p className="whitespace-pre-line leading-relaxed text-gray-700">{t(post.contentBn, post.contentEn)}</p>
      </article>
    </main>
  );
}
