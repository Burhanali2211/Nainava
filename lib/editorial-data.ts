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
      "Written about the ninth night of Muharram, when Imam Hussain turned down the lamps in the camp so anyone who wanted to leave could go safely—and every companion chose to stay.",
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
    title: "Why Old History Books Called the Plains of Karbala 'Nainava'",
    arabicTitle: "لِمَاذَا سُمِّيَتْ أَرْضُ كَرْبَلَاء نَيْنَوَى",
    category: "Geography",
    readTime: "6 min read",
    date: "Muharram 1448 AH",
    author: "Nainava History Desk",
    image: "/images/karbala/hero-nainava.jpg",
    excerpt:
      "A simple look at the old land names around the Euphrates River—Al-Ghadiriyyah, Al-Taff, and Nainava—and why they still matter today.",
    pullQuote:
      "When the horses halted on the second of Muharram, he asked the names of the plain until he heard Nainava and Karbala.",
    sections: [
      {
        heading: "The Land Beside the Euphrates",
        body: "In the seventh century, the open land west of the Euphrates River near Kufa was made up of several small areas lying side by side: Al-Ghadiriyyah, Al-Taff, Mariyyah, and Nainava. Not to be confused with the northern city of Nineveh near Mosul, this southern Nainava was a quiet stretch of villages and open desert.",
      },
      {
        heading: "The Second Day of Muharram",
        body: "Early historians like Abu Mikhnaf and al-Tabari write that when Hurr ibn Yazid's soldiers forced the caravan to stop far from towns and water, Imam Hussain asked the local people what this ground was called. When he heard the names 'Nainava' and 'Karbala', he recognized the place he had been told about and asked his family to pitch their tents there.",
      },
      {
        heading: "From Empty Desert to Living Memory",
        body: "What was once a quiet stretch of sand and reeds became one of the most remembered places on earth. Even today, the name Nainava lives on in Arabic, Persian, Urdu, and Kashmiri poetry.",
      },
    ],
  },
  {
    slug: "architecture-of-light-and-tilework",
    title: "Gold, Blue Tiles, and Peace: Fourteen Centuries of Karbala's Shrines",
    arabicTitle: "عِمَارَةُ النُّورِ وَالْخَزَفِ فِي كَرْبَلَاء",
    category: "Architecture",
    readTime: "8 min read",
    date: "Safar 1448 AH",
    author: "Visual Archive Unit",
    image: "/images/karbala/shrine-arches.jpg",
    excerpt:
      "How builders, calligraphers, and stoneworkers turned desert stone into peaceful courtyards filled with morning light.",
    pullQuote:
      "Architecture in Karbala is not built to overwhelm—it is proportioned to hold stillness.",
    sections: [
      {
        heading: "The Calm of the Courtyard",
        body: "Walking in from the bright desert sun into the shaded arches of Karbala brings instant calm. Deep stone arches cool the warm air, while rich blue and turquoise tiles soften the sunlight and draw your eyes up toward bands of golden Arabic writing.",
      },
      {
        heading: "Bayn al-Haramayn: The Space Between",
        body: "Between the shrines of Imam Hussain (AS) and Hazrat Abbas (AS) stretches Bayn al-Haramayn—a wide, palm-lined walkway where millions of visitors walk in quiet prayer. Its open sky still reminds people of the wide plain as it looked in 61 AH.",
      },
      {
        heading: "Craft Made with Love",
        body: "From tiny hand-cut mirrors inside the domes to carved brass lamps hanging in the arches, every detail reflects generations of craftsmen who saw their work as an act of love and respect.",
      },
    ],
  },
  {
    slug: "kashmiri-and-urdu-marsiya-tradition",
    title: "From Karbala to Srinagar: The Living Tradition of Marsiya & Noha",
    arabicTitle: "مِنْ كَرْبَلَاء إِلَى سِرِينَاغَار",
    category: "Poetry & Elegy",
    readTime: "7 min read",
    date: "Muharram 1448 AH",
    author: "Oral Tradition Archive",
    image: "/images/karbala/ashura-lanterns.jpg",
    excerpt:
      "How the story of Nainava inspired Kashmiri marsiya, Persian poetry, and Urdu noha across six hundred years.",
    pullQuote:
      "Long before printing presses arrived, the memory of Nainava travelled safely inside poetic meter.",
    sections: [
      {
        heading: "Poetry That Kept History Alive",
        body: "Across South Asia and the valley of Kashmir, marsiya was never just sad poetry—it was how people passed down history. Poets painted clear pictures of the desert sunrise, the quiet river, and the bravery of the caravan long before cameras or films existed.",
      },
      {
        heading: "The Rhythm of a Gathering",
        body: "In traditional Kashmiri and Lucknawi gatherings, reciters move gently from telling the story of the day to remembering the stand at the river, and finally into the shared chorus of the noha—bringing everyone in the room together with one voice.",
      },
      {
        heading: "Sharing Lyrics with Younger Readers",
        body: "Putting the original Urdu, Arabic, and Kashmiri lines next to simple English transliteration and clear translation helps younger readers understand every word and feeling.",
      },
    ],
  },
  {
    slug: "letters-and-sermons-of-61-ah",
    title: "The Speeches That Outlived an Empire: Words Spoken After Ashura",
    arabicTitle: "خُطَبُ كَرْبَلَاء وَالشَّام",
    category: "History",
    readTime: "5 min read",
    date: "Safar 1448 AH",
    author: "Nainava History Desk",
    image: "/images/karbala/desert-dawn.jpg",
    excerpt:
      "How the brave words of Sayyida Zaynab (AS) and Imam Sajjad (AS) kept the truth of Karbala alive after the tenth of Muharram.",
    pullQuote:
      "By God, you shall never erase our remembrance, nor extinguish our revelation.",
    sections: [
      {
        heading: "Protecting the Truth",
        body: "On the evening of 10 Muharram, the rulers in Kufa and Damascus thought the story was over. Yet the surviving family carried something stronger than any army: the courage to speak the truth openly right inside the ruler's own court.",
      },
      {
        heading: "In Kufa and Damascus",
        body: "Historians write that when Sayyida Zaynab bint Ali (AS) spoke in Kufa, the busy streets went completely silent—people felt as if they were hearing the powerful voice of her father, Imam Ali (AS). In Damascus, her fearless words broke through every lie in a single afternoon.",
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
