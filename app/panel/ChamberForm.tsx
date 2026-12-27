import { db } from "@/lib/db";
import { getSite } from "@/lib/getSite";
import { saveChambers } from "./actions";
import { chamberFields } from "./chamberFields";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2";

export default async function ChamberForm() {
  const site = await getSite();
  const rows = await db.chamber.findMany({ orderBy: { order: "asc" } });
  const note = ((await db.profile.findUnique({ where: { id: 1 } }))?.data ?? {}) as { manualNotice?: { enabled: boolean; bn: string; en: string } };
  const first = { nameBn: site.hospital.bn, nameEn: site.hospital.en, addressBn: site.chamberFullAddress.bn, addressEn: site.chamberFullAddress.en, dayBn: site.day.bn, dayEn: site.day.en, timeBn: site.timeRange.bn, timeEn: site.timeRange.en, mapUrl: site.mapUrl };
  const items: Record<string, unknown>[] = [...(rows.length ? rows : [first]), {}];
  return (
    <form action={saveChambers} className="space-y-4">
      <p className="text-sm text-gray-600">প্রথম চেম্বারটি হোম পেজ ও ফুটারে দেখাবে। মুছতে সব ঘর (ম্যাপ ও তারিখসহ) খালি করুন।</p>
      {items.map((c, i) => (
        <fieldset key={`${i}-${String(c.id)}`} className="space-y-2 rounded-lg border border-gray-200 p-3">
          <legend className="px-1 font-semibold">চেম্বার {i + 1}</legend>
          <input type="hidden" name={`${i}.id`} defaultValue={String(c.id ?? "")} />
          {chamberFields.map(([key, label]) => (
            <input key={key} name={`${i}.${key}`} defaultValue={String(c[key] ?? "")} placeholder={label} aria-label={label} className={input} />
          ))}
          <input name={`${i}.mapUrl`} type="url" defaultValue={String(c.mapUrl ?? "")} placeholder="Google Map লিংক (ঐচ্ছিক)" className={input} />
          <label className="block text-sm">
            এই তারিখে বন্ধ (ঐচ্ছিক)
            <input name={`${i}.closedOn`} type="date" defaultValue={c.closedOn instanceof Date ? c.closedOn.toISOString().slice(0, 10) : ""} className={input} />
          </label>
        </fieldset>
      ))}
      <fieldset className="space-y-2 rounded-lg border border-amber-300 p-3">
        <legend className="px-1 font-semibold">সাইটের নোটিশ</legend>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="noticeOn" defaultChecked={note.manualNotice?.enabled} /> সব পেজের ওপরে দেখাও
        </label>
        <input name="noticeBn" defaultValue={note.manualNotice?.bn} placeholder="নোটিশ (বাংলা)" className={input} />
        <input name="noticeEn" defaultValue={note.manualNotice?.en} placeholder="Notice" className={input} />
      </fieldset>
      <label className="block font-semibold">
        চেম্বার পেজের নিচের নোট
        <textarea name="noteBn" required defaultValue={site.chamberNote.bn} className={input + " font-normal"} />
        <textarea name="noteEn" required defaultValue={site.chamberNote.en} className={input + " font-normal"} />
      </label>
      <button className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white">সেভ করুন</button>
    </form>
  );
}
