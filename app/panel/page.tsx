import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getUser } from "@/lib/auth";
import { login, logout } from "./actions";
import ProfileForm from "./ProfileForm";
import { getSite } from "@/lib/getSite";

export const metadata: Metadata = {
  title: "অ্যাডমিন",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ error?: string; saved?: string }> };

async function Panel({ searchParams }: Props) {
  await connection();
  const user = await getUser();
  const { error, saved } = await searchParams;

  if (user) {
    return (
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-md">
        <h1 className="mb-2 text-xl font-bold">অ্যাডমিন প্যানেল</h1>
        <p className="mb-6 text-sm text-gray-600">
          {user.phone} • {user.role === "SUPER_ADMIN" ? "সুপার অ্যাডমিন" : "ডাক্তার"}
        </p>
        {saved && <p className="mb-4 text-green-700">✓ সেভ হয়েছে</p>}
        {error === "phone" && <p className="mb-4 text-red-600">ফোন ও WhatsApp শুধু ইংরেজি সংখ্যায় লিখুন। কিছুই সেভ হয়নি।</p>}
        <ProfileForm site={await getSite()} />
        <form action={logout} className="mt-4">
          <button className="w-full rounded-lg bg-gray-800 py-3 font-semibold text-white">লগআউট</button>
        </form>
      </div>
    );
  }

  const input = "w-full rounded-lg border border-gray-300 px-4 py-3";
  return (
    <form action={login} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow-md">
      <h1 className="text-xl font-bold">লগইন</h1>
      {error && (
        <p className="text-sm text-red-600">
          {error === "locked" ? "অনেকবার ভুল হয়েছে, ১৫ মিনিট পরে চেষ্টা করুন।" : "ফোন বা পাসওয়ার্ড ভুল।"}
        </p>
      )}
      <input name="phone" inputMode="tel" required placeholder="ফোন নম্বর" className={input} />
      <input name="password" type="password" required placeholder="পাসওয়ার্ড" className={input} />
      <button className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white">ঢুকুন</button>
    </form>
  );
}

export default function PanelPage(props: Props) {
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-auto bg-slate-100 p-4">
      <Suspense fallback={<p>লোড হচ্ছে…</p>}>
        <Panel {...props} />
      </Suspense>
    </div>
  );
}