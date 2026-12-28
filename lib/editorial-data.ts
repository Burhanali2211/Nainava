export interface NohaVerse {
  original: string;
  transliteration: string;
  translation: string;
}

export interface NohaItem {
  slug: string;
  title: string;
  arabicTitle: string;
  tradition: "Urdu" | "Arabic" | "Kashmiri & Persian";
  reciterNote: string;
  era: string;
  duration: string;
  image: string;
  refrainOriginal: string;
  refrainTransliteration: string;
  refrainTranslation: string;
  poeticContext: string;
  verses: NohaVerse[];
}

export interface ArticleReference {
  book: string;
  author: string;
  detail: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  arabicTitle: string;
  category: "Nainava & Karbala" | "Ahlulbayt" | "History" | "Hadith & Quran";
  readTime: string;
  date: string;
  isoDate: string;
  author: string;
  image: string;
  excerpt: string;
  pullQuote: string;
  keywords: string[];
  sections: {
    id: string;
    heading: string;
    body: string;
  }[];
  references: ArticleReference[];
  faqs: ArticleFaq[];
}

export const NOHA_COLLECTION: NohaItem[] = [
  {
    slug: "ya-hussain-gharib-e-nainava",
    title: "Gharib-e-Nainava",
    arabicTitle: "غَرِيبُ نَيْنَوَى",
    tradition: "Urdu",
    reciterNote: "Traditional Ashura Noha · Slow Rhythm",
    era: "Traditional · Muharram",
    duration: "6:14",
    image: "/images/karbala/ashura-lanterns.jpg",
    refrainOriginal: "اے غریبِ نینوا، السلام یا حسین",
    refrainTransliteration: "Ae Gharib-e-Nainava, As-Salam Ya Hussain",
    refrainTranslation: "O Stranger of the Plains of Nainava, peace be upon you, O Hussain.",
    poeticContext:
      "Recited on the evening of the Tenth of Muharram (Sham-e-Ghariban), when lamps are lit in quiet gatherings of remembrance.",
    verses: [
      {
        original: "دشتِ نینوا میں جب، شامِ غم اتر گئی",
        transliteration: "Dasht-e-Nainava mein jab, shaam-e-gham utar gayi",
        translation: "When the evening of sorrow descended upon the wilderness of Nainava,",
      },
      {
        original: "خیمہ گاہِ صبر سے، اک صدا گزر گئی",
        transliteration: "Khaima-gaah-e-sabr se, ik sadaa guzar gayi",
        translation: "From the encampment of patience, a timeless call passed into eternity.",
      },
      {
        original: "پیاس کے چراغ تھے، اور فرات سامنے",
        transliteration: "Pyaas ke chiraagh the, aur Furaat saamne",
        translation: "Lamps of thirst burned softly, with the Euphrates shimmering just ahead,",
      },
      {
        original: "حق کا پرچمِ وفا، رہ گیا سنبھالنے",
        transliteration: "Haq ka parcham-e-wafa, reh gaya sambhaalne",
        translation: "Yet the banner of truth and loyalty remained raised above every shadow.",
      },
    ],
  },
  {
    slug: "al-furat-ya-abbas",
    title: "Sada-e-Al-Furat",
    arabicTitle: "صَدَى الْفُرَاتِ يَا عَبَّاس",
    tradition: "Arabic",
    reciterNote: "Poem for Hazrat Abbas · 7–10 Muharram",
    era: "Classical Arabic Poem",
    duration: "5:42",
    image: "/images/karbala/euphrates-dusk.jpg",
    refrainOriginal: "يَا قَمَرَ بَنِي هَاشِم، يَا سَاقِيَ الْعَطَاشَى",
    refrainTransliteration: "Ya Qamar Bani Hashim, Ya Saqi al-Atasha",
    refrainTranslation: "O Moon of Bani Hashim, O Water-Bearer of the Thirsty.",
    poeticContext:
      "An Arabic poem remembering the moment Hazrat Abbas ibn Ali (AS) reached the Euphrates River and refused to drink before the thirsty children in the camp.",
    verses: [
      {
        original: "وَقَفَ الْفُرَاتُ عَلَى ضِفَافِ وَفَائِهِ",
        transliteration: "Waqafa al-Furatu ala difafi wafa'ihi",
        translation: "The Euphrates paused in reverence along the banks of his fidelity,",
      },
      {
        original: "وَالْمَاءُ يَبْكِي مِنْ عَظِيمِ إِبَائِهِ",
        transliteration: "Wal-ma'u yabki min azimi iba'ihi",
        translation: "And the water itself wept at the majesty of his self-restraint.",
      },
      {
        original: "حَمَلَ اللِّوَاءَ وَلَمْ يَذُقْ مِنْ قَطْرَةٍ",
        transliteration: "Hamala al-liwa'a wa lam yadhuq min qatratin",
        translation: "He carried the standard and tasted not a single cool drop,",
      },
      {
        original: "حَتَّى ارْتَقَى نُورًا إِلَى عَلْيَائِهِ",
        transliteration: "Hatta irtaqa nuran ila alya'ihi",
        translation: "Until he ascended in radiance to the highest station of honor.",
      },
    ],
  },
  {
    slug: "walo-ha-nainava",
    title: "Koshur Marsiya · Nainava",
    arabicTitle: "مَرْثِيَةُ كَشْمِير · نَيْنَوَى",
    tradition: "Kashmiri & Persian",
    reciterNote: "Traditional Valley Style · Slow Chorus",
    era: "Kashmiri & Persian Heritage",
    duration: "7:08",
    image: "/images/karbala/hero-nainava.jpg",
    refrainOriginal: "اے دشتِ نینوا، گواہ رہو صبرِ حسین کا",
    refrainTransliteration: "Ae Dasht-e-Nainava, Gawah Raho Sabr-e-Hussain Ka",
    refrainTranslation: "O Plains of Nainava, bear witness to the steadfastness of Hussain.",
    poeticContext:
      "Part of the centuries-old marsiya tradition of Srinagar and Kashmir, where people gather in Muharram evenings to recite slow, heartfelt verses together.",
    verses: [
      {
        original: "در دشتِ کربلا چو سحر آشکار شد",
        transliteration: "Dar dasht-e-Karbala chu sahar aashkaar shud",
        translation: "When dawn broke across the desert plains of Karbala,",
      },
      {
        original: "ہر ذرّہِ زمین بہ وفا بے قرار شد",
        transliteration: "Har zarra-e-zamin ba wafa be-qaraar shud",
        translation: "Every grain of sand grew restless in awe of such devotion.",
      },
      {
        original: "خورشیدِ حق نماند نہاں زیرِ ابرِ شب",
        transliteration: "Khursheed-e-haq namaand nihaan zeer-e-abr-e-shab",
        translation: "The sun of truth never remained hidden beneath the clouds of night,",
      },
      {
        original: "نامِ حسین تا بہ ابد پایدار شد",
        transliteration: "Naam-e-Hussain ta ba abad paayedaar shud",
        translation: "And the name of Hussain became eternal until the end of time.",
      },
    ],
  },
  {
    slug: "shab-e-ashura-khaima",
    title: "Shab-e-Ashura · The Lanterns",
    arabicTitle: "لَيْلَةُ الْعَاشِرِ فِي الْخِيَام",
    tradition: "Urdu",
    reciterNote: "Ninth Night Noha · Soft Chorus",
    era: "Muharram Eve",
    duration: "5:55",
    image: "/images/karbala/desert-tents.jpg",
    refrainOriginal: "بجھے چراغ مگر، وفا کے دیے جلتے رہے",
    refrainTransliteration: "Bujhe Chiraagh Magar, Wafa Ke Diye Jalte Rahe",
    refrainTranslation: "The oil lamps were extinguished, yet the flames of loyalty burned bright.",
    poeticContext:
      "Written about the ninth night of Muharram, when Hazrat Imam Hussain turned down the lamps in the camp so anyone who wanted to leave could go safely—and every companion chose to stay.",
    verses: [
      {
        original: "اندھیری رات میں بولا حسینِ پاک نے جب",
        transliteration: "Andheri raat mein bola Hussain-e-Paak ne jab",
        translation: "When pure Hussain spoke in the quiet darkness of the desert night,",
      },
      {
        original: "تمہیں اجازتِ رخصت ہے، جاؤ اپنے گھر",
        transliteration: "Tumhein ijaazat-e-rukhsat hai, jaao apne ghar",
        translation: "'You have my full leave to depart safely to your homes.'",
      },
      {
        original: "جلائے پھر جو دیے، اک بھی کم نہ تھا وہاں",
        transliteration: "Jalaaye phir jo diye, ik bhi kam na tha wahaan",
        translation: "When the lamps were lit once more, not a single soul had left,",
      },
      {
        original: "وفا کی صبح ہوئی، نینوا کی مٹی پر",
        transliteration: "Wafa ki subh hui, Nainava ki mitti par",
        translation: "And the dawn of fidelity rose over the soil of Nainava.",
      },
    ],
  },
];

