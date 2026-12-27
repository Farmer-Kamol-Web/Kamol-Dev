import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";
import ReviewList from "./ReviewList";

async function Content() {
  await connection();
  if (!(await db.feature.findUnique({ where: { key: "testimonials" } }))?.enabled) notFound();
  return <ReviewList rows={await db.testimonial.findMany({ orderBy: { id: "desc" } })} />;
}

export default function Page() {
  return (
    <Suspense fallback={<p className="p-8 text-center">লোড হচ্ছে…</p>}>
      <Content />
    </Suspense>
  );
}
