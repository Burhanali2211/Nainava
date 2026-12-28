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
  /** Other personalities the same recitation is also for. */
  also: string[];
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
  { code: "pr", slug: "prophet-muhammad", name: "Prophet Hazrat Muhammad ﵌", urdu: "حضرت محمد مصطفیٰ ﵌", image: shrine("prophet-muhammad") },
  { code: "at", slug: "abu-talib", name: "Hazrat Abu Talib ﵇", urdu: "حضرت ابو طالب ﵇", image: shrine("abu-talib") },
  { code: "li", slug: "imam-ali", name: "Hazrat Imam Ali ﵇", urdu: "حضرت مولا علی ﵇", image: shrine("imam-ali") },
  { code: "fa", slug: "bibi-fatima", name: "Hazrat Bibi Fatima ﵍", urdu: "حضرت فاطمہ زہرا ﵍", image: shrine("bibi-fatima") },
  { code: "hs", slug: "imam-hasan", name: "Hazrat Imam Hasan ﵇", urdu: "حضرت امام حسن ﵇", image: shrine("imam-hasan") },
  { code: "hu", slug: "imam-hussain", name: "Hazrat Imam Hussain ﵇", urdu: "حضرت امام حسین ﵇", image: shrine("imam-hussain") },
  { code: "zn", slug: "bibi-zainab", name: "Hazrat Bibi Zainab ﵍", urdu: "حضرت زینب ﵍", image: shrine("bibi-zainab") },
  { code: "ab", slug: "hazrat-abbas", name: "Hazrat Abbas ﵇", urdu: "حضرت عباس ﵇", image: shrine("hazrat-abbas") },
  { code: "ak", slug: "ali-akbar", name: "Hazrat Ali Akbar ﵇", urdu: "حضرت علی اکبر ﵇", image: shrine("ali-akbar") },
  { code: "qs", slug: "hazrat-qasim", name: "Hazrat Qasim ﵇", urdu: "حضرت قاسم ﵇", image: shrine("hazrat-qasim") },
  { code: "aq", slug: "ali-asghar", name: "Hazrat Ali Asghar ﵇", urdu: "حضرت علی اصغر ﵇", image: shrine("ali-asghar") },
  { code: "sk", slug: "bibi-sakina", name: "Hazrat Bibi Sakina ﵍", urdu: "حضرت سکینہ ﵍", image: shrine("bibi-sakina") },
  { code: "sj", slug: "imam-sajjad", name: "Hazrat Imam Zain-ul-Abideen ﵇", urdu: "حضرت امام زین العابدین ﵇", image: shrine("imam-sajjad") },
  { code: "bq", slug: "imam-baqir", name: "Hazrat Imam Baqir ﵇", urdu: "حضرت امام محمد باقر ﵇", image: shrine("imam-baqir") },
  { code: "sd", slug: "imam-sadiq", name: "Hazrat Imam Jafar Sadiq ﵇", urdu: "حضرت امام جعفر صادق ﵇", image: shrine("imam-sadiq") },
  { code: "kz", slug: "imam-kazim", name: "Hazrat Imam Musa Kazim ﵇", urdu: "حضرت امام موسیٰ کاظم ﵇", image: shrine("imam-kazim") },
  { code: "rz", slug: "imam-raza", name: "Hazrat Imam Raza ﵇", urdu: "حضرت امام علی رضا ﵇", image: shrine("imam-raza") },
  { code: "tq", slug: "imam-taqi", name: "Hazrat Imam Taqi ﵇", urdu: "حضرت امام محمد تقی ﵇", image: shrine("imam-taqi") },
  { code: "nq", slug: "imam-naqi", name: "Hazrat Imam Naqi ﵇", urdu: "حضرت امام علی نقی ﵇", image: shrine("imam-naqi") },
  { code: "as", slug: "imam-askari", name: "Hazrat Imam Hasan Askari ﵇", urdu: "حضرت امام حسن عسکری ﵇", image: shrine("imam-askari") },
  { code: "md", slug: "imam-mahdi", name: "Hazrat Imam Mahdi ﵇", urdu: "حضرت امام مہدی ﵇", image: shrine("imam-mahdi") },
  { code: "pt", slug: "ahlulbayt", name: "Ahlul Bayt ﵈", urdu: "اہلِ بیت ﵈", image: shrine("ahlulbayt") },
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
    image: art("imam-ali-roza"),
    blurb: "When love of the Prophet ﵌ and his family overflows the heart, it becomes poetry.",
  },
  noha: {
    label: "Noha",
    urdu: "نوحہ",
    image: shrine("karbala-azadari"),
    blurb: "Fourteen centuries have passed, and the tears for Karbala have not dried.",
  },
};

export const POET = "Mir Gulshan";

/** Recitations listed under a second personality too, with their own page under each. */
const ALSO_UNDER: Record<string, string[]> = {
  "m0-059": ["li"], // refrain: "our wasi is Ali Maula"
  "m5-028": ["li"], // Fatima's wedding, with Imam Ali as the bridegroom
  "n1-045": ["ab"], // refrain: Ya Hussain, Ya Abbas
  "n1-052": ["hu"], // refrain: Ya Hussaina
  "n1-062": ["hu"], // refrain names Imam Hussain
  "n1-066": ["ab"], // refrain: Ya Hussain, Ya Abbas
  "n1-076": ["aq"], // most verses mourn Ali Asghar
  "n1-078": ["sk"], // a daughter's lament, naming Sakina
  "n1-100": ["li", "hs"], // Khoon-e-Ali, Khoon-e-Hasan, Khoon-e-Hussain refrain
  "n1-112": ["ab"], // refrain calls Abbas
  "n1-120": ["zn"], // refrain: Faryad di Zainab
  "n1-130": ["hu"], // Zainab's lament, refrain addresses Imam Hussain
  "n1-142": ["hu"], // every verse calls "Ya Hussain"
  "n1-148": ["sk"], // a daughter's lament, naming Sakina
  "n1-158": ["hu"], // Muharram and matam promised to Imam Hussain
  "n2-013": ["zn"], // refrain names Zainab
  "n2-035": ["zn"], // Zainab calls Abbas
  "n2-037": ["hu"], // refrain: Hussain ya Hussain
  "n2-043": ["pr"], // opens with the Prophet's poisoning and burial
  "n4-030": ["zn"], // refrain: what Zainab saw on Ashura
  "n4-034": ["hu"], // refrain: Ya Abbas, Ya Hussain
  "n4-042": ["pr"], // Yateem Gaye Janab-e-Zahra: mourns the Prophet
  "n4-044": ["pr"], // Ya Hasan Mola, Waweela: mourns the Prophet and Imam Hasan
};

export const RECITATIONS: Recitation[] = RECITATION_ROWS.map(
  ([id, person, language, year, pageCount, urdu, name]) => ({
    id,
    person,
    also: ALSO_UNDER[id] ?? [],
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

/** True when the recitation is listed under this personality code. */
export const isUnder = (r: Recitation, code: string) => r.person === code || r.also.includes(code);

export const getRecitations = (type: RecitationType, code?: string) =>
  RECITATIONS.filter((r) => r.type === type && (!code || isUnder(r, code)));
