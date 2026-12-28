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
  /** The full story in plain words, shown on the chapter's own page */
  story?: string[];
  video: ChronicleVideo;
}

export interface ChronicleVideo {
  /** YouTube video id */
  id: string;
  title: string;
  channel: string;
  channelUrl: string;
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
  duration: "6 Chapters",
  category: "THE STORY OF KARBALA",
  image: "/images/karbala/hero-nainava.jpg",
  synopsis:
    "On the open desert plains of Nainava near the Euphrates River, a small group refused to bow to injustice. Explore the story, the places, and the lasting message of Karbala.",
  historicalNote:
    "In old history books, the land around Karbala was called Nainava. This quiet desert plain became a lasting symbol of courage and truth for people all over the world.",
  location: "Plains of Nainava, Iraq",
  video: {
      id: "emfT8syx7R0",
      title: "The Story of Hussain | Battle of Karbala",
      channel: "Who is Hussain?",
      channelUrl: "https://www.youtube.com/@WhoIsHussain",
    },
    narrationLines: [
    "In the year 61 AH, a small caravan of seventy-two companions stopped on the dry plains of Nainava.",
    "Behind them were the holy cities of Medina and Mecca. Ahead of them was the Euphrates River, blocked by soldiers.",
    "What happened over those ten days did not end at sunset on Ashura. Its message still speaks to the world today.",
  ],
};

