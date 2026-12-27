import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";
import PhotoGrid from "./PhotoGrid";

async function Content() {
  await connection();
  if (!(await db.feature.findUnique({ where: { key: "gallery" } }))?.enabled) notFound();
  return <PhotoGrid photos={await db.photo.findMany({ orderBy: { id: "desc" } })} />;
}

export default function Page() {
  return (
    <Suspense fallback={<p className="p-8 text-center">লোড হচ্ছে…</p>}>
      <Content />
    </Suspense>
  );
}
