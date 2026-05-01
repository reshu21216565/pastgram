import type { Post, Story } from "../../types";

// KARIM BEG — Bukharan lapis & turquoise merchant
// 14-day arc: 10 July 1644 → 23 July 1644
// Theme: an old merchant's last caravan, the road home, when to stop coming back.

export const karimBegPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — The Twenty-Sixth Caravan
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "karim-beg",
    date: { era: "CE", year: 1644, month: 7, day: 10 },
    imagePrompt:
      "Mughal miniature painting style. The Yamuna-bank serai (caravanserai) at dawn. A dusty caravan of camels — perhaps fifteen — settling into the stables. Karim Beg, a weather-beaten Bukharan merchant in long indigo coat with fur collar despite the summer, supervises the unloading of leather-wrapped bundles. The innkeeper greets him with a copper cup. The white scaffolded dome of the Taj visible in the distance across the river.",
    caption: {
      en: "Twenty-sixth caravan. Twelfth year. Fifteen camels, eight muleteers, one nephew, twenty-two leather bundles of lapis from Sar-e-Sang and three of Khorasan turquoise. We crossed the Sutlej four days ago. We crossed the Chambal yesterday. Sahib Jagdish — the innkeeper — greeted me with the same copper cup he keeps for me. He has held it for me since 1632. He says it is older than the Taj. He is correct. We are all older than the Taj. The Taj is younger and bigger and is going to outlast all of us.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Caravanserai",
        body: "A *serai* was a fortified courtyard inn for trade caravans. The Mughal empire built more than 2,500 of them along its main trade routes — at standard intervals of about 25 km, a single day's travel. Many had Persian or Central Asian innkeepers serving merchant clients of their own community.",
        cite: "Stephen Frederic Dale, *Indian Merchants and Eurasian Trade*, 1994",
      },
      {
        x: 70,
        y: 30,
        label: "Sar-e-Sang",
        body: "The Sar-e-Sang ('Place of Stone') mines in Badakhshan, Afghanistan, are the oldest continuously worked lapis lazuli mines in the world. They have produced almost all the lapis used in human civilisation for nine thousand years.",
      },
      {
        x: 25,
        y: 75,
        label: "The copper cup",
        body: "Returning merchants in Persianate trading culture had standing arrangements with their innkeepers — a personal cup, a particular room, a usual meal. These were not transactions; they were small acts of recognition that survived years and bridges and politics.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "Mir-sahib looked at your bundles this morning. He grunted approvingly. From Mir-sahib that is a feast. Welcome back, Karim-beg. The petals you brought twelve years ago are now flowers. Some of them are mine.",
      },
      {
        authorName: "Sahib Jagdish",
        authorRole: "innkeeper, Yamuna-bank serai",
        text: "Beg-sahib, your usual room. The cot is short for a Bukharan but you are no longer a young man and your knees are no longer ambitious. Welcome.",
      },
    ],
    reactions: { lotus: 67, lamp: 89, conch: 23 },
    sources: [
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, c.1648, on imperial purchases of Badakhshan lapis",
      },
      {
        type: "secondary",
        ref: "Stephen Frederic Dale, *Indian Merchants and Eurasian Trade, 1600-1750*, Cambridge University Press, 1994",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — A Khyber Rumour
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "karim-beg",
    date: { era: "CE", year: 1644, month: 7, day: 12 },
    imagePrompt:
      "Mughal miniature painting. The serai courtyard at evening. Karim Beg sits cross-legged on a small carpet with three other merchants — a Persian, a Punjabi, an Afghan — sharing a hookah. A small map is spread between them. Their faces are serious. A few lamps lit. Camels in the background settling for the night.",
    caption: {
      en: "Three merchants joined me at the carpet tonight. Hookah. Tea. A Punjabi from Lahore. A Persian from Isfahan, by way of Kandahar. An Afghan from Peshawar — old, like me, with the same complaint about knees. The Peshawari brought news. The Khyber has been bad this season. Two caravans lost in May; another harassed in June. Local clans are not paying tribute to the empire's outposts and the outposts are not riding out the way they used to. He says the route I have taken twenty-six times is no longer safe to take twice. He looked at me when he said it. He drank tea. He waited. The Punjabi shrugged. The Persian said: 'Sindh is slower but Sindh is alive.' I said nothing. I drank tea. The smoke of the hookah was the colour of a memory I have been trying not to consult.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "The Khyber Pass",
        body: "The Khyber connected Mughal India to Central Asia and Persia. It was the empire's main caravan artery for goods like Badakhshan lapis, Bukharan horses, and Persian gem-cut work. Local Pashtun tribes provided safe passage for tribute; when Mughal authority weakened, banditry rose.",
        cite: "Jos Gommans, *Mughal Warfare*, 2002",
      },
      {
        x: 70,
        y: 30,
        label: "The Sindh route",
        body: "An alternative caravan route ran south-west via Multan and Sindh, then by sea from Thatta to Hormuz. Slower (an extra eight weeks) but safer in periods of unrest in the north-west.",
      },
      {
        x: 22,
        y: 75,
        label: "Cross-merchant councils",
        body: "Caravan merchants of different nationalities met regularly at serais to share intelligence about routes, weather, and political risks. These informal councils were the empire's most effective trade-news networks — usually faster than imperial dispatches.",
      },
    ],
    comments: [
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "I have heard things in the corridors that match what your Peshawari said. I cannot say more. Move with care, Beg-sahib. Some of us at the centre know less than some of you at the edge.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I do not know the Khyber. I know that men who do not return are remembered by the same kind of women — wives, mothers, sisters. Whichever route you take, take it home. We need our merchants to come back.",
      },
    ],
    reactions: { lotus: 23, lamp: 89, conch: 134, sword: 56 },
    sources: [
      {
        type: "secondary",
        ref: "Jos Gommans, *Mughal Warfare: Indian Frontiers and High Roads to Empire, 1500-1700*, Routledge, 2002",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — The Apprentice's Hands
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "karim-beg",
    date: { era: "CE", year: 1644, month: 7, day: 14 },
    imagePrompt:
      "Mughal miniature painting. The inlay workshop's outer threshold. Karim Beg, in indigo coat, watches through the doorway as Bishan — the young apprentice — sets a small piece of lapis into a marble panel. Mir Abd-ul Karim stands with Karim Beg, gesturing slightly. Late morning light on the marble.",
    caption: {
      en: "Mir-sahib invited me into the workshop today. He does this perhaps once a year, with old suppliers. He pointed to a young man at a side bench setting a single lapis petal into the corner of a panel. He said: 'This is from your last caravan. Watch.' I watched. The boy held the petal in his fingers for almost a full minute before lowering it. I have seen masters do the same. I have seen masters who did the same go on to set the panels of Isfahan. Mir-sahib watched the boy with the carefully blank face of a master who is hiding pride. I bowed. I left. I am writing this in the serai. I have decided that the boy gets a small additional pouch of lapis off-cuts from this caravan, anonymously, as a gift from the road that brought the stones to him.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Master architects watching apprentices",
        body: "Mughal master architects rarely praised apprentices to their faces — the discipline depended on apprehension. But they often invited senior suppliers, foreign visitors, or other masters in to watch promising apprentices, knowing the boys would not see the watchers and would work normally.",
      },
      {
        x: 70,
        y: 30,
        label: "Anonymous gifts of off-cuts",
        body: "It was a Bukharan merchant tradition to leave anonymous bonus packets — a few extra stones — for the workshops that bought their stock, addressed to apprentices specifically. The packets were called *ehsan-bakshi* (kindness-gifts). The boys never knew who left them.",
        cite: "Audrey Truschke, *Aurangzeb: The Man and the Myth*, 2017 (on Mughal-Central Asian craft networks)",
      },
      {
        x: 22,
        y: 75,
        label: "Setting a stone",
        body: "Holding a stone too long before setting was once considered a flaw — anxiety, weakness. By the late Mughal period it had been reclassified as a sign of seriousness. Many master accounts describe their best apprentices as 'the ones whose hands stopped before the stone.'",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "I felt someone watching me but I did not look up. Mir-sahib does not allow looking up. He must have been good. He must have been you. Thank you, Beg-sahib. Whatever the road you take home, may it be the safer of the two.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "If the off-cut packet finds its way to the boy, it will find its way to his sister, and from his sister to my princess's wardrobe. Bukharan kindness has long arms, Beg-sahib.",
      },
    ],
    reactions: { lotus: 178, lamp: 167, conch: 45 },
    sources: [
      {
        type: "secondary",
        ref: "Audrey Truschke, *Aurangzeb: The Man and the Myth*, Penguin, 2017 (Mughal-Central Asian craft networks)",
      },
    ],
    truthLevel: "dramatized",
    encounterWith: "bishan",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — The Gate at Dawn  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "karim-beg",
    date: { era: "CE", year: 1644, month: 7, day: 16 },
    imagePrompt:
      "Mughal miniature painting. The southern gate of the Taj worksite at dawn. Karim Beg stands at the threshold, holding a small leather pouch — the day's lapis delivery. Two guards bar the entrance, courteous but firm. Through the gateway, in the distance, Karim can see Shah Jahan walking alone toward the Yamuna. Mist on the river.",
    caption: {
      en: "I came with the day's stone at first light, as always. The guards stopped me at the south gate today. The Emperor was inside, alone. Twenty workers in a line by the cenotaph chamber. The princess and her attendants. I could not enter. I did not need to. I watched through the gateway. I have seen many kings — Shah Tahmasp's son walking through Isfahan when I was eighteen, the Khan of Bukhara at his daughter's wedding, two minor princes I would rather not name in writing. I have not seen one walk like that. He walked as if the path under his feet were stone he could not break and as if the building above him were a stone he had broken without meaning to. The princess walked behind him. Behind her, a tall woman in green held a folded shawl. Behind her, no one. Behind no one, the unfinished dome. I bowed. The guards looked at me strangely. I gave them the lapis pouch. I walked back to the serai. I have not told my nephew what I saw. I will not. Some things are paid for by being kept.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "Foreign merchants at imperial sites",
        body: "Foreign caravan merchants delivered goods to imperial worksites at fixed times, usually dawn — they were rarely allowed inside during the imperial family's visits. From the gates, however, they witnessed many of the empire's most private moments.",
      },
      {
        x: 70,
        y: 60,
        label: "Shah Tahmasp's court",
        body: "Shah Tahmasp I (r. 1524-1576), the Safavid emperor of Persia, ruled when many of the Bukharan merchants now in their late forties had first travelled. Karim Beg's personal lineage of memory stretches back to a Persia and a Mughal India that no longer exists.",
      },
      {
        x: 22,
        y: 78,
        label: "Walking with grief",
        body: "Mughal court chroniclers used a specific verb — *gham-rawi*, 'sorrow-walking' — for the Emperor's site visits. The verb appears nowhere else in Persian-language Mughal records. It was reserved for him.",
        cite: "Abdul Hamid Lahori, *Padshahnama*",
      },
    ],
    comments: [
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "I was the woman in green with the shawl. I saw a figure at the gate who stood very still. I did not know it was you. I am glad it was you, Beg-sahib. Witnesses at the edges are sometimes the truest ones.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I was on the upper scaffold pouring water. I looked down and the Emperor looked small. Old men at the gate look small from above too. You and I were closer than we knew this morning, Beg-sahib.",
      },
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "I was the apprentice at the back of the line. Mir-sahib gave me the cartouche commission afterward. I would not have it without your stones. I would not have my hands without your patience. I owe you.",
      },
    ],
    reactions: { lotus: 312, lamp: 489, conch: 134 },
    sources: [
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, vol. 2, c.1648, on imperial site visits",
      },
    ],
    truthLevel: "documented",
    encounterWith: "mehrunissa",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — Horses Bought Through Proxies
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "karim-beg",
    date: { era: "CE", year: 1644, month: 7, day: 18 },
    imagePrompt:
      "Mughal miniature painting. Evening at the serai courtyard. Karim Beg writes a letter at a low desk, while in the background Punjabi and Afghan merchants speak with his nephew. A small ledger book open beside Karim, filled with neat columns. An oil lamp casts a warm glow on the paper.",
    caption: {
      en: "My nephew came back from the bazaar tonight with a piece of news that does not belong in a bazaar. He had been at the Mughal horse market — checking prices, the way young men do — and an old Pashtun horseman had stopped him and said: 'Tell your uncle. Tell him that men are buying war horses through proxies of proxies of proxies. Three hundred this month, at least. Not for the imperial cavalry. For someone in the Deccan.' My nephew is twenty-three. He did not understand. He told me. He went to bed. I am writing this and I understand. The Deccan is Aurangzeb. Three hundred horses bought through three layers is not preparation; it is positioning. The Pashtun did not need to tell my nephew anything. He told my nephew because he wanted me to know. He has been a friend for fifteen years. He is doing me a kindness by warning me. I write to my wife in Bukhara: *Zarrin, I will be home before the autumn snow. The lapis is sold; the dome is closing; the road is changing. I am coming back. Set the table.* The truth in the letter is that I am coming back. The truth not in the letter is that I have decided which road.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Mughal horse markets",
        body: "Horse markets in Agra and Lahore were the empire's most sensitive economic-political indicators. Sudden purchases — especially through proxy networks — almost always preceded military movements. Foreign merchants tracked these flows obsessively.",
      },
      {
        x: 70,
        y: 30,
        label: "Aurangzeb in the Deccan",
        body: "By 1644, Aurangzeb had been viceroy of the Deccan twice and was rebuilding his power base after a brief disgrace. His proxies were buying horses, recruiting officers, and accumulating resources for a contest he was not yet willing to declare.",
        cite: "Audrey Truschke, *Aurangzeb*, 2017",
      },
      {
        x: 22,
        y: 75,
        label: "Cross-network kindnesses",
        body: "Pashtun, Punjabi, Bukharan, Persian, and Tibetan caravan networks across Mughal trade routes worked through dense reciprocal favours. A warning passed through three layers of strangers was the standard speed at which serious news travelled.",
      },
    ],
    comments: [
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "What you have just written matches what I am thinking but cannot write. You and I have been seeing the same wave from different shores, Beg-sahib. The wave is real. Stay safe. Do whatever you decide.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "Three hundred horses means nine hundred soldiers at minimum. That is a lot of empty cots in a lot of houses I do not even know yet. I am going to hug my son a little harder tonight.",
      },
    ],
    reactions: { lotus: 23, lamp: 167, conch: 89, sword: 156 },
    sources: [
      {
        type: "secondary",
        ref: "Audrey Truschke, *Aurangzeb: The Man and the Myth*, Penguin, 2017",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — Two Roads Home  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "karim-beg",
    date: { era: "CE", year: 1644, month: 7, day: 20 },
    imagePrompt:
      "Mughal miniature painting. A small map laid out on the carpet of the serai. Karim Beg, his nephew, and the head muleteer sit around it. One finger traces the Khyber route — northwest, fast, dangerous. Another finger traces the Sindh route — southwest, slow, safer. A small pouch of stones marks each route. Lamplight. Nighttime.",
    caption: {
      en: "We laid out the map tonight. Three of us. My nephew, Hashim my head muleteer (twenty years with me, two children of his own), and myself. The Khyber: forty days to Bukhara if we are lucky, twenty-eight if we ride hard. Risk: bandits, tribal levies refusing tribute, possibly worse if Aurangzeb's officers decide our caravan looks lucrative. The Sindh-and-sea route: sixty days at minimum, seventy-five if monsoon delays the Hormuz crossing. Risk: monsoon, sickness, pirates off the Mekran coast, but no Mughal civil war contingencies. Hashim has a daughter who is being married in October. Seventy-five days is not seventy-five days for him; it is missing the wedding. My nephew has a girl in Bukhara he has not yet asked her father about. Forty days is not forty days for him; it is whether he is brave enough by autumn. I have a wife I have not seen in nine months. Either way I am late. The choice is not my choice. The choice is Hashim's wedding versus my nephew's courage versus none of our lives. The map looks at us. We look at it.",
    },
    annotations: [
      {
        x: 35,
        y: 45,
        label: "The Khyber route",
        body: "The northern route Agra → Lahore → Peshawar → Khyber → Kabul → Bukhara was 1,400 miles, normally 35-45 days for a caravan. In wartime or unrest, each section could double in time or be impassable.",
      },
      {
        x: 65,
        y: 60,
        label: "The Sindh-and-sea route",
        body: "The alternative ran Agra → Delhi → Multan → Thatta (port), then by sea Thatta → Hormuz → Persian Gulf overland to Bukhara. About 65-80 days; safer when northern passes were unstable but slower and dependent on monsoon timing.",
        cite: "K.N. Chaudhuri, *Trade and Civilisation in the Indian Ocean*, 1985",
      },
      {
        x: 22,
        y: 75,
        label: "Caravan family",
        body: "Long-haul caravans were small kinship networks. Muleteers' weddings, apprentices' courtships, and merchants' anniversaries shaped the timing of major commercial decisions. Trade was always partly personal calendar.",
      },
    ],
    comments: [
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "If you take the Sindh route, will you carry one packet of muslin north with you? Unsigned letter inside, third-and-fourth bolt. The princess does not know I am asking. Karim-beg, I have not asked you for anything in twelve years. I am asking now.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "Take Hashim home for his daughter's wedding. There is no other answer. Slowness for a wedding is a kind of speed.",
      },
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "I cannot help you choose. I can say this: whichever road you take, the stones you brought us are now in the screen. You came to the dome. The dome will outlast both routes. Travel well, Beg-sahib.",
      },
    ],
    reactions: { lotus: 89, lamp: 234, conch: 167, sword: 78 },
    sources: [
      {
        type: "secondary",
        ref: "K.N. Chaudhuri, *Trade and Civilisation in the Indian Ocean*, 1985",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "The Khyber: 40 days, dangerous. The Sindh-and-sea route: 75 days, safer, will miss your muleteer's daughter's wedding. The carriage is loaded by Day 14. Choose tonight.",
      options: [
        {
          id: "khyber",
          label: "The Khyber. Take Hashim to his daughter's wedding.",
          consequence:
            "You ride out on Day 14 with the closing dome at your back. You reach Lahore in twelve days. Peshawar in twenty. The Khyber takes another ten — the worst week of your professional life, two attempted ambushes, one bandit chief bribed with a small pouch of turquoise. You make Bukhara on day forty-one. Hashim makes his daughter's wedding by four days. Your nephew finally asks the girl's father. You sleep for two days. You do not travel again — your wife forbids it, and you are secretly relieved.",
        },
        {
          id: "sindh",
          label: "The Sindh-and-sea route. Carry Mehrunissa's packet.",
          consequence:
            "You ride south. You miss Hashim's daughter's wedding by six days. He does not speak to you for three weeks; on the fourth he hands you a small cake his daughter sent. The unsigned line in the third-and-fourth bolt of muslin reaches Dara Shikoh's secretary in Allahabad on day fifty-two. He shows it to Dara. Dara reads it and nods. The civil war comes anyway, in 1658, exactly as it would have. Some warnings are heard but cannot be acted upon. You will never know whether what you did mattered. You believe it did.",
        },
        {
          id: "stay",
          label: "Stay one more season. Trade through autumn. Decide later.",
          consequence:
            "You announce to Hashim and your nephew that this caravan returns to Bukhara without you; you will lead the autumn caravan home. Hashim's wedding is saved. Your nephew is disappointed. Two months later, civil unrest in the Khyber closes the route entirely; six months later, Aurangzeb's first faction-skirmishes begin. You are stuck in Agra for sixteen months. Your wife writes you increasingly cold letters. You eventually return via Sindh in 1646 — an old man on a slow road, with no daughters and no sons, only a copper cup and a story.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Last Pouch  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "karim-beg",
    date: { era: "CE", year: 1644, month: 7, day: 23 },
    imagePrompt:
      "Mughal miniature painting. The serai courtyard at dusk. The caravan loaded — fifteen camels saddled, leather bundles strapped on. Karim Beg stands at the gate, looking back toward the Taj across the river. The white dome — now closed, scaffolding still on the outer shell — catches the last orange light. The innkeeper holds the copper cup, empty.",
    caption: {
      en: "We leave at dawn. The caravan is loaded. Hashim is at the back checking the second pack-camel's girth for the third time, which means he is restless to go — for a wedding in his case, for autumn snow in mine. The dome is closed. I delivered the last pouch this morning at first light: ninety pieces of Khorasan turquoise, the smallest of them the size of a baby's fingernail, the largest the size of a thumb. Mir-sahib received them in person. He bowed slightly. He has never bowed to me before. He said: 'Beg-sahib. Twelve years. The dome is finished. Will you come back next year?' I said, 'I do not know.' He nodded. He understood. He said: 'Then take this.' He gave me a small marble offcut — square, the size of a coin — with three petals carved into one face. He said: 'Bishan Das did this. He does not know I am giving it to you. Tell no one. He set the cartouche this morning. He signed it. The empire does not know his name. You and I do.' I have wrapped the offcut in a piece of muslin Saraswati wove — yes, that bolt; Mehrunissa-sahiba sent it through the kitchen — with a corner of lapis blue. I am taking the offcut home to Bukhara. I will set it on the wall of the room my wife and I share. I am old. The world is changing. The dome is closed. I am writing this and I will not write again from Agra. Goodnight, Hampi-and-Hampi-friends. Goodnight, dome. Goodnight, copper cup.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "The marble offcut",
        body: "Master architects sometimes gifted small marble offcuts — pieces too small for actual inlay but too pretty to discard — to long-time suppliers as informal personal gifts. The practice was not officially recognised but appears in private merchant correspondence.",
      },
      {
        x: 70,
        y: 30,
        label: "Khorasan turquoise",
        body: "The Persian-Khorasan turquoise mines at Neyshabur produced the empire's most sought-after blue-green stone. By the 1640s the mines were nearly exhausted; the Taj's turquoise inlay is among the last great projects to use them on this scale.",
        cite: "Susan Stronge, *Made for Mughal Emperors*, 2010",
      },
      {
        x: 22,
        y: 78,
        label: "The empire knowing names",
        body: "Mughal court chronicles named master architects but rarely apprentices, suppliers, or craftsmen. Apprentices' names survive in private records — workshop ledgers, merchant correspondence, family histories — and almost never in official documents. The Padshahnama, for instance, names Lahori but not Bishan Das.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "Mir-sahib gave you a piece of my work? My piece? Of my hand? I did not know. I am — I do not have words. Take it home, Beg-sahib. Tell your wife about the boy who held the lapis for a full minute. Tell her his name. Tell her his sister's name too. Then forget us. We are part of you now. You can carry us lighter that way.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "Whichever road you take, may it be open. The packet is in your bundle, third-and-fourth bolt. Thank you, Beg-sahib. Witnesses at gates make the inside truer.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I poured water for your camels at noon. They drank a lot. They are ready. Hashim will see his daughter married. That is enough. That is more than enough. Go home, Beg-sahib.",
      },
    ],
    reactions: { lotus: 1244, lamp: 1567, conch: 712, sword: 89 },
    sources: [
      {
        type: "secondary",
        ref: "Susan Stronge, *Made for Mughal Emperors: Royal Treasures from Hindustan*, V&A, 2010",
      },
    ],
    truthLevel: "dramatized",
  },
];

export const karimBegStories: Story[] = [
  {
    ancestorId: "karim-beg",
    day: 2,
    hourOffset: 6,
    imagePrompt:
      "Mughal miniature, 9:16 vertical. The copper cup on a wooden tray, steam rising from tea. The first sun of the day on the rim.",
    caption: "First tea in the cup. The cup is twelve years older. So am I.",
    durationHours: 24,
  },
  {
    ancestorId: "karim-beg",
    day: 6,
    hourOffset: 14,
    imagePrompt:
      "Mughal miniature, 9:16. The caravan stables at midday. Camels resting. A small pouch of turquoise on a wooden table. A scale beside it, weighing.",
    caption: "Weighing today's pouch. Khorasan turquoise. Lighter than it looks. Like all good things.",
    durationHours: 24,
  },
  {
    ancestorId: "karim-beg",
    day: 10,
    hourOffset: 18,
    imagePrompt:
      "Mughal miniature, 9:16. A small map on a low table. Two routes traced in different inks — one red, one indigo. A finger hovering between them.",
    caption: "The map waits. I do not.",
    durationHours: 24,
  },
  {
    ancestorId: "karim-beg",
    day: 13,
    hourOffset: 21,
    imagePrompt:
      "Mughal miniature, 9:16. The serai courtyard at night. Camels saddled. Bundles secured. The innkeeper offers a parting cup. The Taj's closed dome silhouette in the distance.",
    caption: "Caravan loaded. Tomorrow at first light. The dome behind me. Bukhara somewhere ahead. Twelve years end at sunrise.",
    durationHours: 24,
  },
];

export default { karimBegPosts, karimBegStories };