export const MUHARRAM_SEQUENCE: ChronicleItem[] = [
  {
    id: "chapter-1",
    number: "1",
    title: "Departure from Medina",
    arabicTitle: "الْخُرُوجُ مِنَ الْمَدِينَة",
    subtitle: "Refusing to Accept Injustice",
    era: "Rajab 60 AH",
    duration: "7 min",
    category: "Chapter I",
    image: "/images/karbala/shrine-arches.jpg",
    synopsis:
      "At dusk in Medina, Hazrat Imam Hussain leaves the city of his grandfather so he does not have to support an unjust ruler.",
    historicalNote:
      "In his written letter to his brother Muhammad ibn al-Hanafiyyah, he explained clearly that he was not leaving for power or fighting, but only to bring goodness and reform back to the people.",
    location: "Medina al-Munawwarah",
    story: [
      "In Rajab of 60 AH, Muawiya died and his son Yazid took power. His first order to the governor of Medina was to get Hazrat Imam Hussain's pledge of loyalty, by force if needed.",
      "The governor called the Imam at night. Hazrat Imam Hussain would not give his word in a closed room to a man like Yazid. To pledge to him would be to call his wrongs right.",
      "Before leaving, he said farewell at the grave of his grandfather, the Prophet (ص). Then, with his family, he set out for Mecca. In a letter left with his brother he wrote that he did not go out for pride or power, but to set right the community of his grandfather.",
    ],
    video: {
      id: "OUls-0fLGI0",
      title: "The Departure of Hazrat Imam Hussain (AS) from Medina",
      channel: "Beyond Karbala",
      channelUrl: "https://www.youtube.com/@BeyondKarbala",
    },
    narrationLines: [
      "When asked to give his loyalty in the middle of the night, Hazrat Imam Hussain gave a clear answer: 'A man like me does not pledge allegiance to a man like Yazid.'",
      "Before leaving Medina, he visited the grave of the Prophet, choosing a hard journey over staying silent.",
      "His letter remains the clearest statement of his purpose: justice, honesty, and standing up for what is right.",
    ],
  },
  {
    id: "chapter-2",
    number: "2",
    title: "The Sanctuary of Mecca",
    arabicTitle: "مَكَّةُ الْمُكَرَّمَة",
    subtitle: "Leaving the Pilgrimage to Keep Mecca Peaceful",
    era: "8 Dhu al-Hijjah 60 AH",
    duration: "7 min",
    category: "Chapter II",
    image: "/images/karbala/desert-dawn.jpg",
    synopsis:
      "Just hours before Hajj begins, Hazrat Imam Hussain ends his pilgrimage early and leaves Mecca so that no blood is spilled in the holy city.",
    historicalNote:
      "Thousands of letters had arrived from Kufa asking him to come, while armed men were secretly sent into Mecca to attack him among the pilgrims.",
    location: "Mecca to the Iraqi Border",
    story: [
      "Hazrat Imam Hussain stayed in Mecca for about four months. There, letter after letter reached him from Kufa: come to us, we have no leader.",
      "He did not rush. He sent his cousin Muslim ibn Aqil ahead to see if the people were true. Muslim wrote back that thousands stood ready. But soon a harsh new governor, Ibn Ziyad, arrived. The people fell away, and Muslim was left alone and killed.",
      "On 8 Dhu al-Hijjah, as pilgrims prepared for Hajj, the Imam left the holy city so that its sanctity would not be broken by his blood. Friends begged him to stay. He would not turn back.",
    ],
    video: {
      id: "Ck69njVwCUg",
      title: "Why Hazrat Imam Hussain Left Mecca on 8th Zilhajj",
      channel: "Beyond Karbala",
      channelUrl: "https://www.youtube.com/@BeyondKarbala",
    },
    narrationLines: [
      "Pilgrims arrived from everywhere as word spread that killers were hiding inside the holy city dressed as pilgrims.",
      "To protect the peace of the Kaaba, Hazrat Imam Hussain turned his Hajj into a short Umrah and set out north toward Iraq.",
      "Along the desert road, he told everyone openly: whoever is ready to stand for truth, even at the cost of their life, may travel with us.",
    ],
  },
  {
    id: "chapter-3",
    number: "3",
    title: "Arrival at Nainava",
    arabicTitle: "أَرْضُ نَيْنَوَى",
    subtitle: "The Caravan Stops on the Plain of Karbala",
    era: "2 Muharram 61 AH",
    duration: "31 min",
    category: "Chapter III",
    image: "/images/karbala/hero-nainava.jpg",
    synopsis:
      "Stopped by soldiers led by Hurr al-Riyahi, the caravan reaches an empty desert plain. When Hazrat Imam Hussain hears it is called Nainava and Karbala, he orders the tents to be set up.",
    historicalNote:
      "Early historians write that he asked the local people every name for this land until he heard 'Karbala' and 'Nainava'. He knew then that this was the place he had been told about.",
    location: "Nainava, Karbala",
    story: [
      "News of Muslim's death reached the caravan on the road. The Imam told those travelling with him the truth and let them go. Many who had joined for gain left. Those who loved him stayed.",
      "An army of about a thousand men under Hurr met them. They were thirsty, and the Imam ordered his companions to give water to them and even to their horses. Yet Hurr would not let the caravan go to Kufa or return home.",
      "On 2 Muharram they were made to stop on a bare plain. The Imam asked its name. Nainava, they said, and also Karbala. Here he ordered the tents to be pitched.",
    ],
    video: {
      id: "ZMzZpJXBEeg",
      title: "Hazrat Imam Hussain's Journey to the Land of Karbala, by Sayyid Baqer al-Qazwini",
      channel: "Ahlulbayt Legacy",
      channelUrl: "https://www.youtube.com/@AhlulbaytLegacy-x4k",
    },
    narrationLines: [
      "On the second day of Muharram, the caravan was pushed off the main road onto a wide, empty plain.",
      "'What is the name of this land?' he asked. They answered: 'Al-Ghadiriyyah, and Nainava.' 'Does it have another name?' 'Karbala.'",
      "He stepped down and said: 'This is where we will camp, and this is where our story will be written.'",
    ],
  },
  {
    id: "chapter-4",
    number: "4",
    title: "Siege of Al-Furat",
    arabicTitle: "حِصَارُ الْفُرَات",
    subtitle: "Three Days Without Water in the Desert Heat",
    era: "7 Muharram 61 AH",
    duration: "5 min",
    category: "Chapter IV",
    image: "/images/karbala/euphrates-dusk.jpg",
    synopsis:
      "Orders come from Kufa to block the Euphrates River. Even though the water is close enough to see, the camp goes three full days without a drop to drink.",
    historicalNote:
      "The Euphrates flowed only a few kilometers away from the tents, but five hundred horsemen were posted to close the way to the river.",
    location: "Banks of the Euphrates",
    story: [
      "The next day Umar ibn Sa'd arrived with four thousand men, and more followed. The demand was the same: pledge to Yazid. The answer was the same: no.",
      "On 7 Muharram the order came to cut the camp off from the Euphrates. Five hundred horsemen closed the way to the river.",
      "In the desert heat the children cried of thirst. Hazrat Abbas (AS) broke through with fifty men and brought back twenty water-skins. It could not last. The river flowed within sight of the tents, and the family of the Prophet (ص) went without it.",
    ],
    video: {
      id: "3jD7tcu7ER8",
      title: "The Day Thirst Entered Karbala",
      channel: "Purified Imaan",
      channelUrl: "https://www.youtube.com/@PurifiedImaan",
    },
    narrationLines: [
      "By the seventh day of Muharram, soldiers blocked every path leading to the Euphrates River.",
      "Even wild animals in the desert could drink freely from the river, yet the family and children of the Prophet were denied water.",
      "In that desert heat, water became a test of basic human kindness.",
    ],
  },
  {
    id: "chapter-5",
    number: "5",
    title: "Night of Ashura",
    arabicTitle: "لَيْلَةُ عَاشُورَاء",
    subtitle: "The Lamps Are Put Out",
    era: "9 Muharram 61 AH",
    duration: "5 min",
    category: "Chapter V",
    image: "/images/karbala/desert-tents.jpg",
    synopsis:
      "On the night before the battle, Hazrat Imam Hussain puts out the lamps and tells his companions they are free to leave safely in the dark. When the lamps are lit again, not a single person has left.",
    historicalNote:
      "Historians write that all through the ninth night, the quiet sound of prayer and Quran recitation rose from the tents into the desert air.",
    location: "The Camp at Nainava",
    story: [
      "On the evening of the 9th, the army moved towards the tents. The Imam sent Hazrat Abbas to ask for one more night, to pray and to read the Quran.",
      "He gathered his companions and said they were free to go. The enemy wanted only him. The darkness would cover them.",
      "They answered that they would not leave him, not even if they were killed again and again. All night the tents hummed with prayer, like the sound of bees.",
    ],
    video: {
      id: "ryR_Q8ILpoM",
      title: "The Night of Ashura: Why Nobody Left Hazrat Imam Hussain (AS)",
      channel: "Mindful Little Muslims",
      channelUrl: "https://www.youtube.com/@MindfulLittleMuslims",
    },
    narrationLines: [
      "On the evening of the ninth, Hazrat Imam Hussain asked for one final night of prayer and quiet reflection.",
      "He dimmed the lamps in the dark so anyone who wanted to leave could go without feeling shy or ashamed.",
      "One by one, every companion promised to stay beside him—no matter what the morning would bring.",
    ],
  },
  {
    id: "chapter-6",
    number: "6",
    title: "The Day of Karbala",
    arabicTitle: "يَوْمُ عَاشُورَاء",
    subtitle: "From Morning Prayer to Sunset on 10 Muharram",
    era: "10 Muharram 61 AH",
    duration: "5 min",
    category: "Chapter VI",
    image: "/images/karbala/ashura-lanterns.jpg",
    synopsis:
      "From the morning prayer until sunset on Ashura, seventy-two companions stand bravely for dignity and truth, leaving a memory that outlived every kingdom.",
    historicalNote:
      "What looked like a loss on the battlefield on 10 Muharram became the greatest victory of conscience and truth in Islamic history.",
    location: "Karbala, Iraq",
    story: [
      "After the dawn prayer on 10 Muharram, a little more than seventy men faced thousands. The Imam reminded the army who he was and that they had invited him. Hurr's heart turned, and he crossed over to die beside Hazrat Imam Hussain.",
      "One by one the companions fell, then the sons of his family: Hazrat Ali al-Akbar, young Hazrat Qasim, and Hazrat Abbas at the river. Even the infant Hazrat Ali Asghar was struck by an arrow in his father's arms.",
      "In the afternoon Hazrat Imam Hussain was martyred, alone and thirsty. The tents were burned and the women and children taken captive. Then Hazrat Sayyida Zaynab (AS) spoke in the courts of Kufa and Damascus, and the world has not forgotten since.",
    ],
    video: {
      id: "lEv24xcoMYw",
      title: "The Story of Karbala: Day of Ashura, Explained",
      channel: "The Muslim Vibe",
      channelUrl: "https://www.youtube.com/@TheMuslimVibe",
    },
    narrationLines: [
      "At sunrise, the call to prayer echoed across the plains of Nainava for the last time.",
      "From morning until afternoon, companions both young and old stepped forward to defend their family and their beliefs.",
      "By sunset, the tents were burned—yet the message of Karbala had already begun to reach every corner of the earth.",
    ],
  },
];

