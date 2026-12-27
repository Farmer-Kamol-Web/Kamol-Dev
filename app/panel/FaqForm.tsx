import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireFeature } from "@/lib/features";

const fields = [
  ["questionBn", "প্রশ্ন (বাংলা)"],
  ["answerBn", "উত্তর (বাংলা)"],
  ["questionEn", "Question (English)"],
  ["answerEn", "Answer (English)"],
] as const;

async function save(formData: FormData) {
  "use server";
  await requireFeature("faq");
  const id = Number(formData.get("id"));
  if (formData.get("intent") === "delete") {
    await db.faq.delete({ where: { id } });
  } else {
    const data = Object.fromEntries(fields.map(([key]) => [key, String(formData.get(key) ?? "").trim()])) as Record<(typeof fields)[number][0], string>;
    if (Object.values(data).some((v) => !v)) return;
    if (id) await db.faq.update({ where: { id }, data });
    else await db.faq.create({ data });
  }
  redirect(`/${process.env.ADMIN_PATH}?tab=faq&saved=1`);
}

export default async function FaqForm() {
  await requireFeature("faq");
  const rows = await db.faq.findMany({ orderBy: { id: "asc" } });
  return (
    <div className="space-y-4">
      {[...rows, null].map((row) => (
        <form key={row ? JSON.stringify(row) : `new-${rows.length}`} action={save} className="space-y-2 rounded-lg border p-3">
          <p className="font-semibold">{row ? "প্রশ্ন সম্পাদনা" : "নতুন প্রশ্ন"}</p>
          <input type="hidden" name="id" value={row?.id ?? 0} />
          {fields.map(([key, label]) => (
            <textarea key={key} name={key} required rows={2} placeholder={label} aria-label={label} defaultValue={row?.[key]} className="w-full rounded-lg border border-gray-300 px-3 py-2" />
          ))}
          <button className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white">সেভ</button>
          {row && <button name="intent" value="delete" formNoValidate className="ml-4 text-sm text-red-600 underline">মুছুন</button>}
        </form>
      ))}
    </div>
  );
}
