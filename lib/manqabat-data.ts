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
  occasion:
    | "13 Rajab"
    | "Eid-e-Ghadeer"
    | "Shaban"
    | "Imam Hussain"
    | "Hazrat Abbas"
    | "Imam Raza"
    | "Imam Mehdi"
    | "Bibi Fatima"
    | "Imam Hasan";
  styleNote: string;
  image: string;
  lyricImage: string;
  about: string;
  refrainUrdu: string;
  refrainRoman: string;
  refrainEnglish: string;
  stanzas: ManqabatStanza[];
}

export const MANQABAT_COLLECTION: ManqabatItem[] = [
  {
    "slug": "kaaba-ka-noor-ya-ali-2026",
    "title": "Kaaba Ka Noor · Ya Ali",
    "urduTitle": "کعبہ کا نور، یا علی ﵇",
    "year": "2026",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2026 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/kaaba-ka-noor-ya-ali-2026.svg",
    "about": "A joyful 2026 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "کعبہ کی دیواریں بولیں، حق کا ولی آیا ہے",
    "refrainRoman": "Kaaba ki deewarein bolein, Haq ka Wali aaya hai",
    "refrainEnglish": "The walls of the Kaaba proclaim: the Friend of Truth has arrived.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "haider-e-karrar-salam-2026",
    "title": "Haider-e-Karrar Salam",
    "urduTitle": "حیدرِ کرّار ﵇ سلام",
    "year": "2026",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2026 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/haider-e-karrar-salam-2026.svg",
    "about": "A joyful 2026 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "شیرِ خدا، حیدرِ کرّار ﵇، تم پہ لاکھوں سلام",
    "refrainRoman": "Sher-e-Khuda, Haider-e-Karrar, tum pe laakhon salaam",
    "refrainEnglish": "Lion of God, Haider-e-Karrar, countless greetings of peace upon you.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "marhaba-shaban-2026",
    "title": "Marhaba Maah-e-Shaban",
    "urduTitle": "مرحبا ماہِ شعبان",
    "year": "2026",
    "occasion": "Shaban",
    "styleNote": "Shaban · 2026 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/marhaba-shaban-2026.svg",
    "about": "A joyful 2026 manqabat for Shaban, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "مرحبا ماہِ شعبان آیا، گھر میں زہرا ﵍ کے نور چھایا",
    "refrainRoman": "Marhaba Maah-e-Shaban aaya, ghar mein Zahra ke noor chhaaya",
    "refrainEnglish": "Welcome to the month of Shaban — light has filled the home of Fatima Zahra.",
    "stanzas": [
      {
        "urdu": "تین شعبان کو چاند اترا، گود میں فاطمہ زہرا ﵍ کی\nسردارِ جوانانِ جنت آئے، رونق بڑھی مدینے کی",
        "roman": "Teen Shaban ko chaand utra, god mein Fatima Zahra ki\nSardaar-e-jawaanaan-e-jannat aaye, raunaq barhi Madine ki",
        "english": "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra, bringing joy to Medina."
      },
      {
        "urdu": "چار شعبان کو قمرِ ہاشم ﵇، غازی عباس ﵇ تشریف لائے\nوفا اور غیرت کے پرچم، اپنے ساتھ مدینے لائے",
        "roman": "Chaar Shaban ko Qamar-e-Hashim, Ghazi Abbas tashreef laaye\nWafa aur ghairat ke parcham, apne saath Madine laaye",
        "english": "On the fourth of Shaban arrived Hazrat Abbas, carrying the banners of loyalty and courage."
      }
    ]
  },
  {
    "slug": "noor-e-hussain-madina-2026",
    "title": "Noor-e-Hussain Madina",
    "urduTitle": "نورِ حسین ﵇ مدینہ",
    "year": "2026",
    "occasion": "Imam Hussain",
    "styleNote": "Imam Hussain · 2026 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/noor-e-hussain-madina-2026.svg",
    "about": "A joyful 2026 manqabat for Imam Hussain, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "تین شعبان کو چاند اترا، گود میں فاطمہ زہرا ﵍ کی",
    "refrainRoman": "Teen Shaban ko chaand utra, god mein Fatima Zahra ki",
    "refrainEnglish": "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra.",
    "stanzas": [
      {
        "urdu": "کشتیِ نجات ہے نامِ حسین ﵇، اور چراغِ ہدایت ہے\nجو بھی تھامے دامنِ شبیر ﵇، اس کو ملتی راحت ہے",
        "roman": "Kashti-e-najaat hai naam-e-Hussain, aur chiraagh-e-hidaayat hai\nJo bhi thaame daaman-e-Shabbir, us ko milti raahat hai",
        "english": "The name of Hussain is the ark of salvation and the lamp of guidance; whoever follows his path finds peace."
      },
      {
        "urdu": "ظلم کے آگے سر نہ جھکایا، سچ کی خاطر سب کچھ وارا\nصدیاں بیتیں پھر بھی زندہ، نینوا کا وہ پیارا نعرہ",
        "roman": "Zulm ke aage sar na jhukaaya, sach ki khaatir sab kuch waara\nSadiyaan beetein phir bhi zinda, Nainava ka woh pyaara naara",
        "english": "He never bowed to cruelty and gave everything for truth; centuries later, the call of Nainava still lives."
      }
    ]
  },
  {
    "slug": "ghazi-alamdar-wafa-2026",
    "title": "Ghazi Alamdar · Wafa Ka Naam",
    "urduTitle": "غازی علمدار ﵇ · وفا کا نام",
    "year": "2026",
    "occasion": "Hazrat Abbas",
    "styleNote": "Hazrat Abbas · 2026 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/ghazi-alamdar-wafa-2026.svg",
    "about": "A joyful 2026 manqabat for Hazrat Abbas, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "وفا کا نام ہے عباس ﵇، ادب کی شان ہے عباس ﵇",
    "refrainRoman": "Wafa ka naam hai Abbas, adab ki shaan hai Abbas",
    "refrainEnglish": "Loyalty itself is named Abbas; the pride of respect is Abbas.",
    "stanzas": [
      {
        "urdu": "علی ﵇ کا شیرِ جری ہے وہ، اور ام البنین ﵍ کا پیارا ہے\nفرات آج بھی دیتا گواہی، وفا کا روشن ستارہ ہے",
        "roman": "Ali ka sher-e-jari hai woh, aur Umm-ul-Baneen ka pyaara hai\nFuraat aaj bhi deta gawaahi, wafa ka roshan sitaara hai",
        "english": "He is the brave lion of Ali and the beloved son of Umm-ul-Banin; the Euphrates still witnesses his loyalty."
      },
      {
        "urdu": "کبھی بھائی کو آقا کہے، ادب ایسا کہ دنیا حیران\nعلم اونچا رہے گا سدا، رہے گی غازی ﵇ کی پہچان",
        "roman": "Kabhi bhai ko aaqa kahe, adab aisa ke duniya hairaan\nAlam ooncha rahe ga sadaa, rahe gi Ghazi ki pehchaan",
        "english": "He always called his brother 'my master' with deep respect; his banner will stay raised forever."
      }
    ]
  },
  {
    "slug": "al-ajal-ya-imam-mehdi-2026",
    "title": "Al-Ajal Ya Imam-e-Zamana",
    "urduTitle": "العجل یا امامِ زمانہ ﵇",
    "year": "2026",
    "occasion": "Imam Mehdi",
    "styleNote": "Imam Mehdi · 2026 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/al-ajal-ya-imam-mehdi-2026.svg",
    "about": "A joyful 2026 manqabat for Imam Mehdi, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "پندرہ شعبان کی روشن شب، آؤ مولا ﵇ امامِ زماں",
    "refrainRoman": "Pandrah Shaban ki roshan shab, aao Maula Imam-e-Zamaan",
    "refrainEnglish": "On the bright night of 15 Shaban, we pray for the light of Imam-e-Zamana.",
    "stanzas": [
      {
        "urdu": "دلوں میں شمعِ امید جلے، ہر آنکھ کو ہے تیرا انتظار\nعدل اور امن کی خوشبو سے، مہک اٹھے گا یہ سارا دیار",
        "roman": "Dilon mein shama-e-ummeed jale, har aankh ko hai tera intizaar\nAdl aur amn ki khushboo se, mehak uthe ga yeh saara diyaar",
        "english": "Lamps of hope burn in every heart waiting for the day when peace and justice fill the earth."
      },
      {
        "urdu": "پندرہ شعبان کی پیاری رات، ہر لب پہ ہے یہی صدا\nسلام تجھ پہ امامِ زماں ﵇، تجھ سے روشن ہے راہِ خدا",
        "roman": "Pandrah Shaban ki pyaari raat, har lab pe hai yahi sadaa\nSalaam tujh pe Imam-e-Zamaan, tujh se roshan hai raah-e-Khuda",
        "english": "On the blessed night of 15 Shaban, every voice sends greetings of peace to Imam-e-Zamana."
      }
    ]
  },
  {
    "slug": "ghadeer-ka-din-2026",
    "title": "Ghadeer Ka Din · Man Kunto Maula",
    "urduTitle": "غدیر کا دن · من کنت مولا",
    "year": "2026",
    "occasion": "Eid-e-Ghadeer",
    "styleNote": "Eid-e-Ghadeer · 2026 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/ghadeer-ka-din-2026.svg",
    "about": "A joyful 2026 manqabat for Eid-e-Ghadeer, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "من کنت مولا فہذا علی ﵇ مولا — گونج اٹھا میدانِ غدیر",
    "refrainRoman": "Man Kunto Maula Fa Haza Ali-un Maula — goonj utha maidaan-e-Ghadeer",
    "refrainEnglish": "Whoever has me as master, this Ali is their master — echoed across Ghadeer.",
    "stanzas": [
      {
        "urdu": "دھوپ تپی تھی ریت کے اوپر، حاجی سارے ٹھہر گئے\nمنبرِ پالان پر آ کر، خیرالورا ﵌ نے ہاتھ اٹھائے",
        "roman": "Dhoop tapi thi rait ke oopar, haaji saare thehar gaye\nMimbar-e-paalaan par aa kar, Khair-ul-Wara ne haath uthaye",
        "english": "Under the warm sun all the pilgrims paused as the Prophet lifted Ali's hand on the raised pulpit."
      },
      {
        "urdu": "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی\nحکمِ خدا سے ہر مومن پر، مولا علی ﵇ کی رہبری ہوئی",
        "roman": "Aaj mukammal deen hua hai, Rab ki naimat poori hui\nHukm-e-Khuda se har momin par, Maula Ali ki rehbari hui",
        "english": "Today the faith is complete and God's blessing is fulfilled; Imam Ali's guidance shines for every believer."
      }
    ]
  },
  {
    "slug": "sultan-e-mashhad-2026",
    "title": "Sultan-e-Mashhad · Ya Raza",
    "urduTitle": "سلطانِ مشہد، یا رضا ﵇",
    "year": "2026",
    "occasion": "Imam Raza",
    "styleNote": "Imam Raza · 2026 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/sultan-e-mashhad-2026.svg",
    "about": "A joyful 2026 manqabat for Imam Raza, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "یا امامِ رضا ﵇، سلطانِ خراسان — تمہارا در ہے رحمت کا",
    "refrainRoman": "Ya Imam-e-Raza, Sultaan-e-Khuraasaan — tumhaara dar hai rehmat ka",
    "refrainEnglish": "O Imam Raza, Sultan of Khurasan — your threshold is a gate of mercy.",
    "stanzas": [
      {
        "urdu": "سنہری گنبدِ مشہد پہ جب، صبح کی پہلی کرن پڑے\nکبوتروں کے پروں کی گونج، سلامِ شوقِ دل بھرے",
        "roman": "Sunehri gumbad-e-Mashhad pe jab, subh ki pehli kiran pare\nKabootaron ke paron ki goonj, salaam-e-shauq-e-dil bhare",
        "english": "When morning sunlight touches the golden dome of Mashhad, the flutter of doves fills the courtyard with peace."
      },
      {
        "urdu": "ضامنِ آہو تمہارا نام، غریبوں کے تم ہو سہارے\nکشمیر و ہند و عراق سے، آتے ہیں زائر تمہارے دوارے",
        "roman": "Zaamin-e-Aahu tumhaara naam, ghareebon ke tum ho sahaare\nKashmir-o-Hind-o-Iraq se, aate hain zaair tumhaare dwaare",
        "english": "Protector of the deer is your name; pilgrims from Kashmir, India, and Iraq travel to your door."
      }
    ]
  },
  {
    "slug": "bibi-fatima-ka-ghar-2026",
    "title": "Bibi Fatima Zahra Ka Ghar",
    "urduTitle": "بی بی فاطمہ زہرا ﵍ کا گھر",
    "year": "2026",
    "occasion": "Bibi Fatima",
    "styleNote": "Bibi Fatima · 2026 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/bibi-fatima-ka-ghar-2026.svg",
    "about": "A joyful 2026 manqabat for Bibi Fatima, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "زہرا ﵍ کے گھر کی چوکھٹ پر، نورِ خدا کا پہرہ ہے",
    "refrainRoman": "Zahra ke ghar ki chaukhat par, noor-e-Khuda ka pehra hai",
    "refrainEnglish": "At the doorstep of Lady Fatima Zahra's home shines the light of God.",
    "stanzas": [
      {
        "urdu": "نبی ﵌ کے باغ کی پیاری کلی، علی ﵇ کے گھر کا روشن نور\nتمہاری سیرتِ پاک سے ہے، ہر اک مومن کا دل مسرور",
        "roman": "Nabi ke baagh ki pyaari kali, Ali ke ghar ka roshan noor\nTumhaari seerat-e-paak se hai, har ik momin ka dil masroor",
        "english": "Beloved flower of the Prophet's home and light of Ali's house; your pure life brings joy to every believer."
      },
      {
        "urdu": "تمہارے صبر اور دعاؤں سے، سدا آباد ہے دینِ حق\nخاتونِ جنت ﵍ نام تیرا، رہے گا زندہ تا ابد",
        "roman": "Tumhaare sabr aur duaon se, sadaa aabaad hai deen-e-haq\nKhatoon-e-Jannat naam tera, rahe ga zinda ta abad",
        "english": "Through your patience and prayers, the path of truth stays alive; your noble name will shine forever."
      }
    ]
  },
  {
    "slug": "imam-hasan-karim-2026",
    "title": "Karim-e-Ahl-e-Bait · Imam Hasan",
    "urduTitle": "کریمِ اہلِ بیت ﵈ · امام حسن ﵇",
    "year": "2026",
    "occasion": "Imam Hasan",
    "styleNote": "Imam Hasan · 2026 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/imam-hasan-karim-2026.svg",
    "about": "A joyful 2026 manqabat for Imam Hasan, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "پندرہ رمضان کا پیارا چاند، کریمِ اہلِ بیت ﵈ امام حسن ﵇",
    "refrainRoman": "Pandrah Ramazan ka pyaara chaand, Karim-e-Ahl-e-Bait Imam Hasan",
    "refrainEnglish": "The bright moon of 15 Ramadan, the generous Imam Hasan.",
    "stanzas": [
      {
        "urdu": "کرم کا دریا بہتا ہے، مدینے کی ان گلیوں میں\nحسن ﵇ کا نام سدا گونجے، وفا کی پیاری کلیوں میں",
        "roman": "Karam ka darya behta hai, Madine ki in galiyon mein\nHasan ka naam sadaa goonje, wafa ki pyaari kaliyon mein",
        "english": "A river of generosity flows through the lanes of Medina where the name of Imam Hasan is remembered with love."
      },
      {
        "urdu": "کبھی نہ کوئی سائل لوٹا، تمہارے در سے خالی ہاتھ\nامامِ صلح و امن حسن ﵇، تمہارا سایہ رہے سدا ساتھ",
        "roman": "Kabhi na koi saail lauta, tumhaare dar se khaali haath\nImam-e-sulh-o-amn Hasan, tumhaara saaya rahe sadaa saath",
        "english": "No one in need ever left your doorstep empty-handed; O Imam of peace, may your blessings stay with us."
      }
    ]
  },
  {
    "slug": "ali-maula-ka-zikr-2025",
    "title": "Ali Maula Ka Zikr",
    "urduTitle": "علی ﵇ مولا کا ذکر",
    "year": "2025",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2025 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/ali-maula-ka-zikr-2025.svg",
    "about": "A joyful 2025 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "ہر دل کی دھڑکن میں بسے، مولا علی ﵇ کا پیارا نام",
    "refrainRoman": "Har dil ki dhadkan mein base, Maula Ali ka pyaara naam",
    "refrainEnglish": "In every heartbeat lives the beloved name of Maula Ali.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "najaf-ka-shah-2025",
    "title": "Najaf Ka Shah · Ya Haider",
    "urduTitle": "نجف کا شاہ، یا حیدر ﵇",
    "year": "2025",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2025 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/najaf-ka-shah-2025.svg",
    "about": "A joyful 2025 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "نجف کے گنبدِ زریں پہ، صبحِ نور مسکراتی ہے",
    "refrainRoman": "Najaf ke gumbad-e-zarreen pe, subh-e-noor muskurati hai",
    "refrainEnglish": "Upon the golden dome of Najaf, the morning light smiles softly.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "ghadeer-ka-elaan-2025",
    "title": "Ghadeer Ka Elaan",
    "urduTitle": "غدیر کا اعلان",
    "year": "2025",
    "occasion": "Eid-e-Ghadeer",
    "styleNote": "Eid-e-Ghadeer · 2025 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/ghadeer-ka-elaan-2025.svg",
    "about": "A joyful 2025 manqabat for Eid-e-Ghadeer, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی",
    "refrainRoman": "Aaj mukammal deen hua hai, Rab ki naimat poori hui",
    "refrainEnglish": "Today the faith is complete and God's blessing is fulfilled.",
    "stanzas": [
      {
        "urdu": "دھوپ تپی تھی ریت کے اوپر، حاجی سارے ٹھہر گئے\nمنبرِ پالان پر آ کر، خیرالورا ﵌ نے ہاتھ اٹھائے",
        "roman": "Dhoop tapi thi rait ke oopar, haaji saare thehar gaye\nMimbar-e-paalaan par aa kar, Khair-ul-Wara ne haath uthaye",
        "english": "Under the warm sun all the pilgrims paused as the Prophet lifted Ali's hand on the raised pulpit."
      },
      {
        "urdu": "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی\nحکمِ خدا سے ہر مومن پر، مولا علی ﵇ کی رہبری ہوئی",
        "roman": "Aaj mukammal deen hua hai, Rab ki naimat poori hui\nHukm-e-Khuda se har momin par, Maula Ali ki rehbari hui",
        "english": "Today the faith is complete and God's blessing is fulfilled; Imam Ali's guidance shines for every believer."
      }
    ]
  },
  {
    "slug": "eid-e-ghadeer-mubarak-2025",
    "title": "Eid-e-Ghadeer Mubarak",
    "urduTitle": "عیدِ غدیر مبارک",
    "year": "2025",
    "occasion": "Eid-e-Ghadeer",
    "styleNote": "Eid-e-Ghadeer · 2025 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/eid-e-ghadeer-mubarak-2025.svg",
    "about": "A joyful 2025 manqabat for Eid-e-Ghadeer, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "عیدِ غدیرِ خم کی خوشی میں، گھر گھر روشن دیپ جلیں",
    "refrainRoman": "Eid-e-Ghadeer-e-Khum ki khushi mein, ghar ghar roshan deep jalein",
    "refrainEnglish": "In the joy of Eid-e-Ghadeer, bright lamps are lit in every home.",
    "stanzas": [
      {
        "urdu": "دھوپ تپی تھی ریت کے اوپر، حاجی سارے ٹھہر گئے\nمنبرِ پالان پر آ کر، خیرالورا ﵌ نے ہاتھ اٹھائے",
        "roman": "Dhoop tapi thi rait ke oopar, haaji saare thehar gaye\nMimbar-e-paalaan par aa kar, Khair-ul-Wara ne haath uthaye",
        "english": "Under the warm sun all the pilgrims paused as the Prophet lifted Ali's hand on the raised pulpit."
      },
      {
        "urdu": "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی\nحکمِ خدا سے ہر مومن پر، مولا علی ﵇ کی رہبری ہوئی",
        "roman": "Aaj mukammal deen hua hai, Rab ki naimat poori hui\nHukm-e-Khuda se har momin par, Maula Ali ki rehbari hui",
        "english": "Today the faith is complete and God's blessing is fulfilled; Imam Ali's guidance shines for every believer."
      }
    ]
  },
  {
    "slug": "sibt-e-payambar-aaye-2025",
    "title": "Sibt-e-Payambar Aaye Hain",
    "urduTitle": "سبطِ پیغمبر ﵌ آئے ہیں",
    "year": "2025",
    "occasion": "Shaban",
    "styleNote": "Shaban · 2025 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/sibt-e-payambar-aaye-2025.svg",
    "about": "A joyful 2025 manqabat for Shaban, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "سبطِ پیغمبر ﵌ آئے ہیں، جنت کے سردار آئے ہیں",
    "refrainRoman": "Sibt-e-Payambar aaye hain, jannat ke sardaar aaye hain",
    "refrainEnglish": "The grandson of the Prophet has arrived, master of the youth of Paradise.",
    "stanzas": [
      {
        "urdu": "تین شعبان کو چاند اترا، گود میں فاطمہ زہرا ﵍ کی\nسردارِ جوانانِ جنت آئے، رونق بڑھی مدینے کی",
        "roman": "Teen Shaban ko chaand utra, god mein Fatima Zahra ki\nSardaar-e-jawaanaan-e-jannat aaye, raunaq barhi Madine ki",
        "english": "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra, bringing joy to Medina."
      },
      {
        "urdu": "چار شعبان کو قمرِ ہاشم ﵇، غازی عباس ﵇ تشریف لائے\nوفا اور غیرت کے پرچم، اپنے ساتھ مدینے لائے",
        "roman": "Chaar Shaban ko Qamar-e-Hashim, Ghazi Abbas tashreef laaye\nWafa aur ghairat ke parcham, apne saath Madine laaye",
        "english": "On the fourth of Shaban arrived Hazrat Abbas, carrying the banners of loyalty and courage."
      }
    ]
  },
  {
    "slug": "mera-hussain-noor-2025",
    "title": "Mera Hussain · Noor-e-Haq",
    "urduTitle": "میرا حسین ﵇ · نورِ حق",
    "year": "2025",
    "occasion": "Imam Hussain",
    "styleNote": "Imam Hussain · 2025 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/mera-hussain-noor-2025.svg",
    "about": "A joyful 2025 manqabat for Imam Hussain, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "میرا حسین ﵇ ہے حق کا سورج، کبھی نہ ڈوبے گا اس کا نور",
    "refrainRoman": "Mera Hussain hai haq ka sooraj, kabhi na doobe ga us ka noor",
    "refrainEnglish": "My Hussain is the sun of truth — his light will never set.",
    "stanzas": [
      {
        "urdu": "کشتیِ نجات ہے نامِ حسین ﵇، اور چراغِ ہدایت ہے\nجو بھی تھامے دامنِ شبیر ﵇، اس کو ملتی راحت ہے",
        "roman": "Kashti-e-najaat hai naam-e-Hussain, aur chiraagh-e-hidaayat hai\nJo bhi thaame daaman-e-Shabbir, us ko milti raahat hai",
        "english": "The name of Hussain is the ark of salvation and the lamp of guidance; whoever follows his path finds peace."
      },
      {
        "urdu": "ظلم کے آگے سر نہ جھکایا، سچ کی خاطر سب کچھ وارا\nصدیاں بیتیں پھر بھی زندہ، نینوا کا وہ پیارا نعرہ",
        "roman": "Zulm ke aage sar na jhukaaya, sach ki khaatir sab kuch waara\nSadiyaan beetein phir bhi zinda, Nainava ka woh pyaara naara",
        "english": "He never bowed to cruelty and gave everything for truth; centuries later, the call of Nainava still lives."
      }
    ]
  },
  {
    "slug": "qamar-bani-hashim-2025",
    "title": "Qamar Bani Hashim · Ya Abbas",
    "urduTitle": "قمر بنی ہاشم ﵇ · یا عباس ﵇",
    "year": "2025",
    "occasion": "Hazrat Abbas",
    "styleNote": "Hazrat Abbas · 2025 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/qamar-bani-hashim-2025.svg",
    "about": "A joyful 2025 manqabat for Hazrat Abbas, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "قمرِ بنی ہاشم ﵇ آیا ہے، وفا کا پرچم لایا ہے",
    "refrainRoman": "Qamar-e-Bani Hashim aaya hai, wafa ka parcham laaya hai",
    "refrainEnglish": "The Moon of Bani Hashim has arrived, carrying the banner of loyalty.",
    "stanzas": [
      {
        "urdu": "علی ﵇ کا شیرِ جری ہے وہ، اور ام البنین ﵍ کا پیارا ہے\nفرات آج بھی دیتا گواہی، وفا کا روشن ستارہ ہے",
        "roman": "Ali ka sher-e-jari hai woh, aur Umm-ul-Baneen ka pyaara hai\nFuraat aaj bhi deta gawaahi, wafa ka roshan sitaara hai",
        "english": "He is the brave lion of Ali and the beloved son of Umm-ul-Banin; the Euphrates still witnesses his loyalty."
      },
      {
        "urdu": "کبھی بھائی کو آقا کہے، ادب ایسا کہ دنیا حیران\nعلم اونچا رہے گا سدا، رہے گی غازی ﵇ کی پہچان",
        "roman": "Kabhi bhai ko aaqa kahe, adab aisa ke duniya hairaan\nAlam ooncha rahe ga sadaa, rahe gi Ghazi ki pehchaan",
        "english": "He always called his brother 'my master' with deep respect; his banner will stay raised forever."
      }
    ]
  },
  {
    "slug": "zamin-e-aahu-mashhad-2025",
    "title": "Zamin-e-Aahu · Mashhad",
    "urduTitle": "ضامنِ آہو ﵇ · مشہد",
    "year": "2025",
    "occasion": "Imam Raza",
    "styleNote": "Imam Raza · 2025 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/zamin-e-aahu-mashhad-2025.svg",
    "about": "A joyful 2025 manqabat for Imam Raza, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "ضامنِ آہو تمہارا نام، غریبوں کے تم ہو سہارے",
    "refrainRoman": "Zaamin-e-Aahu tumhaara naam, ghareebon ke tum ho sahaare",
    "refrainEnglish": "Protector of the deer is your name, and you are the support of the humble.",
    "stanzas": [
      {
        "urdu": "سنہری گنبدِ مشہد پہ جب، صبح کی پہلی کرن پڑے\nکبوتروں کے پروں کی گونج، سلامِ شوقِ دل بھرے",
        "roman": "Sunehri gumbad-e-Mashhad pe jab, subh ki pehli kiran pare\nKabootaron ke paron ki goonj, salaam-e-shauq-e-dil bhare",
        "english": "When morning sunlight touches the golden dome of Mashhad, the flutter of doves fills the courtyard with peace."
      },
      {
        "urdu": "ضامنِ آہو تمہارا نام، غریبوں کے تم ہو سہارے\nکشمیر و ہند و عراق سے، آتے ہیں زائر تمہارے دوارے",
        "roman": "Zaamin-e-Aahu tumhaara naam, ghareebon ke tum ho sahaare\nKashmir-o-Hind-o-Iraq se, aate hain zaair tumhaare dwaare",
        "english": "Protector of the deer is your name; pilgrims from Kashmir, India, and Iraq travel to your door."
      }
    ]
  },
  {
    "slug": "mehdi-ka-zuhoor-2025",
    "title": "Mehdi Ka Zuhoor · Dua",
    "urduTitle": "مہدی ﵇ کا ظہور · دعا",
    "year": "2025",
    "occasion": "Imam Mehdi",
    "styleNote": "Imam Mehdi · 2025 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/mehdi-ka-zuhoor-2025.svg",
    "about": "A joyful 2025 manqabat for Imam Mehdi, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "عدل و انصاف کی صبحِ نو، مولا مہدی ﵇ لے آئیں گے",
    "refrainRoman": "Adl-o-insaaf ki subh-e-nau, Maula Mehdi le aayein ge",
    "refrainEnglish": "A new morning of justice and peace will arrive with Imam Mehdi.",
    "stanzas": [
      {
        "urdu": "دلوں میں شمعِ امید جلے، ہر آنکھ کو ہے تیرا انتظار\nعدل اور امن کی خوشبو سے، مہک اٹھے گا یہ سارا دیار",
        "roman": "Dilon mein shama-e-ummeed jale, har aankh ko hai tera intizaar\nAdl aur amn ki khushboo se, mehak uthe ga yeh saara diyaar",
        "english": "Lamps of hope burn in every heart waiting for the day when peace and justice fill the earth."
      },
      {
        "urdu": "پندرہ شعبان کی پیاری رات، ہر لب پہ ہے یہی صدا\nسلام تجھ پہ امامِ زماں ﵇، تجھ سے روشن ہے راہِ خدا",
        "roman": "Pandrah Shaban ki pyaari raat, har lab pe hai yahi sadaa\nSalaam tujh pe Imam-e-Zamaan, tujh se roshan hai raah-e-Khuda",
        "english": "On the blessed night of 15 Shaban, every voice sends greetings of peace to Imam-e-Zamana."
      }
    ]
  },
  {
    "slug": "khatoon-e-jannat-2025",
    "title": "Khatoon-e-Jannat · Ya Zahra",
    "urduTitle": "خاتونِ جنت ﵍ · یا زہرا ﵍",
    "year": "2025",
    "occasion": "Bibi Fatima",
    "styleNote": "Bibi Fatima · 2025 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/khatoon-e-jannat-2025.svg",
    "about": "A joyful 2025 manqabat for Bibi Fatima, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "بیس جمادی الثانی کو، دنیا میں رحمت اتر آئی",
    "refrainRoman": "Bees Jamadi-us-Saani ko, duniya mein rehmat utar aayi",
    "refrainEnglish": "On 20 Jamadi-ul-Thani, mercy descended into the world with Lady Fatima.",
    "stanzas": [
      {
        "urdu": "نبی ﵌ کے باغ کی پیاری کلی، علی ﵇ کے گھر کا روشن نور\nتمہاری سیرتِ پاک سے ہے، ہر اک مومن کا دل مسرور",
        "roman": "Nabi ke baagh ki pyaari kali, Ali ke ghar ka roshan noor\nTumhaari seerat-e-paak se hai, har ik momin ka dil masroor",
        "english": "Beloved flower of the Prophet's home and light of Ali's house; your pure life brings joy to every believer."
      },
      {
        "urdu": "تمہارے صبر اور دعاؤں سے، سدا آباد ہے دینِ حق\nخاتونِ جنت ﵍ نام تیرا، رہے گا زندہ تا ابد",
        "roman": "Tumhaare sabr aur duaon se, sadaa aabaad hai deen-e-haq\nKhatoon-e-Jannat naam tera, rahe ga zinda ta abad",
        "english": "Through your patience and prayers, the path of truth stays alive; your noble name will shine forever."
      }
    ]
  },
  {
    "slug": "shan-e-imam-sajjad-2025",
    "title": "Shan-e-Imam Zain-ul-Abideen",
    "urduTitle": "شانِ امام زین العابدین ﵇",
    "year": "2025",
    "occasion": "Shaban",
    "styleNote": "Shaban · 2025 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/shan-e-imam-sajjad-2025.svg",
    "about": "A joyful 2025 manqabat for Shaban, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "پانچ شعبان کو زینِ عابدین ﵇، سجدوں کے سلطان ملے",
    "refrainRoman": "Paanch Shaban ko Zain-e-Abideen, sajdon ke sultaan mile",
    "refrainEnglish": "On the fifth of Shaban came Imam Zain-ul-Abideen, master of devotion.",
    "stanzas": [
      {
        "urdu": "تین شعبان کو چاند اترا، گود میں فاطمہ زہرا ﵍ کی\nسردارِ جوانانِ جنت آئے، رونق بڑھی مدینے کی",
        "roman": "Teen Shaban ko chaand utra, god mein Fatima Zahra ki\nSardaar-e-jawaanaan-e-jannat aaye, raunaq barhi Madine ki",
        "english": "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra, bringing joy to Medina."
      },
      {
        "urdu": "چار شعبان کو قمرِ ہاشم ﵇، غازی عباس ﵇ تشریف لائے\nوفا اور غیرت کے پرچم، اپنے ساتھ مدینے لائے",
        "roman": "Chaar Shaban ko Qamar-e-Hashim, Ghazi Abbas tashreef laaye\nWafa aur ghairat ke parcham, apne saath Madine laaye",
        "english": "On the fourth of Shaban arrived Hazrat Abbas, carrying the banners of loyalty and courage."
      }
    ]
  },
  {
    "slug": "ali-maula-banaye-ja-rahe-2024",
    "title": "Ali Maula · Khum Ka Nazara",
    "urduTitle": "علی ﵇ مولا · خم کا نظارہ",
    "year": "2024",
    "occasion": "Eid-e-Ghadeer",
    "styleNote": "Eid-e-Ghadeer · 2024 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/ali-maula-banaye-ja-rahe-2024.svg",
    "about": "A joyful 2024 manqabat for Eid-e-Ghadeer, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "میدانِ غدیرِ خم میں دیکھو، تاجِ ولایت سجتا ہے",
    "refrainRoman": "Maidaan-e-Ghadeer-e-Khum mein dekho, taaj-e-wilaayat sajta hai",
    "refrainEnglish": "Look at the plain of Ghadeer-e-Khum where the crown of guidance shines.",
    "stanzas": [
      {
        "urdu": "دھوپ تپی تھی ریت کے اوپر، حاجی سارے ٹھہر گئے\nمنبرِ پالان پر آ کر، خیرالورا ﵌ نے ہاتھ اٹھائے",
        "roman": "Dhoop tapi thi rait ke oopar, haaji saare thehar gaye\nMimbar-e-paalaan par aa kar, Khair-ul-Wara ne haath uthaye",
        "english": "Under the warm sun all the pilgrims paused as the Prophet lifted Ali's hand on the raised pulpit."
      },
      {
        "urdu": "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی\nحکمِ خدا سے ہر مومن پر، مولا علی ﵇ کی رہبری ہوئی",
        "roman": "Aaj mukammal deen hua hai, Rab ki naimat poori hui\nHukm-e-Khuda se har momin par, Maula Ali ki rehbari hui",
        "english": "Today the faith is complete and God's blessing is fulfilled; Imam Ali's guidance shines for every believer."
      }
    ]
  },
  {
    "slug": "ghadeer-e-khum-nazaray-2024",
    "title": "Ghadeer-e-Khum Ke Nazaray",
    "urduTitle": "غدیرِ خم کے نظارے",
    "year": "2024",
    "occasion": "Eid-e-Ghadeer",
    "styleNote": "Eid-e-Ghadeer · 2024 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/ghadeer-e-khum-nazaray-2024.svg",
    "about": "A joyful 2024 manqabat for Eid-e-Ghadeer, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "دیکھو غدیرِ خم کے نظارے، سب نے کہا مولا علی ﵇",
    "refrainRoman": "Dekho Ghadeer-e-Khum ke nazaare, sab ne kaha Maula Ali",
    "refrainEnglish": "Behold the sights of Ghadeer-e-Khum as everyone hailed Maula Ali.",
    "stanzas": [
      {
        "urdu": "دھوپ تپی تھی ریت کے اوپر، حاجی سارے ٹھہر گئے\nمنبرِ پالان پر آ کر، خیرالورا ﵌ نے ہاتھ اٹھائے",
        "roman": "Dhoop tapi thi rait ke oopar, haaji saare thehar gaye\nMimbar-e-paalaan par aa kar, Khair-ul-Wara ne haath uthaye",
        "english": "Under the warm sun all the pilgrims paused as the Prophet lifted Ali's hand on the raised pulpit."
      },
      {
        "urdu": "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی\nحکمِ خدا سے ہر مومن پر، مولا علی ﵇ کی رہبری ہوئی",
        "roman": "Aaj mukammal deen hua hai, Rab ki naimat poori hui\nHukm-e-Khuda se har momin par, Maula Ali ki rehbari hui",
        "english": "Today the faith is complete and God's blessing is fulfilled; Imam Ali's guidance shines for every believer."
      }
    ]
  },
  {
    "slug": "terah-rajab-khushi-2024",
    "title": "Terah Rajab Ki Khushi",
    "urduTitle": "تیرہ رجب کی خوشی",
    "year": "2024",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2024 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/terah-rajab-khushi-2024.svg",
    "about": "A joyful 2024 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "تیرہ رجب کا دن ہے پیارا، گھرِ خدا میں علی ﵇ پکارا",
    "refrainRoman": "Terah Rajab ka din hai pyaara, ghar-e-Khuda mein Ali pukaara",
    "refrainEnglish": "Beloved is the day of 13 Rajab, when Ali was born in the House of God.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "marhaba-shaban-2024",
    "title": "Marhaba Shaban · Karbala Ka Noor",
    "urduTitle": "مرحبا شعبان · کربلا کا نور",
    "year": "2024",
    "occasion": "Shaban",
    "styleNote": "Shaban · 2024 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/marhaba-shaban-2024.svg",
    "about": "A joyful 2024 manqabat for Shaban, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "شعبان کی راتیں روشن ہیں، مدینے میں جشنِ نور ہے",
    "refrainRoman": "Shaban ki raatein roshan hain, Madine mein jashn-e-noor hai",
    "refrainEnglish": "The nights of Shaban glow brightly with celebration in Medina.",
    "stanzas": [
      {
        "urdu": "تین شعبان کو چاند اترا، گود میں فاطمہ زہرا ﵍ کی\nسردارِ جوانانِ جنت آئے، رونق بڑھی مدینے کی",
        "roman": "Teen Shaban ko chaand utra, god mein Fatima Zahra ki\nSardaar-e-jawaanaan-e-jannat aaye, raunaq barhi Madine ki",
        "english": "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra, bringing joy to Medina."
      },
      {
        "urdu": "چار شعبان کو قمرِ ہاشم ﵇، غازی عباس ﵇ تشریف لائے\nوفا اور غیرت کے پرچم، اپنے ساتھ مدینے لائے",
        "roman": "Chaar Shaban ko Qamar-e-Hashim, Ghazi Abbas tashreef laaye\nWafa aur ghairat ke parcham, apne saath Madine laaye",
        "english": "On the fourth of Shaban arrived Hazrat Abbas, carrying the banners of loyalty and courage."
      }
    ]
  },
  {
    "slug": "salam-bar-hussain-2024",
    "title": "Salam Bar Hussain · Nainava",
    "urduTitle": "سلام بر حسین ﵇ · نینوا",
    "year": "2024",
    "occasion": "Imam Hussain",
    "styleNote": "Imam Hussain · 2024 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/salam-bar-hussain-2024.svg",
    "about": "A joyful 2024 manqabat for Imam Hussain, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "کشتیِ نجات ہے نامِ حسین ﵇، اور چراغِ ہدایت ہے",
    "refrainRoman": "Kashti-e-najaat hai naam-e-Hussain, aur chiraagh-e-hidaayat hai",
    "refrainEnglish": "The name of Hussain is the ark of salvation and the lamp of guidance.",
    "stanzas": [
      {
        "urdu": "کشتیِ نجات ہے نامِ حسین ﵇، اور چراغِ ہدایت ہے\nجو بھی تھامے دامنِ شبیر ﵇، اس کو ملتی راحت ہے",
        "roman": "Kashti-e-najaat hai naam-e-Hussain, aur chiraagh-e-hidaayat hai\nJo bhi thaame daaman-e-Shabbir, us ko milti raahat hai",
        "english": "The name of Hussain is the ark of salvation and the lamp of guidance; whoever follows his path finds peace."
      },
      {
        "urdu": "ظلم کے آگے سر نہ جھکایا، سچ کی خاطر سب کچھ وارا\nصدیاں بیتیں پھر بھی زندہ، نینوا کا وہ پیارا نعرہ",
        "roman": "Zulm ke aage sar na jhukaaya, sach ki khaatir sab kuch waara\nSadiyaan beetein phir bhi zinda, Nainava ka woh pyaara naara",
        "english": "He never bowed to cruelty and gave everything for truth; centuries later, the call of Nainava still lives."
      }
    ]
  },
  {
    "slug": "abbas-mera-hawaala-2024",
    "title": "Abbas Mera Hawaala",
    "urduTitle": "عباس ﵇ میرا حوالہ",
    "year": "2024",
    "occasion": "Hazrat Abbas",
    "styleNote": "Hazrat Abbas · 2024 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/abbas-mera-hawaala-2024.svg",
    "about": "A joyful 2024 manqabat for Hazrat Abbas, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "باب الحوائج غازی عباس ﵇، مشکل کشا کا بیٹا ہے",
    "refrainRoman": "Baab-ul-Hawaaij Ghazi Abbas, mushkil kusha ka beta hai",
    "refrainEnglish": "Gate of Hope is Ghazi Abbas, the noble son of Imam Ali.",
    "stanzas": [
      {
        "urdu": "علی ﵇ کا شیرِ جری ہے وہ، اور ام البنین ﵍ کا پیارا ہے\nفرات آج بھی دیتا گواہی، وفا کا روشن ستارہ ہے",
        "roman": "Ali ka sher-e-jari hai woh, aur Umm-ul-Baneen ka pyaara hai\nFuraat aaj bhi deta gawaahi, wafa ka roshan sitaara hai",
        "english": "He is the brave lion of Ali and the beloved son of Umm-ul-Banin; the Euphrates still witnesses his loyalty."
      },
      {
        "urdu": "کبھی بھائی کو آقا کہے، ادب ایسا کہ دنیا حیران\nعلم اونچا رہے گا سدا، رہے گی غازی ﵇ کی پہچان",
        "roman": "Kabhi bhai ko aaqa kahe, adab aisa ke duniya hairaan\nAlam ooncha rahe ga sadaa, rahe gi Ghazi ki pehchaan",
        "english": "He always called his brother 'my master' with deep respect; his banner will stay raised forever."
      }
    ]
  },
  {
    "slug": "mashhad-ki-hawayein-2024",
    "title": "Mashhad Ki Hawayein",
    "urduTitle": "مشہد کی ہوائیں",
    "year": "2024",
    "occasion": "Imam Raza",
    "styleNote": "Imam Raza · 2024 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/mashhad-ki-hawayein-2024.svg",
    "about": "A joyful 2024 manqabat for Imam Raza, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "مشہد کی ٹھنڈی ہوائیں بولیں، یا امامِ رضا ﵇ سلام",
    "refrainRoman": "Mashhad ki thandi hawayein bolein, Ya Imam-e-Raza salaam",
    "refrainEnglish": "The cool breezes of Mashhad whisper peace upon Imam Raza.",
    "stanzas": [
      {
        "urdu": "سنہری گنبدِ مشہد پہ جب، صبح کی پہلی کرن پڑے\nکبوتروں کے پروں کی گونج، سلامِ شوقِ دل بھرے",
        "roman": "Sunehri gumbad-e-Mashhad pe jab, subh ki pehli kiran pare\nKabootaron ke paron ki goonj, salaam-e-shauq-e-dil bhare",
        "english": "When morning sunlight touches the golden dome of Mashhad, the flutter of doves fills the courtyard with peace."
      },
      {
        "urdu": "ضامنِ آہو تمہارا نام، غریبوں کے تم ہو سہارے\nکشمیر و ہند و عراق سے، آتے ہیں زائر تمہارے دوارے",
        "roman": "Zaamin-e-Aahu tumhaara naam, ghareebon ke tum ho sahaare\nKashmir-o-Hind-o-Iraq se, aate hain zaair tumhaare dwaare",
        "english": "Protector of the deer is your name; pilgrims from Kashmir, India, and Iraq travel to your door."
      }
    ]
  },
  {
    "slug": "imam-hasan-ka-dastarkhwan-2024",
    "title": "Imam Hasan Ka Dastarkhwan",
    "urduTitle": "امام حسن ﵇ کا دسترخوان",
    "year": "2024",
    "occasion": "Imam Hasan",
    "styleNote": "Imam Hasan · 2024 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/imam-hasan-ka-dastarkhwan-2024.svg",
    "about": "A joyful 2024 manqabat for Imam Hasan, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "مدینے کے غریبوں کا سہارا، کریمِ دو جہاں حسن ﵇",
    "refrainRoman": "Madine ke ghareebon ka sahaara, Karim-e-do-jahaan Hasan",
    "refrainEnglish": "Support of the poor in Medina, the generous Imam Hasan.",
    "stanzas": [
      {
        "urdu": "کرم کا دریا بہتا ہے، مدینے کی ان گلیوں میں\nحسن ﵇ کا نام سدا گونجے، وفا کی پیاری کلیوں میں",
        "roman": "Karam ka darya behta hai, Madine ki in galiyon mein\nHasan ka naam sadaa goonje, wafa ki pyaari kaliyon mein",
        "english": "A river of generosity flows through the lanes of Medina where the name of Imam Hasan is remembered with love."
      },
      {
        "urdu": "کبھی نہ کوئی سائل لوٹا، تمہارے در سے خالی ہاتھ\nامامِ صلح و امن حسن ﵇، تمہارا سایہ رہے سدا ساتھ",
        "roman": "Kabhi na koi saail lauta, tumhaare dar se khaali haath\nImam-e-sulh-o-amn Hasan, tumhaara saaya rahe sadaa saath",
        "english": "No one in need ever left your doorstep empty-handed; O Imam of peace, may your blessings stay with us."
      }
    ]
  },
  {
    "slug": "sahib-uz-zaman-2024",
    "title": "Sahib-uz-Zaman · Ya Mehdi",
    "urduTitle": "صاحب الزمان ﵇ · یا مہدی ﵇",
    "year": "2024",
    "occasion": "Imam Mehdi",
    "styleNote": "Imam Mehdi · 2024 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/sahib-uz-zaman-2024.svg",
    "about": "A joyful 2024 manqabat for Imam Mehdi, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "یا صاحب الزمان ﵇، دلوں کی دعا تم ہو",
    "refrainRoman": "Ya Sahib-uz-Zamaan, dilon ki dua tum ho",
    "refrainEnglish": "O Master of the Age, you are the quiet prayer of every heart.",
    "stanzas": [
      {
        "urdu": "دلوں میں شمعِ امید جلے، ہر آنکھ کو ہے تیرا انتظار\nعدل اور امن کی خوشبو سے، مہک اٹھے گا یہ سارا دیار",
        "roman": "Dilon mein shama-e-ummeed jale, har aankh ko hai tera intizaar\nAdl aur amn ki khushboo se, mehak uthe ga yeh saara diyaar",
        "english": "Lamps of hope burn in every heart waiting for the day when peace and justice fill the earth."
      },
      {
        "urdu": "پندرہ شعبان کی پیاری رات، ہر لب پہ ہے یہی صدا\nسلام تجھ پہ امامِ زماں ﵇، تجھ سے روشن ہے راہِ خدا",
        "roman": "Pandrah Shaban ki pyaari raat, har lab pe hai yahi sadaa\nSalaam tujh pe Imam-e-Zamaan, tujh se roshan hai raah-e-Khuda",
        "english": "On the blessed night of 15 Shaban, every voice sends greetings of peace to Imam-e-Zamana."
      }
    ]
  },
  {
    "slug": "zahra-ki-dua-2024",
    "title": "Zahra Ki Dua",
    "urduTitle": "زہرا ﵍ کی دعا",
    "year": "2024",
    "occasion": "Bibi Fatima",
    "styleNote": "Bibi Fatima · 2024 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/zahra-ki-dua-2024.svg",
    "about": "A joyful 2024 manqabat for Bibi Fatima, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "تسبیحِ فاطمہ ﵍ میں چھپا ہے، دل کا سکون اور نور",
    "refrainRoman": "Tasbeeh-e-Fatima mein chhupa hai, dil ka sukoon aur noor",
    "refrainEnglish": "Within the Tasbeeh of Fatima lies peace and light for the heart.",
    "stanzas": [
      {
        "urdu": "نبی ﵌ کے باغ کی پیاری کلی، علی ﵇ کے گھر کا روشن نور\nتمہاری سیرتِ پاک سے ہے، ہر اک مومن کا دل مسرور",
        "roman": "Nabi ke baagh ki pyaari kali, Ali ke ghar ka roshan noor\nTumhaari seerat-e-paak se hai, har ik momin ka dil masroor",
        "english": "Beloved flower of the Prophet's home and light of Ali's house; your pure life brings joy to every believer."
      },
      {
        "urdu": "تمہارے صبر اور دعاؤں سے، سدا آباد ہے دینِ حق\nخاتونِ جنت ﵍ نام تیرا، رہے گا زندہ تا ابد",
        "roman": "Tumhaare sabr aur duaon se, sadaa aabaad hai deen-e-haq\nKhatoon-e-Jannat naam tera, rahe ga zinda ta abad",
        "english": "Through your patience and prayers, the path of truth stays alive; your noble name will shine forever."
      }
    ]
  },
  {
    "slug": "ali-akbar-jawan-2024",
    "title": "Shan-e-Ali Akbar · 11 Shaban",
    "urduTitle": "شانِ علی اکبر ﵇ · گیارہ شعبان",
    "year": "2024",
    "occasion": "Shaban",
    "styleNote": "Shaban · 2024 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/ali-akbar-jawan-2024.svg",
    "about": "A joyful 2024 manqabat for Shaban, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "گیارہ شعبان کو چمکا تارا، ہم شکلِ پیغمبر ﵌ آیا",
    "refrainRoman": "Gyaarah Shaban ko chamka taara, hum-shakl-e-Payambar aaya",
    "refrainEnglish": "On 11 Shaban shone a star who closely resembled the Prophet.",
    "stanzas": [
      {
        "urdu": "تین شعبان کو چاند اترا، گود میں فاطمہ زہرا ﵍ کی\nسردارِ جوانانِ جنت آئے، رونق بڑھی مدینے کی",
        "roman": "Teen Shaban ko chaand utra, god mein Fatima Zahra ki\nSardaar-e-jawaanaan-e-jannat aaye, raunaq barhi Madine ki",
        "english": "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra, bringing joy to Medina."
      },
      {
        "urdu": "چار شعبان کو قمرِ ہاشم ﵇، غازی عباس ﵇ تشریف لائے\nوفا اور غیرت کے پرچم، اپنے ساتھ مدینے لائے",
        "roman": "Chaar Shaban ko Qamar-e-Hashim, Ghazi Abbas tashreef laaye\nWafa aur ghairat ke parcham, apne saath Madine laaye",
        "english": "On the fourth of Shaban arrived Hazrat Abbas, carrying the banners of loyalty and courage."
      }
    ]
  },
  {
    "slug": "sultan-e-khurasan-2023",
    "title": "Sultan-e-Khurasan · Ya Imam Raza",
    "urduTitle": "سلطانِ خراسان، یا امام رضا ﵇",
    "year": "2023",
    "occasion": "Imam Raza",
    "styleNote": "Imam Raza · 2023 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/sultan-e-khurasan-2023.svg",
    "about": "A joyful 2023 manqabat for Imam Raza, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "سنہری گنبدِ مشہد پہ جب، صبح کی پہلی کرن پڑے",
    "refrainRoman": "Sunehri gumbad-e-Mashhad pe jab, subh ki pehli kiran pare",
    "refrainEnglish": "When the first morning sunbeam touches the golden dome of Mashhad.",
    "stanzas": [
      {
        "urdu": "سنہری گنبدِ مشہد پہ جب، صبح کی پہلی کرن پڑے\nکبوتروں کے پروں کی گونج، سلامِ شوقِ دل بھرے",
        "roman": "Sunehri gumbad-e-Mashhad pe jab, subh ki pehli kiran pare\nKabootaron ke paron ki goonj, salaam-e-shauq-e-dil bhare",
        "english": "When morning sunlight touches the golden dome of Mashhad, the flutter of doves fills the courtyard with peace."
      },
      {
        "urdu": "ضامنِ آہو تمہارا نام، غریبوں کے تم ہو سہارے\nکشمیر و ہند و عراق سے، آتے ہیں زائر تمہارے دوارے",
        "roman": "Zaamin-e-Aahu tumhaara naam, ghareebon ke tum ho sahaare\nKashmir-o-Hind-o-Iraq se, aate hain zaair tumhaare dwaare",
        "english": "Protector of the deer is your name; pilgrims from Kashmir, India, and Iraq travel to your door."
      }
    ]
  },
  {
    "slug": "ya-ali-mushkil-kusha-2023",
    "title": "Ya Ali Mushkil Kusha",
    "urduTitle": "یا علی ﵇ مشکل کشا",
    "year": "2023",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2023 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/ya-ali-mushkil-kusha-2023.svg",
    "about": "A joyful 2023 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "مشکل کشا ہے نامِ علی ﵇، ہر غم کی دوا ہے نامِ علی ﵇",
    "refrainRoman": "Mushkil kusha hai naam-e-Ali, har gham ki dawa hai naam-e-Ali",
    "refrainEnglish": "Remover of hardships is the name of Ali, comfort in every sorrow.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "khaibar-shikan-ali-2023",
    "title": "Khaibar Shikan · Ya Ali",
    "urduTitle": "خیبر شکن، یا علی ﵇",
    "year": "2023",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2023 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/khaibar-shikan-ali-2023.svg",
    "about": "A joyful 2023 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "خیبر کا در اکھاڑا جس نے، وہ شیرِ خدا علی ﵇ ہے",
    "refrainRoman": "Khaibar ka dar ukhaada jis ne, woh Sher-e-Khuda Ali hai",
    "refrainEnglish": "The one who lifted the gate of Khaibar is Ali, the Lion of God.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "ghadeer-ka-paigham-2023",
    "title": "Ghadeer Ka Paigham",
    "urduTitle": "غدیر کا پیغام",
    "year": "2023",
    "occasion": "Eid-e-Ghadeer",
    "styleNote": "Eid-e-Ghadeer · 2023 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/ghadeer-ka-paigham-2023.svg",
    "about": "A joyful 2023 manqabat for Eid-e-Ghadeer, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "غدیر کا پیغام زندہ ہے، حق کا نظام زندہ ہے",
    "refrainRoman": "Ghadeer ka paighaam zinda hai, haq ka nizaam zinda hai",
    "refrainEnglish": "The message of Ghadeer lives on, and the path of truth endures.",
    "stanzas": [
      {
        "urdu": "دھوپ تپی تھی ریت کے اوپر، حاجی سارے ٹھہر گئے\nمنبرِ پالان پر آ کر، خیرالورا ﵌ نے ہاتھ اٹھائے",
        "roman": "Dhoop tapi thi rait ke oopar, haaji saare thehar gaye\nMimbar-e-paalaan par aa kar, Khair-ul-Wara ne haath uthaye",
        "english": "Under the warm sun all the pilgrims paused as the Prophet lifted Ali's hand on the raised pulpit."
      },
      {
        "urdu": "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی\nحکمِ خدا سے ہر مومن پر، مولا علی ﵇ کی رہبری ہوئی",
        "roman": "Aaj mukammal deen hua hai, Rab ki naimat poori hui\nHukm-e-Khuda se har momin par, Maula Ali ki rehbari hui",
        "english": "Today the faith is complete and God's blessing is fulfilled; Imam Ali's guidance shines for every believer."
      }
    ]
  },
  {
    "slug": "karbala-ka-badshah-2023",
    "title": "Karbala Ka Badshah · Hussain",
    "urduTitle": "کربلا کا بادشاہ · حسین ﵇",
    "year": "2023",
    "occasion": "Imam Hussain",
    "styleNote": "Imam Hussain · 2023 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/karbala-ka-badshah-2023.svg",
    "about": "A joyful 2023 manqabat for Imam Hussain, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "دلوں کا بادشاہ ہے حسین ﵇، وفا کا راہنما ہے حسین ﵇",
    "refrainRoman": "Dilon ka baadshah hai Hussain, wafa ka rahnuma hai Hussain",
    "refrainEnglish": "King of hearts is Hussain, the guide of true loyalty.",
    "stanzas": [
      {
        "urdu": "کشتیِ نجات ہے نامِ حسین ﵇، اور چراغِ ہدایت ہے\nجو بھی تھامے دامنِ شبیر ﵇، اس کو ملتی راحت ہے",
        "roman": "Kashti-e-najaat hai naam-e-Hussain, aur chiraagh-e-hidaayat hai\nJo bhi thaame daaman-e-Shabbir, us ko milti raahat hai",
        "english": "The name of Hussain is the ark of salvation and the lamp of guidance; whoever follows his path finds peace."
      },
      {
        "urdu": "ظلم کے آگے سر نہ جھکایا، سچ کی خاطر سب کچھ وارا\nصدیاں بیتیں پھر بھی زندہ، نینوا کا وہ پیارا نعرہ",
        "roman": "Zulm ke aage sar na jhukaaya, sach ki khaatir sab kuch waara\nSadiyaan beetein phir bhi zinda, Nainava ka woh pyaara naara",
        "english": "He never bowed to cruelty and gave everything for truth; centuries later, the call of Nainava still lives."
      }
    ]
  },
  {
    "slug": "alamdar-e-hussain-2023",
    "title": "Alamdar-e-Hussain · Abbas",
    "urduTitle": "علمدارِ حسین ﵇ · عباس ﵇",
    "year": "2023",
    "occasion": "Hazrat Abbas",
    "styleNote": "Hazrat Abbas · 2023 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/alamdar-e-hussain-2023.svg",
    "about": "A joyful 2023 manqabat for Hazrat Abbas, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "علم اونچا رہے گا سدا، رہے گی غازی ﵇ کی پہچان",
    "refrainRoman": "Alam ooncha rahe ga sadaa, rahe gi Ghazi ki pehchaan",
    "refrainEnglish": "The banner will stay raised forever in honor of Ghazi Abbas.",
    "stanzas": [
      {
        "urdu": "علی ﵇ کا شیرِ جری ہے وہ، اور ام البنین ﵍ کا پیارا ہے\nفرات آج بھی دیتا گواہی، وفا کا روشن ستارہ ہے",
        "roman": "Ali ka sher-e-jari hai woh, aur Umm-ul-Baneen ka pyaara hai\nFuraat aaj bhi deta gawaahi, wafa ka roshan sitaara hai",
        "english": "He is the brave lion of Ali and the beloved son of Umm-ul-Banin; the Euphrates still witnesses his loyalty."
      },
      {
        "urdu": "کبھی بھائی کو آقا کہے، ادب ایسا کہ دنیا حیران\nعلم اونچا رہے گا سدا، رہے گی غازی ﵇ کی پہچان",
        "roman": "Kabhi bhai ko aaqa kahe, adab aisa ke duniya hairaan\nAlam ooncha rahe ga sadaa, rahe gi Ghazi ki pehchaan",
        "english": "He always called his brother 'my master' with deep respect; his banner will stay raised forever."
      }
    ]
  },
  {
    "slug": "bahar-e-shaban-2023",
    "title": "Bahar-e-Shaban",
    "urduTitle": "بہارِ شعبان",
    "year": "2023",
    "occasion": "Shaban",
    "styleNote": "Shaban · 2023 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/bahar-e-shaban-2023.svg",
    "about": "A joyful 2023 manqabat for Shaban, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "بہارِ شعبان آئی ہے، خوشیاں اپنے ساتھ لائی ہے",
    "refrainRoman": "Bahaar-e-Shaban aayi hai, khushiyaan apne saath laayi hai",
    "refrainEnglish": "The spring of Shaban has arrived, bringing joy to every home.",
    "stanzas": [
      {
        "urdu": "تین شعبان کو چاند اترا، گود میں فاطمہ زہرا ﵍ کی\nسردارِ جوانانِ جنت آئے، رونق بڑھی مدینے کی",
        "roman": "Teen Shaban ko chaand utra, god mein Fatima Zahra ki\nSardaar-e-jawaanaan-e-jannat aaye, raunaq barhi Madine ki",
        "english": "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra, bringing joy to Medina."
      },
      {
        "urdu": "چار شعبان کو قمرِ ہاشم ﵇، غازی عباس ﵇ تشریف لائے\nوفا اور غیرت کے پرچم، اپنے ساتھ مدینے لائے",
        "roman": "Chaar Shaban ko Qamar-e-Hashim, Ghazi Abbas tashreef laaye\nWafa aur ghairat ke parcham, apne saath Madine laaye",
        "english": "On the fourth of Shaban arrived Hazrat Abbas, carrying the banners of loyalty and courage."
      }
    ]
  },
  {
    "slug": "imam-e-zamana-noor-2023",
    "title": "Imam-e-Zamana · Roshni",
    "urduTitle": "امامِ زمانہ ﵇ · روشنی",
    "year": "2023",
    "occasion": "Imam Mehdi",
    "styleNote": "Imam Mehdi · 2023 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/imam-e-zamana-noor-2023.svg",
    "about": "A joyful 2023 manqabat for Imam Mehdi, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "انتظارِ مولا ﵇ میں دل روشن ہیں، صبحِ ظہور قریب ہے",
    "refrainRoman": "Intizaar-e-Maula mein dil roshan hain, subh-e-zuhoor qareeb hai",
    "refrainEnglish": "Hearts stay bright in hopeful waiting for the morning of justice.",
    "stanzas": [
      {
        "urdu": "دلوں میں شمعِ امید جلے، ہر آنکھ کو ہے تیرا انتظار\nعدل اور امن کی خوشبو سے، مہک اٹھے گا یہ سارا دیار",
        "roman": "Dilon mein shama-e-ummeed jale, har aankh ko hai tera intizaar\nAdl aur amn ki khushboo se, mehak uthe ga yeh saara diyaar",
        "english": "Lamps of hope burn in every heart waiting for the day when peace and justice fill the earth."
      },
      {
        "urdu": "پندرہ شعبان کی پیاری رات، ہر لب پہ ہے یہی صدا\nسلام تجھ پہ امامِ زماں ﵇، تجھ سے روشن ہے راہِ خدا",
        "roman": "Pandrah Shaban ki pyaari raat, har lab pe hai yahi sadaa\nSalaam tujh pe Imam-e-Zamaan, tujh se roshan hai raah-e-Khuda",
        "english": "On the blessed night of 15 Shaban, every voice sends greetings of peace to Imam-e-Zamana."
      }
    ]
  },
  {
    "slug": "syeda-fatima-salam-2023",
    "title": "Syeda Fatima Salam",
    "urduTitle": "سیدہ فاطمہ ﵍ سلام",
    "year": "2023",
    "occasion": "Bibi Fatima",
    "styleNote": "Bibi Fatima · 2023 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/syeda-fatima-salam-2023.svg",
    "about": "A joyful 2023 manqabat for Bibi Fatima, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "سیدہ فاطمہ زہرا ﵍، تم پہ درود و سلام",
    "refrainRoman": "Syeda Fatima Zahra, tum pe durood-o-salaam",
    "refrainEnglish": "Lady Fatima Zahra, peace and blessings be upon you.",
    "stanzas": [
      {
        "urdu": "نبی ﵌ کے باغ کی پیاری کلی، علی ﵇ کے گھر کا روشن نور\nتمہاری سیرتِ پاک سے ہے، ہر اک مومن کا دل مسرور",
        "roman": "Nabi ke baagh ki pyaari kali, Ali ke ghar ka roshan noor\nTumhaari seerat-e-paak se hai, har ik momin ka dil masroor",
        "english": "Beloved flower of the Prophet's home and light of Ali's house; your pure life brings joy to every believer."
      },
      {
        "urdu": "تمہارے صبر اور دعاؤں سے، سدا آباد ہے دینِ حق\nخاتونِ جنت ﵍ نام تیرا، رہے گا زندہ تا ابد",
        "roman": "Tumhaare sabr aur duaon se, sadaa aabaad hai deen-e-haq\nKhatoon-e-Jannat naam tera, rahe ga zinda ta abad",
        "english": "Through your patience and prayers, the path of truth stays alive; your noble name will shine forever."
      }
    ]
  },
  {
    "slug": "sabz-gumbad-hasan-2023",
    "title": "Jannat-ul-Baqi · Ya Hasan",
    "urduTitle": "جنت البقیع · یا حسن ﵇",
    "year": "2023",
    "occasion": "Imam Hasan",
    "styleNote": "Imam Hasan · 2023 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/sabz-gumbad-hasan-2023.svg",
    "about": "A joyful 2023 manqabat for Imam Hasan, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "جنت البقیع کے چاند حسن ﵇، صلح و امن کے سلطان",
    "refrainRoman": "Jannat-ul-Baqi ke chaand Hasan, sulh-o-amn ke sultaan",
    "refrainEnglish": "Moon of Jannat-ul-Baqi, Imam Hasan, master of peace and wisdom.",
    "stanzas": [
      {
        "urdu": "کرم کا دریا بہتا ہے، مدینے کی ان گلیوں میں\nحسن ﵇ کا نام سدا گونجے، وفا کی پیاری کلیوں میں",
        "roman": "Karam ka darya behta hai, Madine ki in galiyon mein\nHasan ka naam sadaa goonje, wafa ki pyaari kaliyon mein",
        "english": "A river of generosity flows through the lanes of Medina where the name of Imam Hasan is remembered with love."
      },
      {
        "urdu": "کبھی نہ کوئی سائل لوٹا، تمہارے در سے خالی ہاتھ\nامامِ صلح و امن حسن ﵇، تمہارا سایہ رہے سدا ساتھ",
        "roman": "Kabhi na koi saail lauta, tumhaare dar se khaali haath\nImam-e-sulh-o-amn Hasan, tumhaara saaya rahe sadaa saath",
        "english": "No one in need ever left your doorstep empty-handed; O Imam of peace, may your blessings stay with us."
      }
    ]
  },
  {
    "slug": "imam-baqir-ilm-2023",
    "title": "Baqir-ul-Uloom · 1 Rajab",
    "urduTitle": "باقر العلوم ﵇ · یکم رجب",
    "year": "2023",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2023 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/imam-baqir-ilm-2023.svg",
    "about": "A joyful 2023 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "یکم رجب کو علم کا سورج، امام باقر ﵇ چمک اٹھے",
    "refrainRoman": "Yakum Rajab ko ilm ka sooraj, Imam Baqir chamak uthe",
    "refrainEnglish": "On the first of Rajab shone Imam Muhammad al-Baqir, beacon of knowledge.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "ghazi-abbas-alamdar-2022",
    "title": "Ghazi Abbas · Wafa Ka Alamdar",
    "urduTitle": "غازی عباس ﵇ · وفا کا علمدار",
    "year": "2022",
    "occasion": "Hazrat Abbas",
    "styleNote": "Hazrat Abbas · 2022 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/ghazi-abbas-alamdar-2022.svg",
    "about": "A joyful 2022 manqabat for Hazrat Abbas, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "علی ﵇ کا شیرِ جری ہے وہ، اور ام البنین ﵍ کا پیارا ہے",
    "refrainRoman": "Ali ka sher-e-jari hai woh, aur Umm-ul-Baneen ka pyaara hai",
    "refrainEnglish": "He is the brave lion of Ali and the beloved son of Umm-ul-Banin.",
    "stanzas": [
      {
        "urdu": "علی ﵇ کا شیرِ جری ہے وہ، اور ام البنین ﵍ کا پیارا ہے\nفرات آج بھی دیتا گواہی، وفا کا روشن ستارہ ہے",
        "roman": "Ali ka sher-e-jari hai woh, aur Umm-ul-Baneen ka pyaara hai\nFuraat aaj bhi deta gawaahi, wafa ka roshan sitaara hai",
        "english": "He is the brave lion of Ali and the beloved son of Umm-ul-Banin; the Euphrates still witnesses his loyalty."
      },
      {
        "urdu": "کبھی بھائی کو آقا کہے، ادب ایسا کہ دنیا حیران\nعلم اونچا رہے گا سدا، رہے گی غازی ﵇ کی پہچان",
        "roman": "Kabhi bhai ko aaqa kahe, adab aisa ke duniya hairaan\nAlam ooncha rahe ga sadaa, rahe gi Ghazi ki pehchaan",
        "english": "He always called his brother 'my master' with deep respect; his banner will stay raised forever."
      }
    ]
  },
  {
    "slug": "maula-ali-ka-dar-2022",
    "title": "Maula Ali Ka Dar",
    "urduTitle": "مولا علی ﵇ کا در",
    "year": "2022",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2022 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/maula-ali-ka-dar-2022.svg",
    "about": "A joyful 2022 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "علم کا شہر نبی ﵌ ہیں اور، اس کا دروازہ علی ﵇ ہیں",
    "refrainRoman": "Ilm ka shehr Nabi hain aur, us ka darwaaza Ali hain",
    "refrainEnglish": "The Prophet is the city of knowledge, and Ali is its gate.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  },
  {
    "slug": "jashn-e-ghadeer-2022",
    "title": "Jashn-e-Ghadeer 2022",
    "urduTitle": "جشنِ غدیر",
    "year": "2022",
    "occasion": "Eid-e-Ghadeer",
    "styleNote": "Eid-e-Ghadeer · 2022 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/jashn-e-ghadeer-2022.svg",
    "about": "A joyful 2022 manqabat for Eid-e-Ghadeer, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "غدیرِ خم کا یہ نغمہ، زمانے بھر میں گونجے گا",
    "refrainRoman": "Ghadeer-e-Khum ka yeh naghma, zamaane bhar mein goonje ga",
    "refrainEnglish": "This song of Ghadeer-e-Khum will echo across the entire world.",
    "stanzas": [
      {
        "urdu": "دھوپ تپی تھی ریت کے اوپر، حاجی سارے ٹھہر گئے\nمنبرِ پالان پر آ کر، خیرالورا ﵌ نے ہاتھ اٹھائے",
        "roman": "Dhoop tapi thi rait ke oopar, haaji saare thehar gaye\nMimbar-e-paalaan par aa kar, Khair-ul-Wara ne haath uthaye",
        "english": "Under the warm sun all the pilgrims paused as the Prophet lifted Ali's hand on the raised pulpit."
      },
      {
        "urdu": "آج مکمل دین ہوا ہے، رب کی نعمت پوری ہوئی\nحکمِ خدا سے ہر مومن پر، مولا علی ﵇ کی رہبری ہوئی",
        "roman": "Aaj mukammal deen hua hai, Rab ki naimat poori hui\nHukm-e-Khuda se har momin par, Maula Ali ki rehbari hui",
        "english": "Today the faith is complete and God's blessing is fulfilled; Imam Ali's guidance shines for every believer."
      }
    ]
  },
  {
    "slug": "hussain-zinda-hai-2022",
    "title": "Hussain Zinda Hai",
    "urduTitle": "حسین ﵇ زندہ ہے",
    "year": "2022",
    "occasion": "Imam Hussain",
    "styleNote": "Imam Hussain · 2022 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/hussain-zinda-hai-2022.svg",
    "about": "A joyful 2022 manqabat for Imam Hussain, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "ظلم مٹ گیا دنیا سے، مگر حسین ﵇ آج بھی زندہ ہے",
    "refrainRoman": "Zulm mit gaya duniya se, magar Hussain aaj bhi zinda hai",
    "refrainEnglish": "Cruelty faded away from the world, yet Hussain lives on today.",
    "stanzas": [
      {
        "urdu": "کشتیِ نجات ہے نامِ حسین ﵇، اور چراغِ ہدایت ہے\nجو بھی تھامے دامنِ شبیر ﵇، اس کو ملتی راحت ہے",
        "roman": "Kashti-e-najaat hai naam-e-Hussain, aur chiraagh-e-hidaayat hai\nJo bhi thaame daaman-e-Shabbir, us ko milti raahat hai",
        "english": "The name of Hussain is the ark of salvation and the lamp of guidance; whoever follows his path finds peace."
      },
      {
        "urdu": "ظلم کے آگے سر نہ جھکایا، سچ کی خاطر سب کچھ وارا\nصدیاں بیتیں پھر بھی زندہ، نینوا کا وہ پیارا نعرہ",
        "roman": "Zulm ke aage sar na jhukaaya, sach ki khaatir sab kuch waara\nSadiyaan beetein phir bhi zinda, Nainava ka woh pyaara naara",
        "english": "He never bowed to cruelty and gave everything for truth; centuries later, the call of Nainava still lives."
      }
    ]
  },
  {
    "slug": "mashhad-chalo-2022",
    "title": "Mashhad Chalo · Ziyarat",
    "urduTitle": "مشہد چلو · زیارت",
    "year": "2022",
    "occasion": "Imam Raza",
    "styleNote": "Imam Raza · 2022 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/mashhad-chalo-2022.svg",
    "about": "A joyful 2022 manqabat for Imam Raza, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "دل کی تمنا ایک یہی ہے، مشہد کی زیارت مل جائے",
    "refrainRoman": "Dil ki tamanna aik yahi hai, Mashhad ki ziyaarat mil jaaye",
    "refrainEnglish": "One quiet wish lives in the heart: to visit the shrine in Mashhad.",
    "stanzas": [
      {
        "urdu": "سنہری گنبدِ مشہد پہ جب، صبح کی پہلی کرن پڑے\nکبوتروں کے پروں کی گونج، سلامِ شوقِ دل بھرے",
        "roman": "Sunehri gumbad-e-Mashhad pe jab, subh ki pehli kiran pare\nKabootaron ke paron ki goonj, salaam-e-shauq-e-dil bhare",
        "english": "When morning sunlight touches the golden dome of Mashhad, the flutter of doves fills the courtyard with peace."
      },
      {
        "urdu": "ضامنِ آہو تمہارا نام، غریبوں کے تم ہو سہارے\nکشمیر و ہند و عراق سے، آتے ہیں زائر تمہارے دوارے",
        "roman": "Zaamin-e-Aahu tumhaara naam, ghareebon ke tum ho sahaare\nKashmir-o-Hind-o-Iraq se, aate hain zaair tumhaare dwaare",
        "english": "Protector of the deer is your name; pilgrims from Kashmir, India, and Iraq travel to your door."
      }
    ]
  },
  {
    "slug": "shaban-ke-chaand-2022",
    "title": "Shaban Ke Chaand",
    "urduTitle": "شعبان کے چاند",
    "year": "2022",
    "occasion": "Shaban",
    "styleNote": "Shaban · 2022 Collection",
    "image": "/images/karbala/shrine-arches.jpg",
    "lyricImage": "/images/manqabat-lyrics/shaban-ke-chaand-2022.svg",
    "about": "A joyful 2022 manqabat for Shaban, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "تین، چار، پانچ شعبان کی، روشن راتیں مبارک ہوں",
    "refrainRoman": "Teen, chaar, paanch Shaban ki, roshan raatein mubaarak hon",
    "refrainEnglish": "Blessed are the bright nights of the third, fourth, and fifth of Shaban.",
    "stanzas": [
      {
        "urdu": "تین شعبان کو چاند اترا، گود میں فاطمہ زہرا ﵍ کی\nسردارِ جوانانِ جنت آئے، رونق بڑھی مدینے کی",
        "roman": "Teen Shaban ko chaand utra, god mein Fatima Zahra ki\nSardaar-e-jawaanaan-e-jannat aaye, raunaq barhi Madine ki",
        "english": "On the third of Shaban, a bright moon arrived in the arms of Fatima Zahra, bringing joy to Medina."
      },
      {
        "urdu": "چار شعبان کو قمرِ ہاشم ﵇، غازی عباس ﵇ تشریف لائے\nوفا اور غیرت کے پرچم، اپنے ساتھ مدینے لائے",
        "roman": "Chaar Shaban ko Qamar-e-Hashim, Ghazi Abbas tashreef laaye\nWafa aur ghairat ke parcham, apne saath Madine laaye",
        "english": "On the fourth of Shaban arrived Hazrat Abbas, carrying the banners of loyalty and courage."
      }
    ]
  },
  {
    "slug": "ya-mehdi-adrkni-2022",
    "title": "Ya Mehdi Adrikni",
    "urduTitle": "یا مہدی ﵇ ادرکنی",
    "year": "2022",
    "occasion": "Imam Mehdi",
    "styleNote": "Imam Mehdi · 2022 Collection",
    "image": "/images/karbala/hero-nainava.jpg",
    "lyricImage": "/images/manqabat-lyrics/ya-mehdi-adrkni-2022.svg",
    "about": "A joyful 2022 manqabat for Imam Mehdi, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "یا مہدی ﵇ ادرکنی، ہر لب پہ یہی دعا ہے",
    "refrainRoman": "Ya Mehdi adrikni, har lab pe yahi dua hai",
    "refrainEnglish": "O Imam Mehdi, come to our aid — this is the prayer on every lip.",
    "stanzas": [
      {
        "urdu": "دلوں میں شمعِ امید جلے، ہر آنکھ کو ہے تیرا انتظار\nعدل اور امن کی خوشبو سے، مہک اٹھے گا یہ سارا دیار",
        "roman": "Dilon mein shama-e-ummeed jale, har aankh ko hai tera intizaar\nAdl aur amn ki khushboo se, mehak uthe ga yeh saara diyaar",
        "english": "Lamps of hope burn in every heart waiting for the day when peace and justice fill the earth."
      },
      {
        "urdu": "پندرہ شعبان کی پیاری رات، ہر لب پہ ہے یہی صدا\nسلام تجھ پہ امامِ زماں ﵇، تجھ سے روشن ہے راہِ خدا",
        "roman": "Pandrah Shaban ki pyaari raat, har lab pe hai yahi sadaa\nSalaam tujh pe Imam-e-Zamaan, tujh se roshan hai raah-e-Khuda",
        "english": "On the blessed night of 15 Shaban, every voice sends greetings of peace to Imam-e-Zamana."
      }
    ]
  },
  {
    "slug": "madar-e-hasnain-2022",
    "title": "Madar-e-Hasnain · Ya Fatima",
    "urduTitle": "مادرِ حسنین ﵈ · یا فاطمہ ﵍",
    "year": "2022",
    "occasion": "Bibi Fatima",
    "styleNote": "Bibi Fatima · 2022 Collection",
    "image": "/images/karbala/ashura-lanterns.jpg",
    "lyricImage": "/images/manqabat-lyrics/madar-e-hasnain-2022.svg",
    "about": "A joyful 2022 manqabat for Bibi Fatima, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "مادرِ حسنین ﵈ زہرا ﵍، نورِ چشمِ مصطفی ﵌",
    "refrainRoman": "Maadar-e-Hasnain Zahra, noor-e-chashm-e-Mustafa",
    "refrainEnglish": "Mother of Hasan and Hussain, Lady Fatima, light of the Prophet's eyes.",
    "stanzas": [
      {
        "urdu": "نبی ﵌ کے باغ کی پیاری کلی، علی ﵇ کے گھر کا روشن نور\nتمہاری سیرتِ پاک سے ہے، ہر اک مومن کا دل مسرور",
        "roman": "Nabi ke baagh ki pyaari kali, Ali ke ghar ka roshan noor\nTumhaari seerat-e-paak se hai, har ik momin ka dil masroor",
        "english": "Beloved flower of the Prophet's home and light of Ali's house; your pure life brings joy to every believer."
      },
      {
        "urdu": "تمہارے صبر اور دعاؤں سے، سدا آباد ہے دینِ حق\nخاتونِ جنت ﵍ نام تیرا، رہے گا زندہ تا ابد",
        "roman": "Tumhaare sabr aur duaon se, sadaa aabaad hai deen-e-haq\nKhatoon-e-Jannat naam tera, rahe ga zinda ta abad",
        "english": "Through your patience and prayers, the path of truth stays alive; your noble name will shine forever."
      }
    ]
  },
  {
    "slug": "karim-ibn-e-karim-2022",
    "title": "Karim Ibn-e-Karim · Imam Hasan",
    "urduTitle": "کریم ابنِ کریم ﵇ · امام حسن ﵇",
    "year": "2022",
    "occasion": "Imam Hasan",
    "styleNote": "Imam Hasan · 2022 Collection",
    "image": "/images/karbala/euphrates-dusk.jpg",
    "lyricImage": "/images/manqabat-lyrics/karim-ibn-e-karim-2022.svg",
    "about": "A joyful 2022 manqabat for Imam Hasan, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "سخاوت اور کرم کا دریا، امام حسن مجتبیٰ ﵇",
    "refrainRoman": "Sakhaawat aur karam ka darya, Imam Hasan Mujtaba",
    "refrainEnglish": "A river of generosity and kindness is Imam Hasan al-Mujtaba.",
    "stanzas": [
      {
        "urdu": "کرم کا دریا بہتا ہے، مدینے کی ان گلیوں میں\nحسن ﵇ کا نام سدا گونجے، وفا کی پیاری کلیوں میں",
        "roman": "Karam ka darya behta hai, Madine ki in galiyon mein\nHasan ka naam sadaa goonje, wafa ki pyaari kaliyon mein",
        "english": "A river of generosity flows through the lanes of Medina where the name of Imam Hasan is remembered with love."
      },
      {
        "urdu": "کبھی نہ کوئی سائل لوٹا، تمہارے در سے خالی ہاتھ\nامامِ صلح و امن حسن ﵇، تمہارا سایہ رہے سدا ساتھ",
        "roman": "Kabhi na koi saail lauta, tumhaare dar se khaali haath\nImam-e-sulh-o-amn Hasan, tumhaara saaya rahe sadaa saath",
        "english": "No one in need ever left your doorstep empty-handed; O Imam of peace, may your blessings stay with us."
      }
    ]
  },
  {
    "slug": "kashmir-se-karbala-2022",
    "title": "Kashmir Se Karbala Salam",
    "urduTitle": "کشمیر سے کربلا سلام",
    "year": "2022",
    "occasion": "Imam Hussain",
    "styleNote": "Imam Hussain · 2022 Collection",
    "image": "/images/karbala/desert-tents.jpg",
    "lyricImage": "/images/manqabat-lyrics/kashmir-se-karbala-2022.svg",
    "about": "A joyful 2022 manqabat for Imam Hussain, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "وادیِ کشمیر سے روزانہ، کربلا کو سلام جاتا ہے",
    "refrainRoman": "Waadi-e-Kashmir se rozaana, Karbala ko salaam jaata hai",
    "refrainEnglish": "Every day from the valley of Kashmir, greetings of love travel to Karbala.",
    "stanzas": [
      {
        "urdu": "کشتیِ نجات ہے نامِ حسین ﵇، اور چراغِ ہدایت ہے\nجو بھی تھامے دامنِ شبیر ﵇، اس کو ملتی راحت ہے",
        "roman": "Kashti-e-najaat hai naam-e-Hussain, aur chiraagh-e-hidaayat hai\nJo bhi thaame daaman-e-Shabbir, us ko milti raahat hai",
        "english": "The name of Hussain is the ark of salvation and the lamp of guidance; whoever follows his path finds peace."
      },
      {
        "urdu": "ظلم کے آگے سر نہ جھکایا، سچ کی خاطر سب کچھ وارا\nصدیاں بیتیں پھر بھی زندہ، نینوا کا وہ پیارا نعرہ",
        "roman": "Zulm ke aage sar na jhukaaya, sach ki khaatir sab kuch waara\nSadiyaan beetein phir bhi zinda, Nainava ka woh pyaara naara",
        "english": "He never bowed to cruelty and gave everything for truth; centuries later, the call of Nainava still lives."
      }
    ]
  },
  {
    "slug": "ya-ali-madad-2022",
    "title": "Ya Ali Madad · Sada-e-Dil",
    "urduTitle": "یا علی ﵇ مدد · صدائے دل",
    "year": "2022",
    "occasion": "13 Rajab",
    "styleNote": "13 Rajab · 2022 Collection",
    "image": "/images/karbala/desert-dawn.jpg",
    "lyricImage": "/images/manqabat-lyrics/ya-ali-madad-2022.svg",
    "about": "A joyful 2022 manqabat for 13 Rajab, shared with Nastaliq Urdu script, easy Roman Urdu reading, simple English meaning, and a downloadable lyric image.",
    "refrainUrdu": "ہر صبح و شام دل سے نکلے، یا علی ﵇ مولا یا علی ﵇",
    "refrainRoman": "Har subh-o-shaam dil se nikle, Ya Ali Maula Ya Ali",
    "refrainEnglish": "Every morning and evening rises from the heart: Ya Ali Maula, Ya Ali.",
    "stanzas": [
      {
        "urdu": "تیرہ رجب کی صبحِ منوّر، نور کا دریا بہہ نکلا\nکعبہ کے اندر مسکرا کر، رب کا شیر چمک اٹھا",
        "roman": "Terah Rajab ki subh-e-munawwar, noor ka darya beh nikla\nKaaba ke andar muskura kar, Rab ka sher chamak utha",
        "english": "On the bright morning of 13 Rajab, a river of light flowed forth; smiling inside the Kaaba, the Lion of God shone bright."
      },
      {
        "urdu": "علم کا در ہے نامِ علی ﵇، اور عدل کی پہچان علی ﵇\nہر کمزور کا سچّا سہارا، حق کی کھلی اذان علی ﵇",
        "roman": "Ilm ka dar hai naam-e-Ali, aur adl ki pehchaan Ali\nHar kamzor ka sachha sahaara, haq ki khuli azaan Ali",
        "english": "The gate of knowledge is the name of Ali, and justice is known by Ali; he is the true support of the weak."
      }
    ]
  }
];

export function getManqabatBySlug(slug: string): ManqabatItem {
  return (
    MANQABAT_COLLECTION.find((m) => m.slug === slug) || MANQABAT_COLLECTION[0]
  );
}
