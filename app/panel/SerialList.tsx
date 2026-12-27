import { db } from "@/lib/db";
import { requireFeature } from "@/lib/features";
import { getSerialLimit } from "@/lib/serialLimit";

async function remove(formData: FormData) {
  "use server";
  await requireFeature("appointment");
  await db.appointment.delete({ where: { id: Number(formData.get("id")) } });
  const { redirect } = await import("next/navigation");
  redirect(`/${process.env.ADMIN_PATH}?tab=appointment`);
}

async function saveLimit(formData: FormData) {
  "use server";
  await requireFeature("appointment");
  const serialLimit = Number(formData.get("limit"));
  if (!Number.isInteger(serialLimit) || serialLimit < 1 || serialLimit > 500) return;
  const old = (await db.profile.findUnique({ where: { id: 1 } }))?.data as object | undefined;
  const data = { ...old, serialLimit };
  await db.profile.upsert({ where: { id: 1 }, create: { id: 1, data }, update: { data } });
  const { redirect } = await import("next/navigation");
  redirect(`/${process.env.ADMIN_PATH}?tab=appointment&saved=1`);
}

export default async function SerialList() {
  await requireFeature("appointment");
  const limit = await getSerialLimit();
  const today = new Date(new Date(Date.now() + 6 * 3600_000).toISOString().slice(0, 10));
  const rows = await db.appointment.findMany({
    where: { date: { gte: today } },
    include: { chamber: true },
    orderBy: [{ date: "asc" }, { chamberId: "asc" }, { serial: "asc" }],
  });

  return (
    <div className="space-y-2">
      <form action={saveLimit} className="rounded-lg bg-slate-100 p-3">
        <label className="block text-sm font-semibold" htmlFor="limit">দিনে সর্বোচ্চ সিরিয়াল (প্রতি চেম্বারে)</label>
        <div className="mt-2 flex gap-2">
          <input id="limit" key={limit} type="number" name="limit" min={1} max={500} required defaultValue={limit} className="w-28 rounded-lg border border-gray-300 bg-white px-3 py-2" />
          <button className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white">সেভ</button>
        </div>
      </form>
      {!rows.length && <p className="text-gray-600">এখনো কোনো সিরিয়াল নেই।</p>}
      {rows.map((a) => (
        <div key={a.id} className="rounded-lg border p-3">
          <p className="font-semibold">#{a.serial} {a.name}</p>
          <p className="text-sm text-gray-600">{a.date.toISOString().slice(0, 10)} • {a.chamber.nameBn}</p>
          <a href={`tel:${a.phone}`} className="text-sm text-teal-700 underline">{a.phone}</a>
          <details className="text-sm">
            <summary className="cursor-pointer text-red-600">বাতিল</summary>
            <form action={remove}>
              <input type="hidden" name="id" value={a.id} />
              <button className="underline">হ্যাঁ, বাতিল করুন</button>
            </form>
          </details>
        </div>
      ))}
    </div>
  );
}
