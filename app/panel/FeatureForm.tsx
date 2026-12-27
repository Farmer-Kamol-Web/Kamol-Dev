import { enabledFeatures, features } from "@/lib/features";
import { saveFeatures } from "./actions";

export default async function FeatureForm() {
  const on = (await enabledFeatures()).map((f) => f.key);
  return (
    <form action={saveFeatures} className="space-y-3">
      {features.map((f) => (
        <label key={f.key} className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3">
          {f.label}
          <input type="checkbox" name={f.key} defaultChecked={on.includes(f.key)} className="h-5 w-5 accent-teal-700" />
        </label>
      ))}
      <button className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white">সেভ করুন</button>
    </form>
  );
}