export const SEO_KEYWORDS_20 = [
  "Nainava",
  "Nainava Karbala",
  "Nainava meaning",
  "Who are the Ahlulbayt",
  "Panjatan Pak",
  "Hadith al-Kisa",
  "Verse of Purification 33:33",
  "Battle of Karbala story",
  "10 Muharram Ashura",
  "Imam Hussain stand",
  "Imam Ali life and justice",
  "13 Rajab birth in Kaaba",
  "Nahj al-Balagha",
  "Bibi Fatima Zahra",
  "Tasbeeh e Fatima",
  "Hazrat Abbas Alamdar",
  "Sayyida Zaynab sermon",
  "Event of Ghadeer Khum",
  "Hadith al-Thaqalayn",
  "12 Imams of Ahlulbayt",
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "nainava-meaning-history-karbala",
    title: "What Is Nainava? The Real History and Meaning Behind the Land of Karbala",
    arabicTitle: "مَا هِيَ نَيْنَوَى · تَارِيخُ أَرْضِ كَرْبَلَاء",
    category: "Nainava & Karbala",
    readTime: "6 min read",
    date: "Muharram 1448 AH",
    isoDate: "2026-07-05",
    author: "Nainava Research Desk",
    image: "/images/karbala/hero-nainava.jpg",
    excerpt:
      "Learn what Nainava means, where it is located beside the Euphrates River, and why Hazrat Imam Hussain (AS) stopped his caravan there on 2 Muharram 61 AH.",
    pullQuote:
      "When the horses halted on the second of Muharram, he asked the names of the plain until he heard Nainava and Karbala.",
    keywords: ["Nainava", "Nainava meaning", "Nainava Karbala", "Karbala history"],
    sections: [
      {
        id: "meaning-of-nainava",
        heading: "What Does Nainava Mean?",
        body: "Nainava (also spelled Nainawa or Ninawa) is the old historical name of the district in central Iraq where Karbala is located. In early Islamic history books, this area lay just west of the Euphrates River near Kufa. People sometimes mix it up with ancient Nineveh in northern Iraq near Mosul, but the Nainava of Karbala is a separate historic plain south of Baghdad.",
      },
      {
        id: "second-of-muharram",
        heading: "What Happened at Nainava on 2 Muharram 61 AH?",
        body: "On the second day of Muharram in the year 61 AH (October 680 CE), soldiers led by Al-Hurr ibn Yazid al-Riyahi stopped Hazrat Imam Hussain ibn Ali (AS) and his family on an open stretch of desert. Hazrat Imam Hussain asked the local people what this land was called. They told him its names were Al-Ghadiriyyah, Al-Taff, Nainava, and Karbala. When he heard the names Nainava and Karbala, he dismounted and ordered the tents to be set up right there.",
      },
      {
        id: "why-nainava-lives-on",
        heading: "Why the Name Nainava Is Still Remembered Today",
        body: "In Arabic, Persian, Urdu, and Kashmiri poetry, Karbala is lovingly called 'Dasht-e-Nainava' (the plains of Nainava). Even after fourteen hundred years, the word Nainava reminds readers of patience, truth, and standing firm for justice even when outnumbered.",
      },
    ],
    references: [
      {
        book: "Tarikh al-Rusul wa al-Muluk (History of al-Tabari)",
        author: "Muhammad ibn Jarir al-Tabari",
        detail: "Vol. 19 (The Caliphate of Yazid ibn Mu'awiyah), arrival at Nainava on 2 Muharram 61 AH.",
      },
      {
        book: "Kitab al-Irshad",
        author: "Shaykh al-Mufid",
        detail: "Section on Imam al-Hussain (AS), naming of Al-Ghadiriyyah, Nainava, and Karbala.",
      },
      {
        book: "Mu'jam al-Buldan (Dictionary of Countries)",
        author: "Yaqut al-Hamawi",
        detail: "Geographical entry distinguishing southern Nainava near Karbala from northern Nineveh.",
      },
    ],
    faqs: [
      {
        question: "Is Nainava the same place as Karbala?",
        answer: "Yes. In early Islamic history, Nainava was the district name for the area that included the plain of Karbala west of the Euphrates River.",
      },
      {
        question: "When did Hazrat Imam Hussain (AS) arrive in Nainava?",
        answer: "Hazrat Imam Hussain (AS) and his family arrived on the plains of Nainava on 2 Muharram 61 AH (October 680 CE).",
      },
    ],
  },
  {
    slug: "who-are-the-ahlulbayt-simple-guide",
    title: "Who Are the Ahlulbayt? A Clear Guide to Panjatan Pak and Quran 33:33",
    arabicTitle: "مَنْ هُمْ أَهْلُ الْبَيْتِ عَلَيْهِمُ السَّلَام",
    category: "Ahlulbayt",
    readTime: "7 min read",
    date: "Muharram 1448 AH",
    isoDate: "2026-07-08",
    author: "Nainava Research Desk",
    image: "/images/karbala/shrine-arches.jpg",
    excerpt:
      "A clear, authentic explanation of who the Ahlulbayt are, what the Verse of Purification (Surah Al-Ahzab 33:33) says, and the famous Hadith al-Kisa.",
    pullQuote:
      "God only wishes to remove all impurity from you, O People of the Household, and to purify you completely. — Quran 33:33",
    keywords: ["Who are the Ahlulbayt", "Panjatan Pak", "Hadith al-Kisa", "Verse of Purification 33:33"],
    sections: [
      {
        id: "meaning-of-ahlulbayt",
        heading: "What Does Ahlulbayt Mean?",
        body: "The Arabic phrase 'Ahlulbayt' literally means 'People of the House.' In Islam, it refers to the blessed family of Prophet Hazrat Muhammad (ص). Muslims around the world send peace and blessings upon Prophet Hazrat Muhammad and his family in every single daily prayer.",
      },
      {
        id: "panjatan-pak-and-kisa",
        heading: "The Five Under the Cloak (Hadith al-Kisa)",
        body: "In a famous authentic narration found in both Sunni and Shia collections, Prophet Hazrat Muhammad (ص) gathered four members of his family under a cloak: Hazrat Imam Ali (AS), Hazrat Fatima Zahra (AS), Hazrat Imam Hasan (AS), and Hazrat Imam Hussain (AS). Together with the Prophet himself, these five are known as 'Ahl al-Kisa' (People of the Cloak) or 'Panjatan Pak'.",
      },
      {
        id: "verse-of-purification",
        heading: "The Verse of Purification (Surah Al-Ahzab 33:33)",
        body: "Right after gathering them under the cloak, the Prophet recited Surah Al-Ahzab, Verse 33: 'God only desires to keep away all impurity from you, O People of the House, and to purify you with a thorough purification.' He then prayed: 'O God, these are the people of my house.'",
      },
    ],
    references: [
      {
        book: "The Holy Quran",
        author: "Surah Al-Ahzab (Chapter 33)",
        detail: "Verse 33 (Ayat al-Tathir / Verse of Purification).",
      },
      {
        book: "Sahih Muslim",
        author: "Imam Muslim ibn al-Hajjaj",
        detail: "Book 44 (Virtues of the Companions), Hadith 2424 — narration of Aisha on the Cloak.",
      },
      {
        book: "Jami' al-Tirmidhi",
        author: "Imam al-Tirmidhi",
        detail: "Chapters on Virtues, Hadith 3787 — narration of Umm Salama on Ahlulbayt.",
      },
    ],
    faqs: [
      {
        question: "Who are the five members of Panjatan Pak?",
        answer: "Prophet Hazrat Muhammad (ص), Hazrat Imam Ali (AS), Hazrat Fatima Zahra (AS), Hazrat Imam Hasan (AS), and Hazrat Imam Hussain (AS).",
      },
      {
        question: "Which Quran verse mentions the purity of the Ahlulbayt?",
        answer: "Surah Al-Ahzab (Chapter 33), Verse 33, known as the Verse of Purification (Ayat al-Tathir).",
      },
    ],
  },
  {
    slug: "battle-of-karbala-complete-story-easy-english",
    title: "The Battle of Karbala Explained Simply: From Medina to 10 Muharram (Ashura)",
    arabicTitle: "قِصَّةُ كَرْبَلَاء وَيَوْمُ عَاشُورَاء",
    category: "Nainava & Karbala",
    readTime: "8 min read",
    date: "Muharram 1448 AH",
    isoDate: "2026-07-10",
    author: "Nainava Research Desk",
    image: "/images/karbala/desert-tents.jpg",
    excerpt:
      "Read the complete, authentic story of the Battle of Karbala in plain English—why Hazrat Imam Hussain (AS) left Medina, what happened on 10 Muharram, and why Ashura matters today.",
    pullQuote:
      "I have not risen out of arrogance or to cause trouble. I have risen only to seek reform in the community of my grandfather.",
    keywords: ["Battle of Karbala story", "10 Muharram Ashura", "Imam Hussain stand", "Nainava"],
    sections: [
      {
        id: "why-imam-hussain-refused",
        heading: "Why Did Hazrat Imam Hussain (AS) Refuse to Pledge Loyalty?",
        body: "In 60 AH, Yazid ibn Mu'awiyah took power and demanded that Hazrat Imam Hussain (AS), the grandson of the Prophet, publicly approve his rule. Yazid ruled with cruelty and ignored Islamic values. Hazrat Imam Hussain knew that if he agreed, people would think injustice was acceptable in Islam. So he refused and left Medina peacefully with his family.",
      },
      {
        id: "the-ten-days-at-nainava",
        heading: "Ten Days on the Plains of Nainava",
        body: "On 2 Muharram 61 AH, soldiers forced the caravan to stop at Nainava (Karbala). By 7 Muharram, four thousand horsemen blocked the Euphrates River so not even the young children could drink water. On the night of 9 Muharram, Hazrat Imam Hussain dimmed the lamps and told his companions they were free to leave safely in the dark. Every single companion chose to stay.",
      },
      {
        id: "day-of-ashura",
        heading: "10 Muharram: The Day of Ashura",
        body: "On the morning of 10 Muharram 61 AH, an army of thousands surrounded seventy-two companions. From sunrise until the afternoon prayer, each companion stood bravely to defend truth and dignity. Even though Hazrat Imam Hussain and his companions were martyred that day, their courage woke up the conscience of the Muslim world forever.",
      },
    ],
    references: [
      {
        book: "Tarikh al-Tabari",
        author: "Muhammad ibn Jarir al-Tabari",
        detail: "Vol. 19, complete eyewitness reports of 2–10 Muharram 61 AH via Abu Mikhnaf.",
      },
      {
        book: "Maqtal al-Hussain",
        author: "Abu Mikhnaf Lut ibn Yahya",
        detail: "Earliest historical record of the events of Karbala.",
      },
      {
        book: "Kitab al-Irshad",
        author: "Shaykh al-Mufid",
        detail: "Chapter on Hazrat Imam Hussain (AS), testament to Muhammad ibn al-Hanafiyyah.",
      },
    ],
    faqs: [
      {
        question: "How many companions stood with Hazrat Imam Hussain (AS) at Karbala?",
        answer: "Early historians record approximately 72 companions alongside the women and children of the Prophet's household.",
      },
      {
        question: "Why was water cut off at Karbala?",
        answer: "On 7 Muharram 61 AH, the governor of Kufa ordered the army to block the Euphrates River to pressure Hazrat Imam Hussain (AS) into surrendering.",
      },
    ],
  },
  {
    slug: "imam-ali-ibn-abi-talib-life-justice-nahj-al-balagha",
    title: "Hazrat Imam Ali ibn Abi Talib (AS): Birth in the Kaaba, Justice, and Nahj al-Balagha",
    arabicTitle: "الإِمَامُ عَلِيُّ بْنُ أَبِي طَالِبٍ عَلَيْهِ السَّلَام",
    category: "Ahlulbayt",
    readTime: "7 min read",
    date: "Rajab 1448 AH",
    isoDate: "2026-07-12",
    author: "Nainava Research Desk",
    image: "/images/karbala/shrine-arches.jpg",
    excerpt:
      "Discover the authentic life of Hazrat Imam Ali (AS)—his birth inside the Kaaba on 13 Rajab, his brotherhood with Prophet Hazrat Muhammad (ص), and his timeless advice on justice in Nahj al-Balagha.",
    pullQuote:
      "People are of two kinds: either your brothers in faith, or your equals in humanity. — Nahj al-Balagha, Letter 53",
    keywords: ["Imam Ali life and justice", "13 Rajab birth in Kaaba", "Nahj al-Balagha", "Ahlulbayt"],
    sections: [
      {
        id: "birth-in-kaaba",
        heading: "13 Rajab: Born Inside the Sacred Kaaba",
        body: "Hazrat Imam Ali ibn Abi Talib (AS) was born on 13 Rajab inside the Holy Kaaba in Mecca—a unique honor recorded by classic historians such as Al-Hakim al-Nishapuri. Raised from childhood directly inside the home of Prophet Hazrat Muhammad (ص), he was the very first male to accept Islam.",
      },
      {
        id: "brotherhood-and-courage",
        heading: "Courage and Loyalty to the Prophet",
        body: "On the night the Prophet migrated from Mecca to Medina (Hijrah), Hazrat Imam Ali slept in the Prophet's bed so the Prophet could escape safely, and stayed behind to return everyone's entrusted belongings. At the Battle of Khaibar, the Prophet praised him as the one who loves God and His Messenger, and whom God and His Messenger love.",
      },
      {
        id: "nahj-al-balagha-justice",
        heading: "Justice for All in Nahj al-Balagha",
        body: "Hazrat Imam Ali's speeches and letters are collected in the famous book 'Nahj al-Balagha' (The Peak of Eloquence). In his well-known Letter 53 to Malik al-Ashtar, the governor of Egypt, Hazrat Imam Ali wrote a timeless guide to fair leadership: treat every citizen with mercy, protect the poor, and never abuse power.",
      },
    ],
    references: [
      {
        book: "Al-Mustadrak ala al-Sahihayn",
        author: "Al-Hakim al-Nishapuri",
        detail: "Vol. 3, p. 483 — mutawatir report of Hazrat Imam Ali's birth inside the Kaaba.",
      },
      {
        book: "Nahj al-Balagha",
        author: "Compiled by Sharif al-Radi",
        detail: "Letter 53 to Malik al-Ashtar on justice, compassion, and human rights.",
      },
      {
        book: "Sahih Muslim",
        author: "Imam Muslim ibn al-Hajjaj",
        detail: "Book 44, Hadith 2404 — virtues of Ali ibn Abi Talib (AS) at Tabuk and Khaibar.",
      },
    ],
    faqs: [
      {
        question: "When and where was Hazrat Imam Ali (AS) born?",
        answer: "Hazrat Imam Ali (AS) was born on 13 Rajab inside the Sacred Kaaba in Mecca.",
      },
      {
        question: "What is Nahj al-Balagha?",
        answer: "Nahj al-Balagha (The Peak of Eloquence) is the famous collection of sermons, letters, and short sayings of Hazrat Imam Ali (AS).",
      },
    ],
  },
  {
    slug: "bibi-fatima-zahra-life-virtues-tasbeeh",
    title: "Hazrat Bibi Fatima Zahra (AS): Her Life, Kindness, and the Gift of Tasbeeh-e-Fatima",
    arabicTitle: "السَّيِّدَةُ فَاطِمَةُ الزَّهْرَاءُ عَلَيْهَا السَّلَام",
    category: "Ahlulbayt",
    readTime: "6 min read",
    date: "Jamadi-ul-Thani 1448 AH",
    isoDate: "2026-07-15",
    author: "Nainava Research Desk",
    image: "/images/karbala/ashura-lanterns.jpg",
    excerpt:
      "Learn about Hazrat Fatima Zahra (AS), the beloved daughter of Prophet Hazrat Muhammad (ص), her deep compassion for the poor, and the daily prayer known as Tasbeeh-e-Fatima.",
    pullQuote:
      "Fatima is a part of me; whoever makes her happy makes me happy. — Prophet Muhammad (ص)",
    keywords: ["Bibi Fatima Zahra", "Tasbeeh e Fatima", "Ahlulbayt", "Panjatan Pak"],
    sections: [
      {
        id: "beloved-daughter",
        heading: "The Beloved Daughter of the Prophet",
        body: "Hazrat Fatima al-Zahra (AS) was the daughter of Prophet Hazrat Muhammad (ص) and Lady Khadijah (AS). Whenever she walked into a room, the Prophet would stand up out of respect, greet her warmly, and offer her his own seat. She is honored in authentic Hadith as 'Sayyidat Nisa al-Alamin'—the Leader of the Women of the Worlds.",
      },
      {
        id: "generosity-surah-insan",
        heading: "Feeding the Poor Before Herself",
        body: "Even when her own family had very little food, Hazrat Fatima and Hazrat Imam Ali gave away their meals for three straight nights to a poor person, an orphan, and a captive. Classical Quran commentators note that Surah Al-Insan (Chapter 76, Verses 8–9) praises this selfless kindness.",
      },
      {
        id: "tasbeeh-e-fatima",
        heading: "What Is Tasbeeh-e-Fatima?",
        body: "When Hazrat Fatima was tired from daily housework, the Prophet gifted her something better than any helper: a simple remembrance recited after every prayer and before sleep—saying 'Allahu Akbar' 34 times, 'Alhamdulillah' 33 times, and 'SubhanAllah' 33 times. Millions of Muslims still recite Tasbeeh-e-Fatima every day.",
      },
    ],
    references: [
      {
        book: "Sahih al-Bukhari",
        author: "Imam Muhammad al-Bukhari",
        detail: "Book 62, Hadith 3767 — Prophet's statement on Hazrat Fatima (AS).",
      },
      {
        book: "Sahih Muslim",
        author: "Imam Muslim ibn al-Hajjaj",
        detail: "Book 44, Hadith 2450 — Hazrat Fatima as Leader of the Women of Paradise.",
      },
      {
        book: "Al-Kafi",
        author: "Shaykh al-Kulayni",
        detail: "Vol. 3, Book of Prayer — the gift and reward of Tasbeeh-e-Fatima.",
      },
    ],
    faqs: [
      {
        question: "How do you recite Tasbeeh-e-Fatima?",
        answer: "Recite Allahu Akbar 34 times, Alhamdulillah 33 times, and SubhanAllah 33 times after each daily prayer and before sleeping.",
      },
    ],
  },
  {
    slug: "hazrat-abbas-ibn-ali-euphrates-loyalty",
    title: "Hazrat Abbas ibn Ali (AS): The Standard-Bearer of Karbala and the Euphrates",
    arabicTitle: "أَبُو الْفَضْلِ الْعَبَّاسُ عَلَيْهِ السَّلَام",
    category: "Nainava & Karbala",
    readTime: "6 min read",
    date: "Muharram 1448 AH",
    isoDate: "2026-07-18",
    author: "Nainava Research Desk",
    image: "/images/karbala/euphrates-dusk.jpg",
    excerpt:
      "The inspiring story of Hazrat Abbas Alamdar (AS), known as Qamar Bani Hashim, and why his stand at the Euphrates River is remembered as the highest example of loyalty.",
    pullQuote:
      "O soul, after Hussain there is no sweetness in life. Shall you drink cool water while Hussain endures thirst?",
    keywords: ["Hazrat Abbas Alamdar", "Al-Furat Karbala water", "Nainava Karbala"],
    sections: [
      {
        id: "moon-of-bani-hashim",
        heading: "Qamar Bani Hashim: The Moon of the Clan",
        body: "Born on 4 Shaban 26 AH to Hazrat Imam Ali (AS) and Lady Umm al-Banin (AS), Hazrat Abbas was admired for his height, calm strength, and deep respect for his elder brother Hazrat Imam Hussain (AS). People called him 'Qamar Bani Hashim'—the Moon of Bani Hashim.",
      },
      {
        id: "reaching-al-furat",
        heading: "At the Banks of the Euphrates (Al-Furat)",
        body: "After three days without water in the desert heat, Hazrat Abbas rode alone through the enemy lines to bring water for the thirsty children. When he reached the cool stream of Al-Furat, he filled the leather water bag. Though he was deeply thirsty himself, he refused to drink a single drop before Hazrat Imam Hussain and the children.",
      },
      {
        id: "legacy-of-abbas",
        heading: "Why He Is Called Bab al-Hawa'ij",
        body: "On his way back to the camp, soldiers surrounded him from all sides. Even after losing both arms, he tried to carry the water bag with his teeth until an arrow pierced it. Today, his golden shrine stands across from Hazrat Imam Hussain's in Karbala, and he is lovingly called 'Bab al-Hawa'ij'—the Gate of Hope.",
      },
    ],
    references: [
      {
        book: "Kitab al-Irshad",
        author: "Shaykh al-Mufid",
        detail: "Account of Al-Abbas ibn Ali (AS) as standard-bearer and water-bearer on Ashura.",
      },
      {
        book: "Al-Luhuf (Sighs of Sorrow)",
        author: "Sayyid ibn Tawus",
        detail: "Events at the Euphrates River on 10 Muharram 61 AH.",
      },
    ],
    faqs: [
      {
        question: "Why did Hazrat Abbas (AS) not drink from the Euphrates?",
        answer: "Out of deep love and loyalty, he refused to drink cool water while Hazrat Imam Hussain (AS) and the children in the camp were still thirsty.",
      },
    ],
  },
  {
    slug: "sayyida-zaynab-sermons-kufa-damascus",
    title: "Hazrat Sayyida Zaynab (AS): The Brave Voice That Preserved Karbala Forever",
    arabicTitle: "السَّيِّدَةُ زَيْنَبُ بِنْتُ عَلِيٍّ عَلَيْهَا السَّلَام",
    category: "Ahlulbayt",
    readTime: "6 min read",
    date: "Safar 1448 AH",
    isoDate: "2026-07-20",
    author: "Nainava Research Desk",
    image: "/images/karbala/desert-dawn.jpg",
    excerpt:
      "How Hazrat Sayyida Zaynab bint Ali (AS) protected the surviving children after Ashura and delivered fearless speeches in Kufa and Damascus that kept the truth of Nainava alive.",
    pullQuote:
      "Scheme whatever you wish and try as hard as you can—by God, you will never erase our memory.",
    keywords: ["Sayyida Zaynab sermon", "Sayyida Zaynab Karbala", "Nainava", "Ahlulbayt"],
    sections: [
      {
        id: "guardian-after-ashura",
        heading: "Leading the Survivors After Sunset on Ashura",
        body: "After the afternoon of 10 Muharram, Hazrat Sayyida Zaynab (AS), the sister of Hazrat Imam Hussain (AS), stepped forward to protect the grieving women, the orphaned children, and the ill Hazrat Imam Zain al-Abideen (AS). Her calm strength held the entire family together.",
      },
      {
        id: "sermon-in-kufa-and-damascus",
        heading: "Speaking Truth Inside the Palace",
        body: "When the prisoners were brought into Kufa and later into Yazid's crowded court in Damascus, many expected them to stay silent in fear. Instead, Hazrat Sayyida Zaynab spoke with such clear power and dignity that the whole hall fell silent. She exposed the cruelty of the ruler and made sure everyone knew why Hazrat Imam Hussain had stood at Karbala.",
      },
      {
        id: "i-saw-nothing-but-beauty",
        heading: "'I Saw Nothing Except Beauty'",
        body: "When mocked in Kufa about what had happened to her family, Hazrat Sayyida Zaynab answered with six unforgettable words: 'Ma ra'aytu illa jamila'—'I saw nothing except beauty.' She meant the beauty of sacrifice, faith, and standing up for God without ever giving in to wrong.",
      },
    ],
    references: [
      {
        book: "Al-Ihtijaj",
        author: "Ahmad ibn Ali al-Tabarsi",
        detail: "Vol. 2 — complete text of Hazrat Sayyida Zaynab's sermons in Kufa and Damascus.",
      },
      {
        book: "Al-Luhuf",
        author: "Sayyid ibn Tawus",
        detail: "Historical record of Hazrat Sayyida Zaynab's dialogue in Kufa and Sham.",
      },
    ],
    faqs: [
      {
        question: "Why is Hazrat Sayyida Zaynab (AS) called the Voice of Karbala?",
        answer: "Because her fearless speeches in Kufa and Damascus spread the real story of Karbala so no ruler could hide or erase it.",
      },
    ],
  },
  {
    slug: "event-of-ghadeer-khum-hadith-thaqalayn",
    title: "The Event of Ghadeer Khum & Hadith al-Thaqalayn Explained in Plain English",
    arabicTitle: "غَدِيرُ خُمٍّ وَحَدِيثُ الثَّقَلَيْن",
    category: "Hadith & Quran",
    readTime: "7 min read",
    date: "Zilhajj 1448 AH",
    isoDate: "2026-07-22",
    author: "Nainava Research Desk",
    image: "/images/karbala/hero-nainava.jpg",
    excerpt:
      "Read what happened on 18 Zilhajj at Ghadeer Khum during the Farewell Pilgrimage, and what Prophet Hazrat Muhammad (ص) taught in Hadith al-Thaqalayn.",
    pullQuote:
      "I am leaving behind among you two weighty things: the Book of God and my family, the Ahlulbayt. — Sahih Muslim 2408",
    keywords: ["Event of Ghadeer Khum", "Hadith al-Thaqalayn", "Imam Ali life and justice", "Ahlulbayt"],
    sections: [
      {
        id: "what-happened-at-ghadeer",
        heading: "18 Zilhajj: The Gathering at Ghadeer Khum",
        body: "After completing his Farewell Pilgrimage (Hajjat al-Wada) in 10 AH, Prophet Hazrat Muhammad (ص) stopped the returning pilgrims at a crossroads called Ghadeer Khum between Mecca and Medina. Thousands of Muslims gathered as a raised pulpit was built from camel saddles.",
      },
      {
        id: "man-kunto-maula",
        heading: "The Famous Declaration",
        body: "The Prophet lifted the hand of Hazrat Imam Ali ibn Abi Talib (AS) high so everyone could see, and declared: 'Whoever has me as his Mawla (master and guide), then Ali is his Mawla.' He then prayed: 'O God, be a friend to whoever befriends him.'",
      },
      {
        id: "hadith-al-thaqalayn",
        heading: "Hadith al-Thaqalayn: The Quran and the Ahlulbayt",
        body: "At Ghadeer Khum, the Prophet also reminded the community of two precious trusts he was leaving behind: the Holy Quran and his blessed family, the Ahlulbayt. This narration is recorded in Sahih Muslim, Jami' al-Tirmidhi, and Musnad Ahmad.",
      },
    ],
    references: [
      {
        book: "Sahih Muslim",
        author: "Imam Muslim ibn al-Hajjaj",
        detail: "Book 44, Hadith 2408 — narration of Zayd ibn Arqam at Ghadeer Khum.",
      },
      {
        book: "Jami' al-Tirmidhi",
        author: "Imam al-Tirmidhi",
        detail: "Hadith 3713 (Man Kunto Mawla) and Hadith 3788 (Hadith al-Thaqalayn).",
      },
      {
        book: "Musnad Ahmad ibn Hanbal",
        author: "Imam Ahmad ibn Hanbal",
        detail: "Vol. 4, p. 281 — account of the Farewell Pilgrimage stop at Ghadeer Khum.",
      },
    ],
    faqs: [
      {
        question: "What are the Two Weighty Things in Hadith al-Thaqalayn?",
        answer: "The Holy Quran and the Ahlulbayt (the blessed family of Prophet Hazrat Muhammad ص).",
      },
    ],
  },
  {
    slug: "twelve-imams-of-ahlulbayt-complete-list",
    title: "The 12 Imams of Ahlulbayt: Names, Titles, and Simple History",
    arabicTitle: "الأَئِمَّةُ الاثْنَا عَشَرَ مِنْ أَهْلِ الْبَيْت",
    category: "Ahlulbayt",
    readTime: "8 min read",
    date: "Muharram 1448 AH",
    isoDate: "2026-07-24",
    author: "Nainava Research Desk",
    image: "/images/karbala/shrine-arches.jpg",
    excerpt:
      "A clear, easy-to-read guide to all Twelve Imams from the family of Prophet Hazrat Muhammad (ص), from Hazrat Imam Ali (AS) to Imam al-Mahdi (AJ).",
    pullQuote:
      "The religion will remain standing until the Hour comes, or until twelve successors have ruled over you. — Sahih Muslim 1821",
    keywords: ["12 Imams of Ahlulbayt", "Who are the Ahlulbayt", "Imam Hussain stand"],
    sections: [
      {
        id: "first-six-imams",
        heading: "1. From Hazrat Imam Ali (AS) to Hazrat Imam Ja'far al-Sadiq (AS)",
        body: "1. Hazrat Imam Ali ibn Abi Talib (AS) — Amir al-Mu'minin, symbol of justice. 2. Hazrat Imam Hasan al-Mujtaba (AS) — known for peace and generosity. 3. Hazrat Imam Hussain (AS) — Master of Martyrs at Nainava, Karbala. 4. Hazrat Imam Ali Zain al-Abideen (AS) — author of the prayer book Sahifa al-Sajjadiyya. 5. Hazrat Imam Muhammad al-Baqir (AS) — opener of deep Islamic learning. 6. Hazrat Imam Ja'far al-Sadiq (AS) — teacher of thousands of scholars in Medina.",
      },
      {
        id: "seventh-to-twelfth",
        heading: "2. From Hazrat Imam Musa al-Kazim (AS) to Imam al-Mahdi (AJ)",
        body: "7. Hazrat Imam Musa al-Kazim (AS) — renowned for patience and kindness. 8. Hazrat Imam Ali al-Rida (AS) — the scholar resting in Mashhad. 9. Hazrat Imam Muhammad al-Taqi al-Jawad (AS) — admired for wisdom in his youth. 10. Hazrat Imam Ali al-Naqi al-Hadi (AS) — guide of Samarra. 11. Hazrat Imam Hasan al-Askari (AS) — father of the twelfth Imam. 12. Hazrat Imam Muhammad al-Mahdi (AJ) — the awaited Imam of justice and peace.",
      },
      {
        id: "shared-message",
        heading: "One Shared Message Across Generations",
        body: "Across every era, the Twelve Imams taught the same core values: worship God sincerely, seek knowledge, treat every human being fairly, and never give up on truth.",
      },
    ],
    references: [
      {
        book: "Kitab al-Irshad",
        author: "Shaykh al-Mufid",
        detail: "Complete biographies of all Twelve Imams of the Ahlulbayt.",
      },
      {
        book: "Sahih Muslim",
        author: "Imam Muslim ibn al-Hajjaj",
        detail: "Book 33, Hadith 1821 — Prophet's narration regarding twelve successors.",
      },
    ],
    faqs: [
      {
        question: "Who are the first and twelfth Imams of the Ahlulbayt?",
        answer: "The first is Hazrat Imam Ali ibn Abi Talib (AS) and the twelfth is Hazrat Imam Muhammad al-Mahdi (AJ).",
      },
    ],
  },
  {
    slug: "arbaeen-walk-meaning-karbala-tradition",
    title: "What Is Arbaeen? The Meaning Behind the World's Largest Peaceful Walk to Karbala",
    arabicTitle: "الأَرْبَعِينُ وَزِيَارَةُ كَرْبَلَاء",
    category: "History",
    readTime: "6 min read",
    date: "Safar 1448 AH",
    isoDate: "2026-07-26",
    author: "Nainava Research Desk",
    image: "/images/karbala/desert-dawn.jpg",
    excerpt:
      "Understand what Arbaeen means, why over 20 million people walk peacefully from Najaf to Karbala every year, and how Jabir ibn Abdullah al-Ansari began the first Ziyarat.",
    pullQuote:
      "On the twentieth of Safar, love turns an eighty-kilometer desert road into a river of hospitality and peace.",
    keywords: ["Nainava Karbala", "10 Muharram Ashura", "Battle of Karbala story"],
    sections: [
      {
        id: "meaning-of-arbaeen",
        heading: "What Does Arbaeen Mean?",
        body: "'Arbaeen' is the Arabic word for 'forty.' It marks the fortieth day after Ashura (20 Safar), when Muslims remember the sacrifice of Hazrat Imam Hussain (AS) and his companions on the plains of Nainava.",
      },
      {
        id: "first-pilgrim-jabir",
        heading: "The Very First Pilgrim: Jabir ibn Abdullah al-Ansari",
        body: "Historical books record that on the first Arbaeen in 61 AH, an elderly companion of Prophet Hazrat Muhammad (ص) named Jabir ibn Abdullah al-Ansari traveled all the way from Medina to Karbala to pay his respects at the grave of Hazrat Imam Hussain (AS).",
      },
      {
        id: "hospitality-on-the-road",
        heading: "Hospitality Without Asking Anything in Return",
        body: "Every year today, more than twenty million people walk the 80-kilometer road from Najaf to Karbala. Local Iraqi families set up free tents (mawkibs) offering warm food, clean water, tea, and places to rest—showing the world the generosity inspired by Karbala.",
      },
    ],
    references: [
      {
        book: "Tahdhib al-Ahkam",
        author: "Shaykh al-Tusi",
        detail: "Vol. 6 — narration of Hazrat Imam Hasan al-Askari (AS) on the five signs of a believer, including Ziyarat al-Arbaeen.",
      },
      {
        book: "Kamil al-Ziyarat",
        author: "Ibn Qulawayh al-Qummi",
        detail: "Chapter on the reward and history of visiting Karbala on Arbaeen.",
      },
    ],
    faqs: [
      {
        question: "When is Arbaeen observed?",
        answer: "Arbaeen is observed on the 20th of Safar, forty days after Ashura (10 Muharram).",
      },
    ],
  },
];

export function getNohaBySlug(slug: string): NohaItem {
  return NOHA_COLLECTION.find((n) => n.slug === slug) || NOHA_COLLECTION[0];
}

export function getBlogBySlug(slug: string): BlogArticle {
  return BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];
}
