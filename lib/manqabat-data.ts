export interface ManqabatStanza {
  urdu: string;
  roman: string;
  english: string;
}

export interface ManqabatItem {
  slug: string;
  title: string;
  urduTitle: string;
  year: "2026" | "2025" | "2024" | "2023" | "2022";
  occasion: "13 Rajab" | "Eid-e-Ghadeer" | "Shaban" | "Imam Hussain" | "Imam Raza";
  styleNote: string;
  image: string;
  about: string;
  refrainUrdu: string;
  refrainRoman: string;
  refrainEnglish: string;
  stanzas: ManqabatStanza[];
}

export const MANQABAT_COLLECTION: ManqabatItem[] = [
  {
    slug: "ali-maula-kaaba-ka-noor-2026",
    title: "Kaaba Ka Noor · Ya Ali",
    urduTitle: "کعبہ کا نور، یا علیؑ",
    year: "2026",
    occasion: "13 Rajab",
    styleNote: "13 Rajab Qasida · Uplifting Chorus",
    image: "/images/karbala/shrine-arches.jpg",
    about:
      "A joyful 13 Rajab manqabat celebrating the birth of Imam Ali ibn Abi Talib (AS) inside the Sacred Kaaba, written in clear Urdu and Roman Urdu.",
    refrainUrdu: "کعبہ کی دیواریں بولیں، حق کا ولی آیا ہے — یا علیؑ مولا",
    refrainRoman: "Kaaba ki deewarein bolein, Haq ka Wali aaya hai — Ya Ali Maula",
    refrainEnglish: "The walls of the Kaaba proclaim: the Friend of Truth has arrived — O Ali Maula.",
    stanzas: [
      {
        urdu: "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        roman: "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        english: "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright.",
      },
      {
        urdu: "علم کا در ہے نامِ علیؑ، اور عدل کی پہچان علیؑ\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علیؑ",
        roman: "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        english: "The gate of knowledge is the name of Ali, and justice is known by Ali; the true support of the weak, the clear call of truth is Ali.",
      },
      {
        urdu: "جس دل میں ہو حبِ حیدرؑ، اس دل میں اندھیرا کیا\nشہرِ نبیؐ کے دروازے سے، ہر مشکل کا حل نکلا",
        roman: "Jis dil mein ho hubb-e-Haider, us dil mein andhera kya\nShehr-e-Nabi ke darwaze se, har mushkil ka hal nikla",
        english: "What darkness can stay in a heart filled with love for Haider? From the gate of the Prophet's city comes the answer to every hardship.",
      },
    ],
  },
  {
    slug: "ghadeer-ka-elaan-2025",
    title: "Ghadeer Ka Elaan",
    urduTitle: "غدیر کا اعلان",
    year: "2025",
    occasion: "Eid-e-Ghadeer",
    styleNote: "18 Zilhajj · Eid-e-Ghadeer Manqabat",
    image: "/images/karbala/hero-nainava.jpg",
    about:
      "Celebrating the historic afternoon of 18 Zilhajj at Ghadeer-e-Khum, where the Prophet (PBUH) raised the hand of Imam Ali (AS) before the returning pilgrims.",
    refrainUrdu: "من کنت مولا فہذا علیؑ مولا — گونج اٹھا میدانِ غدیر",
    refrainRoman: "Man Kunto Maula Fa Haza Ali-un Maula — goonj utha maidaan-e-Ghadeer",
    refrainEnglish: "Whoever has me as master, this Ali is their master — the plain of Ghadeer echoed with the call.",
    stanzas: [
      {
        urdu: "دھوپ تپی تھی ریت کے اوپر، حاجی سارے ٹھہر گئے\nمنبرِ پالان پر آ کر، خیرالوراؐ نے ہاتھ اٹھائے",
        roman: "Dhoop tapi thi rait ke oopar, haaji saare thehar gaye\nMimbar-e-paalaan par aa kar, Khair-ul-Wara ne haath uthaye",
        english: "The sun shone warm over the sand as all the pilgrims paused; stepping onto the raised pulpit, the Prophet lifted Ali's hand.",
      },
      {
        urdu: "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی\nحکمِ خدا سے ہر مومن پر، مولا علیؑ کی رہبری ہوئی",
        roman: "Aaj mukammal deen hua hai, Rab ki naimat poori hui\nHukm-e-Khuda se har momin par, Maula Ali ki rehbari hui",
        english: "Today the faith is complete and God's blessing is fulfilled; by God's command, Imam Ali's guidance shines for every believer.",
      },
      {
        urdu: "عیدِ غدیرِ خم کی خوشی میں، گھر گھر روشن دیپ جلیں\nنسل در نسل وفا کے نغمے، مولا کے دربار چلیں",
        roman: "Eid-e-Ghadeer-e-Khum ki khushi mein, ghar ghar roshan deep jalein\nNasl dar nasl wafa ke naghme, Maula ke darbaar chalein",
        english: "In the joy of Eid-e-Ghadeer, bright lamps are lit in every home; generation after generation, songs of loyalty rise in honor of Maula.",
      },
    ],
  },
  {
    slug: "marhaba-shaban-hussain-2025",
    title: "Marhaba Shaban · Noor-e-Hussain",
    urduTitle: "مرحبا شعبان · نورِ حسینؑ",
    year: "2025",
    occasion: "Shaban",
    styleNote: "3 & 4 Shaban · Festive Qasida",
    image: "/images/karbala/ashura-lanterns.jpg",
    about:
      "A festive Shaban manqabat honoring the blessed births of Imam Hussain (AS) on 3 Shaban and Hazrat Abbas (AS) on 4 Shaban.",
    refrainUrdu: "مرحبا ماہِ شعبان آیا، گھر میں زہراؑ کے نور چھایا",
    refrainRoman: "Marhaba Maah-e-Shaban aaya, ghar mein Zahra ke noor chhaaya",
    refrainEnglish: "Welcome to the month of Shaban — light has filled the home of Lady Fatima Zahra (AS).",
    stanzas: [
      {
        urdu: "تین شعبان کو چاند اترا، گود میں فاطمہ زہراؑ کی\nسردارِ جوانانِ جنت آئے، رونق بڑھی مدینے کی",
        roman: "Teen Shaban ko chaand utra, god mein Fatima Zahra ki\nSardaar-e-jawaanaan-e-jannat aaye, raunaq barhi Madine ki",
        english: "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra; the Master of the Youth of Paradise brought joy to Medina.",
      },
      {
        urdu: "چار شعبان کو قمرِ ہاشمؑ، غازی عباسؑ تشریف لائے\nوفا اور غیرت کے پرچم، اپنے ساتھ مدینے لائے",
        roman: "Chaar Shaban ko Qamar-e-Hashim, Ghazi Abbas tashreef laaye\nWafa aur ghairat ke parcham, apne saath Madine laaye",
        english: "On the fourth of Shaban, the Moon of Bani Hashim, Hazrat Abbas arrived—bringing the banners of loyalty and courage to Medina.",
      },
      {
        urdu: "پانچ شعبان کو زینِ عابدینؑ، سجدوں کے سلطان ملے\nماہِ شعبان کی برکتوں سے، ہر مومن کے دل کھلے",
        roman: "Paanch Shaban ko Zain-e-Abideen, sajdon ke sultaan mile\nMaah-e-Shaban ki barkaton se, har momin ke dil khile",
        english: "On the fifth of Shaban came Imam Zain-ul-Abideen, master of devotion; the blessings of Shaban brighten every heart.",
      },
    ],
  },
  {
    slug: "salam-bar-hussain-nainava-2024",
    title: "Mera Hussain · Shan-e-Nainava",
    urduTitle: "میرا حسینؑ · شانِ نینوا",
    year: "2024",
    occasion: "Imam Hussain",
    styleNote: "2024 Manqabat · Classic Rhythm",
    image: "/images/karbala/desert-tents.jpg",
    about:
      "A heartfelt 2024 praise poem honoring Imam Hussain (AS) as the lamp of guidance and the ship of salvation for all humanity.",
    refrainUrdu: "میرا حسینؑ ہے حق کا سورج، کبھی نہ ڈوبے گا اس کا نور",
    refrainRoman: "Mera Hussain hai haq ka sooraj, kabhi na doobe ga us ka noor",
    refrainEnglish: "My Hussain is the sun of truth — his light will never set.",
    stanzas: [
      {
        urdu: "کشتیِ نجات ہے نامِ حسینؑ، اور چراغِ ہدایت ہے\nجو بھی تھامے دامنِ شبیرؑ، اس کو ملتی راحت ہے",
        roman: "Kashti-e-najaat hai naam-e-Hussain, aur chiraagh-e-hidaayat hai\nJo bhi thaame daaman-e-Shabbir, us ko milti raahat hai",
        english: "The name of Hussain is the ark of salvation and the lamp of guidance; whoever holds onto his path finds peace.",
      },
      {
        urdu: "ظلم کے آگے سر نہ جھکایا، سچ کی خاطر سب کچھ وارا\nصدیاں بیتیں پھر بھی زندہ، نینوا کا وہ پیارا نعرہ",
        roman: "Zulm ke aage sar na jhukaaya, sach ki khaatir sab kuch waara\nSadiyaan beetein phir bhi zinda, Nainava ka woh pyaara naara",
        english: "He never bowed to cruelty and gave everything for truth; centuries have passed, yet the call of Nainava still lives.",
      },
    ],
  },
  {
    slug: "sultan-e-khurasan-imam-raza-2023",
    title: "Sultan-e-Khurasan · Ya Imam Raza",
    urduTitle: "سلطانِ خراسان، یا امام رضاؑ",
    year: "2023",
    occasion: "Imam Raza",
    styleNote: "2023 Ziyarat Manqabat · Mashhad",
    image: "/images/karbala/desert-dawn.jpg",
    about:
      "A serene 2023 manqabat in praise of Imam Ali al-Rida (AS), the eighth Imam resting in Mashhad, remembered as the Helper of the Weak and Traveler's Friend.",
    refrainUrdu: "یا امامِ رضاؑ، سلطانِ خراسان — تمہارے در سے خالی کوئی نہ جائے",
    refrainRoman: "Ya Imam-e-Raza, Sultaan-e-Khuraasaan — tumhaare dar se khaali koi na jaaye",
    refrainEnglish: "O Imam Raza, Sultan of Khurasan — no one ever leaves your threshold empty-handed.",
    stanzas: [
      {
        urdu: "سنہری گنبدِ مشہد پہ جب، صبح کی پہلی کرن پڑے\nکبوتروں کے پروں کی گونج، سلامِ شوقِ دل بھرے",
        roman: "Sunehri gumbad-e-Mashhad pe jab, subh ki pehli kiran pare\nKabootaron ke paron ki goonj, salaam-e-shauq-e-dil bhare",
        english: "When the first morning sunbeam touches the golden dome of Mashhad, the flutter of doves fills the courtyard with greetings of love.",
      },
      {
        urdu: "ضامنِ آہو تمہارا نام، غریبوں کے تم ہو سہارے\nکشمیر و ہند و عراق سے، آتے ہیں زائر تمہارے دوارے",
        roman: "Zaamin-e-Aahu tumhaara naam, ghareebon ke tum ho sahaare\nKashmir-o-Hind-o-Iraq se, aate hain zaair tumhaare dwaare",
        english: "Protector of the deer is your name, and you are the support of the humble; pilgrims from Kashmir, India, and Iraq travel to your door.",
      },
    ],
  },
  {
    slug: "ghazi-abbas-alamdar-2022",
    title: "Ghazi Abbas · Wafa Ka Alamdar",
    urduTitle: "غازی عباسؑ · وفا کا علمدار",
    year: "2022",
    occasion: "Shaban",
    styleNote: "2022 Manqabat · Banner of Loyalty",
    image: "/images/karbala/euphrates-dusk.jpg",
    about:
      "A 2022 tribute to Hazrat Abbas ibn Ali (AS), celebrating his courage, his respect for Imam Hussain (AS), and the banner of loyalty that stands high in every age.",
    refrainUrdu: "وفا کا نام ہے عباسؑ، ادب کی شان ہے عباسؑ",
    refrainRoman: "Wafa ka naam hai Abbas, adab ki shaan hai Abbas",
    refrainEnglish: "Loyalty itself is named Abbas; the pride of respect and honor is Abbas.",
    stanzas: [
      {
        urdu: "علیؑ کا شیرِ جری ہے وہ، اور ام البنینؑ کا پیارا ہے\nفرات آج بھی دیتا گواہی، وفا کا روشن ستارہ ہے",
        roman: "Ali ka sher-e-jari hai woh, aur Umm-ul-Baneen ka pyaara hai\nFuraat aaj bhi deta gawaahi, wafa ka roshan sitaara hai",
        english: "He is the brave lion of Ali and the beloved son of Umm-ul-Banin; even today the Euphrates bears witness to his bright star of loyalty.",
      },
      {
        urdu: "کبھی بھائی کو آقا کہے، ادب ایسا کہ دنیا حیران\nعلم اونچا رہے گا سدا، رہے گی غازیؑ کی پہچان",
        roman: "Kabhi bhai ko aaqa kahe, adab aisa ke duniya hairaan\nAlam ooncha rahe ga sadaa, rahe gi Ghazi ki pehchaan",
        english: "He always called his brother 'my master' with respect that amazes the world; his banner will stay raised forever.",
      },
    ],
  },
];

export function getManqabatBySlug(slug: string): ManqabatItem {
  return (
    MANQABAT_COLLECTION.find((m) => m.slug === slug) || MANQABAT_COLLECTION[0]
  );
}