export const FEATURED_CHRONICLES: ChronicleItem[] = [
  {
    id: "echoes-euphrates",
    title: "Echoes of Al-Furat",
    arabicTitle: "صَدَى الْفُرَات",
    subtitle: "The River, the Flag, and True Loyalty",
    era: "Documentary",
    duration: "10 min",
    category: "CINEMA ESSAY",
    image: "/images/karbala/euphrates-dusk.jpg",
    synopsis:
      "A quiet look at the Euphrates River and the deep loyalty of Hazrat Abbas ibn Ali (AS), who reached the water alone yet refused to drink a single drop while the children in the camp were thirsty.",
    historicalNote:
      "Inspired by the real riverbanks and old written records of southern Iraq.",
    location: "Al-Furat River",
    video: {
      id: "IIxCmRFGDOI",
      title: "Hazrat Abbas ibn Ali: The Brave Brother of Imam Hussein",
      channel: "Islamic Lessons Made Easy",
      channelUrl: "https://www.youtube.com/@IslamicLessonsMadeEasy",
    },
    narrationLines: [
      "Along the reeds of the Euphrates, evening falls in soft blue and warm amber light.",
      "Here, true loyalty was shown not in words, but in cool river water lifted to dry lips—and poured back into the stream.",
      "Centuries later, the banner of Hazrat Abbas still stands for selfless love and courage.",
    ],
  },
  {
    id: "architecture-remembrance",
    title: "Sanctuaries of Gold & Stone",
    arabicTitle: "عِمَارَةُ الذِّكْرَى",
    subtitle: "Fourteen Centuries of Sacred Building",
    era: "Architecture",
    duration: "54 min",
    category: "VISUAL ARCHIVE",
    image: "/images/karbala/shrine-arches.jpg",
    synopsis:
      "How generations of builders, artists, and stoneworkers turned the empty desert of Nainava into one of the most loved and visited holy places in the world.",
    historicalNote:
      "Follows the blue tiles, high arches, and golden domes built and cared for over hundreds of years.",
    location: "Old City of Karbala",
    video: {
      id: "4nGsonhh_qo",
      title: "Heaven on Earth: Shrine of Hazrat Imam Husayn (AS)",
      channel: "WFKSIMC",
      channelUrl: "https://www.youtube.com/@WFKSIMC",
    },
    narrationLines: [
      "Every arch in Karbala holds the care of builders who worked quietly over many generations.",
      "Blue tiles, carved stone, and golden writing turn the morning sun into a peaceful sight.",
      "Between the two shrines lies Bayn al-Haramayn—an open walkway of calm and prayer.",
    ],
  },
  {
    id: "lanterns-tenth-night",
    title: "Lanterns of the Tenth Night",
    arabicTitle: "مَصَابِيحُ الْعَاشِر",
    subtitle: "Light, Poetry, and Evening Remembrance",
    era: "Culture",
    duration: "4 min",
    category: "ORAL TRADITION",
    image: "/images/karbala/ashura-lanterns.jpg",
    synopsis:
      "From Arabic poems to Persian, Urdu, and Kashmiri marsiya—how the story of Karbala shaped poetry, art, and evening gatherings across generations.",
    historicalNote:
      "Includes classic poetic traditions from Iraq, Lucknow, and the valley of Kashmir.",
    location: "Karbala · Najaf · Srinagar",
    video: {
      id: "MgRihkrMSo8",
      title: "Walking to Karbala (English animated noha)",
      channel: "Ali Alhakeem",
      channelUrl: "https://www.youtube.com/@AliAlhakeem",
    },
    narrationLines: [
      "When the evening lamps of Sham-e-Ghariban are lit, poetry keeps memory alive.",
      "In Iraq, Iran, Lucknow, and Kashmir, poets passed down the story of Nainava in simple, moving verses.",
      "No ruler could erase a story carried in the voices and hearts of ordinary people.",
    ],
  },
  {
    id: "plains-of-nainava",
    title: "The Stillness of Nainava",
    arabicTitle: "سُكُونُ نَيْنَوَى",
    subtitle: "The Land and Roads of 61 AH",
    era: "History",
    duration: "95 min",
    category: "FIELD STUDY",
    image: "/images/karbala/desert-dawn.jpg",
    synopsis:
      "A clear look at the ancient land of Nainava, Al-Ghadiriyyah, and the Euphrates River as described by early travelers and historians.",
    historicalNote:
      "Brings together modern maps with old geographical descriptions from early Islamic writers.",
    location: "Nainava Plains",
    video: {
      id: "tytCnatXkRA",
      title: "The Journey to Karbala (full documentary)",
      channel: "Tasneem Institute",
      channelUrl: "https://www.youtube.com/@tasneeminstitute",
    },
    narrationLines: [
      "Long before modern roads crossed Iraq, Nainava was a quiet farming area near the edge of the desert.",
      "Old writers noted how close it sat to the river—close enough to see the trees, yet far enough to feel the full heat of the sun.",
      "At sunrise, the open horizon still feels calm and untouched.",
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
    name: "Hazrat Imam Hussain ibn Ali (AS)",
    arabicName: "الإِمَامُ الْحُسَيْن",
    epithet: "Sayyid al-Shuhada · Master of Martyrs",
    year: "4 AH – 61 AH",
    role: "Leader of the Caravan",
    summary:
      "Grandson of the Prophet Hazrat Muhammad (ص). By refusing to accept injustice on the plains of Nainava, he set a lasting example of honor and courage for all humanity.",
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
      "The brave protector and water-bearer of the camp. He is remembered everywhere for reaching the Euphrates alone and staying completely loyal to his brother and the children.",
    quote: "By God, even if you sever my right hand, I shall never cease defending my faith.",
    sermonExcerpt:
      "O soul, after Hussain there is no sweetness in life. Here is Hussain enduring thirst, and shall you drink cool water? By God, this is not the measure of my faith.",
    image: "/images/karbala/euphrates-dusk.jpg",
  },
  {
    id: "sayyida-zaynab",
    name: "Hazrat Sayyida Zaynab bint Ali (AS)",
    arabicName: "السَّيِّدَةُ زَيْنَب",
    epithet: "The Voice of Karbala",
    year: "5 AH – 62 AH",
    role: "Guardian of the Message",
    summary:
      "Through her fearless speeches in Kufa and Damascus, she made sure the truth of what happened at Nainava could never be hidden or forgotten.",
    quote: "I saw nothing except beauty.",
    sermonExcerpt:
      "Scheme whatever scheme you wish, strive with all your effort—by God, you shall never erase our remembrance, nor extinguish our revelation.",
    image: "/images/karbala/shrine-arches.jpg",
  },
  {
    id: "ali-akbar",
    name: "Hazrat Ali al-Akbar ibn Hussain (AS)",
    arabicName: "عَلِيٌّ الأَكْبَر",
    epithet: "The Youth of Nainava",
    year: "33 AH – 61 AH",
    role: "First of the Hashimites",
    summary:
      "The eldest son of Hazrat Imam Hussain at Karbala and the first from the family to step forward on Ashura. People remembered him for how closely his face, voice, and kindness resembled the Prophet.",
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
      "The commander who first stopped Hazrat Imam Hussain's caravan at Nainava. On the morning of Ashura, he realized he was on the wrong side, left his army, and rode over to ask for forgiveness.",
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
      "A lifelong friend of Hazrat Imam Hussain who traveled secretly from Kufa at seventy-five years of age to stand beside him on the plains of Nainava.",
    quote: "Had I seventy lives, I would offer every one of them in defense of this sanctuary.",
    sermonExcerpt:
      "On the night before Ashura, he walked from tent to tent lifting the spirits of the younger companions with warmth and steady courage.",
    image: "/images/karbala/ashura-lanterns.jpg",
  },
];

export const AL_FURAT_CHAPTERS = [
  {
    number: "01",
    arabic: "السَّابِعُ مِنَ الْمُحَرَّم",
    title: "The Order of the Seventh Day",
    body: "On the seventh day of Muharram, 61 AH, orders arrived from Kufa to cut off Hazrat Imam Hussain's camp from the Euphrates River. Five hundred horsemen closed the way to the banks. From the tents of Nainava, the green line of palm trees beside the water could still be seen shimmering in the afternoon sun.",
    image: "/images/karbala/euphrates-dusk.jpg",
  },
  {
    number: "02",
    arabic: "سَقَّاءُ كَرْبَلَاء",
    title: "The Standard-Bearer's Ride",
    body: "When the children's thirst became too hard to bear, Hazrat Abbas ibn Ali (AS) rode out carrying a leather water bag and the flag of the camp. He broke through the soldiers and reached the cool water of Al-Furat. He lifted water in his hands, thought of the thirsty camp behind him, and let the water fall back into the river without taking a single sip.",
    image: "/images/karbala/desert-tents.jpg",
  },
  {
    number: "03",
    arabic: "ذِكْرَى الْمَاء",
    title: "Water as Living Memory",
    body: "Ever since that day, clean water has carried the memory of Nainava. From Karbala and Basra to Srinagar and cities across the world, people set up free water stalls in the heat of summer, offering a cool drink to travelers in loving memory of the thirst of Karbala.",
    image: "/images/karbala/shrine-arches.jpg",
  },
];
