"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useSite } from "@/context/SiteContext";

const scenes = {
  morning: { sky: "from-amber-100 via-sky-100 to-teal-50", wall: "#fffbeb", title: ["রিসেপশন", "Reception"], line: ["শুভ সকাল! আজই আপনার সিরিয়াল নিন।", "Good morning! Book your serial today."] },
  noon: { sky: "from-sky-300 via-sky-100 to-teal-50", wall: "#f0f9ff", title: ["চেম্বার", "Chamber"], line: ["ডাক্তারের পরামর্শ মতো ওষুধ খান।", "Take medicines as your doctor advised."] },
  afternoon: { sky: "from-orange-200 via-rose-100 to-teal-50", wall: "#f0fdf4", title: ["ওয়ার্ড", "Ward"], line: ["শুভ বিকাল! একটু হাঁটুন, সুস্থ থাকুন।", "Good afternoon! A short walk keeps you well."] },
  night: { sky: "from-slate-950 via-indigo-950 to-teal-900", wall: "#e0e7ff", title: ["ইমার্জেন্সি", "Emergency"], line: ["জরুরি প্রয়োজনে ফোন করুন।", "In an emergency, please call."] },
};
type Time = keyof typeof scenes;

function timeNow(): Time {
  const h = new Date(Date.now() + 6 * 3600_000).getUTCHours(); // বাংলাদেশ সময়
  return h >= 5 && h < 12 ? "morning" : h >= 12 && h < 16 ? "noon" : h >= 16 && h < 19 ? "afternoon" : "night";
}

function Person({ x, coat, s = 1, doctor, nurse }: { x: number; coat: string; s?: number; doctor?: boolean; nurse?: boolean }) {
  return (
    <g transform={`translate(${x} ${150 - 66 * s}) scale(${s})`}>
      <ellipse cy="67" rx="24" ry="5" fill="#0f172a" opacity=".15" />
      <path d="M-8 40v25M8 40v25" stroke="#334155" strokeWidth="9" strokeLinecap="round" />
      <path d="M-21 48Q-21 7 0 7T21 48Z" fill={coat} />
      <circle cy="-8" r="14" fill="#f2c29b" />
      <path d="M-14-9Q-13-28 4-23T14-8Q4-17-14-9" fill="#3b2618" />
      {doctor && <path d="M-8 10Q-9 31 2 31T9 10" fill="none" stroke="#0f766e" strokeWidth="2.5" />}
      {nurse && <path d="M-10-20l2-10h16l2 10ZM0-28v6M-3-25h6" fill="#fff" stroke="#dc2626" strokeWidth="1.5" />}
    </g>
  );
}

function Building({ night }: { night: boolean }) {
  const glass = night ? "#fde68a" : "#7dd3fc";
  return (
    <svg viewBox="0 0 300 180" className="h-full w-auto drop-shadow-xl" aria-hidden="true">
      <rect x="25" y="55" width="70" height="125" rx="6" fill="#e2e8f0" />
      <rect x="205" y="55" width="70" height="125" rx="6" fill="#e2e8f0" />
      <rect x="80" y="25" width="140" height="155" rx="8" fill="#fff" />
      <circle cx="150" cy="47" r="15" fill="#fee2e2" />
      <path d="M150 38v18M141 47h18" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
      {[40, 66, 220, 246].flatMap((x) => [72, 104, 136].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="14" height="20" rx="3" fill={glass} />))}
      {[95, 134, 173].flatMap((x) => [75, 107].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="32" height="20" rx="4" fill={glass} />))}
      <path d="M128 180v-35q22-14 44 0v35Z" fill="#0f766e" />
      <g className="hs-van">
        <path d="M14 146h48v26H14ZM62 154h15l12 11v7H62Z" fill="#fff" stroke="#94a3b8" />
        <path d="M14 163h75" stroke="#dc2626" strokeWidth="3" />
        <rect className="hs-lamp" x="48" y="141" width="11" height="5" rx="2" fill="#ef4444" />
        <circle cx="28" cy="173" r="7" fill="#1e293b" />
        <circle cx="74" cy="173" r="7" fill="#1e293b" />
      </g>
    </svg>
  );
}

