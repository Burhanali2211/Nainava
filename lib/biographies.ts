/**
 * A few lines about each personality, in easy English, shown above their recitations.
 * Dates are the ones commonly observed by Shia Muslims; some have more than one narration.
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
    manqabat: "Praise belongs to Allah alone, the Most Merciful. These words thank Him and ask Him for help, through the love of His Prophet ﵌ and family.",
    noha: "When the heart is broken, it turns to Allah. These are prayers said with tears, hoping in His mercy.",
  },
  "prophet-muhammad": {
    facts: [born("17 Rabi al-Awwal", "Makkah, about 570 CE"), passed("28 Safar, 11 AH", "Madinah, 632 CE"), rests("Madinah", "Under the Green Dome")],
    manqabat: "The last Messenger of Allah and a mercy for all worlds. He was truthful and gentle, even to those who hurt him. He left us two treasures: the Quran and his Ahlul Bayt ﵈.",
    noha: "With his passing, the light of Madinah was dimmed. Soon after, the family he loved so much was made to suffer. We weep for him and for them.",
  },
  "abu-talib": {
    facts: [born("About 540 CE", "Makkah"), passed("Year 10 of the mission", "About 619 CE"), rests("Jannat al-Mualla", "Makkah")],
    manqabat: "The loving uncle and shield of the Prophet ﵌, and the father of Imam Ali ﵇. He raised the orphan Muhammad ﵌ as his own son and stood by him when others turned away.",
    noha: "The year he passed away was called the Year of Sorrow. The Prophet ﵌ lost his protector, and wept for the one who had guarded him like a father.",
  },
  "imam-ali": {
    facts: [born("13 Rajab", "Inside the Kaaba, about 600 CE"), martyred("21 Ramadan, 40 AH", "Struck while praying in Kufa"), rests("Najaf, Iraq", "Imam Ali Shrine")],
    manqabat: "The first Imam, the Lion of Allah and the gate of the city of knowledge. Born in the House of Allah, brave in battle, soft with orphans and fair to all. To love him is faith.",
    noha: "He was struck by a poisoned sword while bowing before his Lord. The orphans of Kufa waited for the man who fed them at night, and he did not come.",
  },
  "bibi-fatima": {
    facts: [born("20 Jamadi al-Thani", "Makkah, about 615 CE"), martyred("3 Jamadi al-Thani, 11 AH", "Madinah, at about 18"), rests("Madinah", "Her grave is still hidden")],
    manqabat: "The beloved daughter of the Prophet ﵌ and the leader of the women of Paradise. He called her a part of himself. Her home of simple bread and deep prayer gave us Hasan and Hussain ﵉.",
    noha: "After her father she saw only grief. Still young, she left this world wounded and was buried at night. Even today we do not know where to lay a flower.",
  },
  "imam-hasan": {
    facts: [born("15 Ramadan, 3 AH", "Madinah, 625 CE"), martyred("28 Safar, 50 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "The second Imam and the first grandson of the Prophet ﵌. Known for his generosity, he gave away all he had more than once. He chose peace to save the lives of the believers.",
    noha: "Poisoned inside his own home, and arrows fell even on his funeral. He was not allowed to rest beside his grandfather. His grave in Baqi stands without a dome.",
  },
  "imam-hussain": {
    facts: [born("3 Shaban, 4 AH", "Madinah, 626 CE"), martyred("10 Muharram, 61 AH", "Karbala, 680 CE"), rests("Karbala, Iraq", "Imam Hussain Shrine")],
    manqabat: "The third Imam and the Master of Martyrs. The Prophet ﵌ said, “Hussain is from me and I am from Hussain.” He gave everything so that truth would live. He is our lamp and ark of safety.",
    noha: "Three days without water, he saw his friends, brothers and sons fall. Alone on the burning sand, he was killed while in prostration. Every tear for Hussain ﵇ keeps his message alive.",
  },
  "bibi-zainab": {
    facts: [born("5 Jamadi al-Awwal, 5 AH", "Madinah"), passed("15 Rajab, 62 AH", "682 CE"), rests("Near Damascus, Syria", "Sayyida Zainab Shrine")],
    manqabat: "Daughter of Ali and Fatima ﵉, wise and fearless. After Karbala she protected the orphans and spoke the truth in the courts of tyrants. Because of her, the world knows Hussain ﵇.",
    noha: "She saw her brothers and sons killed, her tents burnt and her veil taken. Tied and tired, she still did not break. Who carried more sorrow than Zainab ﵍?",
  },
  "hazrat-abbas": {
    facts: [born("4 Shaban, 26 AH", "Madinah, 647 CE"), martyred("10 Muharram, 61 AH", "Beside the Euphrates"), rests("Karbala, Iraq", "Al-Abbas Shrine")],
    manqabat: "Son of Imam Ali ﵇ and Umm al-Banin, the Moon of Bani Hashim and flag-bearer of Karbala. Brave, handsome and loyal to the end. He is the door of hope for those in need.",
    noha: "He went to bring water for thirsty children. He reached the river but did not drink. His arms were cut, the water-skin was torn, and the children kept waiting.",
  },
  "ali-akbar": {
    facts: [born("11 Shaban", "Madinah"), martyred("10 Muharram, 61 AH", "Karbala, in his youth"), rests("Karbala, Iraq", "At his father’s feet")],
    manqabat: "The son of Imam Hussain ﵇ who looked, spoke and walked most like the Prophet ﵌. When his family longed to see the Messenger, they looked at Akbar ﵇.",
    noha: "A young life, a mother’s dream. He gave the call to prayer at Karbala, then fell with a spear in his chest. His old father walked to him with no light left in his eyes.",
  },
  "hazrat-qasim": {
    facts: [born("About 47 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Karbala, at about 13"), rests("Karbala, Iraq", "Near Imam Hussain ﵇")],
    manqabat: "The brave young son of Imam Hasan ﵇. Asked about death for the truth, he said it was “sweeter than honey”. A child in age, a giant in faith.",
    noha: "He went to battle too young for armour to fit him. His body was trampled by horses. His mother had dreamed of his wedding, and received his remains.",
  },
  "ali-asghar": {
    facts: [born("10 Rajab, 60 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Karbala, six months old"), rests("Karbala, Iraq", "With his father")],
    manqabat: "The youngest soldier of Karbala. He had no sword and could not speak, yet he showed the world who was right and who was cruel. Small hands that open great doors.",
    noha: "Thirsty for three days, he was carried in his father’s arms to ask for water. An arrow answered. The cradle is empty and Rubab still rocks it in her tears.",
  },
  "bibi-sakina": {
    facts: [born("About 56 AH", "Madinah"), passed("13 Safar, 61 AH", "In captivity, still a child"), rests("Damascus, Syria", "Where she was held")],
    manqabat: "The dearest little daughter of Imam Hussain ﵇, who loved to sleep on his chest. Sweet, patient and loving, she teaches us how deep a child’s love can be.",
    noha: "Her earrings were snatched and her face was struck. In the dark prison of Sham she cried for her father, and fell asleep forever. Far from home, she still waits.",
  },
  "imam-sajjad": {
    facts: [born("5 Shaban, 38 AH", "Madinah"), martyred("25 Muharram, 95 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "The fourth Imam, the beauty of worshippers. His prayers in Sahifa Sajjadiya still teach us how to speak to Allah. He secretly carried food to the poor at night.",
    noha: "Sick at Karbala, he was chained and made to walk to Kufa and Sham. For the rest of his life he wept whenever he saw water. He never forgot, and neither do we.",
  },
  "imam-baqir": {
    facts: [born("1 Rajab, 57 AH", "Madinah"), martyred("7 Dhul Hijjah, 114 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "The fifth Imam, called al-Baqir because he opened up knowledge. Scholars came from far lands to learn from him. He was a light of wisdom and kindness.",
    noha: "As a small child he saw Karbala and the prison of Sham. He carried that pain all his life, and was taken from us by poison.",
  },
  "imam-sadiq": {
    facts: [born("17 Rabi al-Awwal, 83 AH", "Madinah"), martyred("25 Shawwal, 148 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "The sixth Imam, the truthful one. Thousands learned from him, and Shia law is called Jafari after him. He taught us to be a beauty for our Imams through good character.",
    noha: "His house was set on fire and he was dragged to the ruler at night. At last poison ended a life of teaching. We mourn our teacher.",
  },
  "imam-kazim": {
    facts: [born("7 Safar, 128 AH", "Abwa, near Madinah"), martyred("25 Rajab, 183 AH", "Poisoned in a Baghdad prison"), rests("Kazimayn, Iraq", "Al-Kazimayn Shrine")],
    manqabat: "The seventh Imam, who swallowed his anger and forgave. Even in prison he filled the nights with prayer. People call him the door to having needs answered.",
    noha: "Years in dark prisons, heavy chains on his body. He left the jail only as a funeral, far from his family. Peace be upon the prisoner of Baghdad.",
  },
  "imam-raza": {
    facts: [born("11 Dhul Qadah, 148 AH", "Madinah"), martyred("Last day of Safar, 203 AH", "Poisoned in Tus"), rests("Mashhad, Iran", "Imam Raza Shrine")],
    manqabat: "The eighth Imam, the kind friend of strangers and guarantor of the gazelle. His debates showed the light of Islam. Millions visit Mashhad and do not return empty.",
    noha: "Forced far from Madinah, he said goodbye knowing he would not return. Poisoned in a strange land, with his sister far away. We weep for the lonely Imam.",
  },
  "imam-taqi": {
    facts: [born("10 Rajab, 195 AH", "Madinah"), martyred("End of Dhul Qadah, 220 AH", "Poisoned in Baghdad, at 25"), rests("Kazimayn, Iraq", "Beside his grandfather")],
    manqabat: "The ninth Imam, al-Jawad, the generous one. He became Imam as a child, and great scholars bowed to his knowledge.",
    noha: "The youngest of the Imams to be martyred. Poisoned in his own house and left thirsty, he left this world in the flower of youth.",
  },
  "imam-naqi": {
    facts: [born("15 Dhul Hijjah, 212 AH", "Near Madinah"), martyred("3 Rajab, 254 AH", "Poisoned in Samarra"), rests("Samarra, Iraq", "Al-Askari Shrine")],
    manqabat: "The tenth Imam, al-Hadi, the guide. He gave us Ziyarat Jamia, a beautiful way to greet the Imams. Calm and noble even before cruel kings.",
    noha: "Taken from Madinah and watched for years in an army town. Away from home, he was given poison. We mourn the guide who was kept from his people.",
  },
  "imam-askari": {
    facts: [born("8 Rabi al-Thani, 232 AH", "Madinah"), martyred("8 Rabi al-Awwal, 260 AH", "Poisoned in Samarra, at 28"), rests("Samarra, Iraq", "Al-Askari Shrine")],
    manqabat: "The eleventh Imam and the father of the awaited Mahdi ﵇. Though guarded and imprisoned, he kept his followers close and prepared them with love.",
    noha: "A short life spent under watch. He was poisoned, and his little son became an orphan. We offer our condolences to the Imam of our time.",
  },
  "imam-mahdi": {
    facts: [born("15 Shaban, 255 AH", "Samarra, 869 CE"), { label: "Today", value: "Alive, in occultation", note: "Hidden by Allah since 260 AH" }, { label: "Our hope", value: "He will return", note: "To fill the earth with justice" }],
    manqabat: "The twelfth Imam, the Imam of our time. We do not see him, yet he cares for us. We wait for him with hope, good deeds and the prayer: may Allah hasten his return.",
    noha: "O our Imam, where are you? You weep for your grandfather Hussain ﵇ morning and evening. Come, and comfort the broken hearts of those who wait.",
  },
  ahlulbayt: {
    manqabat: "The family of the Prophet ﵌, made pure by Allah (Quran 33:33). Loving them is the reward the Quran asks of us. They are our way to Him.",
    noha: "The most loved family on earth suffered the most: poison, prison and the sword. Their sorrow is our sorrow.",
  },
  "karbala-azadari": {
    manqabat: "Karbala is a school of courage, loyalty and faith. Remembering it keeps our hearts awake.",
    noha: "Majlis, noha and tears are our promise that Karbala will not be forgotten. Every land is Karbala, every day is Ashura.",
  },
  "faith-and-more": {
    manqabat: "Words of faith, love and good character, inspired by the path of the Ahlul Bayt ﵈.",
    noha: "Words of sorrow and reflection that soften the heart and turn it to Allah.",
  },
};
