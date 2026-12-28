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
    manqabat: "Praise belongs to Allah alone, the Most Merciful. These words thank Him and ask Him for help, through the love of His Prophet ﵌ and family.",
    noha: "When the heart is broken, it turns to Allah. These are prayers said with tears, hoping in His mercy.",
  },
  "prophet-muhammad": {
    facts: [born("17 Rabi al-Awwal", "Year of the Elephant, Makkah"), passed("28 Safar, 11 AH", "In Madinah, aged 63"), rests("Madinah", "Under the Green Dome")],
    manqabat: "The last Messenger of Allah, sent as a mercy to all worlds. Even before his mission, people called him al-Amin, the Trustworthy. He forgave his enemies, fed the hungry, honoured daughters and stood up when Fatima ﵍ entered.\n\nHe told us he was leaving two treasures: the Book of Allah and his Ahlul Bayt ﵈. Whoever holds on to both will never go astray. Salawat upon him and his family.",
    noha: "He bore insults, stones and hunger to guide us. Then came 28 Safar, and Madinah lost its light. Fatima ﵍ wept without rest, and Ali ﵇ washed and buried the body of the one who had raised him.\n\nSoon the door of his daughter was attacked, and years later his grandsons were poisoned and slaughtered. O Messenger of Allah, we offer you our tears for what was done to your family.",
  },
  "abu-talib": {
    facts: [born("35 years before", "The Year of the Elephant, Makkah"), passed("26 Rajab, 4 BH", "Year 10 of the mission"), rests("Makkah", "Al-Hajun Cemetery")],
    manqabat: "The uncle who became a father to the orphan Muhammad ﵌, and the father of Imam Ali ﵇. A chief of Quraysh, honoured and wise, he loved his nephew more than his own life.\n\nWhen the chiefs of Makkah demanded that he give up the Prophet ﵌, he refused. He suffered with him through the hungry years of the valley. Shia Muslims honour him as a true believer and the first shield of Islam.",
    noha: "For forty years he guarded Muhammad ﵌, at night even moving him from bed to bed to keep him safe. Years of siege in the valley broke his health, and soon after he left this world.\n\nLady Khadija ﵍ passed away in the same year, and the Prophet ﵌ named it the Year of Sorrow. Without his guardian, enemies grew bold. We remember the faithful protector with love and grief.",
  },
  "imam-ali": {
    facts: [born("13 Rajab, 23 BH", "Inside the Kaaba"), martyred("21 Ramadan, 40 AH", "Struck while praying in Kufa"), rests("Najaf, Iraq", "Imam Ali Shrine")],
    manqabat: "The first Imam, born in the House of Allah. He was the first man to accept Islam, slept in the Prophet’s ﵌ bed to save him, and won Badr, Uhud, Khandaq and Khaybar. At Ghadir the Prophet ﵌ said, “For whomever I am master, Ali is his master.”\n\nLion in battle, yet he wept in prayer, ate dry bread and carried food to orphans. Nahj al-Balagha keeps his wisdom alive. To love him is faith. Ya Ali ﵇!",
    noha: "In the dawn of 19 Ramadan, while he bowed to his Lord in the mosque of Kufa, a poisoned sword struck his head. He cried, “By the Lord of the Kaaba, I have succeeded.”\n\nFor two days Zainab ﵍ and his sons watched the poison spread, and on 21 Ramadan he was gone. He was buried secretly at night. The orphans of Kufa waited with empty bowls for the kind man who never came again.",
  },
  "bibi-fatima": {
    facts: [born("20 Jamadi al-Thani", "8 BH, Makkah"), martyred("3 Jamadi al-Thani, 11 AH", "Madinah, at about 18"), rests("Madinah", "Her grave is still hidden")],
    manqabat: "The beloved daughter of the Prophet ﵌ and the leader of the women of all worlds. He said, “Fatima is a part of me,” and kissed her hand with respect.\n\nShe ground wheat until her hands were sore, gave her food to the poor for three days, and prayed for her neighbours before herself. Wife of Ali ﵇, mother of Hasan, Hussain, Zainab and Umm Kulthum ﵈. Her Tasbih still sweetens our prayers.",
    noha: "After her father, sorrow did not leave her. Her home was attacked, she was wounded, her unborn son Mohsin was lost, and her right to Fadak was taken. She cried until her last days.\n\nStill young, she asked Ali ﵇ to wash her and bury her at night, away from those who had hurt her. He obeyed with a breaking heart. Even today we do not know where to weep at her grave.",
  },
  "imam-hasan": {
    facts: [born("15 Ramadan, 3 AH", "Madinah"), martyred("28 Safar, 50 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "The second Imam, first child of Ali and Fatima ﵉. The Prophet ﵌ carried him on his shoulders and called him and Hussain ﵇ the leaders of the youth of Paradise.\n\nHe was so generous that he is called Karim-e-Ahlul Bayt: he shared all he owned more than once, and walked to Hajj many times. When war would only have destroyed the believers, he chose a treaty with great patience and saved the faith.",
    noha: "His own soldiers wounded him and called him names, and he bore it in silence. At last poison was given to him inside his own home. Pieces of his liver came out, while Zainab ﵍ held the basin.\n\nArrows were shot at his funeral, and he was not allowed to rest beside his grandfather. Today his grave in Baqi lies under open sky, without a dome or a lamp.",
  },
  "imam-hussain": {
    facts: [born("3 Shaban, 4 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Karbala"), rests("Karbala, Iraq", "Imam Hussain Shrine")],
    manqabat: "The third Imam and the Master of Martyrs. The Prophet ﵌ said, “Hussain is from me and I am from Hussain,” and called him a leader of the youth of Paradise.\n\nWhen Yazid demanded his loyalty, he refused to bow to a tyrant. With about seventy-two companions he saved the religion of his grandfather. He teaches us dignity, prayer and courage. He is the lamp of guidance and the ark of safety. Labbaik ya Hussain!",
    noha: "Water was stopped from the 7th of Muharram. On Ashura he carried his friends, his brothers, his sons, even his thirsty baby, one by one.\n\nThen he stood alone. Wounded all over, he fell on the burning sand and was beheaded while remembering Allah. His body lay unburied, his tents were burnt, his family was chained. Every tear for him is a promise that we will never forget.",
  },
  "bibi-zainab": {
    facts: [born("5 Jamadi al-Awwal", "5 AH, Madinah"), passed("15 Rajab, 62 AH", "About a year and a half after Karbala"), rests("Damascus, Syria", "Sayyida Zainab Shrine")],
    manqabat: "Daughter of Ali and Fatima ﵉, named by the Prophet ﵌. Learned and deeply devoted, she taught the women of Kufa the Quran and never missed her night prayer.\n\nAfter Karbala she protected the orphans and saved the life of Imam Sajjad ﵇. In the court of Yazid she spoke like her father, without fear. Asked what she saw, she said, “I saw nothing but beauty.” Because of her, the world knows Hussain ﵇.",
    noha: "In one day she lost her brothers, sons and nephews. From a small hill she watched Hussain ﵇ fall. By night her tents were burning and she was gathering frightened children.\n\nHer veil was snatched, her arms were tied, and she was paraded through Kufa and Sham. Yet she did not break, and even then did not leave her night prayer. Who has carried more sorrow than Zainab ﵍?",
  },
  "hazrat-abbas": {
    facts: [born("4 Shaban, 26 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Beside the Euphrates"), rests("Karbala, Iraq", "Al-Abbas Shrine")],
    manqabat: "Son of Imam Ali ﵇ and Umm al-Banin. So handsome that he is called Qamar Bani Hashim, the Moon of the Hashimites, and so brave that enemies feared his name.\n\nHe never stopped serving Hussain ﵇ and called him “my master”. He refused a promise of safety from the enemy and chose loyalty. Flag-bearer and water-carrier of Karbala, he is Bab al-Hawaij, the door through which needs are answered.",
    noha: "Sakina’s ﵍ water-skin in his hand, he broke through to the Euphrates. He lifted water to his lips, remembered the thirsty children, and let it fall.\n\nOn the way back both his arms were cut. He held the water-skin in his teeth until an arrow pierced it. Then he fell, and Hussain ﵇ said his back was broken. The children waited for their uncle, and for water that never came.",
  },
  "ali-akbar": {
    facts: [born("11 Shaban, 33 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Karbala"), rests("Karbala, Iraq", "At his father’s feet")],
    manqabat: "The elder son of Imam Hussain ﵇ and Umm Layla. In face, manners and speech he was the closest of all people to the Prophet ﵌. When the family longed to see the Messenger, they looked at Akbar ﵇.\n\nOn the way to Karbala he asked his father, “Are we not on the truth?” When the answer was yes, he said, “Then we do not fear death.” A model for every young believer.",
    noha: "His was the voice of the call to prayer on the morning of Ashura. He was the first of Bani Hashim to go out, and his father looked after him with tears.\n\nThirsty, he fought until a spear and many swords brought him down. Hussain ﵇ placed his cheek on his son’s cheek and said, “After you, dust on this world.” Umm Layla’s dreams lay in the sand.",
  },
  "hazrat-qasim": {
    facts: [born("Madinah", "Exact date not recorded"), martyred("10 Muharram, 61 AH", "Before coming of age"), rests("Karbala, Iraq", "With the martyrs")],
    manqabat: "The young son of Imam Hasan ﵇, raised in the love of his uncle Hussain ﵇. He carried his father’s courage and gentle face.\n\nOn the night before Ashura, Imam Hussain ﵇ asked him how he saw death. He answered that for the truth it was “sweeter than honey”. A child in age and a giant in faith, he teaches our youth whom to stand with.",
    noha: "His uncle did not want to let him go. He held him and they wept, until Qasim ﵇ kissed his hands and won permission. No armour was made for one so small.\n\nStruck down, he called, “O uncle!” Horses ran over his body in the fight. Hussain ﵇ carried him to the tents, the boy’s feet touching the ground, and laid him beside Akbar ﵇.",
  },
  "ali-asghar": {
    facts: [born("60 AH", "Madinah"), martyred("10 Muharram, 61 AH", "Still a suckling baby"), rests("Karbala, Iraq", "Beside his father")],
    manqabat: "Also called Abdullah, the youngest son of Imam Hussain ﵇ and Lady Rubab. He had no sword and could not speak, yet he became the clearest proof of Karbala.\n\nAny heart, of any faith, understands that a thirsty baby is innocent. The smallest soldier showed the world who stood for mercy and who stood for cruelty. His small hands open great doors for those who call.",
    noha: "His mother had no milk left after days of thirst. Imam Hussain ﵇ lifted him before the army and asked for a little water for the child.\n\nThe answer was an arrow. It struck the baby’s throat as he lay in his father’s arms. Hussain ﵇ dug a small grave behind the tents. The cradle is empty, and Rubab still rocks it with her tears.",
  },
  "bibi-sakina": {
    facts: [born("Madinah", "Daughter of Lady Rubab"), { label: "Captivity", value: "Sham, 61 AH", note: "With the family after Ashura" }, { label: "Remembered in", value: "Damascus, Syria", note: "Where mourners visit" }],
    manqabat: "The dear daughter of Imam Hussain ﵇ and Lady Rubab. Her father spoke of her and her mother with great love, and said a house with them in it was dear to him.\n\nIn our mourning tradition she is the little one who loved to sleep on his chest, and who trusted her uncle Abbas ﵇ to bring water. Her name stands for the pure love of a child for her father.",
    noha: "She waited at the tent for water, and saw neither her uncle nor her father return. Her earrings were snatched and her face was struck.\n\nMourners tell how, in the dark prison of Sham, she cried for her father until his blessed head was brought to her. She held it, spoke to it, and became silent forever. Every child’s cry reminds us of Sakina ﵍.",
  },
  "imam-sajjad": {
    facts: [born("5 Shaban, 38 AH", "Madinah"), martyred("25 Muharram, 95 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "The fourth Imam, Zain al-Abideen, the beauty of worshippers. He prostrated so much that he was called al-Sajjad.\n\nSahifa Sajjadiya, his book of prayers, still teaches us how to speak to Allah, and his Treatise of Rights teaches us how to treat people. At night he carried bread on his back to poor homes, and they learned who fed them only after he had gone.",
    noha: "Too ill to fight at Karbala, he saw everything. Chains on his neck and feet, he walked behind the heads of his loved ones to Kufa and Sham, and there he told the people who he was until they wept.\n\nFor the rest of his life, when water was brought to him, he cried: my father was killed thirsty. He left this world by poison, and rests in Baqi.",
  },
  "imam-baqir": {
    facts: [born("1 Rajab, 57 AH", "Madinah"), martyred("7 Dhul Hijjah, 114 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "The fifth Imam, grandson of both Imam Hasan and Imam Hussain ﵉. He is called al-Baqir because he split open knowledge and brought out its treasures.\n\nScholars travelled from far lands to sit before him. He taught the Quran, law and good character, and built the school that his son Imam Sadiq ﵇ made famous. He worked on his own land and was generous to all.",
    noha: "A small child at Karbala, he knew thirst, fire and the road of captivity to Sham. Those scenes never left his eyes.\n\nThe rulers feared his knowledge, troubled him and at last poisoned him. He asked that mourning be held for him at Mina during Hajj, so that people would remember what was done to the family of the Prophet ﵌.",
  },
  "imam-sadiq": {
    facts: [born("17 Rabi al-Awwal", "83 AH, Madinah"), martyred("25 Shawwal, 148 AH", "Poisoned in Madinah"), rests("Jannat al-Baqi", "Madinah")],
    manqabat: "The sixth Imam, al-Sadiq, the Truthful. Thousands narrated from him, and Shia law is called Jafari after his name. He taught religion, and students also asked him about medicine, nature and the stars.\n\nHe told his followers: be an adornment for us, not a shame. Call people to goodness by your honesty and prayer, not only by your tongue.",
    noha: "The ruler Mansur dragged him from his home again and again, even at night, an old man walking before horses. His house was set on fire.\n\nAt last poisoned grapes ended his life. In his final moments he warned that our intercession will not reach one who takes prayer lightly. We mourn our teacher whose grave in Baqi has no roof.",
  },
  "imam-kazim": {
    facts: [born("7 Safar, 128 AH", "Abwa, near Madinah"), martyred("25 Rajab, 183 AH", "Poisoned in a Baghdad prison"), rests("Kazimayn, Iraq", "Al-Kazimayn Shrine")],
    manqabat: "The seventh Imam, al-Kazim, the one who swallows his anger. To people who hurt him he replied with kindness and gifts, until they became his friends.\n\nHe recited the Quran in a voice that moved listeners to tears and spent long nights in prostration. Known as Bab al-Hawaij, the door of answered needs, he is loved by all who come to him with a heavy heart.",
    noha: "Harun took him from the side of his grandfather’s grave and moved him from one prison to another for years, far from his children.\n\nEven the guards were softened by his worship. At last he was poisoned in chains. His body was left on the bridge of Baghdad and mocked, until his lovers buried him with honour. Peace be upon the prisoner.",
  },
  "imam-raza": {
    facts: [born("11 Dhul Qadah, 148 AH", "Madinah"), martyred("Last day of Safar, 203 AH", "Poisoned in Tus"), rests("Mashhad, Iran", "Imam Raza Shrine")],
    manqabat: "The eighth Imam, al-Rida. Scholars of many religions came to debate with him, and he answered each from his own book with calm and respect.\n\nAt Nishapur he taught that “There is no god but Allah” is a fortress, and that accepting the Imam is among its conditions. He ate with his servants and helped the poor in secret. Lovers call him Zamin, the guarantor.",
    noha: "Mamun forced him to leave Madinah and made him heir in name only. He asked his family to weep for him, knowing he would not return.\n\nHis sister Masuma ﵍ set out to find him and passed away in Qom. In a strange land he was poisoned, and he lay alone in pain until his son came. We weep for the Imam who was far from home.",
  },
  "imam-taqi": {
    facts: [born("10 Rajab, 195 AH", "Madinah"), martyred("30 Dhul Qadah, 220 AH", "Poisoned, at 25"), rests("Kazimayn, Iraq", "Beside his grandfather")],
    manqabat: "The ninth Imam, al-Taqi the pious and al-Jawad the generous. Imam Raza ﵇ called him a child of great blessing.\n\nHe became Imam when he was only about eight, like Prophet Isa ﵇ who spoke in the cradle. In the court of the caliph, the greatest judge questioned him and was left with no answer. No one who asked at his door went away empty.",
    noha: "Separated from his father as a child, he was later called to Baghdad and kept under the eyes of the rulers.\n\nPoison was given to him inside his own house, and he was left burning with thirst. At only twenty-five, the youngest of the Imams to be martyred left this world. We remember his thirst and the thirst of Karbala.",
  },
  "imam-naqi": {
    facts: [born("15 Dhul Hijjah, 212 AH", "Near Madinah"), martyred("3 Rajab, 254 AH", "Poisoned in Samarra"), rests("Samarra, Iraq", "Al-Askari Shrine")],
    manqabat: "The tenth Imam, al-Naqi the pure and al-Hadi the guide. He led the believers for about thirty-four years and kept them connected through trusted deputies.\n\nHe gave us Ziyarat Jamia al-Kabira, one of the most beautiful ways to greet and to know the Imams. Even cruel rulers stood up in awe at his calm and noble face.",
    noha: "Mutawakkil forced him out of Madinah to Samarra, a town of soldiers, and watched him for about twenty years. His house was searched at night.\n\nThat ruler also destroyed the grave of Imam Hussain ﵇ and punished its visitors, which wounded the Imam’s heart. At last he was poisoned, far from the city of his grandfather.",
  },
  "imam-askari": {
    facts: [born("8 Rabi al-Thani", "232 AH, Madinah"), martyred("8 Rabi al-Awwal, 260 AH", "Poisoned in Samarra"), rests("Samarra, Iraq", "Al-Askari Shrine")],
    manqabat: "The eleventh Imam, al-Askari, named after the army quarter where he was kept. He is the father of the awaited Imam Mahdi ﵇.\n\nThough guarded closely, he answered questions, sent letters and trained his followers to trust their deputies and scholars, preparing them with love for the time of occultation. He counted the Ziyarat of Arbaeen among the signs of a believer.",
    noha: "His short life passed under watch and in prisons. He could meet his own followers only with great difficulty.\n\nAt about twenty-eight he was poisoned. His young son prayed over him and then had to be hidden from those who wished to kill him. To the Imam of our time we offer condolences for his father.",
  },
  "imam-mahdi": {
    facts: [born("15 Shaban, 255 AH", "Samarra"), { label: "Today", value: "Alive, in occultation", note: "Major occultation since 329 AH" }, { label: "Our hope", value: "He will return", note: "To fill the earth with justice" }],
    manqabat: "The twelfth Imam, the Imam of our time. He became Imam in 260 AH. For about seventy years he guided through four deputies; then the Major Occultation began.\n\nLike the sun behind clouds, we do not see him, yet his light reaches us. The Prophet ﵌ promised he will fill the earth with justice as it was filled with wrong. We wait with good deeds and pray: may Allah hasten his return.",
    noha: "O our Imam, how long must we wait? Ziyarat Nahiya tells of your grief: that you weep for Hussain ﵇ morning and evening.\n\nYou see the oppressed, and the broken graves of Baqi still wait for you. In every majlis we hope you are near. Come, son of Zahra ﵍, and comfort the hearts that cry for Karbala.",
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
