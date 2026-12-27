import { getSite } from "@/lib/getSite";
import { themes } from "@/lib/theme";
import { resetDesign, saveLook } from "./actions";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2";
const seoFields = [["specialty", "বিশেষত্ব (English, যেমন Cardiovascular)"], ["streetAddress", "রাস্তা (English)"], ["addressLocality", "শহর (English)"], ["addressRegion", "জেলা (English)"]] as const;

export default async function LookForm() {
  const site = await getSite();
  const color = site.themeColor ?? "";
  const custom = !themes.some(([v]) => v === color);
  return (
    <>
    <form key={`${color}${site.photo}${site.heroImage}`} action={saveLook} className="space-y-4">
      <fieldset className="space-y-2">
        <legend className="mb-1 font-semibold">থিমের রং</legend>
        {[...themes, ["custom", "নিজের পছন্দ"] as const].map(([value, label]) => (
          <label key={label} className="flex items-center gap-2">
            <input type="radio" name="theme" value={value} defaultChecked={value === "custom" ? custom : value === color} />
            {label}
            {value === "custom" && <input type="color" name="customColor" defaultValue={custom ? color : "#0f766e"} />}
          </label>
        ))}
      </fieldset>
      {([["photo", "ডাক্তারের ছবি"], ["heroImage", "হিরো ছবি"]] as const).map(([key, label]) => (
        <label key={key} className="block font-semibold">
          {label} (JPG, PNG বা WEBP, সর্বোচ্চ ১.৫ MB)
          <img src={site[key]} alt="" className="my-2 h-24 rounded-lg object-cover" />
          <input type="file" name={key} accept="image/jpeg,image/png,image/webp" className="block w-full text-sm font-normal" />
        </label>
      ))}
      <p className="font-semibold">Google সার্চের তথ্য</p>
      {seoFields.map(([key, label]) => (
        <input key={key} name={key} required defaultValue={site.seo[key]} placeholder={label} aria-label={label} className={input} />
      ))}
      <button className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white">সেভ করুন</button>
    </form>
    <form action={resetDesign} className="mt-8 space-y-3 rounded-lg border border-red-200 p-3">
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="sure" required /> আমি নিশ্চিত (রং ও ছবি ডিফল্ট হবে, লেখা তথ্য থাকবে)
      </label>
      <button className="w-full rounded-lg border border-red-600 py-3 font-semibold text-red-700">ডিফল্ট ডিজাইনে ফিরে যান</button>
    </form>
    </>
  );
}
