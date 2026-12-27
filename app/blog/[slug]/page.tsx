import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BlogPost } from "@/components/BlogView";
import { getPosts } from "@/lib/posts";

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) notFound();
  return <BlogPost post={post} />;
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="p-8 text-center">লোড হচ্ছে…</p>}>
      <Content params={params} />
    </Suspense>
  );
}
