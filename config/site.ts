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
  name: { bn: "ডাঃ মোঃ আবু কালাম", en: "Dr. Md. Abu Kalam" },
  title: { bn: "হৃদরোগ ও মেডিসিন বিশেষজ্ঞ", en: "Cardiologist & Medicine Specialist" },
  shortTitle: { bn: "হৃদরোগ বিশেষজ্ঞ", en: "Cardiologist" },

  // Navbar-এর গোল লোগোর লেখা
  logoText: "ডা",
  bmdc: "A-124720",
  position: {
    bn: "মেডিকেল অফিসার, উপজেলা হেলথ কমপ্লেক্স, ধুনট, বগুড়া",
    en: "Medical Officer, Upazila Health Complex, Dhunat, Bogura",
  },
  timeRange: { bn: "বিকাল ৩টা – রাত ৮টা", en: "3:00 PM – 8:00 PM" },

  // ফোন: number দিয়ে লিংক হবে, display পেজে দেখাবে
  phones: [
    { number: "01709068314", display: "01709-068314" },
    { number: "01709068315", display: "01709-068315" },
  ],
  whatsapp: "8801709068314",

  location: { bn: "শেরপুর, বগুড়া", en: "Sherpur, Bogura" },
  address: { bn: "হাসপাতাল রোড, শেরপুর, বগুড়া", en: "Hospital Road, Sherpur, Bogura" },
  chamberFullAddress: {
    bn: "শাহ্ সুলতান হসপিটাল অ্যান্ড ডায়াগনস্টিক সেন্টার, হাসপাতাল রোড, শেরপুর, বগুড়া",
    en: "Shah Sultan Hospital & Diagnostic Center, Hospital Road, Sherpur, Bogura",
  },

  day: { bn: "প্রতি বুধবার", en: "Every Wednesday" },
  hoursShort: { bn: "বুধবার ৩টা–৮টা", en: "Wednesday, 3 PM–8 PM" },
  hoursLong: {
    bn: "প্রতি বুধবার • বিকাল ৩টা – রাত ৮টা",
    en: "Every Wednesday • 3:00 PM – 8:00 PM",
  },

  footerAbout: {
    bn: "হৃদরোগ ও মেডিসিন বিশেষজ্ঞ। প্রতি বুধবার শেরপুর, বগুড়ায় রোগী দেখেন।",
    en: "Cardiologist & Medicine Specialist. Sees patients every Wednesday in Sherpur, Bogura.",
  },
  chamberNote: {
    bn: "নোট: সিরিয়ালের জন্য আগে থেকে যোগাযোগ করা বাঞ্ছনীয়। চেম্বার শুধুমাত্র বুধবার খোলা থাকে।",
    en: "Note: It is advisable to contact in advance for serial. Chamber is open only on Wednesdays.",
  },

  degreesSummary: {
    bn: "এমবিবিএস (আরএমসি), বিসিএস (স্বাস্থ্য), এফসিপিএস (কার্ডিওলজি) ফাইনাল পার্ট",
    en: "MBBS (RMC), BCS (Health), FCPS (Cardiology) Final Part",
  },

  // হোমপেজের যোগ্যতার ব্যাজ
  badges: [
    "MBBS (RMC)",
    "BCS (Health)",
    "FCPS (Cardiology) Final Part",
    "PGT (Medicine)",
    "CMU (Ultra)",
  ],

  // About পেজের শিক্ষাগত যোগ্যতার তালিকা
  degrees: [
    {
      bn: "এমবিবিএস (রংপুর মেডিকেল কলেজ)",
      en: "MBBS (Rangpur Medical College)",
    },
    { bn: "বিসিএস (স্বাস্থ্য)", en: "BCS (Health)" },
    {
      bn: "এফসিপিএস (কার্ডিওলজি) — ফাইনাল পার্ট",
      en: "FCPS (Cardiology) — Final Part",
    },
    { bn: "পিজিটি (মেডিসিন)", en: "PGT (Medicine)" },
    { bn: "সিএমইউ (আল্ট্রাসাউন্ড)", en: "CMU (Ultrasound)" },
  ],

  // About পেজের সংক্ষিপ্ত পরিচিতি
  bio: {
    bn: "ডাঃ মোঃ আবু কালাম একজন অভিজ্ঞ হৃদরোগ ও মেডিসিন বিশেষজ্ঞ। তিনি রাংপুর মেডিকেল কলেজ থেকে এমবিবিএস সম্পন্ন করেছেন এবং বর্তমানে এফসিপিএস (কার্ডিওলজি) ফাইনাল পার্টে অধ্যয়নরত। তিনি ধুনট উপজেলা হেলথ কমপ্লেক্সে মেডিকেল অফিসার হিসেবে কর্মরত আছেন। প্রতি বুধবার শেরপুর, বগুড়ায় শাহ্ সুলতান হসপিটালে রোগী দেখেন।",
    en: "Dr. Md. Abu Kalam is an experienced Cardiologist and Medicine Specialist. He completed his MBBS from Rangpur Medical College and is currently pursuing FCPS (Cardiology) Final Part. He is serving as Medical Officer at Dhunat Upazila Health Complex. He sees patients every Wednesday at Shah Sultan Hospital in Sherpur, Bogura.",
  },

  hospital: {
    bn: "শাহ্ সুলতান হসপিটাল অ্যান্ড ডায়াগনস্টিক সেন্টার",
    en: "Shah Sultan Hospital & Diagnostic Center",
  },

  servicesIntro: {
    bn: "হৃদরোগ ও মেডিসিন বিষয়ক সম্পূর্ণ পরামর্শ ও চিকিৎসা সেবা",
    en: "Complete consultation and treatment services for heart disease and medicine",
  },

  // সার্ভিস পেজের তালিকা (icon একটি ইমোজি)
  services: [
    {
      icon: "❤️",
      titleBn: "হৃদরোগ পরীক্ষা ও চিকিৎসা",
      titleEn: "Heart Disease Checkup & Treatment",
      descBn:
        "বুক ব্যথা, ধড়ফড়ানি, উচ্চ রক্তচাপসহ হৃদরোগ সংক্রান্ত সকল সমস্যার পরামর্শ ও চিকিৎসা।",
      descEn:
        "Consultation and treatment for chest pain, palpitation, high blood pressure and all heart related problems.",
    },
    {
      icon: "🩺",
      titleBn: "মেডিসিন কনসালটেশন",
      titleEn: "Medicine Consultation",
      descBn:
        "সাধারণ ও জটিল মেডিসিন সংক্রান্ত রোগের পরামর্শ ও চিকিৎসা পরিকল্পনা।",
      descEn:
        "Advice and treatment planning for general and complex medical conditions.",
    },
    {
      icon: "📡",
      titleBn: "আল্ট্রাসাউন্ড (CMU)",
      titleEn: "Ultrasound (CMU)",
      descBn: "প্রয়োজন অনুযায়ী আল্ট্রাসাউন্ড পরীক্ষার পরামর্শ ও মূল্যায়ন।",
      descEn: "Advice and evaluation of ultrasound examinations as required.",
    },
    {
      icon: "💊",
      titleBn: "প্রেসক্রিপশন ও ফলোআপ",
      titleEn: "Prescription & Follow-up",
      descBn:
        "সঠিক ওষুধ নির্ধারণ এবং নিয়মিত ফলোআপের মাধ্যমে চিকিৎসা নিশ্চিতকরণ।",
      descEn:
        "Accurate prescription and regular follow-up to ensure proper treatment.",
    },
    {
      icon: "🏥",
      titleBn: "রোগ নির্ণয় ও পরামর্শ",
      titleEn: "Diagnosis & Counseling",
      descBn:
        "রোগীর লক্ষণ অনুযায়ী সঠিক রোগ নির্ণয় এবং জীবনযাত্রা বিষয়ক পরামর্শ।",
      descEn: "Accurate diagnosis based on symptoms and lifestyle counseling.",
    },
    {
      icon: "📋",
      titleBn: "স্বাস্থ্য পরীক্ষা পরামর্শ",
      titleEn: "Health Checkup Advice",
      descBn:
        "কোন পরীক্ষা করাতে হবে এবং কখন করাতে হবে সে বিষয়ে বিস্তারিত পরামর্শ।",
      descEn: "Detailed advice on which tests are needed and when to do them.",
    },
  ],

  // Google সার্চের জন্য (structured data)। সময় ২৪ ঘণ্টার ফরম্যাটে, দিনের নাম ইংরেজিতে।
  seo: {
    specialty: "Cardiovascular",
    streetAddress: "Hospital Road",
    addressLocality: "Sherpur",
    addressRegion: "Bogura",
    addressCountry: "BD",
    openingHours: [{ day: "Wednesday", opens: "15:00", closes: "20:00" }],
  },

  // নোটিশ ব্যানার: enabled: true করলে সব পেজের ওপরে দেখাবে। বন্ধ করতে false করুন।
  notice: {
    enabled: false,
    bn: "এই বুধবার চেম্বার বন্ধ থাকবে।",
    en: "The chamber will be closed this Wednesday.",
  },

  // গুগল ম্যাপের লিংক। Google Maps-এ চেম্বার খুঁজে Share দিয়ে পাওয়া লিংক বসালে সবচেয়ে ভালো। ফাঁকা রাখলে বাটন দেখাবে না।
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Shah%20Sultan%20Hospital%20%26%20Diagnostic%20Center%2C%20Hospital%20Road%2C%20Sherpur%2C%20Bogura",

  // WhatsApp বাটনে চাপলে এই বার্তাটা আগে থেকে লেখা অবস্থায় খুলবে
  whatsappMessage: {
    bn: "হ্যালো, আমি সিরিয়াল নিতে চাই।",
    en: "Hello, I would like to book an appointment.",
  },

  heroImage: "/images/hero-bg.png",
  photo: "/images/doctor-abu-kalam.jpeg",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com").replace(/\/$/, ""),
};

// WhatsApp লিংক বানানোর সাহায্যকারী (আগে থেকে লেখা বার্তাসহ)
export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
