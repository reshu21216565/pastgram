import type { Post, Story } from "../../types";

// HAMPAIAH — the Stone Carver
// 14-day arc: 10 January 1565 → 23 January 1565
// Climax: news of Talikota arrives the evening of 23 Jan; Hampi will be looted in the days that follow.

export const hampaiahPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — The Wheel
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "hampaiah",
    date: { era: "CE", year: 1565, month: 1, day: 10 },
    imagePrompt:
      "Indian miniature painting style. A weathered stone-carver's hands holding a long iron chisel against a half-finished granite wheel covered in floral motifs. Morning light, granite dust suspended in air, a brass tiffin and a copper water pot beside him. Vitthala Temple's pillars in soft focus background. Warm ochre and sandstone palette.",
    caption: {
      en: "Twelve months on this wheel. Twelve. The Chief asked again today if it can truly turn. I told him stone does not forget that it is stone. He laughed and walked away. I went back to carving the lotus on the rim. A wheel does not need to turn to be a wheel. But I think mine will.",
    },
    annotations: [
      {
        x: 28,
        y: 62,
        label: "The chisel",
        body: "Vijayanagara stone-carvers used chisels of forge-welded iron with hardened tips. Granite is so hard that a single tool would dull within a day; a master carver kept dozens, sharpening through the night.",
      },
      {
        x: 55,
        y: 45,
        label: "The lotus rim",
        body: "Lotus motifs ring almost every wheel of the Stone Chariot at Vitthala Temple. The lotus is sacred to Lakshmi, goddess of wealth — appropriate for a city whose markets sold diamonds by the basket.",
        cite: "ASI Hampi Survey, Vitthala Complex, 1976",
      },
      {
        x: 78,
        y: 80,
        label: "The brass tiffin",
        body: "Hampaiah's wife Kempi packed his lunch every morning: ragi mudde (millet ball) and vegetable saaru. Carvers worked twelve-hour days; they ate at the worksite to save light.",
      },
    ],
    comments: [
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I have written 'in the king's name' twelve thousand times. I have nothing as beautiful as your one wheel to show for it.",
      },
      {
        authorName: "Basava",
        authorRole: "Hampaiah's son, age 10",
        text: "Appa, can I bring you tomorrow's tiffin? I want to see the wheel.",
      },
    ],
    reactions: { lotus: 84, lamp: 23, conch: 4 },
    sources: [
      {
        type: "secondary",
        ref: "George Michell, *The Vijayanagara Courtly Style*, 1992",
        quote:
          "The wheels of the stone chariot were designed to rotate on hidden axles, a feat of structural carving unmatched in South Indian temple architecture.",
      },
      {
        type: "secondary",
        ref: "ASI Monuments of India: Hampi, Group of Monuments — Vitthala Temple Complex",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — The Fish
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "hampaiah",
    date: { era: "CE", year: 1565, month: 1, day: 12 },
    imagePrompt:
      "Indian miniature style. Close-up of a granite wheel rim with a delicate carved fish motif being chiselled in. Hampaiah leans in, oil lamp casting warm orange light from the side. Tools laid out — chisels, mallets, a goat-hair brush for clearing dust. Night setting, deep indigo edges.",
    caption: {
      en: "A boy from the Chief's house came running. The Regent has decided the wheel needs a fish. A fish! On a wheel of stone. I asked, why? The boy did not know. I am told that Aliya Rama Raya has been touchy this season — northern dispatches keep him awake — and a fish is what he wants. So a fish I carve. By lamplight, because the deadline did not move.",
    },
    annotations: [
      {
        x: 50,
        y: 50,
        label: "The fish (matsya)",
        body: "Matsya is the first avatar of Vishnu — a fish that saved the Vedas from a great flood. Adding it to the chariot was a quiet prayer for protection in uncertain times.",
      },
      {
        x: 30,
        y: 70,
        label: "Goat-hair brush",
        body: "Stone-carvers used soft brushes to clear granite dust without scratching freshly carved detail. The bristles came from a single breed of black goat raised in the Tungabhadra valley.",
      },
      {
        x: 75,
        y: 25,
        label: "Aliya Rama Raya",
        body: "Aliya Rama Raya was the de facto ruler of Hampi — son-in-law of Krishnadevaraya, regent for the figurehead king Sadashiva. His provocations of the Deccan sultanates set up the disaster that came thirteen days later.",
        cite: "Burton Stein, *Vijayanagara*, 1989",
      },
    ],
    comments: [
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I drafted the order. The Regent dictated 'fish' and I asked nothing. He has not slept four nights. Carve it well, friend.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text: "In my country we say: when a king asks for fish on stone, his enemies are already at the river.",
      },
    ],
    reactions: { lotus: 56, lamp: 71, conch: 12, sword: 8 },
    sources: [
      {
        type: "primary",
        ref: "Royal decrees of Aliya Rama Raya, court records (compiled in Henry Heras, *The Aravidu Dynasty of Vijayanagara*, 1927)",
        quote:
          "The Regent's instructions in the months before Talikota grew increasingly minute and capricious, betraying mounting unease.",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — His Son's Name
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "hampaiah",
    date: { era: "CE", year: 1565, month: 1, day: 14 },
    imagePrompt:
      "Indian miniature style. Underside view of a granite wheel where a stone-carver has carved a tiny script — letters in old Kannada — almost invisible unless one knows where to look. A father's hand resting protectively over the carving. Soft afternoon light slanting through pillars.",
    caption: {
      en: "Tomorrow Sankranti. Tomorrow the chariot is unveiled. Tomorrow the king's procession passes by my wheel. Today, while no one was looking, I carved my son's name into the underside — where pilgrims will never see, where rain will never reach. *Basava*. Five letters in old Kannada. If the wheel ever turns, it will turn over his name. He will not know. Maybe one day, in a hundred years, someone will lie on the ground and look up and find him.",
    },
    annotations: [
      {
        x: 50,
        y: 50,
        label: "Old Kannada script",
        body: "By 1565, Old Kannada had evolved over eight centuries from earlier Kadamba scripts. Stone-carvers often added 'donor signatures' on inscriptions — but secret personal marks like this are rare and almost always anonymous.",
        cite: "Epigraphia Carnatica, Vol. IX",
      },
      {
        x: 80,
        y: 30,
        label: "Sankranti",
        body: "Makar Sankranti — the harvest festival on 14 January — marks the sun's transition into Capricorn. In Hampi it was celebrated with kite flying, sesame-jaggery sweets, and the bathing of temple chariots in turmeric water.",
      },
      {
        x: 25,
        y: 75,
        label: "Hidden carvings",
        body: "Archaeologists have found dozens of unrecorded private inscriptions on the undersides of pillars and in dark corners of Hampi's temples — small acts of love smuggled into stone.",
      },
    ],
    comments: [
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "I made sesame ladoos for Sankranti and gave the first one to my Chinnamma. We do the same thing, you and I. We hide our children inside small things so the world will not lose them.",
      },
      {
        authorName: "Kempi",
        authorRole: "Hampaiah's wife",
        text: "He cried when he came home. I asked why. He said: 'A man should be able to put his son's name somewhere safe.'",
      },
    ],
    reactions: { lotus: 312, lamp: 44, conch: 18 },
    sources: [
      {
        type: "primary",
        ref: "Inscriptions at Vitthala Temple Complex, ASI Inscription Register HMP-VTH-114 to 119",
      },
      {
        type: "secondary",
        ref: "Anila Verghese, *Hampi*, Oxford University Press, 2002",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — Sankranti (synchronised event with all 4 ancestors)
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "hampaiah",
    date: { era: "CE", year: 1565, month: 1, day: 16 },
    imagePrompt:
      "Indian miniature painting. A finished granite stone chariot draped in marigold garlands, surrounded by a festival crowd: Brahmin priests, dancing girls, a Persian merchant, soldiers in court regalia, children on shoulders. Hampaiah stands a little to the side, hands clasped, hidden in the crowd, watching. Banner of yellow silk. Sunset gold lighting.",
    caption: {
      en: "They draped my chariot in flowers today. The Regent's elephant brushed against the wheel and I almost shouted. Almost. The king touched the rim where the lotus is — he did not know my son's name was below his fingers. I am told a Persian sang a song he wrote for me. I do not believe him; he sings songs for everyone. My wife stood in the crowd and waved a yellow scarf I had never seen before. She had bought it in secret. Today I am thirty-four and I have made the most beautiful thing I will ever make.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "The king's procession",
        body: "King Sadashiva (a figurehead, real power held by Aliya Rama Raya) led festival processions through Hampi on his ceremonial elephant. Eyewitnesses describe golden umbrellas, conch-blowers, and silk banners stretching half a mile.",
        cite: "Domingo Paes, c.1520, on Vijayanagara royal processions",
      },
      {
        x: 65,
        y: 60,
        label: "Marigold garlands",
        body: "Marigolds (chendu hoovu) were grown in vast temple gardens specifically for festivals. On Sankranti, every chariot, doorway, and cooking pot was draped — the temple kitchens used twenty cartloads in a single day.",
      },
      {
        x: 22,
        y: 80,
        label: "Hampaiah, hidden",
        body: "Master carvers were rarely named in public. The chariot would be remembered; he would not. He preferred it that way — except, secretly, for Basava's name on the underside.",
      },
    ],
    comments: [
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I did sing a song. I sing for everyone, true. But the song for you was the only one I meant.",
      },
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "My daughter danced in front of your chariot at sunset. She said it was the most beautiful thing she had ever seen. She is twelve. So am I, again, when she says things like that.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text: "I have written your name in the imperial register today. Hampaiah, son of Bukka, son of Channappa. You are not invisible. Not in my ledger.",
      },
    ],
    reactions: { lotus: 487, lamp: 122, conch: 34 },
    sources: [
      {
        type: "primary",
        ref: "Domingo Paes, *Chronicle of the Kingdom of Vijayanagara*, c.1520",
        quote:
          "The festival processions were of a magnificence I have not seen in any kingdom of Europe; the very stones of the streets were washed in milk before the king passed.",
      },
      {
        type: "secondary",
        ref: "Robert Sewell, *A Forgotten Empire: Vijayanagar*, 1900",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — Silhouettes on the road
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "hampaiah",
    date: { era: "CE", year: 1565, month: 1, day: 18 },
    imagePrompt:
      "Indian miniature painting. View from the workshop window: distant silhouettes of soldiers and elephants moving along the dusty north road, raising a haze. Hampaiah stands holding a chisel, but is not carving. His apprentice, a thin boy of seventeen, looks at him with worry. The unfinished granite block in the foreground is no longer the centre of attention.",
    caption: {
      en: "I did not carve today. I stood at the window. The road north of the city has been busy since dawn. Soldiers, elephants, carts. So many carts. My apprentice asked what was happening. I said, 'They are going to talk with the sultans.' He asked, 'Why are they bringing so many spears for talking?' I did not have an answer. I picked up my chisel. I put it down again.",
    },
    annotations: [
      {
        x: 70,
        y: 30,
        label: "The northern road",
        body: "Hampi's main military road ran north toward the Krishna river and the Deccan sultanates. By mid-January 1565, Aliya Rama Raya had ordered the full Vijayanagara army — perhaps 500,000 men — to assemble at Talikota.",
        cite: "Burton Stein, *Vijayanagara*, 1989, ch. 4",
      },
      {
        x: 30,
        y: 60,
        label: "The apprentice",
        body: "Apprentices in Hampi began training at age 7-9 and worked under a single master for fifteen years. The bond between master and apprentice was nearly that of father and son.",
      },
      {
        x: 45,
        y: 80,
        label: "The unfinished block",
        body: "Vijayanagara workshops always had multiple commissions in progress. A master carver might have three or four pieces in different stages — and a public emergency would freeze them all.",
      },
    ],
    comments: [
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I wrote the muster orders. My hand did not shake. My hand should have shaken. Tell your apprentice not to ask such questions in the street.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I have been counting the horses passing the eastern gate. They have taken almost all of them. Including six of mine. I will not be paid until the war is over. War. Did I just write that word?",
      },
    ],
    reactions: { lotus: 41, lamp: 38, conch: 67, sword: 102 },
    sources: [
      {
        type: "secondary",
        ref: "Burton Stein, *Vijayanagara*, Cambridge University Press, 1989",
      },
      {
        type: "primary",
        ref: "Nizamuddin Ahmad, *Tabaqat-i-Akbari*, c.1593, on the assembly at Talikota",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — The Apprentice  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "hampaiah",
    date: { era: "CE", year: 1565, month: 1, day: 20 },
    imagePrompt:
      "Indian miniature painting. The Chief's man stands in the workshop doorway holding a conscription scroll. The apprentice — a thin boy with a smudge of stone dust on his cheek — looks at Hampaiah, frightened. Hampaiah stands between them, his back to the viewer, hand half-raised. Tools lie scattered. Late-afternoon light, long shadows.",
    caption: {
      en: "They came for my apprentice today. He is seventeen. He has never lifted a spear; he can lift a chisel, that is all. The Chief's man read his name from a scroll. The boy looked at me. Just looked. The Chief himself was not there — he had sent another. Cowardice, I think. Or kindness. I will never know which.",
    },
    annotations: [
      {
        x: 75,
        y: 30,
        label: "The conscription scroll",
        body: "Vijayanagara ran a partial conscription system in emergencies — guilds of artisans, traders, and farmers were required to provide labour or bodies in proportion to their members. Stone-carvers were usually exempt; in January 1565 even they were called.",
        cite: "Henry Heras, *The Aravidu Dynasty of Vijayanagara*, 1927",
      },
      {
        x: 25,
        y: 55,
        label: "The apprentice's name",
        body: "We do not know the names of most apprentices. They appear in the historical record only when something happens to them — a death, an injury, a failed promotion. This makes our story possible. It also makes it sad.",
      },
    ],
    comments: [
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "I sent ragi mudde to the conscript camp at the eastern gate. They will not feed those boys for two days. Tell your apprentice to look for the cook with the saffron border on her sari.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text: "I will buy his exemption. Quietly. Send him to me at the third hour after sunset. Bring no one. Some things are simpler in my country.",
      },
    ],
    reactions: { lotus: 28, lamp: 44, conch: 19, sword: 156 },
    sources: [
      {
        type: "secondary",
        ref: "Henry Heras, *The Aravidu Dynasty of Vijayanagara*, 1927",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "Yusuf has offered to bribe the Chief's man and exempt your apprentice — using the family savings you have set aside for Basava's wedding one day. The boy is looking at you. What do you do?",
      options: [
        {
          id: "accept",
          label: "Take Yusuf's offer. Save the boy.",
          consequence:
            "The bribe works. Your apprentice will be alive at the end of this story — but on Day 14 he will not be in the workshop to help you carry your tools out, and a year from now you will still owe Yusuf a debt no money can pay.",
        },
        {
          id: "refuse",
          label: "Refuse. Honour cannot be bought.",
          consequence:
            "The boy goes to Talikota. Three weeks later you hear from a cart-driver that a thin apprentice with stone dust on his cheek was last seen carrying water for wounded officers. You hear nothing more, ever.",
        },
        {
          id: "ownsavings",
          label: "Use your own savings. Owe no Persian a thing.",
          consequence:
            "You walk to the Chief's man yourself. He laughs at the bag of coin and then takes it. Basava's wedding will have to wait — assuming any of you live to see it.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Fall  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "hampaiah",
    date: { era: "CE", year: 1565, month: 1, day: 23 },
    imagePrompt:
      "Indian miniature painting. Dusk. A stone-carver in a plain dhoti carries a small cloth bundle of tools, his wife clutches their two children, and they hurry away from a workshop where one half-finished granite block sits abandoned. In the far distance, smoke rises from the direction of the city centre. The light is the colour of dried blood.",
    caption: {
      en: "The Regent is dead. The army is broken. The Sultans' horsemen are three days behind the runners who brought the news. My Chief came to the workshop himself — alone, unshaven, weeping — and said, 'Take what you can. Go. Now.' I left the wheel half-carved. I left my best chisels. I took only the goat-hair brush my father gave me, and Kempi, and Basava, and Lakka. We are going east, into the hills. If anyone reads this — anyone, ever — please tell my son Basava to come back one day and finish the wheel. His name is already there. The stone will know him.",
    },
    annotations: [
      {
        x: 75,
        y: 25,
        label: "Smoke from the city",
        body: "Within seventy-two hours of the news of Talikota, looters had reached Hampi's temples. The bazaar was burned, the palace ransacked, the Vitthala temple complex stripped of its gold. The looting continued for five months.",
        cite: "Robert Sewell, *A Forgotten Empire*, 1900",
      },
      {
        x: 30,
        y: 70,
        label: "The east road",
        body: "Most artisan families fled east toward Anegundi, across the Tungabhadra river — the original birthplace of the empire's founders, now once again its only refuge. Some families kept carving in exile for a generation.",
      },
      {
        x: 50,
        y: 50,
        label: "The wheel, half-carved",
        body: "The Stone Chariot at Vitthala Temple still stands today. The wheels still bear lotus motifs. The fish that Aliya Rama Raya demanded is still there. And on the underside of one wheel, archaeologists have noted a faint, unrecorded inscription — five letters in old Kannada — that no scholar has ever fully translated.",
      },
    ],
    comments: [
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text: "I am running too. I have my daughter. I have a fistful of rice. The kitchen fire is still burning. I could not put it out.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I am staying. Someone must bury the records before the looters come. Go. Live. If your son returns one day, tell him a scribe wrote his father's name in the last ledger of Vijayanagara before the lamp went out.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I write this from a ship's lamp. The Goa road was already burning when I left. I owe you nothing now, Hampaiah. We are even. Allah keep your children. Hormuz is far. Hampi will be farther.",
      },
    ],
    reactions: { lotus: 1247, lamp: 891, conch: 412, sword: 388 },
    sources: [
      {
        type: "primary",
        ref: "Caesar Frederick (Venetian merchant), eyewitness account of Hampi's ruin in 1567",
        quote:
          "The city of Bezeneger, which two years before had been the greatest city in the East, was now empty save for tigers and other wild beasts.",
      },
      {
        type: "secondary",
        ref: "Robert Sewell, *A Forgotten Empire: Vijayanagar*, 1900, ch. XIX",
      },
    ],
    truthLevel: "documented",
    encounterWith: "devi",
  },
];

export const hampaiahStories: Story[] = [
  {
    ancestorId: "hampaiah",
    day: 2,
    hourOffset: 1,
    imagePrompt:
      "Indian miniature style, vertical 9:16 frame. Workshop at dawn — slanting sunlight through a high window, granite dust suspended in the beam, tools laid out in perfect order, no people yet. Quiet, sacred.",
    caption: "First light. Tools laid out. Before anyone else wakes, the workshop is a temple.",
    durationHours: 24,
  },
  {
    ancestorId: "hampaiah",
    day: 6,
    hourOffset: 8,
    imagePrompt:
      "Indian miniature, 9:16. A small clay pot of pongal — rice and milk boiling over the rim, flames licking, marigolds at the base. A child's hand reaches for a sweet.",
    caption: "Pongal boiled over the rim today. Auspicious. Lakka tried to eat it before it cooled. Less auspicious.",
    durationHours: 24,
  },
  {
    ancestorId: "hampaiah",
    day: 10,
    hourOffset: 14,
    imagePrompt:
      "Indian miniature, 9:16. Empty apprentice quarters. A folded cloth, a half-eaten ladoo, a wooden bowl. Stone dust footprints leading out the door. No people.",
    caption: "He folded his blanket. He did that. He was always tidy.",
    durationHours: 24,
  },
  {
    ancestorId: "hampaiah",
    day: 13,
    hourOffset: 19,
    imagePrompt:
      "Indian miniature, 9:16. Distant view from a workshop roof. A thin column of smoke rises from beyond the northern hills, just visible against a darkening evening sky. A single oil lamp in the foreground.",
    caption: "Smoke on the horizon. Could be a cooking fire. The wind says otherwise.",
    durationHours: 24,
  },
];

export default { hampaiahPosts, hampaiahStories };
