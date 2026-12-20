// ডাক্তারের সব তথ্য এই একটি ফাইলেই থাকবে।
// নতুন ডাক্তারের সাইট বানাতে শুধু এই ফাইলের মান আর ছবি বদলান।

export const site = {
  name: { bn: "ডাঃ মোঃ আবু কালাম", en: "Dr. Md. Abu Kalam" },
  title: { bn: "হৃদরোগ ও মেডিসিন বিশেষজ্ঞ", en: "Cardiologist & Medicine Specialist" },
  shortTitle: { bn: "হৃদরোগ বিশেষজ্ঞ", en: "Cardiologist" },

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

  photo: "/images/doctor-abu-kalam.jpeg",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com").replace(/\/$/, ""),
};
