"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireFeature } from "@/lib/features";
import { uploadImage } from "@/lib/storage";

const back = () => `/${process.env.ADMIN_PATH}?tab=blog`;

export async function savePost(formData: FormData) {
  await requireFeature("blog");
  const get = (name: string) => String(formData.get(name) ?? "").trim();
  const id = Number(get("id"));
  const data = { titleBn: get("titleBn"), titleEn: get("titleEn"), contentBn: get("contentBn"), contentEn: get("contentEn") };
  const form = id ? `${back()}&edit=${id}` : back();
  if (Object.values(data).some((v) => !v)) redirect(`${form}&error=post`);

  let image: string | undefined;
  const file = formData.get("image");
  if (file instanceof File && file.size > 0) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 1.5 * 1024 * 1024) redirect(`${form}&error=image`);
    try {
      image = await uploadImage(file, "post");
    } catch (e) {
      console.error(e);
      redirect(`${form}&error=upload`);
    }
  }

  const row = { ...data, published: formData.get("published") === "on", ...(image ? { image } : {}) };
  if (id) await db.post.update({ where: { id }, data: row });
  else await db.post.create({ data: { ...row, slug: `post-${Date.now().toString(36)}` } });
  updateTag("site");
  redirect(`${back()}&saved=1`);
}

export async function deletePost(formData: FormData) {
  await requireFeature("blog");
  if (formData.get("sure") !== "on") redirect(back());
  await db.post.delete({ where: { id: Number(formData.get("id")) } });
  updateTag("site");
  redirect(`${back()}&saved=1`);
}
