// ডাক্তারের সব তথ্য এই একটি ফাইলেই থাকবে।
// নতুন ডাক্তারের সাইট বানাতে শুধু এই ফাইলের মান আর ছবি বদলান।

if (
  typeof window === "undefined" &&
  process.env.NODE_ENV === "production" &&
  !process.env.NEXT_PUBLIC_SITE_URL
) {
  console.warn(
    "⚠ NEXT_PUBLIC_SITE_URL সেট করা নেই — sitemap ও SEO-তে https://your-domain.com যাবে।",
  );
}

export const site = {
  developer: {
    label: "Developed By",
    name: "Kamol Kumar Mahato",
    url: "https://farmerkamol.com/development",
  },
  name: {
    "bn": "ডাঃ ডেমো রহমান",
    "en": "Dr. Demo Rahman"
  },
  title: {
    "bn": "জেনারেল ফিজিশিয়ান",
    "en": "General Physician"
  },
  shortTitle: {
    "bn": "জেনারেল ফিজিশিয়ান",
    "en": "General Physician"
  },

  // Navbar-এর গোল লোগোর লেখা
  logoText: "ডা",
  bmdc: "A-000000",
  position: {
    "bn": "মেডিকেল অফিসার, ডেমো হেলথ সেন্টার",
    "en": "Medical Officer, Demo Health Center"
  },
  timeRange: { bn: "বিকাল ৩টা – রাত ৮টা", en: "3:00 PM – 8:00 PM" },

  // ফোন: number দিয়ে লিংক হবে, display পেজে দেখাবে
  phones: [
    {
      "number": "01000000000",
      "display": "01000-000000"
    },
    {
      "number": "01000000001",
      "display": "01000-000001"
    }
  ],
  whatsapp: "8801000000000",

  location: {
    "bn": "ডেমো শহর",
    "en": "Demo Town"
  },
  address: {
    "bn": "হাসপাতাল রোড, ডেমো শহর",
    "en": "Hospital Road, Demo Town"
  },
  chamberFullAddress: {
    "bn": "ডেমো হেলথ সেন্টার, হাসপাতাল রোড, ডেমো শহর",
    "en": "Demo Health Center, Hospital Road, Demo Town"
  },

  day: { bn: "প্রতি বুধবার", en: "Every Wednesday" },
  hoursShort: { bn: "বুধবার ৩টা–৮টা", en: "Wednesday, 3 PM–8 PM" },
  hoursLong: {
    bn: "প্রতি বুধবার • বিকাল ৩টা – রাত ৮টা",
    en: "Every Wednesday • 3:00 PM – 8:00 PM",
  },

  footerAbout: {
    "bn": "এটি একটি ডেমো সাইট। এখানকার সব তথ্য কাল্পনিক।",
    "en": "This is a demo site. All information here is fictional."
  },
  chamberNote: {
    bn: "নোট: সিরিয়ালের জন্য আগে থেকে যোগাযোগ করা বাঞ্ছনীয়। চেম্বার শুধুমাত্র বুধবার খোলা থাকে।",
    en: "Note: It is advisable to contact in advance for serial. Chamber is open only on Wednesdays.",
  },

  degreesSummary: {
    "bn": "এমবিবিএস",
    "en": "MBBS"
  },

  // হোমপেজের যোগ্যতার ব্যাজ
  badges: [
    "MBBS"
  ],

  // About পেজের শিক্ষাগত যোগ্যতার তালিকা
  degrees: [
    {
      "bn": "এমবিবিএস (ডেমো মেডিকেল কলেজ)",
      "en": "MBBS (Demo Medical College)"
    }
  ],

  // About পেজের সংক্ষিপ্ত পরিচিতি
  bio: {
    "bn": "ডাঃ ডেমো রহমান একটি কাল্পনিক চরিত্র। ক্লায়েন্টকে সাইটের নমুনা দেখানোর জন্য এই তথ্য ব্যবহার করা হয়েছে।",
    "en": "Dr. Demo Rahman is a fictional person, used to show clients a sample website."
  },

  hospital: {
    "bn": "ডেমো হেলথ সেন্টার",
    "en": "Demo Health Center"
  },

  servicesIntro: {
    "bn": "সাধারণ স্বাস্থ্য সমস্যার পরামর্শ ও চিকিৎসা সেবা",
    "en": "Consultation and treatment for common health problems"
  },

  // সার্ভিস পেজের তালিকা (icon একটি ইমোজি)
  services: [
    {
      "icon": "🩺",
      "titleBn": "সাধারণ রোগের চিকিৎসা",
      "titleEn": "General Treatment",
      "descBn": "জ্বর, সর্দি-কাশি ও সাধারণ অসুস্থতার পরামর্শ।",
      "descEn": "Advice for fever, cough and common illness."
    },
    {
      "icon": "💊",
      "titleBn": "প্রেসক্রিপশন ও ফলোআপ",
      "titleEn": "Prescription & Follow-up",
      "descBn": "ওষুধ নির্ধারণ ও নিয়মিত ফলোআপ।",
      "descEn": "Prescription and regular follow-up."
    },
    {
      "icon": "📋",
      "titleBn": "স্বাস্থ্য পরীক্ষা পরামর্শ",
      "titleEn": "Health Checkup Advice",
      "descBn": "কখন কোন পরীক্ষা দরকার সে বিষয়ে পরামর্শ।",
      "descEn": "Advice on which tests are needed and when."
    }
  ],

  // Google সার্চের জন্য (structured data)। সময় ২৪ ঘণ্টার ফরম্যাটে, দিনের নাম ইংরেজিতে।
  seo: {
    "specialty": "PrimaryCare",
    "streetAddress": "Hospital Road",
    "addressLocality": "Demo Town",
    "addressRegion": "Demo",
    "addressCountry": "BD",
    "openingHours": [
      {
        "day": "Wednesday",
        "opens": "15:00",
        "closes": "20:00"
      }
    ]
  },

  // নোটিশ ব্যানার: enabled: true করলে সব পেজের ওপরে দেখাবে। বন্ধ করতে false করুন।
  notice: {
    enabled: false,
    bn: "এই বুধবার চেম্বার বন্ধ থাকবে।",
    en: "The chamber will be closed this Wednesday.",
  },

  // গুগল ম্যাপের লিংক। Google Maps-এ চেম্বার খুঁজে Share দিয়ে পাওয়া লিংক বসালে সবচেয়ে ভালো। ফাঁকা রাখলে বাটন দেখাবে না।
  mapUrl: "",

  // WhatsApp বাটনে চাপলে এই বার্তাটা আগে থেকে লেখা অবস্থায় খুলবে
  whatsappMessage: {
    bn: "হ্যালো, আমি সিরিয়াল নিতে চাই।",
    en: "Hello, I would like to book an appointment.",
  },

  heroImage: "/images/hero-bg.png",
  photo: "/images/demo-doctor.svg",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com").replace(/\/$/, ""),
};

// WhatsApp লিংক বানানোর সাহায্যকারী (আগে থেকে লেখা বার্তাসহ)
export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
