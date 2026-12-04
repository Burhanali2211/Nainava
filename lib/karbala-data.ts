export interface ChronicleItem {
  id: string;
  number?: string;
  title: string;
  arabicTitle: string;
  subtitle: string;
  era: string;
  duration: string;
  category: string;
  image: string;
  synopsis: string;
  historicalNote: string;
  location: string;
}

export interface ArchiveFigure {
  id: string;
  name: string;
  arabicName: string;
  epithet: string;
  year: string;
  summary: string;
  quote: string;
  image: string;
}

export const HERO_FEATURE: ChronicleItem = {
  id: "stand-of-karbala",
  title: "NAINAVA",
  arabicTitle: "نَيْنَوَى · كَرْبَلَاء",
  subtitle: "The Stand of Karbala",
  era: "61 AH · 680 CE",
  duration: "6 Chapters · 4K HDR",
  category: "NAINAVA ORIGINAL DOCUMENTARY",
  image: "/images/karbala/hero-nainava.jpg",
  synopsis:
    "On the windswept plains of Nainava beside the Euphrates, a small caravan refused to trade conscience for power. Explore the architecture, letters, and enduring testimony of Karbala.",
  historicalNote:
    "Known in classical chronicles as the district of Nainava, the desert plain of Karbala became the defining symbol of moral courage across centuries of history, literature, and sacred memory.",
  location: "Plains of Nainava, Iraq",
};

export const MUHARRAM_SEQUENCE: ChronicleItem[] = [
  {
    id: "chapter-1",
    number: "1",
    title: "Departure from Medina",
    arabicTitle: "الْخُرُوجُ مِنَ الْمَدِينَة",
    subtitle: "The Refusal of Coerced Allegiance",
    era: "Rajab 60 AH",
    duration: "42 min",
    category: "Chapter I",
    image: "/images/karbala/shrine-arches.jpg",
    synopsis:
      "At twilight in Medina, Imam Hussain leaves behind the sanctuary of his grandfather's city so that conscience is not silenced beneath tyranny.",
    historicalNote:
      "In his recorded testament to his brother Muhammad ibn al-Hanafiyyah, he declared that he departed neither out of ambition nor malice, but solely to seek reform in the community.",
    location: "Medina al-Munawwarah",
  },
  {
    id: "chapter-2",
    number: "2",
    title: "The Sanctuary of Mecca",
    arabicTitle: "مَكَّةُ الْمُكَرَّمَة",
    subtitle: "Leaving the Pilgrimage to Preserve Its Peace",
    era: "8 Dhu al-Hijjah 60 AH",
    duration: "38 min",
    category: "Chapter II",
    image: "/images/karbala/desert-dawn.jpg",
    synopsis:
      "Hours before the Hajj begins, the caravan turns its pilgrimage into Umrah and departs Mecca so that no blood is spilled within the sacred precinct.",
    historicalNote:
      "Thousands of letters had arrived from Kufa inviting leadership, while covert assassins were dispatched into the pilgrimage crowds.",
    location: "Mecca to the Iraqi Frontier",
  },
  {
    id: "chapter-3",
    number: "3",
    title: "Arrival at Nainava",
    arabicTitle: "أَرْضُ نَيْنَوَى",
    subtitle: "The Horses Halt on the Plain of Karbala",
    era: "2 Muharram 61 AH",
    duration: "51 min",
    category: "Chapter III",
    image: "/images/karbala/hero-nainava.jpg",
    synopsis:
      "Intercepted by the vanguard of Hurr al-Riyahi, the caravan reaches a barren plain. Learning its names are Nainava and Karbala, Imam Hussain orders the tents to be pitched.",
    historicalNote:
      "According to Tabari's chronicle, he asked the local inhabitants the names of the land until he heard 'Karbala' and 'Nainava', recognizing the prophetic station of his stand.",
    location: "Nainava, Karbala",
  },
  {
    id: "chapter-4",
    number: "4",
    title: "Siege of Al-Furat",
    arabicTitle: "حِصَارُ الْفُرَات",
    subtitle: "Three Days Beneath the Desert Sun",
    era: "7 Muharram 61 AH",
    duration: "46 min",
    category: "Chapter IV",
    image: "/images/karbala/euphrates-dusk.jpg",
    synopsis:
      "Orders arrive from Kufa to blockade the riverbanks of the Euphrates. Within sight of shimmering water, the camp endures seventy-two hours of relentless thirst.",
    historicalNote:
      "The Euphrates ran just kilometers from the encampment, guarded by four thousand horsemen tasked with cutting off every waterskin.",
    location: "Banks of the Euphrates",
  },
  {
    id: "chapter-5",
    number: "5",
    title: "Night of Ashura",
    arabicTitle: "لَيْلَةُ عَاشُورَاء",
    subtitle: "The Lanterns Extinguished",
    era: "9 Muharram 61 AH",
    duration: "54 min",
    category: "Chapter V",
    image: "/images/karbala/desert-tents.jpg",
    synopsis:
      "As dusk settles over the desert tents, Imam Hussain extinguishes the lamps and releases every companion from their oath. When the lanterns are relit, not a single soul has left.",
    historicalNote:
      "Historians record the quiet hum of recitation and prayer rising from the tents throughout the ninth night—likened to the sound of bees in the desert stillness.",
    location: "The Encampment at Nainava",
  },
  {
    id: "chapter-6",
    number: "6",
    title: "The Day of Karbala",
    arabicTitle: "يَوْمُ عَاشُورَاء",
    subtitle: "Dawn to Dusk on the Tenth of Muharram",
    era: "10 Muharram 61 AH",
    duration: "68 min",
    category: "Chapter VI",
    image: "/images/karbala/ashura-lanterns.jpg",
    synopsis:
      "From the dawn prayer to the burning twilight of Ashura, seventy-two companions stand in defense of dignity, leaving an echo that outlived every empire.",
    historicalNote:
      "What appeared as a military defeat on the afternoon of 10 Muharram became the most enduring moral triumph in Islamic civilization.",
    location: "Karbala, Iraq",
  },
];

