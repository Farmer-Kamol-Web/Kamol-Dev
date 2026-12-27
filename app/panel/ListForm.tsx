import { getSite } from "@/lib/getSite";
import { saveList } from "./actions";
import { lists } from "./lists";

export default async function ListForm({ kind }: { kind: keyof typeof lists }) {
  const items: Record<string, string>[] = (await getSite())[kind];
  return (
    <form action={saveList} className="space-y-4">
      <input type="hidden" name="kind" value={kind} />
      <p className="text-sm text-gray-600">মুছতে চাইলে সারির সব ঘর খালি করুন। আরও যোগ করতে আগে সেভ করুন, নতুন খালি সারি আসবে।</p>
      {[...items, {}, {}].map((item: Record<string, string>, i) => (
        <fieldset key={`${i}-${Object.values(item).join()}`} className="space-y-2 rounded-lg border border-gray-200 p-3">
          <label className="text-sm">
            ক্রম <input name={`${i}.order`} type="number" defaultValue={i + 1} className="w-20 rounded border border-gray-300 px-2 py-1" />
          </label>
          {lists[kind].map(([key, label]) => (
            <input key={key} name={`${i}.${key}`} defaultValue={item[key]} placeholder={label} aria-label={label} className="w-full rounded-lg border border-gray-300 px-3 py-2" />
          ))}
        </fieldset>
      ))}
      <button className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white">সেভ করুন</button>
    </form>
  );
}
