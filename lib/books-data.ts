/** Books that al-Islam.org offers to read free online. We link to them rather than copy them. */
const read = (slug: string) => `https://al-islam.org/${slug}`;

export const BOOKS = [
  { title: "Nahj al-Balagha", arabic: "نهج البلاغة", author: "Sermons of Hazrat Imam Ali (ع), gathered by al-Sharif al-Radi",
    line: "Speech beneath the word of the Creator and above the speech of creation.", href: read("nahjul-balagha-part-1-sermons") },
  { title: "Al-Sahifa al-Sajjadiyya", arabic: "الصحيفة السجادية", author: "Hazrat Imam Zayn al-Abidin (ع)",
    line: "The Psalms of Islam: what a heart says to God after Karbala.", href: read("sahifa-al-kamilah-al-sajjadiyya-imam-ali-zayn-al-abidin") },
  { title: "Fatima the Gracious", arabic: "فاطمة الزهراء", author: "Abu Muhammad Ordoni",
    line: "The life of the daughter the Prophet (ص) called a part of himself.", href: read("fatima-gracious-abu-muhammad-ordoni") },
  { title: "The Victory of Truth", arabic: "زينب الكبرى", author: "The life of Zaynab bint Ali (ع)",
    line: "She lost everything in a day, and still conquered the court of the tyrant.", href: read("victory-truth-life-zaynab-bint-ali") },
  { title: "Peshawar Nights", arabic: "ليالي بيشاور", author: "Sultan al-Wa'izin Shirazi",
    line: "Ten nights of patient dialogue on the path of the Ahlul Bayt.", href: read("peshawar-nights-sultanul-waizin-shirazi") },
  { title: "Then I Was Guided", arabic: "ثم اهتديت", author: "Muhammad al-Tijani al-Samawi",
    line: "One seeker's honest journey to the school of the Ahlul Bayt.", href: read("then-i-was-guided-muhammad-al-tijani-al-samawi") },
];
