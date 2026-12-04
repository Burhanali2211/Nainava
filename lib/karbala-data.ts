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
  narrationLines: string[];
}

export interface ArchiveFigure {
  id: string;
  name: string;
  arabicName: string;
  epithet: string;
  year: string;
  role: string;
  summary: string;
  quote: string;
  sermonExcerpt: string;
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
  narrationLines: [
    "In the autumn of 61 AH, a caravan of seventy-two companions halted on the barren plain of Nainava.",
    "Behind them lay the sanctuaries of Medina and Mecca; before them flowed the Euphrates, sealed by an empire's decree.",
    "What unfolded over ten days did not end at sunset on Ashura—it reshaped the conscience of history.",
  ],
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
    narrationLines: [
      "When demanded to pledge allegiance in the dark of night, Imam Hussain answered with clarity: 'A man like me does not pledge allegiance to a man like Yazid.'",
      "Before departing Medina, he visited the resting place of the Prophet, choosing exile over silent complicity.",
      "His written testament remains the earliest charter of the movement: reform, justice, and the revival of moral accountability.",
    ],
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
    narrationLines: [
      "Pilgrims gathered from across the known world as news spread that assassins had entered the sanctuary disguised in ihram.",
      "Rather than allow the sanctity of the Kaaba to be violated, Imam Hussain shortened his pilgrimage and turned northward toward Iraq.",
      "Along the desert stations, he spoke openly to those who joined him: whoever seeks truth and is ready to offer their life may ride with us.",
    ],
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
    narrationLines: [
      "On the second day of Muharram, the caravan was forced away from the main road and halted on an open, treeless plain.",
      "'What is the name of this land?' he asked. They answered: 'Al-Ghadiriyyah, and Nainava.' 'Has it another name?' 'Karbala.'",
      "He dismounted and said: 'Here is our resting place, here our tents shall be pitched, and here our testimony will be written.'",
    ],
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
    narrationLines: [
      "By the seventh of Muharram, a garrison of cavalry sealed every approach to the Euphrates.",
      "Even wild creatures of the desert drank freely from Al-Furat, yet the household of the Prophet was denied a single cup.",
      "In that burning silence, water became more than sustenance—it became the measure of human mercy.",
    ],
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
    narrationLines: [
      "On the eve of the tenth, he asked for one final night of prayer, recitation, and quiet counsel.",
      "He gathered his companions in darkness so none would feel ashamed to depart under cover of night.",
      "One by one, they pledged to remain—even if they were slain and returned to life seventy times over.",
    ],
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
    narrationLines: [
      "At dawn, the call to prayer rose across the plain of Nainava for the final time.",
      "From morning until the afternoon prayer, companions of every age and tribe stepped forward in defense of truth.",
      "By dusk, the tents were ash—yet the voice of Karbala had already begun its journey across fourteen centuries.",
    ],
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
    narrationLines: [
      "Along the reeds of Al-Furat, dusk falls in deep indigo and amber.",
      "Here, loyalty was tested not in speech, but in the cold touch of river water lifted to parched lips—and poured back into the stream.",
      "Generations later, the standard of Abbas remains the emblem of selfless fidelity.",
    ],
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
    narrationLines: [
      "Every archway in Karbala carries the memory of builders who worked in silence across centuries.",
      "Turquoise faience, carved limestone, and gilded calligraphy turn morning light into a living manuscript.",
      "Between the two shrines stretches Bayn al-Haramayn—a corridor of stillness and devotion.",
    ],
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
    narrationLines: [
      "When the lanterns of Sham-e-Ghariban are lit, poetry becomes a vessel of collective memory.",
      "Across Iraq, Iran, Lucknow, and the valleys of Kashmir, elegists preserved the cadence of Nainava in verse.",
      "No empire could silence a story carried in the meter of a mother's lullaby and a poet's lament.",
    ],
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
    narrationLines: [
      "Long before paved roads crossed central Iraq, Nainava was a quiet agricultural district bordering the western desert.",
      "Early geographers noted its proximity to the old river channel—just close enough to see the water, far enough to endure the heat.",
      "At first light of dawn, the horizon still reveals the stark geometry of that October morning in 680 CE.",
    ],
  },
];

export const ALL_CHRONICLES: ChronicleItem[] = [
  HERO_FEATURE,
  ...MUHARRAM_SEQUENCE,
  ...FEATURED_CHRONICLES,
];

export function getChronicleById(id: string): ChronicleItem {
  return ALL_CHRONICLES.find((c) => c.id === id) || HERO_FEATURE;
}

