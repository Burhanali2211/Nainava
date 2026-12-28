import { RECITATION_ROWS } from "./recitations-index";

export type RecitationType = "manqabat" | "noha";

export interface Personality {
  code: string;
  slug: string;
  name: string;
  urdu: string;
  image: string;
}

export interface Recitation {
  id: string;
  type: RecitationType;
  person: string;
  language: string;
  year: string;
  /** Name from the poet's book index, in Urdu script and Roman letters. */
  urdu: string;
  name: string;
  pages: string[];
}

const art = (name: string) => `/images/karbala/${name}.jpg`;
/** Holy-site photographs; credits are in shrine-credits.ts. */
const shrine = (slug: string) => `/images/shrines/${slug}.jpg`;

/** Listed in the order they appear on the site. */
export const PERSONALITIES: Personality[] = [
  { code: "al", slug: "hamd-dua", name: "Hamd & Dua", urdu: "حمد و دعا", image: shrine("hamd-dua") },
  { code: "pr", slug: "prophet-muhammad", name: "Prophet Hazrat Muhammad\u00a0(ص)", urdu: "حضرت محمد مصطفیٰ صلی اللہ علیہ وآلہ وسلم", image: shrine("prophet-muhammad") },
  { code: "at", slug: "abu-talib", name: "Hazrat Abu Talib\u00a0(ع)", urdu: "حضرت ابو طالبؑ", image: shrine("abu-talib") },
  { code: "li", slug: "imam-ali", name: "Hazrat Imam Ali\u00a0(ع)", urdu: "حضرت مولا علیؑ", image: shrine("imam-ali") },
  { code: "fa", slug: "bibi-fatima", name: "Hazrat Bibi Fatima\u00a0(ع)", urdu: "حضرت فاطمہ زہراؑ", image: shrine("bibi-fatima") },
  { code: "hs", slug: "imam-hasan", name: "Hazrat Imam Hasan\u00a0(ع)", urdu: "حضرت امام حسنؑ", image: shrine("imam-hasan") },
  { code: "hu", slug: "imam-hussain", name: "Hazrat Imam Hussain\u00a0(ع)", urdu: "حضرت امام حسینؑ", image: shrine("imam-hussain") },
  { code: "zn", slug: "bibi-zainab", name: "Hazrat Bibi Zainab\u00a0(ع)", urdu: "حضرت زینبؑ", image: shrine("bibi-zainab") },
  { code: "ab", slug: "hazrat-abbas", name: "Hazrat Abbas\u00a0(ع)", urdu: "حضرت عباسؑ", image: shrine("hazrat-abbas") },
  { code: "ak", slug: "ali-akbar", name: "Hazrat Ali Akbar\u00a0(ع)", urdu: "حضرت علی اکبرؑ", image: shrine("ali-akbar") },
  { code: "qs", slug: "hazrat-qasim", name: "Hazrat Qasim\u00a0(ع)", urdu: "حضرت قاسمؑ", image: shrine("hazrat-qasim") },
  { code: "aq", slug: "ali-asghar", name: "Hazrat Ali Asghar\u00a0(ع)", urdu: "حضرت علی اصغرؑ", image: shrine("ali-asghar") },
  { code: "sk", slug: "bibi-sakina", name: "Hazrat Bibi Sakina\u00a0(ع)", urdu: "حضرت سکینہؑ", image: shrine("bibi-sakina") },
  { code: "sj", slug: "imam-sajjad", name: "Hazrat Imam Zain-ul-Abideen\u00a0(ع)", urdu: "حضرت امام زین العابدینؑ", image: shrine("imam-sajjad") },
  { code: "bq", slug: "imam-baqir", name: "Hazrat Imam Baqir\u00a0(ع)", urdu: "حضرت امام محمد باقرؑ", image: shrine("imam-baqir") },
  { code: "sd", slug: "imam-sadiq", name: "Hazrat Imam Jafar Sadiq\u00a0(ع)", urdu: "حضرت امام جعفر صادقؑ", image: shrine("imam-sadiq") },
  { code: "kz", slug: "imam-kazim", name: "Hazrat Imam Musa Kazim\u00a0(ع)", urdu: "حضرت امام موسیٰ کاظمؑ", image: shrine("imam-kazim") },
  { code: "rz", slug: "imam-raza", name: "Hazrat Imam Raza\u00a0(ع)", urdu: "حضرت امام علی رضاؑ", image: shrine("imam-raza") },
  { code: "tq", slug: "imam-taqi", name: "Hazrat Imam Taqi\u00a0(ع)", urdu: "حضرت امام محمد تقیؑ", image: shrine("imam-taqi") },
  { code: "nq", slug: "imam-naqi", name: "Hazrat Imam Naqi\u00a0(ع)", urdu: "حضرت امام علی نقیؑ", image: shrine("imam-naqi") },
  { code: "as", slug: "imam-askari", name: "Hazrat Imam Hasan Askari\u00a0(ع)", urdu: "حضرت امام حسن عسکریؑ", image: shrine("imam-askari") },
  { code: "md", slug: "imam-mahdi", name: "Hazrat Imam Mahdi\u00a0(ع)", urdu: "حضرت امام مہدیؑ", image: shrine("imam-mahdi") },
  { code: "pt", slug: "ahlulbayt", name: "Ahlul Bayt\u00a0(ع)", urdu: "اہلِ بیتؑ", image: shrine("ahlulbayt") },
  { code: "kb", slug: "karbala-azadari", name: "Karbala & Azadari", urdu: "کربلا و عزاداری", image: shrine("karbala-azadari") },
  { code: "ot", slug: "faith-and-more", name: "Faith & More", urdu: "متفرقات", image: shrine("faith-and-more") },
];

export const RECITATION_TYPES: Record<
  RecitationType,
  { label: string; urdu: string; image: string; blurb: string }
> = {
  manqabat: {
    label: "Manqabat",
    urdu: "منقبت",
    image: art("shrine-arches"),
    blurb: "When love of the Prophet (ص) and his family overflows the heart, it becomes poetry.",
  },
  noha: {
    label: "Noha",
    urdu: "نوحہ",
    image: art("ashura-lanterns"),
    blurb: "Fourteen centuries have passed, and the tears for Karbala have not dried.",
  },
};

export const POET = "Mir Gulshan";

export const RECITATIONS: Recitation[] = RECITATION_ROWS.map(
  ([id, person, language, year, pageCount, urdu, name]) => ({
    id,
    person,
    language,
    year,
    urdu,
    name,
    type: id.startsWith("m") ? "manqabat" : "noha",
    pages: Array.from({ length: pageCount }, (_, i) => `/images/recitations/${id}-${i + 1}.webp`),
  })
);

/** "1 page" or "2 pages" */
export const pageLabel = (r: Recitation) => `${r.pages.length} ${r.pages.length === 1 ? "page" : "pages"}`;

export const isRecitationType = (t: string): t is RecitationType =>
  t === "manqabat" || t === "noha";

export const getPersonality = (slug: string) => PERSONALITIES.find((p) => p.slug === slug);

export const getRecitations = (type: RecitationType, code?: string) =>
  RECITATIONS.filter((r) => r.type === type && (!code || r.person === code));
