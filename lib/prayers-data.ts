export type PrayerKind = "duas" | "ziyarat";

export interface Video {
  id: string;
  /** YouTube channel that uploaded the recitation, credited under the player */
  channel: string;
  channelUrl: string;
}

export interface Prayer {
  slug: string;
  kind: PrayerKind;
  name: string;
  arabic: string;
  when: string;
  about: string;
  /** Page on duas.org the text was taken from */
  source: string;
  video: Video;
}

const duasorg = (id: string): Video => ({ id, channel: "Duasorg", channelUrl: "https://www.youtube.com/@Duas-org" });
const halawaji = (id: string): Video => ({ id, channel: "Abather Alhalwachi", channelUrl: "https://www.youtube.com/@AlhalwachiCH" });

export const PRAYERS: Prayer[] = [
  { slug: "kumayl", kind: "duas", name: "Dua Kumayl", arabic: "دعاء كميل", when: "Thursday night",
    about: "Taught by Hazrat Imam Ali (ع) to his companion Kumayl ibn Ziyad: a servant's plea for mercy.",
    source: "https://www.duas.org/dua-kumayl.html", video: halawaji("zsG66Mm7bDg") },
  { slug: "tawassul", kind: "duas", name: "Dua Tawassul", arabic: "دعاء التوسل", when: "Tuesday night",
    about: "Turning to Allah through the Prophet (ص) and each of the Imams (ع).",
    source: "https://www.duas.org/dua-tawassul.html", video: halawaji("gIWWLYAXQMQ") },
  { slug: "nudba", kind: "duas", name: "Dua Nudba", arabic: "دعاء الندبة", when: "Friday morning and the Eids",
    about: "A lament of longing for the Imam of our time (ع).",
    source: "https://www.duas.org/dua-nudbah.html", video: halawaji("Mtp78rzt8c4") },
  { slug: "ahad", kind: "duas", name: "Dua Ahad", arabic: "دعاء العهد", when: "Every morning",
    about: "The pledge of loyalty to Imam al-Mahdi (ع), renewed each dawn.",
    source: "https://www.duas.org/dua-ahad.html",
    video: { id: "kLVxxwCs_xc", channel: "Mir Gulshan", channelUrl: "https://www.youtube.com/@mirgulshan753" } },
  { slug: "faraj", kind: "duas", name: "Dua Faraj", arabic: "دعاء الفرج", when: "In every hardship",
    about: "“O Allah, the calamity has become great” — the call for relief through Imam al-Mahdi (ع).",
    source: "https://www.duas.org/dua-faraj-dua-azumal-bala-imam-mahdi.html",
    video: { id: "t-dElXT9dHU", channel: "Ali Fani Official", channelUrl: "https://www.youtube.com/@AliFaniOfficial" } },
  { slug: "kisa", kind: "duas", name: "Hadith al-Kisa", arabic: "حديث الكساء", when: "Thursday night, and in any need",
    about: "The gathering of the Five under the cloak, narrated by Hazrat Sayyida Fatima (ع).",
    source: "https://www.duas.org/hadis-e-kisa.html", video: halawaji("Pvf8-bUkUDc") },
  { slug: "ashura", kind: "ziyarat", name: "Ziyarat Ashura", arabic: "زيارة عاشوراء", when: "Ashura, and every day",
    about: "The greeting to Hazrat Imam Hussain (ع) taught by Imam al-Baqir (ع).",
    source: "https://www.duas.org/ziyarat-imam-hussain-ashura.html",
    video: { id: "cNeOEBsLu4w", channel: "Tawassul", channelUrl: "https://www.youtube.com/@TawassulChannel" } },
  { slug: "arbaeen", kind: "ziyarat", name: "Ziyarat Arbaeen", arabic: "زيارة الأربعين", when: "20 Safar",
    about: "Forty days after Karbala: the greeting taught by Imam al-Sadiq (ع).",
    source: "https://www.duas.org/mobile/ziyarat-arbaeen.html",
    video: { id: "CarsNvxjZNQ", channel: "Aale Yaseen", channelUrl: "https://www.youtube.com/@AaleYaseen110" } },
  { slug: "warith", kind: "ziyarat", name: "Ziyarat Warith", arabic: "زيارة وارث", when: "Any day, above all Thursday night",
    about: "Hazrat Imam Hussain (ع), the inheritor of the prophets.",
    source: "https://www.duas.org/mobile/ziyarat-imam-hussain-waritha.html",
    video: { id: "h5kdIU8ah5E", channel: "Zainab Organization", channelUrl: "https://www.youtube.com/@zainaborg" } },
  { slug: "jamia-kabira", kind: "ziyarat", name: "Ziyarat Jamia Kabira", arabic: "الزيارة الجامعة الكبيرة", when: "At any Imam's shrine, or from afar",
    about: "Imam al-Hadi (ع) on the rank of the Ahlul Bayt: a whole school of love in one greeting.",
    source: "https://www.duas.org/ziyarat-jamia-kabeera.html", video: halawaji("oLtO4T7s7P0") },
  { slug: "aminallah", kind: "ziyarat", name: "Ziyarat Aminallah", arabic: "زيارة أمين الله", when: "At any time",
    about: "Recited by Imam al-Sajjad (ع) at the grave of Hazrat Imam Ali (ع).",
    source: "https://www.duas.org/ziyarat-ameenallah.html",
    video: { id: "wGalqSnktKc", channel: "Armaghan-e-Najaf", channelUrl: "https://www.youtube.com/@ArmaghaneNajaf" } },
];

export const PRAYER_KINDS: Record<PrayerKind, { label: string; arabic: string; image: string; description: string; verse: { arabic: string; translation: string; source: string } }> = {
  duas: {
    label: "Duas", arabic: "الأدعية", image: "/images/shrines/hamd-dua.jpg",
    description: "Some nights leave you with no words. The Ahlul Bayt (ع) left you theirs.",
    verse: { arabic: "ادْعُونِي أَسْتَجِبْ لَكُمْ", translation: "Call upon Me, and I will answer you.", source: "Quran 40:60" },
  },
  ziyarat: {
    label: "Ziyarat", arabic: "الزيارات", image: "/images/shrines/imam-hussain.jpg",
    description: "The road to Karbala may be long, but a salam from a loving heart arrives at once.",
    verse: { arabic: "حُسَيْنٌ مِنِّي وَأَنَا مِنْ حُسَيْنٍ", translation: "Hussain is from me, and I am from Hussain.", source: "The Prophet (ص) — Jami' al-Tirmidhi 3775" },
  },
};

export const getPrayers = (kind: PrayerKind) => PRAYERS.filter((p) => p.kind === kind);
