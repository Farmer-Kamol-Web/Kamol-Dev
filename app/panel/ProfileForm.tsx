import type { Site } from "@/lib/getSite";
import { saveProfile } from "./actions";
import { bilingual, single } from "./fields";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2";

export default function ProfileForm({ site }: { site: Site }) {
  const values = { ...site, phone1: site.phones[0]?.number, phone2: site.phones[1]?.number };
  return (
    <form action={saveProfile} className="space-y-4">
      {bilingual.map(([key, label]) => (
        <fieldset key={key} className="space-y-2">
          <legend className="mb-1 font-semibold">{label}</legend>
          {(["bn", "en"] as const).map((lang) => (
            <textarea key={lang} name={`${key}.${lang}`} required rows={key === "bio" ? 4 : 1} defaultValue={site[key][lang]} aria-label={`${label} ${lang}`} placeholder={lang === "bn" ? "বাংলা" : "English"} className={input} />
          ))}
        </fieldset>
      ))}
      {single.map(([key, label]) => (
        <label key={key} className="block font-semibold">
          {label}
          <input name={key} required defaultValue={values[key]} className={input + " font-normal"} />
        </label>
      ))}
      <button className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white">সেভ করুন</button>
    </form>
  );
}
