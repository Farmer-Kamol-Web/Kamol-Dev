import { BlogList } from "@/components/BlogView";
import { getPosts } from "@/lib/posts";

export default async function Page() {
  return <BlogList posts={await getPosts()} />;
}
