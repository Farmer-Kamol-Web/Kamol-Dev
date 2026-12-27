// ছবি যায় Supabase Storage-এর "site" নামের public bucket-এ (না থাকলে নিজে বানায়)
export async function uploadImage(file: File, name: string) {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase key সেট করা নেই");
  const auth = { apikey: key, Authorization: `Bearer ${key}` };

  // bucket আগে থেকে থাকলে এই অনুরোধ ব্যর্থ হয়, সেটা সমস্যা না
  await fetch(`${url}/storage/v1/bucket`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ id: "site", name: "site", public: true }),
  });
  const path = `${name}-${Date.now()}.${file.type.split("/")[1]}`;
  const res = await fetch(`${url}/storage/v1/object/site/${path}`, {
    method: "POST",
    headers: { ...auth, "Content-Type": file.type },
    body: await file.arrayBuffer(),
  });
  if (!res.ok) throw new Error("আপলোড হয়নি: " + (await res.text()));
  return `${url}/storage/v1/object/public/site/${path}`;
}
