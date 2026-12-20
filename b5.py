import re

def read(p): return open(p, encoding="utf-8").read()
def write(p, s): open(p, "w", encoding="utf-8").write(s)

cfg_p, lay_p, nav_p, wa_p, ld_p = ("src/config/site.ts", "src/app/layout.tsx", "src/components/Navbar.tsx",
                                    "src/components/WhatsAppButton.tsx", "src/components/JsonLd.tsx")
cfg, lay, nav, wa, ld = read(cfg_p), read(lay_p), read(nav_p), read(wa_p), read(ld_p)

if "facebookUrl" in cfg:
    raise SystemExit("আগেই করা হয়ে গেছে — আবার চালানোর দরকার নেই।")
need = [("layout", "<WhatsAppButton />" in lay and "antialiased`}>" in lay),
        ("Navbar", "{/* Mobile Menu Button */}" in nav),
        ("WhatsAppButton", "<svg" in wa and "flex items-center justify-center" in wa),
        ("site.ts", "  heroImage:" in cfg)]
bad = [n for n, ok in need if not ok]
if bad:
    raise SystemExit("প্রত্যাশিত অংশ পাইনি, কিছু বদলানো হয়নি: " + ", ".join(bad))

# ১) site.ts: Facebook পেজের লিংক
cfg = cfg.replace("  heroImage:", '''  // Facebook পেজের লিংক (যেমন "https://www.facebook.com/পেজের-নাম")। ফাঁকা রাখলে আইকন দেখাবে না।
  facebookUrl: "",

  heroImage:''', 1)
write(cfg_p, cfg)

# ২) layout.tsx: নিচের বার বসানো, আর বারের জন্য মোবাইলে নিচে জায়গা রাখা
lay = lay.replace('import WhatsAppButton from "@/components/WhatsAppButton";',
                  'import WhatsAppButton from "@/components/WhatsAppButton";\nimport MobileBottomBar from "@/components/MobileBottomBar";', 1)
lay = lay.replace("antialiased`}>", "antialiased pb-16 md:pb-0`}>", 1)
lay = lay.replace("<WhatsAppButton />", "<WhatsAppButton />\n          <MobileBottomBar />", 1)
write(lay_p, lay)

# ৩) Navbar: মোবাইলে মেনু বাটনের পাশে BN | EN, আর মেনুর ভেতরের পুরোনো ভাষা বাটন সরানো
mob = '''{/* Mobile Language Toggle */}
          <div className="ml-auto mr-1 flex items-center rounded-full bg-gray-100 p-0.5 md:hidden">
            <button
              type="button"
              onClick={() => setLanguage("bn")}
              aria-label="বাংলা"
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                language === "bn" ? "bg-teal-700 text-white" : "text-gray-600"
              }`}
            >
              BN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-label="English"
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                language === "en" ? "bg-teal-700 text-white" : "text-gray-600"
              }`}
            >
              EN
            </button>
          </div>

          '''
nav = nav.replace("{/* Mobile Menu Button */}", mob + "{/* Mobile Menu Button */}", 1)
nav, n = re.subn(r'\n\n            <div className="flex gap-2 px-3 pt-2">.*?\n            </div>\n(?=          </div>\n        \)\})', "\n", nav, count=1, flags=re.S)
if n == 0:
    print("সতর্কতা: মেনুর ভেতরের পুরোনো ভাষা বাটন সরানো যায়নি (থাকলেও সমস্যা নেই)")
write(nav_p, nav)

# ৪) WhatsAppButton: কম্পিউটারে ভাসমান বাটন থাকবে, মোবাইলে নিচের বারে যাবে; ভাঙা আইকন ঠিক করা
wa = wa.replace("flex items-center justify-center", "hidden md:flex items-center justify-center", 1)
wa = re.sub(r"<svg.*?</svg>", '<WhatsAppIcon className="w-7 h-7" />', wa, count=1, flags=re.S)
wa = wa.replace('import { useLanguage } from "@/context/LanguageContext";',
                'import { useLanguage } from "@/context/LanguageContext";\nimport { WhatsAppIcon } from "@/components/icons";', 1)
write(wa_p, wa)

# ৫) JSON-LD: Facebook পেজ দেওয়া থাকলে সার্চ ইঞ্জিনকেও জানানো
if "sameAs" not in ld:
    ld = ld.replace("    telephone:", "    ...(site.facebookUrl ? { sameAs: [site.facebookUrl] } : {}),\n    telephone:", 1)
    write(ld_p, ld)

print("হয়ে গেছে: নিচের বার, BN|EN বাটন, WhatsApp আইকন ঠিক")
