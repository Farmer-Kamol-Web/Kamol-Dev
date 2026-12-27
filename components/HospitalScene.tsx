"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const scenes = {
  morning: { wall: "#fef3c7", title: ["রিসেপশন", "Reception"], line: ["শুভ সকাল! আজই আপনার সিরিয়াল নিন।", "Good morning! Book your serial today."] },
  noon: { wall: "#dbeafe", title: ["ডাক্তারের চেম্বার", "Doctor's Chamber"], line: ["ডাক্তারের পরামর্শ মতো ওষুধ খান।", "Take medicines as your doctor advised."] },
  afternoon: { wall: "#dcfce7", title: ["ওয়ার্ড", "Ward"], line: ["শুভ বিকাল! একটু হাঁটুন, সুস্থ থাকুন।", "Good afternoon! A short walk keeps you well."] },
  night: { wall: "#c7d2fe", title: ["ইমার্জেন্সি", "Emergency"], line: ["জরুরি প্রয়োজনে ফোন করুন।", "In an emergency, please call."] },
};
type Time = keyof typeof scenes;

function timeNow(): Time {
  const h = new Date(Date.now() + 6 * 3600_000).getUTCHours(); // বাংলাদেশ সময়
  return h >= 5 && h < 12 ? "morning" : h >= 12 && h < 16 ? "noon" : h >= 16 && h < 19 ? "afternoon" : "night";
}

function Person({ x, y, coat, s = 1, doctor, nurse }: { x: number; y: number; coat: string; s?: number; doctor?: boolean; nurse?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 40v26M10 40v26" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
      <path d="M-20 46Q-20 6 0 6T20 46Z" fill={coat} stroke="#64748b" strokeWidth="1.5" />
      <circle cy="-8" r="14" fill="#f5c9a0" />
      <path d="M-14-10Q-12-28 4-23T14-9Q4-17-14-10" fill="#3f2a1d" />
      <path d="M-5-7h.1M5-7h.1" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" />
      <path d="M-5-1Q0 4 5-1" fill="none" stroke="#9a3412" strokeWidth="1.5" />
      {doctor && <path d="M-8 9Q-9 30 2 30T9 9M2 30v4" fill="none" stroke="#1e293b" strokeWidth="2" />}
      {doctor && <circle cx="2" cy="36" r="3.5" fill="#94a3b8" />}
      {nurse && <path d="M-10-20l2-10h16l2 10ZM0-29v7M-3.500-25.500h7" fill="#fff" stroke="#dc2626" strokeWidth="1.5" />}
    </g>
  );
}

