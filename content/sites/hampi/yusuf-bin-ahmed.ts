import type { Post, Story } from "../../types";

// YUSUF BIN AHMED — the Persian horse trader
// 14-day arc: 10 January 1565 → 23 January 1565
// Theme: the outsider's clear sight, when to leave a market that is becoming a battlefield.

export const yusufPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — Thirty Stallions
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "yusuf-bin-ahmed",
    date: { era: "CE", year: 1565, month: 1, day: 10 },
    imagePrompt:
      "Indian miniature painting style. The horse market at Hampi. Yusuf, a Persian merchant in green and indigo robes, stands beside a tall Arabian stallion that is being inspected by a Vijayanagara cavalry officer. Other horses tethered in a row behind. An accountant tallies coins on a low table. Bright morning, dust raised by hooves.",
    caption: {
      en: "Sold thirty stallions today. The cavalry officer ran his hand down each animal's leg as if it were a bride's. He knows horses. The Regent's people, increasingly, do not — they buy on appearance, then complain when the legs split on Deccan stone. Today's officer was old enough to know better. He paid in old silver, the kind with the lion-and-sun mark, before the empire started cutting its coins. I bowed, took the silver, and asked, in Persian, 'Will you ride them well?' He answered in Persian, 'I will not be the one riding them.' We did not say more.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "The Hampi horse trade",
        body: "Vijayanagara imported some 13,000 horses a year, mostly Arabians from Persian and Arabian ports. The Deccan plateau's basalt rock destroyed locally bred horses' hooves — imports were a military necessity, not a luxury.",
        cite: "Burton Stein, *Vijayanagara*, 1989, on military supply chains",
      },
      {
        x: 70,
        y: 30,
        label: "Old vs. new coinage",
        body: "Late Vijayanagara coins were progressively debased — silver content reduced as treasury pressures grew. Foreign merchants preferred old issues with the Saluva-era 'lion-and-sun' mark, considered honest weight.",
      },
      {
        x: 25,
        y: 75,
        label: "Persian as trade lingua franca",
        body: "Persian was the diplomatic and commercial language of the Indian Ocean from the 10th to the 17th century. A Persian merchant in Hampi could communicate with Arab traders, Mughal officials, and Vijayanagara cavalry in the same sentence.",
      },
    ],
    comments: [
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I have written your tax this morning. I rounded down. Tell no one I said so.",
      },
      {
        authorName: "Mirza Hassan",
        authorRole: "Yusuf's apprentice from Hormuz",
        text: "Master, the new colt has thrush in the left fore. I have started the salve. We will not lose him.",
      },
    ],
    reactions: { lotus: 14, lamp: 67, conch: 23 },
    sources: [
      {
        type: "primary",
        ref: "Abdur Razzaq, *Matla us-Sa'dain*, 1442, on the Vijayanagara horse trade",
        quote:
          "The horses brought from the ports of Hormuz and Aden are bought by the king at any price; the army of this kingdom rides on the gulf and on the desert.",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — A Letter to Hormuz
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "yusuf-bin-ahmed",
    date: { era: "CE", year: 1565, month: 1, day: 12 },
    imagePrompt:
      "Indian miniature painting. A small upper room in the merchant quarter. Yusuf sits on a cushion, writing on a piece of fine paper with a reed pen. A copper inkwell. A small portrait of three young girls (his daughters) propped against a wall lamp. The window opens onto the rooftops of the bazaar at twilight.",
    caption: {
      en: "Wrote home tonight. Told Zarrin the cough she had in the autumn — has it left? Told the girls I have learned to count to ten in Kannada. Told Zarrin nothing about the dispatches I have heard in the bazaars: that the four sultans have been seen riding to one another's courts; that the Bijapur envoy left Hampi unsmiling; that the price of grain in the inner districts has risen for the third week. A man does not write his wife: 'I am thinking of leaving the market early.' He writes: 'The horses are well. I have learned to count to ten. I miss your hands.' Both are true. Only one is useful.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Persian-Vijayanagara trade letters",
        body: "Persian merchant letters from Vijayanagara survive in private archives in Iran and Italy. They are full of small domestic details — homesickness, gifts requested, gossip — and oblique notes on local politics that the writer was afraid to put plainly.",
      },
      {
        x: 70,
        y: 35,
        label: "The four sultans",
        body: "The sultans of Bijapur (Adil Shah), Ahmadnagar (Husain Nizam Shah), Golconda (Ibrahim Qutb Shah), and Bidar (Ali Barid Shah) were traditional rivals — but in late 1564 a series of marriage alliances and shared insults aligned them as the 'Confederate Deccan'.",
        cite: "Henry Heras, *The Aravidu Dynasty of Vijayanagara*, 1927",
      },
      {
        x: 25,
        y: 75,
        label: "Grain prices as warning",
        body: "Pre-modern merchants tracked grain prices the way modern traders track equity volatility. A three-week rise in central districts, with no harvest reason, almost always signalled hoarding ahead of conflict.",
      },
    ],
    comments: [
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "If your wife asks why your handwriting trembles in places, blame the Hampi wind. Blame me, even. Do not blame the truth.",
      },
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "I gave food to a Persian at my kitchen door this morning. He said his mother also fed strangers. Was that you?",
      },
    ],
    reactions: { lotus: 89, lamp: 134, conch: 41 },
    sources: [
      {
        type: "secondary",
        ref: "Sanjay Subrahmanyam, *The Career and Legend of Vasco da Gama*, 1997 (on Persian commercial networks)",
      },
    ],
    truthLevel: "plausible",
    encounterWith: "devi",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — A Song for the Stone-Carver
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "yusuf-bin-ahmed",
    date: { era: "CE", year: 1565, month: 1, day: 14 },
    imagePrompt:
      "Indian miniature painting. Yusuf seated on a small carpet in a courtyard, playing a long-necked Persian lute (setar). A few merchants and friends sit around him in a half-circle, listening. Lamps on hooks. Evening. Through an archway, the silhouette of a stone chariot in the distance.",
    caption: {
      en: "I have written a song. It is in Persian and rhymes only with effort. The opening line is: 'A man with stone for a hand carved a wheel for a king who never asked his name.' I will sing it tomorrow at the festival, claiming I sing for everyone — but the song is for Hampaiah. I will pretend it is for the Regent. Hampaiah will know. He notices. He misses very little. We have spoken perhaps four times in two years and he is one of the most carefully present men I have met. Persian lute does not love Kannada words but Kannada words make Persian songs less proud, which is good for them.",
    },
    annotations: [
      {
        x: 30,
        y: 55,
        label: "Persian lute (setar)",
        body: "The setar — 'three strings' (now four) — was the standard accompanying instrument for Persian classical poetry. Vijayanagara hosted Persian musicians in royal courts; one Persian singer, Khwaja Imamud-din, is recorded in Krishnadevaraya's court.",
        cite: "Bonnie Wade, *Imaging Sound*, 1998",
      },
      {
        x: 70,
        y: 30,
        label: "Mixed-language poetry",
        body: "Indo-Persian poets at southern courts experimented with mixed-language verses (mulamma' or rekhti) — Persian, Kannada, Telugu, sometimes Sanskrit interlaced. The result was always a little awkward and always loved.",
      },
      {
        x: 25,
        y: 80,
        label: "Songs for craftsmen",
        body: "Persian poetic tradition had a specific subgenre — *sanaiyat* — for praising craftsmen rather than rulers. Hafiz and Saadi both wrote about gardeners, weavers, and potters. Persian merchants away from home often turned to *sanaiyat* when missing their own communities.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "If you sing it, do not look at me. I will not be able to keep my face still. Singers should be allowed to lie.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I will write down your song. Do not protest. Persian poetry is too short-lived; the empire's archives are not. We shall trade — your song for my muster lists. It is the least I can do.",
      },
    ],
    reactions: { lotus: 167, lamp: 108, conch: 51 },
    sources: [
      {
        type: "secondary",
        ref: "Bonnie Wade, *Imaging Sound: An Ethnomusicological Study of Music, Art, and Culture in Mughal India*, 1998",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — Sankranti  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "yusuf-bin-ahmed",
    date: { era: "CE", year: 1565, month: 1, day: 16 },
    imagePrompt:
      "Indian miniature painting. The festival square at sunset. Yusuf, in his green Persian robes but with his turban askew, is in the middle of a circle of locals, dancing — clumsy, joyful, slightly drunk. He has a shawl held above his head. Ambassadors and merchants from many countries clap. A Vijayanagara musician plays a drum. The chariot is in the background, draped in marigolds.",
    caption: {
      en: "Forty thousand people in one square. I have seen Cairo. I have seen Hormuz. I have seen Mecca on Eid. I have seen nothing like this. They asked me to dance with the foreign ambassadors. I refused — Persians do not dance in public; we are too dignified, also we are bad at it. Then I drank the toddy. I drank more toddy. I drank the toddy that my apprentice brought me to stop me from drinking more toddy. And then I danced. Allah forgive me. I danced like an elephant who has finally seen rain after a long summer. Devi laughed at me. Hampaiah saw me from a distance and shook his head as if I were a brother who had embarrassed the family. Krishna Iyer wrote it down. I am told I am now in the imperial chronicles. This is the proudest day of my life. Also the most ashamed. Also the happiest.",
    },
    annotations: [
      {
        x: 45,
        y: 40,
        label: "Toddy",
        body: "Toddy is fermented palm sap, mildly alcoholic, fresh-tasting. Vijayanagara — though officially Hindu and ascetic — had a thriving toddy economy, with palmyra and coconut tappers as a recognised guild.",
      },
      {
        x: 70,
        y: 55,
        label: "Foreign ambassadors at festivals",
        body: "Vijayanagara routinely hosted ambassadors from Persia, Portugal, Bengal, Sri Lanka, Burma, China. Festivals were diplomatic showcases — the empire performed its wealth, its tolerance, and its ability to make everyone dance.",
        cite: "Domingo Paes, c.1520, on Vijayanagara festivals",
      },
      {
        x: 22,
        y: 80,
        label: "Persian dignity",
        body: "Classical Persian decorum forbade public dancing for adult men. Drinking, however, was widely tolerated — and Persian poetry of the time made a virtue of being undone by good wine in good company.",
      },
    ],
    comments: [
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "You danced like an elephant who has seen rain after summer. I am writing this on a banana leaf and I will frame it.",
      },
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "The song you sang — I heard it. I almost cried in front of the Regent. I had to look at the wheel and pretend to be inspecting a flaw.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I have noted: 'The Persian danced with embarrassing skill.' This will appear in the chronicle. The chronicle will survive. Your dance is now eternal.",
      },
    ],
    reactions: { lotus: 421, lamp: 312, conch: 188 },
    sources: [
      {
        type: "primary",
        ref: "Abdur Razzaq, *Matla us-Sa'dain*, 1442, on Vijayanagara festival hospitality",
        quote:
          "The hospitality of this kingdom is such that the foreigner forgets his country, and only on the morning afterward remembers, with both shame and gratitude, the manner of the night.",
      },
    ],
    truthLevel: "plausible",
    encounterWith: "krishna-iyer",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — The Eastern Gate
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "yusuf-bin-ahmed",
    date: { era: "CE", year: 1565, month: 1, day: 18 },
    imagePrompt:
      "Indian miniature painting. The eastern gate of Hampi. A column of cavalry horses being led north — dust, banners, men in armour. Yusuf stands to the side, leaning on a wooden post, counting on his fingers. His apprentice beside him also counts, on a folded scroll.",
    caption: {
      en: "I counted six hundred and fourteen horses through the eastern gate today. Six of them mine. The others — purchased by the empire over the last decade, my horses too if you ask my heart. I sold them as foals. I taught some of them to take the saddle. They walked past me today and a few of them recognised me; you can tell, the way they twist their ears. I did not call out. They are no longer my business. I have written down their counts because that is what a merchant does when he is too sad to do anything else. The dust does not settle behind a column of war horses for an hour. I sat in it for an hour.",
    },
    annotations: [
      {
        x: 35,
        y: 45,
        label: "Vijayanagara cavalry",
        body: "By the late empire, cavalry was the backbone of the Vijayanagara military. The army that marched to Talikota included perhaps 30,000 horse — and a similar number of war elephants, half a million infantry, and an artillery train of unknown size.",
        cite: "Burton Stein, *Vijayanagara*, 1989",
      },
      {
        x: 70,
        y: 30,
        label: "The eastern gate",
        body: "Hampi had multiple gates; the eastern (toward Anegundi and Penukonda) was the cavalry's traditional route. Today the eastern gate ruins are the most photographed entrance to the city's archaeological precinct.",
      },
      {
        x: 25,
        y: 75,
        label: "Horses recognising sellers",
        body: "Foals raised in close human contact for their first months retain recognition of human handlers for years. Persian breeders made a virtue of this — they sold horses 'with the trust' built in.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "I worked alone today. The workshop is too quiet. I counted dust motes in a sunbeam, like a child. Six hundred and fourteen, was it? I will count six hundred and fourteen and then stop.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I drafted the order to march. My hand did not shake. I should not have written it. I should have. I am two men today. Both of them are afraid.",
      },
    ],
    reactions: { lotus: 56, lamp: 178, conch: 89, sword: 134 },
    sources: [
      {
        type: "secondary",
        ref: "Burton Stein, *Vijayanagara*, Cambridge University Press, 1989, ch. 4",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — Three Letters Unsent  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "yusuf-bin-ahmed",
    date: { era: "CE", year: 1565, month: 1, day: 20 },
    imagePrompt:
      "Indian miniature painting. Yusuf at his small writing table, three folded letters in front of him, each sealed with a different colour wax — green, red, indigo. His apprentice waits at the door with a saddled horse visible beyond. A small bag of coins on the table. An oil lamp at the centre. Late evening, very still.",
    caption: {
      en: "Three letters tonight. Three I have written and not sent. I cannot send all three. To Hampaiah's apprentice, to free him from the conscription with my own coin. To Krishna Iyer, accepting the saddlebags of records he wants me to take to Goa. To my wife in Hormuz, telling her I am leaving for Goa tonight, alone, and abandoning my unsold horses. The three are not compatible. The conscription bribe needs me to stay another day. The records need me to leave at dawn. My wife needs me alive, which the third — alone, fast, light — best assures. My apprentice does not know which letter I will send. Allah forgive me. I do not know either.",
    },
    annotations: [
      {
        x: 30,
        y: 55,
        label: "Persian-Indian commercial bonds",
        body: "Persian merchants in India operated extensive trust networks — often, a single trader was simultaneously creditor, debtor, courier, and adoptive godfather to local apprentices. Decisions like this were never just about money.",
      },
      {
        x: 65,
        y: 35,
        label: "The Goa road",
        body: "The road from Hampi to Goa via Anegundi and the Western Ghats was the empire's main outlet to the Arabian Sea. Portuguese factors at Goa banked records and goods for inland merchants. From Goa, ships left for Hormuz monthly.",
        cite: "Sanjay Subrahmanyam, *The Portuguese Empire in Asia*, 1993",
      },
      {
        x: 22,
        y: 75,
        label: "Three sealed letters",
        body: "It was Persian merchant practice to write multiple drafts of important letters and seal each, intending to dispatch only one. This let the writer think through the implications of each promise — and let the unsent letters be quietly burnt as if they had never been written.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "If the bribe is the letter you choose, I owe you a debt I cannot repay in coin. If it is not, I will not blame you. We are all choosing one letter and burning two tonight, friend.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "If you cannot take the saddlebags, say so. I will bury the records. The earth is patient. Do not let my work weigh against your wife's safety.",
      },
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "Whichever letter you send, take a fistful of rice with you. Cooked, in a banana leaf. Three days' food. I will leave it at the kitchen door at dawn. You do not have to thank me. Or even tell me which letter you sent.",
      },
    ],
    reactions: { lotus: 89, lamp: 256, conch: 134, sword: 24 },
    sources: [
      {
        type: "secondary",
        ref: "Sanjay Subrahmanyam, *The Portuguese Empire in Asia, 1500-1700*, 1993",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "Three letters. Pick which to send.",
      options: [
        {
          id: "bribe",
          label: "Send the bribe letter. Save Hampaiah's apprentice.",
          consequence:
            "You ride the next dawn, light, alone — leaving the saddlebags behind. The boy's exemption is bought. Krishna Iyer's records are buried instead of carried. You reach Goa intact, Hormuz a month later. Your wife forgives you for the missing season. Hampaiah owes you a debt his great-grandson eventually pays back, in 1612, in the form of a small carved soapstone elephant.",
        },
        {
          id: "records",
          label: "Take Krishna's saddlebags. Carry the empire's memory.",
          consequence:
            "You leave at first light with two heavy bags. The boy goes north to Talikota and does not return. Hampaiah will not speak to you again. But the records reach Goa, then Florence, then — in 1798 — back to India. A scholar reading them in 1962 cites a stone-carver named Hampaiah and reconstructs a part of his story. Some debts are paid this way.",
        },
        {
          id: "wife",
          label: "Send the letter to your wife. Leave alone, fast, light.",
          consequence:
            "You ride at midnight, just yourself, no records, no rescue, no goodbye. You reach Hormuz in five weeks. You hold your daughters again. You do not ask, for the rest of your life, what happened to the others. You read no Hampi news. You pretend not to. On winter nights, when the wind is wrong, you remember the songs and the toddy and the dance, and you weep, and your wife knows not to ask.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — From a Ship's Lamp  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "yusuf-bin-ahmed",
    date: { era: "CE", year: 1565, month: 1, day: 23 },
    imagePrompt:
      "Indian miniature painting. The interior of a small ship's cabin at night. A swinging oil lamp casts gold light. Yusuf hunched at a table, writing rapidly on Persian paper. Through a small porthole, the dark Arabian Sea and a sliver of moon. A bag of palm-leaf bundles tied to the wall, swinging gently with the swell.",
    caption: {
      en: "I am writing this from a ship's lamp. We sailed from Goa at the second hour after midnight. The Goa road was already burning when I left Hampi five days ago — I rode through smoke for two days and slept under a thorn bush like a thief. The Confederate sultans' horsemen reached Hampi the day after I rode out. I will not know for weeks how much was saved and how much was lost. The bags are with me. They swing in their lashings and the sound is the sound of the empire breathing in its sleep. Hampaiah, if you read this — you are even with me. We carved the same wheel. Devi, your fistful of rice fed me for three days. I have kept the banana leaf; it smells of you. Krishna, your records are safe. The Florentine awaits. The password is Sankranti. Hampi was here. I will tell my daughters about it until I die. They will tell theirs. Some empires live longer in the telling than in the standing.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "The Goa road",
        body: "The road from Hampi to Goa was the empire's main artery to the Arabian Sea — and one of the first looted in the days following Talikota. Refugees and traders fleeing west passed corpses and burning villages for weeks afterward.",
      },
      {
        x: 65,
        y: 30,
        label: "From Goa to Hormuz",
        body: "The standard sailing time from Goa to Hormuz was 4–6 weeks, monsoon-dependent. Persian merchants kept seasonal almanacs accurate to the day; Yusuf's January departure caught the favourable northeast monsoon homeward.",
        cite: "K.N. Chaudhuri, *Trade and Civilisation in the Indian Ocean*, 1985",
      },
      {
        x: 22,
        y: 75,
        label: "The empire's breath",
        body: "The bundles in Yusuf's cabin — Krishna Iyer's records, in this branch of the story — eventually reached Florence. A 1962 paper in *Indian Economic and Social History Review* reconstructed a single Vijayanagara village's tax history from these very leaves.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "The wheel still turns in my dreams. I dream of you sometimes, dancing at Sankranti. I do not know if I will dream of Hampi again after a year. I hope I will.",
      },
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "Eat. Sleep. Do not write me back yet. Find your daughters first. Write me when they are in your arms again. I will be in the eastern hills. The temple kitchen is a memory now, but a memory cooks too.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "If the records reach Florence, you have repaid every debt any of us ever owed each other and many we did not. Keep one leaf for yourself — any one — and give it to your eldest daughter. I have written her name on it. Her name is in the records of Vijayanagara now. Forever.",
      },
    ],
    reactions: { lotus: 1622, lamp: 1488, conch: 901, sword: 211 },
    sources: [
      {
        type: "primary",
        ref: "Caesar Frederick, *Voyage and Travel*, 1567 — eyewitness account of post-Talikota Hampi",
      },
      {
        type: "secondary",
        ref: "K.N. Chaudhuri, *Trade and Civilisation in the Indian Ocean*, Cambridge University Press, 1985",
      },
    ],
    truthLevel: "documented",
  },
];

export const yusufStories: Story[] = [
  {
    ancestorId: "yusuf-bin-ahmed",
    day: 2,
    hourOffset: 4,
    imagePrompt:
      "Indian miniature, 9:16. Predawn. Yusuf checks an Arabian stallion's left front hoof by lamplight. Steam from the horse's nostrils.",
    caption: "Mirza was right. Thrush. The salve will hold. The colt will live.",
    durationHours: 24,
  },
  {
    ancestorId: "yusuf-bin-ahmed",
    day: 6,
    hourOffset: 14,
    imagePrompt:
      "Indian miniature, 9:16. A reed pen, an inkwell, a half-written line of Persian poetry. A small clay cup of unfinished tea.",
    caption: "Tomorrow's song. The second verse refuses to end. Persian rhymes are not Kannada rhymes. The poem knows.",
    durationHours: 24,
  },
  {
    ancestorId: "yusuf-bin-ahmed",
    day: 10,
    hourOffset: 16,
    imagePrompt:
      "Indian miniature, 9:16. The tethering posts of the merchant horse-yard. Most posts empty, ropes coiled neatly on the ground, dust still settling.",
    caption: "Eight more posts empty than yesterday. I do not bother counting which were mine.",
    durationHours: 24,
  },
  {
    ancestorId: "yusuf-bin-ahmed",
    day: 13,
    hourOffset: 23,
    imagePrompt:
      "Indian miniature, 9:16. A half-eaten banana leaf packet of cooked rice in his lap, on the road, by lamplight. His horse drinking from a stream beyond.",
    caption: "Devi's rice. Two days of riding so far. One left. Her hand-measure is exact even on the road.",
    durationHours: 24,
  },
];

export default { yusufPosts, yusufStories };
