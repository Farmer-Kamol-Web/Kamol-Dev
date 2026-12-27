import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireFeature } from "@/lib/features";

const back = () => `/${process.env.ADMIN_PATH}?tab=testimonials`;

async function add(formData: FormData) {
  "use server";
  await requireFeature("testimonials");
  const get = (name: string) => String(formData.get(name) ?? "").trim();
  const data = { name: get("name"), textBn: get("textBn"), textEn: get("textEn") };
  if (Object.values(data).some((v) => !v)) return;
  await db.testimonial.create({ data });
  redirect(`${back()}&saved=1`);
}

async function remove(formData: FormData) {
  "use server";
  await requireFeature("testimonials");
  await db.testimonial.delete({ where: { id: Number(formData.get("id")) } });
  redirect(back());
}

export default async function TestimonialForm() {
  await requireFeature("testimonials");
  const rows = await db.testimonial.findMany({ orderBy: { id: "desc" } });
  const input = "w-full rounded-lg border border-gray-300 px-3 py-2";
  return (
    <div className="space-y-4">
      <form key={rows.length} action={add} className="space-y-2">
        <input name="name" required placeholder="রোগীর নাম (বা আদ্যক্ষর)" className={input} />
        <textarea name="textBn" required rows={3} placeholder="মতামত (বাংলা)" className={input} />
        <textarea name="textEn" required rows={3} placeholder="Review (English)" className={input} />
        <label className="flex gap-2 text-sm"><input type="checkbox" required /> রোগী প্রকাশের অনুমতি দিয়েছেন</label>
        <button className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white">যোগ করুন</button>
      </form>
      {rows.map((r) => (
        <form key={r.id} action={remove} className="rounded-lg border p-3 text-sm">
          <p className="font-semibold">{r.name}</p>
          <p className="mb-2 text-gray-600">{r.textBn}</p>
          <input type="hidden" name="id" value={r.id} />
          <label className="mr-2"><input type="checkbox" required /> নিশ্চিত</label>
          <button className="text-red-600 underline">মুছুন</button>
        </form>
      ))}
    </div>
  );
}
