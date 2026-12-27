import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";
import BookingForm from "./BookingForm";

async function Content() {
  await connection();
  if (!(await db.feature.findUnique({ where: { key: "appointment" } }))?.enabled) notFound();
  const chambers = await db.chamber.findMany({ orderBy: { order: "asc" }, select: { id: true, nameBn: true, nameEn: true, dayBn: true, dayEn: true, timeBn: true, timeEn: true } });
  const now = Date.now() + 6 * 3600_000;
  const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
  return <BookingForm chambers={chambers} min={iso(now)} max={iso(now + 30 * 86400_000)} />;
}

export default function Page() {
  return (
    <Suspense fallback={<p className="p-8 text-center">লোড হচ্ছে…</p>}>
      <Content />
    </Suspense>
  );
}
