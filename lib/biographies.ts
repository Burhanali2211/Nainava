/**
 * A short life of each personality, in easy English, shown above their recitations.
 * Dates are Islamic (AH, or BH: before Hijrah), checked against en.wikishia.net in December 2026;
 * some have more than one narration. A blank line starts a new paragraph.
 */
export interface Biography {
  /** "Born", "Martyred" and "Resting place" are left out where they do not apply. */
  facts?: { label: string; value: string; note?: string }[];
  manqabat: string;
  noha: string;
}

const born = (value: string, note: string) => ({ label: "Born", value, note });
const martyred = (value: string, note: string) => ({ label: "Martyred", value, note });
const passed = (value: string, note: string) => ({ label: "Passed away", value, note });
const rests = (value: string, note: string) => ({ label: "Resting place", value, note });

export const BIOGRAPHIES: Record<string, Biography> = {
  "hamd-dua": {
    manqabat: "All praise to Allah, who blessed our hearts with love for His Prophet ﵌ and his family!\n\nRead these words with a smile. Every Alhamdulillah brings more of His gifts, and His mercy is wider than all our needs.",
    noha: "Ya Allah, we come with wet eyes and empty hands. There is no one else to hear us.\n\nFor the sake of the thirsty of Karbala, forgive us, heal our broken hearts and do not turn us away.",
  },
  "prophet-muhammad": {
    facts: [born("17 Rabi al-Awwal", "Year of the Elephant, Makkah"), passed("28 Safar, 11 AH", "In Madinah, aged 63"), rests("Madinah", "Under the Green Dome")],
    manqabat: "Mubarak! On 17 Rabi al-Awwal the whole world received its mercy. Idols fell, and light filled Makkah.\n\nHis smile was gentle, his word was true and his heart had room for everyone. How blessed we are to be his followers and to love his family! Say it with joy: Allahumma salli ala Muhammad wa Aali Muhammad.",
    noha: "Imagine Fatima ﵍ at his bedside, watching her father’s eyes close. The voice that called her “mother of her father” fell silent.\n\nHe had asked us to care for his family. Instead her door was burnt, Ali ﵇ was left alone, and his grandsons were poisoned and slain. O Messenger of Allah, forgive us, we weep with your daughter.",
  },
  "abu-talib": {
    facts: [born("35 years before", "The Year of the Elephant, Makkah"), passed("26 Rajab, 4 BH", "Year 10 of the mission"), rests("Makkah", "Al-Hajun Cemetery")],
    manqabat: "What a blessed house! Here the young Muhammad ﵌ found love, and here Ali ﵇ was raised by a noble father.\n\nAbu Talib proudly read the marriage sermon of the Prophet ﵌ and Lady Khadija ﵍, and sang his nephew’s praise in poetry. His love lights the way for us. Salam to the guardian of Islam, the proud father of Haider!",
    noha: "Who will protect Muhammad ﵌ now? The old guardian is closing his tired eyes.\n\nHe went hungry in the valley and stayed awake at night so that one orphan could sleep safely. When he left, the Prophet ﵌ wept, and stones and insults found him again. O faithful uncle, your absence broke the heart of the Messenger.",
  },
  "imam-ali": {
    facts: [born("13 Rajab, 23 BH", "Inside the Kaaba"), martyred("21 Ramadan, 40 AH", "Struck while praying in Kufa"), rests("Najaf, Iraq", "Imam Ali Shrine")],
    manqabat: "Mubarak! The wall of the Kaaba opened, and Fatima bint Asad ﵍ came out holding Ali ﵇. No one else was born in the House of Allah!\n\nHis first sight was the face of the Prophet ﵌. At Ghadir the whole caravan heard that he is our master. How lucky is the heart that loves him! Nade Ali, and every worry melts. Haider, Haider, Ya Ali!",
    noha: "Hasan and Hussain ﵉ carry their father home, his white beard red with blood. Zainab ﵍ sees him and her heart sinks.\n\nThat night he asked them to feed the man who struck him. Then he was gone. A blind old man sat hungry and asked, “Where is my friend?” Only then did he learn it was Ali ﵇. Weep, for the orphans are orphans again.",
  },
  "bibi-fatima": {
    facts: [born("20 Jamadi al-Thani", "8 BH, Makkah"), martyred("3 Jamadi al-Thani, 11 AH", "Madinah, at about 18"), rests("Madinah", "Her grave is still hidden")],
    manqabat: "Mubarak! On 20 Jamadi al-Thani heaven’s gift came to the house of the Prophet ﵌, and he smiled with joy. She is al-Kawthar, the abundant good.\n\nHe stood to welcome her and seated her in his place. From her came all the Imams after Ali ﵇. Call her with love and your home fills with blessing. Salam upon Zahra, the radiant!",
    noha: "A daughter of eighteen walks holding the wall. She hides her wound from Ali ﵇ so that he will not suffer more.\n\nAt night her little children cling to her shroud and will not let go. Ali ﵇ lowers her into the earth in secret and tells the Prophet ﵌ that his trust has been returned, broken. O Mother, where is your grave? Where shall we cry?",
  },
  "imam-hasan": {
    facts: [born("15 Ramadan, 3 AH", "Madinah"), martyred("28 Safar, 50 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "Mubarak! In the blessed month of Ramadan the first grandson arrived. The Prophet ﵌ gave the call to prayer in his ear and named him Hasan, the beautiful.\n\nThe most generous of hosts, he never sent a beggar away, and gave before being asked. Come to Karim-e-Ahlul Bayt with open hands and a happy heart. His door is always open!",
    noha: "Alone even in his own home. The water that should cool him carried poison.\n\nHussain ﵇ held his brother and wept, and Hasan ﵇ said, “There is no day like your day, O Abu Abdillah.” Then arrows struck his coffin, and his brothers drew them out one by one. No dome, no lamp, only dust in Baqi. Salam upon the lonely Imam.",
  },
  "imam-hussain": {
    facts: [born("3 Shaban, 4 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Karbala"), rests("Karbala, Iraq", "Imam Hussain Shrine")],
    manqabat: "Mubarak! On 3 Shaban the angels came down to greet the Prophet ﵌. It is told that the fallen angel Fitrus touched the cradle and received his wings again.\n\nIf Hussain ﵇ can give wings to an angel, what will he not give to those who love him? His name sweetens the tongue and lifts the head. We are free because of him. Labbaik ya Hussain!",
    noha: "Close your eyes and see him. Three days thirsty, bending from grief, he looks right and left, and no friend remains. “Is there anyone to help me?”\n\nHis little girl holds the reins of his horse. His sister kisses his neck for their mother. Then from the hill she watches the dagger. The horse returns with an empty saddle. Ya Hussain! Ya Hussain!",
  },
  "bibi-zainab": {
    facts: [born("5 Jamadi al-Awwal", "5 AH, Madinah"), passed("15 Rajab, 62 AH", "About a year and a half after Karbala"), rests("Damascus, Syria", "Sayyida Zainab Shrine")],
    manqabat: "Mubarak! A daughter was born to Ali and Fatima ﵉, and the Prophet ﵌ named her Zainab, the beauty of her father.\n\nShe grew with her mother’s grace and her father’s speech. Wise teacher, proud sister, flag of truth: every daughter can look to her and stand tall. Blessed are they who serve the lady who kept Karbala alive!",
    noha: "The sister who never walked without her brothers beside her now walks among strangers with tied hands.\n\nShe passes the place where Hussain ﵇ lies without a shroud and cries, “O Muhammad! This is your Hussain on the plain.” At night she counts the children and one is always crying. Who will wipe the tears of Zainab ﵍? Let ours fall for her.",
  },
  "hazrat-abbas": {
    facts: [born("4 Shaban, 26 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Beside the Euphrates"), rests("Karbala, Iraq", "Al-Abbas Shrine")],
    manqabat: "Mubarak! On 4 Shaban Ali ﵇ took his new son in his arms and kissed those strong little hands. The Moon of Bani Hashim had risen!\n\nA lion, son of the Lion of Allah, the pride of Umm al-Banin, the standard of loyalty that never bends. Raise his flag with joy. Whoever knocks at Bab al-Hawaij goes home smiling!",
    noha: "The children hold their empty cups and watch the flag. It moves toward the river. “Uncle is bringing water!”\n\nThen the flag sways. Then it falls. He asks Hussain ﵇ not to take him to the tents, because he cannot face Sakina ﵍ without water. O Abbas, the children no longer want water. They only want you.",
  },
  "ali-akbar": {
    facts: [born("11 Shaban, 33 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Karbala"), rests("Karbala, Iraq", "At his father’s feet")],
    manqabat: "Mubarak! On 11 Shaban the face of the Prophet ﵌ seemed to shine again in the house of Hussain ﵇.\n\nHandsome, brave and sweet of voice, he fed travellers and lit a fire at night to guide guests to his door. This day is the joy of every young heart. O youth, follow Akbar and walk proudly on the truth!",
    noha: "A mother combs her son’s hair for the last time. She dreamed of the day he would be a groom.\n\nFrom the field comes a cry, “Father, my salam to you!” Hussain ﵇ falls, rises, and falls again on the way. An old man cannot lift his young son, and calls the children of Hashim to carry him. May no father see such a day.",
  },
  "hazrat-qasim": {
    facts: [born("Madinah", "Exact date not recorded"), martyred("10 Muharram, 61 AH", "Before coming of age"), rests("Karbala, Iraq", "With the martyrs")],
    manqabat: "Mubarak to the house of Hasan ﵇ on this bright flower! He carried his father’s smile into the home of his uncle.\n\nSweet as his own words, brave beyond his years, loved by all who saw him. His faith fills us with pride and hope. May our children grow with the heart of Qasim!",
    noha: "The strap of his sandal breaks, and the little boy bends to tie it in the middle of swords.\n\n“O uncle!” Hussain ﵇ runs, but the horses have already passed. A mother waits at the curtain of the tent for her son to walk back. He returns in his uncle’s arms. Where are the wedding songs, O mother of Qasim?",
  },
  "ali-asghar": {
    facts: [born("60 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Still a suckling baby"), rests("Karbala, Iraq", "Beside his father")],
    manqabat: "Mubarak! A little moon came to the arms of Lady Rubab, and Imam Hussain ﵇ filled with joy.\n\nThe smallest of the house is the greatest at giving. Parents tie their hopes to his cradle and return with thanks and sweets. Little Asghar, big in mercy, bless every home that has a child!",
    noha: "Six months old. His lips are dry, and he can no longer cry.\n\nHis father covers him from the sun and asks only for water. The arrow comes. The baby smiles in his father’s arms and is still. Hussain ﵇ walks toward the tent and turns back, seven times, for how will he tell the mother? O Rubab, rock your empty cradle.",
  },
  "bibi-sakina": {
    facts: [born("Madinah", "Daughter of Lady Rubab"), { label: "Captivity", value: "Sham, 61 AH", note: "With the family after Ashura" }, { label: "Remembered in", value: "Damascus, Syria", note: "Where mourners visit" }],
    manqabat: "Mubarak to Hussain ﵇ and Rubab on their sweet daughter, the coolness of her father’s eyes!\n\nHer name means peace and calm. Her laughter filled the house, and her father’s chest was her favourite bed. Daughters are a mercy from Allah. May every girl be loved as Sakina ﵍ was loved!",
    noha: "“Where is my father?” A small voice in a dark prison, with no lamp and no pillow.\n\nHer ears are still sore, her feet are still blistered. When the head is brought to her, she wipes the dust from his beard and asks who made her an orphan so young. Then no more sound. Zainab ﵍ buries her there, and leaves Sham without her.",
  },
  "imam-sajjad": {
    facts: [born("5 Shaban, 38 AH", "Madinah"), martyred("25 Muharram, 95 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "Mubarak! On 5 Shaban the adornment of worshippers was born, and the house of Hussain ﵇ lit up.\n\nHe gave us the sweetest words to speak with Allah. Open Sahifa Sajjadiya and feel your heart become light. His prayers are a gift for every joy and every need. Blessed is the one who whispers them!",
    noha: "A sick young man wakes to smoke and screams. His father’s body lies on the sand, and he cannot bury him.\n\nHeavy iron cuts his neck. The women are behind him, and stones fall from the rooftops. Asked what was hardest, he said, “Sham! Sham! Sham!” He cried for years until his last breath. Who can bear what Sajjad ﵇ saw?",
  },
  "imam-baqir": {
    facts: [born("1 Rajab, 57 AH", "Madinah"), martyred("7 Dhul Hijjah, 114 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "Mubarak! The month of Rajab opened with a new light, the one who would open all knowledge.\n\nThe Prophet ﵌ had sent him salam through his companion Jabir, before he was born. What an honour! Love of learning is love of Baqir ﵇. Read, understand and share, and feel his blessing with you.",
    noha: "A child of four, he stood in the ashes of the tents and felt the thirst of Ashura.\n\nHe walked with the captives and saw his grandmothers without cover. He carried that sight all his life, until poison closed his eyes. No crowd weeps at a shrine for him today, only the wind in Baqi.",
  },
  "imam-sadiq": {
    facts: [born("17 Rabi al-Awwal", "83 AH, Madinah"), martyred("25 Shawwal, 148 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "Mubarak twice! On 17 Rabi al-Awwal, the birthday of the Prophet ﵌, his truthful son was born.\n\nThe great teacher filled the world with light, and we proudly carry his name as Jafaris. Every lesson of prayer, fasting and good manners is his gift. What a blessing to belong to the school of Sadiq ﵇!",
    noha: "In the dark of night they break into his home. The old teacher is pulled away, with no time to put on his cloak.\n\nFlames rise at his door, and he thinks of the burning tents of Karbala and weeps. Poison takes him from his students. His grave, once honoured, was broken. We cry over the dust of Baqi.",
  },
  "imam-kazim": {
    facts: [born("7 Safar, 128 AH", "Abwa, near Madinah"), martyred("25 Rajab, 183 AH", "Poisoned in a Baghdad prison"), rests("Kazimayn, Iraq", "Al-Kazimayn Shrine")],
    manqabat: "Mubarak! On the road at Abwa a blessed child was born, and Imam Sadiq ﵇ shared food with the people in joy.\n\nPatient, gentle and generous, he is Bab al-Hawaij. Bring him your wishes with a hopeful heart. Those who trust him rise with happy faces. Salam upon the lord of forgiveness!",
    noha: "No sunrise, no sunset. In a narrow cell he did not know day from night, and chains rubbed his legs to the bone.\n\nHis daughter waited in Madinah for a knock at the door. It never came. Four porters carried his body, still in irons, onto the bridge. No son walked beside him in the crowd. Peace be upon the forgotten prisoner.",
  },
  "imam-raza": {
    facts: [born("11 Dhul Qadah, 148 AH", "Madinah"), martyred("Last day of Safar, 203 AH", "Poisoned in Tus"), rests("Mashhad, Iran", "Imam Raza Shrine")],
    manqabat: "Mubarak! On 11 Dhul Qadah the sun of Mashhad rose. Imam Kazim ﵇ was filled with happiness.\n\nThe golden dome shines, pigeons circle and pilgrims smile through happy tears. He is the guarantor who never says no. Say his name and your heart is already in his courtyard. Ya Imam Raza!",
    noha: "He told his family, “Weep for me now,” as he left Madinah, for he would not come back.\n\nHe came out with his cloak over his head, holding his stomach, and lay on the bare floor in pain. No sister, no family, only his young son who came to hold him. O stranger of Tus, we weep for your loneliness.",
  },
  "imam-taqi": {
    facts: [born("10 Rajab, 195 AH", "Madinah"), martyred("30 Dhul Qadah, 220 AH", "Poisoned, at 25"), rests("Kazimayn, Iraq", "Beside his grandfather")],
    manqabat: "Mubarak! On 10 Rajab the child of blessing arrived, and Imam Raza ﵇ kept watch by his cradle with love.\n\nYoung in years and an ocean in knowledge, he is al-Jawad, whose giving never ends. Ask for your daily bread with joy. The generous one loves to give!",
    noha: "A young man of twenty-five, poisoned by the one who shared his home.\n\nHe burned inside and called for water, and the door was shut. Alone, thirsty, far from his little son, he thought of Hussain ﵇ and closed his eyes. So young, O Jawad, so young. Our tears are the water you were denied.",
  },
  "imam-naqi": {
    facts: [born("15 Dhul Hijjah, 212 AH", "Near Madinah"), martyred("3 Rajab, 254 AH", "Poisoned in Samarra"), rests("Samarra, Iraq", "Al-Askari Shrine")],
    manqabat: "Mubarak! In the days of Dhul Hijjah, near Ghadir, came the guide al-Hadi, pure and noble.\n\nHe taught us how to greet the whole family with Ziyarat Jamia. Recite it and feel yourself standing among them, honoured and welcomed. Blessed are those who are guided by Naqi ﵇!",
    noha: "Torn from the city of his grandfather, he left his home with soldiers around him.\n\nThey lodged him first in a place for beggars. They made him stand in a drunken court. Year after year he was watched, until poison came. His son walked behind the bier with his collar torn in grief. O Hadi, what did you not suffer?",
  },
  "imam-askari": {
    facts: [born("8 Rabi al-Thani", "232 AH, Madinah"), martyred("8 Rabi al-Awwal, 260 AH", "Poisoned in Samarra"), rests("Samarra, Iraq", "Al-Askari Shrine")],
    manqabat: "Mubarak! On 8 Rabi al-Thani came the father of our awaited hope.\n\nThrough him Allah gave us the Imam of our time. That alone fills every heart with gladness! Send him your salam and your love. The house of Askari is the house of the promise.",
    noha: "Behind guards and walls he spent his days, and could not even show his own son to the world.\n\nAt twenty-eight the poison did its work. His hands trembled so that he could not hold the cup, and a child of five gave him water. Then that child was an orphan. O Imam of our time, we share your tears.",
  },
  "imam-mahdi": {
    facts: [born("15 Shaban, 255 AH", "Samarra"), { label: "Today", value: "Alive, in occultation", note: "Major occultation since 329 AH" }, { label: "Our hope", value: "He will return", note: "To fill the earth with justice" }],
    manqabat: "Mubarak! The night of 15 Shaban is bright with lamps and sweets. The promised one is born!\n\nHe is alive! He knows us, prays for us and will come. Justice will flower, tears will dry and the earth will smile. Lift your hands in joy and hope: Al-ajal, ya Sahib al-Zaman!",
    noha: "Another Friday has passed, and still you have not come. Where are you, O son of Fatima?\n\nYou walk among us and we do not know you. You weep blood for your grandfather, for your aunt’s tied hands, for the baby of Karbala. And we add to your sorrow with our sins. Forgive us, Master, and come.",
  },
  ahlulbayt: {
    manqabat: "What a blessing to love the family Allah Himself made pure! (Quran 33:33)\n\nOn the day of the cloak, the Prophet ﵌, Ali, Fatima, Hasan and Hussain ﵈ gathered under one sheet, and the Verse of Purity came. Their love is our joy, our honour and our hope of Paradise.",
    noha: "The house where angels visited was set on fire. The mother was wounded, the father struck in prayer, one son poisoned, one slain thirsty.\n\nThis is how the world repaid the Prophet ﵌. Which wound shall we weep for first?",
  },
  "karbala-azadari": {
    manqabat: "We are blessed to be mourners and lovers of Hussain ﵇! His gathering joins hearts, feeds the hungry and teaches courage.\n\nKarbala won. Truth stands tall, and the name of Hussain ﵇ is loved in every land.",
    noha: "The sand is still red in our hearts. A cradle, a water-skin, an empty saddle, a burning tent.\n\nBeat your chest and let the tears come. Fatima ﵍ is mourning, and we have come to mourn with her.",
  },
  "faith-and-more": {
    manqabat: "Faith is a gift that makes life bright. Here are words of hope, love and good manners in the path of the Ahlul Bayt ﵈.\n\nBe thankful, be kind and smile: you have been guided to love them.",
    noha: "Life is short and the grave is near. What will we take with us?\n\nLet these words soften the heart, bring a tear of repentance and turn us back to Allah through the sorrow of the Ahlul Bayt ﵈.",
  },
};