function Outside({ night }: { night: boolean }) {
  const glass = night ? "#fde047" : "#7dd3fc";
  return (
    <svg viewBox="0 0 400 260" className="w-full" aria-hidden="true">
      <rect width="400" height="260" fill={night ? "#1e3a5f" : "#e0f2fe"} />
      <rect y="210" width="400" height="50" fill="#64748b" />
      <path d="M0 236h400" stroke="#fff" strokeWidth="3" strokeDasharray="22 16" />
      <rect x="50" y="55" width="220" height="155" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
      <rect x="40" y="45" width="240" height="14" rx="4" fill="#0f766e" />
      <circle cx="160" cy="45" r="24" fill="#fff" stroke="#0f766e" strokeWidth="3" />
      <path d="M160 31v28M146 45h28" stroke="#dc2626" strokeWidth="9" />
      {[66, 108, 188, 230].flatMap((x) => [82, 122].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="24" height="26" rx="3" fill={glass} />))}
      <rect x="138" y="150" width="44" height="60" fill={glass} stroke="#0f766e" strokeWidth="3" />
      <path d="M160 150v60" stroke="#0f766e" strokeWidth="2" />
      <circle cx="22" cy="175" r="22" fill="#22c55e" />
      <path d="M22 190v22" stroke="#854d0e" strokeWidth="6" />
      {/* অ্যাম্বুলেন্স: নির্দিষ্ট জায়গায় */}
      <g transform="translate(262 162)">
        <path d="M0 0h72v52H0ZM72 12h24l20 22v18H72Z" fill="#fff" stroke="#475569" strokeWidth="2" />
        <path d="M78 18h15l13 16H78Z" fill="#7dd3fc" />
        <path d="M0 38h116" stroke="#dc2626" strokeWidth="5" />
        <path d="M32 8v22M21 19h22" stroke="#dc2626" strokeWidth="7" />
        <rect className="hs-lamp" x="72" y="4" width="16" height="8" rx="3" fill="#ef4444" />
        {[22, 92].map((x) => (
          <g key={x}>
            <circle cx={x} cy="54" r="12" fill="#1f2937" />
            <circle cx={x} cy="54" r="5" fill="#cbd5e1" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Inside({ time }: { time: Time }) {
  return (
    <svg viewBox="0 0 400 260" className="w-full" aria-hidden="true">
      <rect width="400" height="260" fill={scenes[time].wall} />
      <rect y="200" width="400" height="60" fill="#cbd5e1" />
      <rect x="160" y="22" width="80" height="44" rx="6" fill="#fff" stroke="#94a3b8" />
      <path className="hs-ecg" d="M166 46h18l6-14 9 28 8-22 5 8h22" fill="none" stroke="#dc2626" strokeWidth="2.5" />

      {time === "morning" && (
        <>
          <Person x={90} y={130} coat="#f9a8d4" nurse />
          <rect x="40" y="155" width="110" height="60" rx="6" fill="#0f766e" />
          <rect x="105" y="137" width="28" height="18" rx="2" fill="#334155" />
          <Person x={235} y={150} coat="#60a5fa" />
          <Person x={295} y={150} coat="#f97316" />
          <Person x={348} y={170} coat="#a78bfa" s={0.7} />
        </>
      )}
      {time === "noon" && (
        <>
          <g fontFamily="monospace" fontWeight="bold" textAnchor="middle" fill="#1f2937">
            <rect x="40" y="35" width="50" height="70" fill="#fff" />
            <text x="65" y="60" fontSize="20">E</text>
            <text x="65" y="78" fontSize="13">F P</text>
            <text x="65" y="94" fontSize="9">T O Z</text>
          </g>
          <Person x={140} y={140} coat="#fff" doctor />
          <rect x="185" y="180" width="70" height="35" rx="6" fill="#64748b" />
          <Person x={220} y={145} coat="#facc15" s={0.75} />
          <path d="M148 165Q180 190 214 165" fill="none" stroke="#1e293b" strokeWidth="2.5" />
          <Person x={310} y={148} coat="#f472b6" />
        </>
      )}
      {time === "afternoon" && (
        <>
          <path d="M40 130v85M250 170v45" stroke="#475569" strokeWidth="8" />
          <Person x={80} y={125} coat="#86efac" />
          <rect x="40" y="170" width="215" height="24" rx="8" fill="#fff" stroke="#94a3b8" />
          <path d="M95 170h150q10 0 10 12H95Z" fill="#38bdf8" />
          <Person x={290} y={145} coat="#f9a8d4" nurse />
          <Person x={350} y={145} coat="#fff" doctor />
        </>
      )}
      {time === "night" && (
        <>
          <rect x="40" y="70" width="80" height="60" rx="6" fill="#0f172a" />
          <path className="hs-ecg" d="M46 102h20l6-20 9 38 8-30 5 12h20" fill="none" stroke="#4ade80" strokeWidth="2.5" />
          <path d="M80 130v80" stroke="#475569" strokeWidth="5" />
          <Person x={200} y={145} coat="#fff" doctor />
          <Person x={260} y={145} coat="#f9a8d4" nurse />
          <path d="M308 150h62v45h-62Z" fill="#fff" stroke="#94a3b8" />
          <path d="M339 158v28M325 172h28" stroke="#dc2626" strokeWidth="8" />
        </>
      )}
    </svg>
  );
}

export default function HospitalScene() {
  const { t } = useLanguage();
  const [time, setTime] = useState<Time | null>(null);

  useEffect(() => {
    const update = () => setTime(timeNow());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!time) return null;
  const { title, line } = scenes[time];

  return (
    <section className="mt-16 bg-white">
      <style>{`.hs-lamp{animation:hs-blink 1s steps(2) infinite}.hs-ecg{stroke-dasharray:160;animation:hs-draw 3s linear infinite}@keyframes hs-blink{50%{fill:#3b82f6}}@keyframes hs-draw{from{stroke-dashoffset:160}to{stroke-dashoffset:-160}}@media (prefers-reduced-motion:reduce){.hs-lamp,.hs-ecg{animation:none}}`}</style>
      <div className="grid md:grid-cols-2">
        <Outside night={time === "night"} />
        <Inside time={time} />
      </div>
      <p className="bg-teal-700 px-4 py-3 text-center text-sm font-semibold text-white">
        {t(title[0], title[1])} • {t(line[0], line[1])}
      </p>
    </section>
  );
}
