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

export interface BlogArticle {
  slug: string;
  title: string;
  arabicTitle: string;
  category: "History" | "Architecture" | "Poetry & Elegy" | "Geography";
  readTime: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
  pullQuote: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const NOHA_COLLECTION: NohaItem[] = [
  {
    slug: "ya-hussain-gharib-e-nainava",
    title: "Gharib-e-Nainava",
    arabicTitle: "غَرِيبُ نَيْنَوَى",
    tradition: "Urdu",
    reciterNote: "Classical Ashura Elegy · Slow Cadence",
    era: "Traditional · Muharram",
    duration: "6:14",
    image: "/images/karbala/ashura-lanterns.jpg",
    refrainOriginal: "اے غریبِ نینوا، السلام یا حسین",
    refrainTransliteration: "Ae Gharib-e-Nainava, As-Salam Ya Hussain",
    refrainTranslation: "O Stranger of the Plains of Nainava, peace be upon you, O Hussain.",
    poeticContext:
      "Recited at dusk on the Tenth of Muharram (Sham-e-Ghariban) as the brass lanterns are lit across gatherings of remembrance.",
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
    reciterNote: "Elegy of the Standard-Bearer · 7–10 Muharram",
    era: "Classical Arabic Marthiya",
    duration: "5:42",
    image: "/images/karbala/euphrates-dusk.jpg",
    refrainOriginal: "يَا قَمَرَ بَنِي هَاشِم، يَا سَاقِيَ الْعَطَاشَى",
    refrainTransliteration: "Ya Qamar Bani Hashim, Ya Saqi al-Atasha",
    refrainTranslation: "O Moon of Bani Hashim, O Water-Bearer of the Thirsty.",
    poeticContext:
      "An Arabic elegy reflecting on the moment Hazrat Abbas ibn Ali (AS) reached the riverbanks of the Euphrates and refused to drink before the children of the camp.",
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
    reciterNote: "Traditional Valley Cadence · Maqam-e-Gham",
    era: "Kashmiri & Persian Heritage",
    duration: "7:08",
    image: "/images/karbala/hero-nainava.jpg",
    refrainOriginal: "اے دشتِ نینوا، گواہ رہو صبرِ حسین کا",
    refrainTransliteration: "Ae Dasht-e-Nainava, Gawah Raho Sabr-e-Hussain Ka",
    refrainTranslation: "O Plains of Nainava, bear witness to the steadfastness of Hussain.",
    poeticContext:
      "Rooted in the centuries-old marsiya tradition of Srinagar and the Kashmir valley, where slow choral recitation turns winter and Muharram evenings into living remembrance.",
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
    reciterNote: "Ninth Night Nocturne · Soft Chorus",
    era: "Muharram Eve",
    duration: "5:55",
    image: "/images/karbala/desert-tents.jpg",
    refrainOriginal: "بجھے چراغ مگر، وفا کے دیے جلتے رہے",
    refrainTransliteration: "Bujhe Chiraagh Magar, Wafa Ke Diye Jalte Rahe",
    refrainTranslation: "The oil lamps were extinguished, yet the flames of loyalty burned bright.",
    poeticContext:
      "Inspired by the ninth night of Muharram, when Imam Hussain dimmed the lamps in the encampment to give every companion leave to depart—and every single one remained.",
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

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "why-karbala-was-called-nainava",
    title: "Why Ancient Chronicles Called the Plains of Karbala 'Nainava'",
    arabicTitle: "لِمَاذَا سُمِّيَتْ أَرْضُ كَرْبَلَاء نَيْنَوَى",
    category: "Geography",
    readTime: "6 min read",
    date: "Muharram 1448 AH",
    author: "Nainava Historical Desk",
    image: "/images/karbala/hero-nainava.jpg",
    excerpt:
      "Tracing the classical Mesopotamian topography of Al-Ghadiriyyah, Shatt al-Furat, and the historic district of Nainava in early Islamic historiography.",
    pullQuote:
      "When the horses halted on the second of Muharram, he asked the names of the plain until he heard Nainava and Karbala.",
    sections: [
      {
        heading: "The Toponymy of the Euphrates Plain",
        body: "In the seventh century CE, the territory west of the Euphrates near Kufa was composed of several adjoining tracts: Al-Ghadiriyyah, Al-Taff, Mariyyah, and Nainava. Distinct from the northern Assyrian city of Nineveh near Mosul, southern Nainava was a quiet agricultural district on the fringe of the desert plateau.",
      },
      {
        heading: "The Second of Muharram",
        body: "Early chroniclers including Abu Mikhnaf and al-Tabari record that when the vanguard of Al-Hurr ibn Yazid al-Riyahi forced the caravan to stop away from fortified villages and water sources, Imam Hussain inquired after every local name for the soil beneath his feet. Upon hearing 'Nainava' and 'Karbala', he recognized the station foretold in prophetic tradition and ordered the tents pitched.",
      },
      {
        heading: "From Barren Tract to Living Sanctuary",
        body: "What was once an unnamed expanse of limestone dust and reeds became a focal point of global pilgrimage, poetry, and architectural devotion—carrying the name Nainava into centuries of Arabic, Persian, Urdu, and Kashmiri literature.",
      },
    ],
  },
  {
    slug: "architecture-of-light-and-tilework",
    title: "Gold, Turquoise, and Silence: Fourteen Centuries of Karbala's Architecture",
    arabicTitle: "عِمَارَةُ النُّورِ وَالْخَزَفِ فِي كَرْبَلَاء",
    category: "Architecture",
    readTime: "8 min read",
    date: "Safar 1448 AH",
    author: "Visual Archive Unit",
    image: "/images/karbala/shrine-arches.jpg",
    excerpt:
      "How master calligraphers, mirror-workers, and stonecutters transformed desert limestone into vaulted sanctuaries of morning light.",
    pullQuote:
      "Architecture in Karbala is not built to overwhelm—it is proportioned to hold stillness.",
    sections: [
      {
        heading: "The Geometry of the Courtyard",
        body: "Stepping from the bright Mesopotamian sun into the outer iwans of Karbala is an exercise in acoustic and visual calm. Deep pointed arches cool the desert air while turquoise and cobalt glaze absorbs glare, guiding the eye upward toward bands of Thuluth calligraphy.",
      },
      {
        heading: "Bayn al-Haramayn: The Space Between",
        body: "Connecting the sanctuaries of Imam Hussain (AS) and Hazrat Abbas (AS) lies Bayn al-Haramayn—a wide, palm-lined promenade where millions walk in quiet reflection. Its open sky preserves the memory of the plain as it stood in 61 AH.",
      },
      {
        heading: "Craft as Devotion",
        body: "From hand-cut ayeneh-kari mirror mosaics to repoussé brass lanterns, every surface reflects generations of anonymous artisans who treated precision itself as an act of remembrance.",
      },
    ],
  },
  {
    slug: "kashmiri-and-urdu-marsiya-tradition",
    title: "From Karbala to Srinagar: The Living Cadence of Marsiya & Noha",
    arabicTitle: "مِنْ كَرْبَلَاء إِلَى سِرِينَاغَار",
    category: "Poetry & Elegy",
    readTime: "7 min read",
    date: "Muharram 1448 AH",
    author: "Oral Tradition Archive",
    image: "/images/karbala/ashura-lanterns.jpg",
    excerpt:
      "How the narrative of Nainava shaped classical Kashmiri marsiya, Persian rubaiyat, and Urdu elegiac verse across six centuries.",
    pullQuote:
      "Long before printing presses arrived, the memory of Nainava travelled safely inside poetic meter.",
    sections: [
      {
        heading: "Elegy as Historical Memory",
        body: "Across South Asia and the valley of Kashmir, the marsiya was never merely an expression of grief—it was an oral chronicle. Poets described the desert dawn, the stillness of the Euphrates, and the dignity of the household with cinematic imagery centuries before cinema existed.",
      },
      {
        heading: "The Acoustic Architecture of the Majlis",
        body: "In traditional Kashmiri and Lucknawi gatherings, reciters move deliberately from narrative exposition (chehra) to the stand at the river and finally to the collective refrain of the noha—uniting an entire gathering in shared rhythm.",
      },
      {
        heading: "Preserving Lyrics for a New Generation",
        body: "Presenting classical verses alongside transliteration, translation, and calm visual atmosphere ensures younger readers can engage with the full literary depth of the tradition.",
      },
    ],
  },
  {
    slug: "letters-and-sermons-of-61-ah",
    title: "The Sermons That Outlived an Empire: Words Spoken After Ashura",
    arabicTitle: "خُطَبُ كَرْبَلَاء وَالشَّام",
    category: "History",
    readTime: "5 min read",
    date: "Safar 1448 AH",
    author: "Nainava Historical Desk",
    image: "/images/karbala/desert-dawn.jpg",
    excerpt:
      "Why the survival of Karbala's message depended as much on the fearless eloquence of Sayyida Zaynab (AS) and Imam Sajjad (AS) as on the tenth day itself.",
    pullQuote:
      "By God, you shall never erase our remembrance, nor extinguish our revelation.",
    sections: [
      {
        heading: "The Battle Over Narrative",
        body: "On the evening of 10 Muharram, the authorities in Kufa and Damascus believed the episode was closed. Yet the surviving household carried an unassailable weapon: eyewitness truth spoken without fear inside the very halls of power.",
      },
      {
        heading: "Kufa and Damascus",
        body: "Chroniclers record that when Sayyida Zaynab bint Ali (AS) addressed the crowds of Kufa, the entire marketplace fell silent—reminding listeners of the eloquence of her father, Imam Ali (AS). In Damascus, her words dismantled official propaganda in a single afternoon.",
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