export const FEATURED_CHRONICLES: ChronicleItem[] = [
  {
    id: "echoes-euphrates",
    title: "Echoes of Al-Furat",
    arabicTitle: "صَدَى الْفُرَات",
    subtitle: "The Water, the Standard, and the Oath of Loyalty",
    era: "Documentary · 4K",
    duration: "49 min",
    category: "CINEMA ESSAY",
    image: "/images/karbala/euphrates-dusk.jpg",
    synopsis:
      "A visual meditation on the Euphrates River and the unmatched fidelity of Hazrat Abbas ibn Ali (AS), who reached the water yet refused a single drop while the children waited.",
    historicalNote:
      "Filmed along the historic riverbanks and archival manuscripts of southern Iraq.",
    location: "Al-Furat Basin",
  },
  {
    id: "architecture-remembrance",
    title: "Sanctuaries of Gold & Stone",
    arabicTitle: "عِمَارَةُ الذِّكْرَى",
    subtitle: "Fourteen Centuries of Sacred Architecture",
    era: "Architecture · 4K",
    duration: "56 min",
    category: "VISUAL ARCHIVE",
    image: "/images/karbala/shrine-arches.jpg",
    synopsis:
      "How generations of master artisans, calligraphers, and stonecutters transformed the desert plain of Nainava into one of the most visited sanctuaries on earth.",
    historicalNote:
      "Traces the geometric tilework, vaulted iwans, and golden domes rebuilt across successive eras.",
    location: "Old City of Karbala",
  },
  {
    id: "lanterns-tenth-night",
    title: "Lanterns of the Tenth Night",
    arabicTitle: "مَصَابِيحُ الْعَاشِر",
    subtitle: "Light, Elegy, and the Poetry of Grief",
    era: "Culture · 4K",
    duration: "44 min",
    category: "ORAL TRADITION",
    image: "/images/karbala/ashura-lanterns.jpg",
    synopsis:
      "From Arabic marthiya to Persian, Urdu, and Kashmiri marsiya—how Karbala reshaped poetic language, calligraphy, and nocturnal gatherings of remembrance.",
    historicalNote:
      "Features classical verses from Mir Anis, Dabir, and the timeless elegies of Kashmir and Iraq.",
    location: "Karbala · Najaf · Srinagar",
  },
  {
    id: "plains-of-nainava",
    title: "The Stillness of Nainava",
    arabicTitle: "سُكُونُ نَيْنَوَى",
    subtitle: "Cartography of the Ancient Plain",
    era: "History · 4K",
    duration: "39 min",
    category: "FIELD STUDY",
    image: "/images/karbala/desert-dawn.jpg",
    synopsis:
      "Mapping the ancient topography of Nainava, Al-Ghadiriyyah, and Shatt al-Furat as recorded by early historians and desert travelers.",
    historicalNote:
      "Combines satellite cartography with 9th-century geographical texts.",
    location: "Nainava Plains",
  },
];

