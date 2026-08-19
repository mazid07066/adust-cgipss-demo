export type NewsLanguage = "en" | "bn";

export type CgipssNewsItem = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  displayDate: string;
  language: NewsLanguage;
  category: string;
  image?: string;
  href?: string;
  external?: boolean;
};

export const cgipssNews: CgipssNewsItem[] = [
  {
    id: "cgipss-establishment-2026",
    title:
      "ADUST formally establishes the Center for Geospatial Intelligence, Planetary Science and Space Systems",
    excerpt:
      "Following its inauguration, ADUST formally established CGIPSS and appointed its Director and four Deputy Directors to lead the Centre's strategic activities.",
    date: "2026-07-13",
    displayDate: "Jul 13, 2026",
    language: "en",
    category: "Featured News",
    image:
      "/images/cgipss/cgipss-announcement.png",
  },

  {
    id: "gis-remote-sensing-agriculture-workshop",
    title:
      "প্রযুক্তিনির্ভর কৃষির সম্ভাবনা নিয়ে এডাস্টে জিআইএস ও রিমোট সেন্সিং কর্মশালা",
    excerpt:
      "কৃষিতে আধুনিক প্রযুক্তির ব্যবহার ও সম্ভাবনা তুলে ধরতে এডাস্টে জিআইএস ও রিমোট সেন্সিং বিষয়ক কর্মশালা অনুষ্ঠিত হয়েছে।",
    date: "2026-08-16",
    displayDate: "Aug 16, 2026",
    language: "bn",
    category: "Events & Workshops",
    image:
      "/images/cgipss/news/gis-remote-sensing-workshop.webp",
    href:
      "https://adust.edu.bd/adust-news/6a81f29d338476fd7d824c80",
    external: true,
  },
];