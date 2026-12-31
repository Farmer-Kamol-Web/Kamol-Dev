"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useSite } from "@/context/SiteContext";
import { useLanguage } from "@/context/LanguageContext";

const item = "flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-sm font-bold text-gray-800 shadow-xl transition hover:-translate-y-0.5";
const circle = "flex h-10 w-10 items-center justify-center rounded-full text-white";

export default function WhatsAppButton() {
  const { site, whatsappLink } = useSite();
  const { t } = useLanguage();
  const pathname = usePathname();
  // যে পেজে খোলা হয়েছে শুধু সেখানেই খোলা থাকবে
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [hint, setHint] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // ফুটারের দাগের উপরে বাটন আটকে থাকবে
  useEffect(() => {
    const stop = () => {
      const el = box.current;
      const line = document.getElementById("footer-line");
      if (!el || !line) return;
      el.style.marginBottom = "";
      const gap = window.innerHeight - line.getBoundingClientRect().top + 8;
      el.style.marginBottom = `${Math.max(0, gap - parseFloat(getComputedStyle(el).bottom))}px`;
    };
    stop();
    window.addEventListener("scroll", stop, { passive: true });
    window.addEventListener("resize", stop);
    return () => {
      window.removeEventListener("scroll", stop);
      window.removeEventListener("resize", stop);
    };
  }, [pathname]);

  // ১২ সেকেন্ড পরপর ৪ সেকেন্ডের জন্য "WhatsApp us"
  useEffect(() => {
    let hide: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      setHint(true);
      hide = setTimeout(() => setHint(false), 4000);
    }, 12000);
    return () => {
      clearInterval(timer);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div
      ref={box}
      className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-50 flex flex-col items-end gap-3 md:bottom-6 md:right-6"
      onKeyDown={(e) => e.key === "Escape" && setOpenAt(null)}
    >
      <div
        className={`flex origin-bottom-right flex-col items-end gap-3 transition-all duration-300 ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-4 scale-90 opacity-0"
        }`}
      >
        <a
          href={whatsappLink(t(site.whatsappMessage.bn, site.whatsappMessage.en))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpenAt(null)}
          className={item}
        >
          <span className={`${circle} bg-green-500`}><ChatIcon /></span>
          {t("WhatsApp করুন", "WhatsApp us")}
        </a>
        <a href={`tel:${site.phones[0].number}`} onClick={() => setOpenAt(null)} className={item}>
          <span className={`${circle} bg-teal-700`}><PhoneIcon /></span>
          {t("কল করুন", "Call us")}
        </a>
      </div>

      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`pointer-events-none rounded-full bg-white px-4 py-2 text-sm font-bold text-green-700 shadow-lg transition-all duration-500 ${
            hint && !open ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0"
          }`}
        >
          WhatsApp us
        </span>
        <button
          type="button"
          onClick={() => setOpenAt(open ? null : pathname)}
          aria-expanded={open}
          aria-label={t("যোগাযোগ করুন", "Contact us")}
          className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-110 active:scale-95"
        >
          {!open && <span className="absolute inset-0 rounded-full bg-green-500 opacity-40 motion-safe:animate-ping" />}
          <span className={`relative transition-transform duration-300 ${open ? "rotate-90" : ""}`}>
            {open ? <CloseIcon /> : <ChatIcon />}
          </span>
        </button>
      </div>
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const ChatIcon = () => <Icon d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z" />;
const PhoneIcon = () => <Icon d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />;
const CloseIcon = () => <Icon d="M6 6l12 12M18 6 6 18" />;