export const ARCHIVE_FIGURES: ArchiveFigure[] = [
  {
    id: "imam-hussain",
    name: "Imam Hussain ibn Ali (AS)",
    arabicName: "الإِمَامُ الْحُسَيْن",
    epithet: "Sayyid al-Shuhada · Master of Martyrs",
    year: "4 AH – 61 AH",
    summary:
      "Grandson of the Prophet Muhammad (PBUH), whose refusal to legitimize injustice on the plains of Nainava established a universal standard of human dignity.",
    quote: "Death with dignity is better than a life of humiliation.",
    image: "/images/karbala/hero-nainava.jpg",
  },
  {
    id: "hazrat-abbas",
    name: "Hazrat Abbas ibn Ali (AS)",
    arabicName: "أَبُو الْفَضْلِ الْعَبَّاس",
    epithet: "Qamar Bani Hashim · The Standard-Bearer",
    year: "26 AH – 61 AH",
    summary:
      "Commander and water-bearer of the caravan. Remembered across history for reaching the Euphrates alone and returning with loyalty unbroken.",
    quote: "By God, even if you sever my right hand, I shall never cease defending my faith.",
    image: "/images/karbala/euphrates-dusk.jpg",
  },
  {
    id: "sayyida-zaynab",
    name: "Sayyida Zaynab bint Ali (AS)",
    arabicName: "السَّيِّدَةُ زَيْنَب",
    epithet: "The Voice of Karbala",
    year: "5 AH – 62 AH",
    summary:
      "Through her fearless sermons in the courts of Kufa and Damascus, she ensured that the truth of Nainava could never be erased by official propaganda.",
    quote: "I saw nothing except beauty.",
    image: "/images/karbala/shrine-arches.jpg",
  },
  {
    id: "ali-akbar",
    name: "Ali al-Akbar ibn Hussain (AS)",
    arabicName: "عَلِيٌّ الأَكْبَر",
    epithet: "The Youth of Nainava",
    year: "33 AH – 61 AH",
    summary:
      "The first of the Hashimite family to step forward on Ashura, remembered for his resemblance in character, bearing, and speech to the Prophet.",
    quote: "If we are upon truth, then we care not whether death falls upon us or we fall upon death.",
    image: "/images/karbala/desert-tents.jpg",
  },
  {
    id: "hurr-riyahi",
    name: "Al-Hurr ibn Yazid al-Riyahi",
    arabicName: "الْحُرُّ الرِّيَاحِي",
    epithet: "The Awakening of Conscience",
    year: "d. 61 AH",
    summary:
      "The commander who first intercepted the caravan at Nainava, yet on the morning of Ashura chose truth over empire and crossed over to ask forgiveness.",
    quote: "I am choosing between Paradise and the Fire, and by God, I will choose nothing over Paradise.",
    image: "/images/karbala/desert-dawn.jpg",
  },
];
