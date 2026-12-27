import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getUser } from "@/lib/auth";
import { login, logout } from "./actions";
import ProfileForm from "./ProfileForm";
import DoctorForm from "./DoctorForm";
import { sections } from "./sections";
import FeatureForm from "./FeatureForm";
import ListForm from "./ListForm";
import ChamberForm from "./ChamberForm";
import LookForm from "./LookForm";
import PostForm from "./PostForm";
import FaqForm from "./FaqForm";
import GalleryForm from "./GalleryForm";
import TestimonialForm from "./TestimonialForm";
import SerialList from "./SerialList";
import { enabledFeatures } from "@/lib/features";
import { getSite } from "@/lib/getSite";

export const metadata: Metadata = {
  title: "অ্যাডমিন",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ error?: string; saved?: string; tab?: string; edit?: string }> };

async function Panel({ searchParams }: Props) {
  await connection();
  const user = await getUser();
  const { error, saved, tab, edit } = await searchParams;

  if (user) {
    const isSuper = user.role === "SUPER_ADMIN";
    const active = await enabledFeatures();
    const allowed = sections.filter((s) => (["blog", "appointment", "faq", "gallery", "testimonials"].includes(s.key) ? active.some((f) => f.key === s.key) : isSuper || !s.superOnly));
    const current = allowed.find((s) => s.key === tab) ?? allowed[0];
    return (
      <div className="w-full max-w-xl rounded-2xl bg-white p-4 shadow-md md:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">অ্যাডমিন প্যানেল</h1>
            <p className="text-sm text-gray-600">{user.phone} • {isSuper ? "সুপার অ্যাডমিন" : "ডাক্তার"}</p>
          </div>
          <form action={logout}>
            <button className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-semibold text-white">লগআউট</button>
          </form>
        </div>
        <nav className="mb-5 flex gap-2 overflow-x-auto border-b pb-3">
          {allowed.map((s) => (
            <a key={s.key} href={`/${process.env.ADMIN_PATH}?tab=${s.key}`} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${s.key === current?.key ? "bg-teal-700 text-white" : "bg-slate-100"}`}>
              {s.label}
            </a>
          ))}
        </nav>
        {saved && <p className="mb-4 text-green-700">✓ সেভ হয়েছে</p>}
        {error === "phone" && <p className="mb-4 text-red-600">ফোন ও WhatsApp শুধু ইংরেজি সংখ্যায় লিখুন। কিছুই সেভ হয়নি।</p>}
        {error === "input" && <p className="mb-4 text-red-600">১১ সংখ্যার ফোন ও অন্তত ৮ অক্ষরের পাসওয়ার্ড দিন।</p>}
        {error === "super" && <p className="mb-4 text-red-600">এই নম্বরটা সুপার অ্যাডমিনের।</p>}
        {!allowed.length && (
          <p className="text-gray-600">
            {active.length ? `চালু ফিচার: ${active.map((f) => f.label).join(", ")}। কাজের অংশ শিগগির যোগ হবে।` : "এখনো কোনো ফিচার চালু নেই।"}
          </p>
        )}
        {error === "row" && <p className="mb-4 text-red-600">প্রতিটা সারির সব ঘর পূরণ করুন, আর অন্তত একটা সারি রাখুন। কিছুই সেভ হয়নি।</p>}
        {(current?.key === "degrees" || current?.key === "services") && <ListForm key={current.key} kind={current.key as "degrees" | "services"} />}
        {current?.key === "chambers" && <ChamberForm />}
        {error === "image" && <p className="mb-4 text-red-600">ছবি JPG, PNG বা WEBP এবং ১.৫ MB-এর মধ্যে হতে হবে।</p>}
        {error === "upload" && <p className="mb-4 text-red-600">আপলোড হয়নি। SUPABASE_URL ও SUPABASE_SERVICE_ROLE_KEY দেখুন।</p>}
        {current?.key === "appointment" && <SerialList />}
        {current?.key === "faq" && <FaqForm />}
        {current?.key === "gallery" && <GalleryForm />}
        {current?.key === "testimonials" && <TestimonialForm />}
        {current?.key === "blog" && <PostForm key={edit ?? "new"} editId={Number(edit) || 0} />}
        {error === "post" && <p className="mb-4 text-red-600">বাংলা ও ইংরেজি দুই ভাষার শিরোনাম আর লেখা দিন।</p>}
        {current?.key === "look" && <LookForm />}
        {current?.key === "features" && <FeatureForm />}
        {current?.key === "profile" && <ProfileForm site={await getSite()} />}
        {current?.key === "doctor" && <DoctorForm />}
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