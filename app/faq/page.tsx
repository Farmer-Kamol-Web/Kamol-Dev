import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";
import FaqList from "./FaqList";

async function Content() {
  await connection();
  if (!(await db.feature.findUnique({ where: { key: "faq" } }))?.enabled) notFound();
  return <FaqList rows={await db.faq.findMany({ orderBy: { id: "asc" } })} />;
}

export default function Page() {
  return (
    <Suspense fallback={<p className="p-8 text-center">লোড হচ্ছে…</p>}>
      <Content />
    </Suspense>
  );
}
