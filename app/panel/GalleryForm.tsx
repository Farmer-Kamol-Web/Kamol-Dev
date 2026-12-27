import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireFeature } from "@/lib/features";
import { uploadImage } from "@/lib/storage";

const back = () => `/${process.env.ADMIN_PATH}?tab=gallery`;

async function add(formData: FormData) {
  "use server";
  await requireFeature("gallery");
  const file = formData.get("image");
  if (!(file instanceof File) || !["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 1.5 * 1024 * 1024) redirect(`${back()}&error=image`);
  let image = "";
  try {
    image = await uploadImage(file, "gallery");
  } catch (e) {
    console.error(e);
    redirect(`${back()}&error=upload`);
  }
  const get = (name: string) => String(formData.get(name) ?? "").trim();
  await db.photo.create({ data: { image, captionBn: get("captionBn"), captionEn: get("captionEn") } });
  redirect(`${back()}&saved=1`);
}

async function remove(formData: FormData) {
  "use server";
  await requireFeature("gallery");
  await db.photo.delete({ where: { id: Number(formData.get("id")) } });
  redirect(back());
}

export default async function GalleryForm() {
  await requireFeature("gallery");
  const photos = await db.photo.findMany({ orderBy: { id: "desc" } });
  const input = "w-full rounded-lg border border-gray-300 px-3 py-2";
  return (
    <div className="space-y-4">
      <form action={add} className="space-y-2">
        <label className="block text-sm">ছবি (JPG/PNG/WEBP, ১.৫ MB পর্যন্ত)
          <input type="file" name="image" required accept="image/jpeg,image/png,image/webp" className="mt-1 block w-full" />
        </label>
        <input name="captionBn" placeholder="ক্যাপশন (বাংলা, ঐচ্ছিক)" className={input} />
        <input name="captionEn" placeholder="Caption (English, optional)" className={input} />
        <button className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white">যোগ করুন</button>
      </form>
      <div className="grid grid-cols-2 gap-3">
        {photos.map((p) => (
          <form key={p.id} action={remove}>
            <img src={p.image} alt={p.captionBn} className="h-32 w-full rounded-lg object-cover" />
            <input type="hidden" name="id" value={p.id} />
            <label className="mr-2 text-sm"><input type="checkbox" required /> নিশ্চিত</label>
            <button className="text-sm text-red-600 underline">মুছুন</button>
          </form>
        ))}
      </div>
    </div>
  );
}