function Room({ time }: { time: Time }) {
  return (
    <svg viewBox="0 0 320 170" className="h-full w-auto drop-shadow-xl" aria-hidden="true">
      <rect width="320" height="170" rx="18" fill={scenes[time].wall} />
      <path d="M0 138h320v14q0 18-18 18H18Q0 170 0 152Z" fill="#cbd5e1" />
      <rect x="125" y="16" width="70" height="38" rx="8" fill="#0f172a" />
      <path className="hs-ecg" d="M131 36h16l5-12 8 25 7-19 4 6h18" fill="none" stroke="#4ade80" strokeWidth="2" />
      {time === "morning" && (
        <>
          <Person x={70} coat="#f9a8d4" nurse />
          <rect x="30" y="105" width="85" height="48" rx="8" fill="#0f766e" />
          <Person x={190} coat="#60a5fa" />
          <Person x={250} coat="#fb923c" />
        </>
      )}
      {time === "noon" && (
        <>
          <Person x={80} coat="#fff" doctor />
          <rect x="125" y="125" width="65" height="28" rx="8" fill="#64748b" />
          <Person x={158} coat="#facc15" s={0.75} />
          <Person x={250} coat="#f472b6" />
        </>
      )}
      {time === "afternoon" && (
        <>
          <rect x="30" y="118" width="140" height="22" rx="8" fill="#fff" />
          <path d="M70 118h90q10 0 10 14H70Z" fill="#38bdf8" />
          <path d="M40 90v62M160 140v12" stroke="#475569" strokeWidth="6" />
          <Person x={220} coat="#f9a8d4" nurse />
          <Person x={275} coat="#fff" doctor />
        </>
      )}
      {time === "night" && (
        <>
          <Person x={110} coat="#fff" doctor />
          <Person x={180} coat="#f9a8d4" nurse />
          <rect x="235" y="105" width="55" height="45" rx="8" fill="#fff" />
          <path d="M262 115v26M249 128h26" stroke="#dc2626" strokeWidth="7" />
        </>
      )}
    </svg>
  );
}

const css = `
.hs-cloud{animation:hs-drift 14s ease-in-out infinite alternate}
.hs-van{animation:hs-arrive 4s ease-out both}
.hs-lamp{animation:hs-blink 1s steps(2) infinite}
.hs-ecg{stroke-dasharray:130;animation:hs-draw 3s linear infinite}
@keyframes hs-drift{to{transform:translateX(60px)}}
@keyframes hs-arrive{from{transform:translateX(-90px);opacity:0}}
@keyframes hs-blink{50%{fill:#3b82f6}}
@keyframes hs-draw{from{stroke-dashoffset:130}to{stroke-dashoffset:-130}}
@media (prefers-reduced-motion:reduce){.hs-cloud,.hs-van,.hs-lamp,.hs-ecg{animation:none}}
`;

export default function HospitalScene() {
  const { t } = useLanguage();
  const { site } = useSite();
  const [time, setTime] = useState<Time | null>(null);

  useEffect(() => {
    const update = () => setTime(timeNow());
    const first = setTimeout(update, 0);
    const timer = setInterval(update, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  if (!time) return null;
  const { sky, title, line } = scenes[time];

  return (
    <section className="container-custom mt-16 mb-8">
      <style>{css}</style>
      <div className={`relative h-96 overflow-hidden rounded-3xl bg-gradient-to-b shadow-xl md:h-76 ${sky}`}>
        <div className="hs-cloud absolute left-6 top-8 h-6 w-24 rounded-full bg-white/60 blur-sm" />
        <div className="hs-cloud absolute right-24 top-20 h-5 w-16 rounded-full bg-white/50 blur-sm" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-teal-700 to-teal-900 md:h-10" />

        <div className="absolute inset-x-0 top-3 flex h-32 justify-center md:inset-x-auto md:bottom-7 md:left-8 md:top-auto md:h-48">
          <Building night={time === "night"} />
        </div>
        <div className="absolute inset-x-0 bottom-[6.5rem] flex h-36 justify-center md:inset-x-auto md:bottom-5 md:right-8 md:h-44">
          <Room time={time} />
        </div>

        <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/85 p-3 shadow-lg backdrop-blur md:inset-x-auto md:bottom-auto md:left-4 md:top-4 md:max-w-lg">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-teal-600">
            <Image src={site.photo} alt="" fill sizes="48px" className="object-cover object-top" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold leading-snug text-gray-900">“{t(line[0], line[1])}”</p>
            <p className="text-xs font-semibold text-teal-700">
              {t(site.name.bn, site.name.en)}, {t(title[0], title[1])}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