export const ARCHIVE_FIGURES: ArchiveFigure[] = [
  {
    id: "imam-hussain",
    name: "Imam Hussain ibn Ali (AS)",
    arabicName: "الإِمَامُ الْحُسَيْن",
    epithet: "Sayyid al-Shuhada · Master of Martyrs",
    year: "4 AH – 61 AH",
    role: "Leader of the Caravan",
    summary:
      "Grandson of the Prophet Muhammad (PBUH), whose refusal to legitimize injustice on the plains of Nainava established a universal standard of human dignity.",
    quote: "Death with dignity is better than a life of humiliation.",
    sermonExcerpt:
      "Indeed, I have not risen out of arrogance, nor out of insolence, nor to spread corruption or oppression. Rather, I have risen to seek reform in the community of my grandfather.",
    image: "/images/karbala/hero-nainava.jpg",
  },
  {
    id: "hazrat-abbas",
    name: "Hazrat Abbas ibn Ali (AS)",
    arabicName: "أَبُو الْفَضْلِ الْعَبَّاس",
    epithet: "Qamar Bani Hashim · The Standard-Bearer",
    year: "26 AH – 61 AH",
    role: "Commander & Water-Bearer",
    summary:
      "Commander and water-bearer of the caravan. Remembered across history for reaching the Euphrates alone and returning with loyalty unbroken.",
    quote: "By God, even if you sever my right hand, I shall never cease defending my faith.",
    sermonExcerpt:
      "O soul, after Hussain there is no sweetness in life. Here is Hussain enduring thirst, and shall you drink cool water? By God, this is not the measure of my faith.",
    image: "/images/karbala/euphrates-dusk.jpg",
  },
  {
    id: "sayyida-zaynab",
    name: "Sayyida Zaynab bint Ali (AS)",
    arabicName: "السَّيِّدَةُ زَيْنَب",
    epithet: "The Voice of Karbala",
    year: "5 AH – 62 AH",
    role: "Guardian of the Message",
    summary:
      "Through her fearless sermons in the courts of Kufa and Damascus, she ensured that the truth of Nainava could never be erased by official propaganda.",
    quote: "I saw nothing except beauty.",
    sermonExcerpt:
      "Scheme whatever scheme you wish, strive with all your effort—by God, you shall never erase our remembrance, nor extinguish our revelation.",
    image: "/images/karbala/shrine-arches.jpg",
  },
  {
    id: "ali-akbar",
    name: "Ali al-Akbar ibn Hussain (AS)",
    arabicName: "عَلِيٌّ الأَكْبَر",
    epithet: "The Youth of Nainava",
    year: "33 AH – 61 AH",
    role: "First of the Hashimites",
    summary:
      "The first of the Hashimite family to step forward on Ashura, remembered for his resemblance in character, bearing, and speech to the Prophet.",
    quote: "If we are upon truth, then we care not whether death falls upon us or we fall upon death.",
    sermonExcerpt:
      "When told on the road to Iraq that the caravan was riding toward its destiny, he asked only one question: 'O Father, are we not upon the truth?'",
    image: "/images/karbala/desert-tents.jpg",
  },
  {
    id: "hurr-riyahi",
    name: "Al-Hurr ibn Yazid al-Riyahi",
    arabicName: "الْحُرُّ الرِّيَاحِي",
    epithet: "The Awakening of Conscience",
    year: "d. 61 AH",
    role: "The Returning Commander",
    summary:
      "The commander who first intercepted the caravan at Nainava, yet on the morning of Ashura chose truth over empire and crossed over to ask forgiveness.",
    quote: "I am choosing between Paradise and the Fire, and by God, I will choose nothing over Paradise.",
    sermonExcerpt:
      "You are free—just as your mother named you free in this world, and you shall be free in the Hereafter.",
    image: "/images/karbala/desert-dawn.jpg",
  },
  {
    id: "habib-ibn-mazahir",
    name: "Habib ibn Mazahir al-Asadi",
    arabicName: "حَبِيبُ بْنُ مَظَاهِر",
    epithet: "The Elder Companion",
    year: "d. 61 AH",
    role: "Left Wing Commander",
    summary:
      "A lifelong companion of the Prophet's household who rode in secret from Kufa at seventy-five years of age to stand beside his childhood friend at Nainava.",
    quote: "Had I seventy lives, I would offer every one of them in defense of this sanctuary.",
    sermonExcerpt:
      "On the eve of Ashura, he walked among the tents encouraging the younger companions with quiet humor and unshakable resolve.",
    image: "/images/karbala/ashura-lanterns.jpg",
  },
];

export const AL_FURAT_CHAPTERS = [
  {
    number: "01",
    arabic: "السَّابِعُ مِنَ الْمُحَرَّم",
    title: "The Decree of the Seventh Day",
    body: "On the seventh of Muharram, 61 AH, written orders reached the camp of Umar ibn Sa'd: sever the caravan of Hussain from the Euphrates. Four thousand horsemen formed a crescent along the riverbanks. From the tents of Nainava, the dark line of date palms along the water remained visible in the shimmer of noon.",
    image: "/images/karbala/euphrates-dusk.jpg",
  },
  {
    number: "02",
    arabic: "سَقَّاءُ كَرْبَلَاء",
    title: "The Standard-Bearer's Ride",
    body: "When the thirst of the children grew unbearable, Hazrat Abbas ibn Ali (AS) mounted his horse carrying a single leather waterskin and the banner of the camp. Breaking through the blockade at the river's edge, he entered the cool current of Al-Furat. He cupped water in his palms, remembered the parched camp behind him, and let the water fall back into the river untouched.",
    image: "/images/karbala/desert-tents.jpg",
  },
  {
    number: "03",
    arabic: "ذِكْرَى الْمَاء",
    title: "Water as Eternal Memory",
    body: "Since that afternoon, water itself carries the memory of Nainava. Across cities from Basra and Karbala to Srinagar and Tehran, every sabil—every public fountain offered freely to travelers in the heat of summer—bears a single quiet invocation in remembrance of the thirst of Karbala.",
    image: "/images/karbala/shrine-arches.jpg",
  },
];
