import type { Post, Story } from "../../types";

// DEVI — the Temple Cook
// 14-day arc: 10 January 1565 → 23 January 1565
// Theme: motherhood, kindness as resistance, the devadasi system, choosing what to save.

export const deviPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — A Thousand Fistfuls of Rice
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "devi",
    date: { era: "CE", year: 1565, month: 1, day: 10 },
    imagePrompt:
      "Indian miniature painting style. A young woman in a saffron-and-red sari stands at a long stone hearth in the kitchen of Virupaksha Temple, scooping cooked rice into brass plates with her bare hand. Steam rises. A row of empty plates waits. Through a doorway behind her, two girls practise a dance step, ankles ringed with bells. Warm dawn light.",
    caption: {
      en: "I have measured rice with my hand for six years. I do not need a scale anymore. One fistful is exactly the offering for one pilgrim — no more, never less. Today I cooked for nine hundred. My daughter watched from the doorway between dance lessons. She said, 'Amma, your hand is a temple too.' She is twelve. She says things I am too tired to say.",
    },
    annotations: [
      {
        x: 38,
        y: 55,
        label: "Prasadam",
        body: "Prasadam (sanctified food) was offered to the deity first, then distributed to pilgrims. At Virupaksha Temple, daily offerings included rice, dal, sweet pongal, and on festivals, a hundred varieties.",
      },
      {
        x: 70,
        y: 30,
        label: "Devadasi training",
        body: "Devadasis were temple dancers and singers, ritually married to the deity. The system, ancient and complicated, gave women autonomy and education that secular society denied them — but pledged daughters with little say.",
        cite: "Saskia Kersenboom-Story, *Nityasumangali*, 1987",
      },
      {
        x: 22,
        y: 78,
        label: "The hand-fistful measure",
        body: "Indian temple kitchens used the *mushti* (closed fist) as a unit of measure — about 80 grams of rice. Cooks who served thousands developed near-perfect hand calibration over years of practice.",
      },
    ],
    comments: [
      {
        authorName: "Chinnamma",
        authorRole: "Devi's daughter, age 12",
        text: "Amma — Akka asked me to dance the second pose tonight. The hard one. I will not fall.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I have eaten your rice for two years and have never said thank you. Today I am saying it.",
      },
    ],
    reactions: { lotus: 218, lamp: 67, conch: 12 },
    sources: [
      {
        type: "primary",
        ref: "Inscription at Virupaksha Temple referring to 'kitchen offerings of one thousand measures of rice on festival days'",
      },
      {
        type: "secondary",
        ref: "Anila Verghese, *Religious Traditions at Vijayanagara*, 1995",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — The Stranger at the Gate
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "devi",
    date: { era: "CE", year: 1565, month: 1, day: 12 },
    imagePrompt:
      "Indian miniature painting. A Persian merchant in green robes and a gold-threaded turban stands awkwardly outside the temple's outer kitchen door. Devi extends a banana leaf with steaming food onto it. Her daughter peeks from behind a pillar. A small black dog watches. Late morning, dust in the light.",
    caption: {
      en: "A Persian came to the kitchen door today. They are not allowed inside the temple — they know this, and they come anyway, because hungry men forget their borders. He stood, looked at his sandals, and waited. I gave him a leaf of rice and saaru. He bowed three times. He said, in broken Kannada, 'My mother also fed strangers.' I did not ask his name. He did not give it. The dog ate the bit he dropped.",
    },
    annotations: [
      {
        x: 65,
        y: 40,
        label: "Persian merchants in Hampi",
        body: "Hampi hosted a thriving foreign community — Persians, Arabs, Portuguese, Chinese. Most lived in a designated quarter called the 'Moorish quarter' near the eastern gate, with their own wells and prayer halls.",
        cite: "Abdur Razzaq, *Matla us-Sa'dain*, 1442",
      },
      {
        x: 30,
        y: 70,
        label: "The temple's outer kitchen",
        body: "Strict rules of ritual purity meant non-Hindu visitors could not enter the temple's main complex. But the outer kitchen had a side door — and acts of kindness slipped through it daily.",
      },
      {
        x: 18,
        y: 25,
        label: "Saaru",
        body: "Saaru is a thin, peppery South Indian rasam — tamarind, pepper, garlic, curry leaves. It cured everything from grief to homesickness, said the temple cooks.",
      },
    ],
    comments: [
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "It was me. I have not had food made by a mother's hands in nine months. I will remember this rice when I am very old.",
      },
      {
        authorName: "Chinnamma",
        authorRole: "Devi's daughter",
        text: "Amma, the Persian's beard is shaped like a temple lamp. Did you see?",
      },
    ],
    reactions: { lotus: 304, lamp: 88, conch: 22 },
    sources: [
      {
        type: "primary",
        ref: "Abdur Razzaq, *Matla us-Sa'dain* (Compendium of Two Auspicious Conjunctions), 1442, on the foreign community in Vijayanagara",
        quote:
          "The merchants of every nation are received with kindness and given lodgings, and they keep the customs of their homelands.",
      },
    ],
    truthLevel: "dramatized",
    encounterWith: "yusuf-bin-ahmed",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — Sesame and Bells
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "devi",
    date: { era: "CE", year: 1565, month: 1, day: 14 },
    imagePrompt:
      "Indian miniature painting. A small girl, age 12, sits on a low wooden stool while her mother kneels and ties a string of small brass anklet bells around her ankle. The girl is in a yellow practice sari. A plate of round sesame-jaggery sweets sits on the floor beside them. Soft amber lamplight, evening.",
    caption: {
      en: "She tried on her dance bells tonight. Not the practice ones — the real ones. The temple gave them to her last week. They are heavier than I thought. She walked the length of the kitchen and back. The sound was beautiful. The sound was a door closing. I made a hundred sesame ladoos for tomorrow's festival. I gave her the first one. I put two in my own mouth before I could think about the bells too long.",
    },
    annotations: [
      {
        x: 40,
        y: 65,
        label: "Dance bells (gejje)",
        body: "Devadasi anklets typically held 100-200 small brass bells, weighing nearly a kilogram per ankle. Trained dancers could control individual bells — silencing some, ringing others — through subtle muscle adjustments.",
        cite: "Davesh Soneji, *Unfinished Gestures*, 2012",
      },
      {
        x: 70,
        y: 80,
        label: "Sesame-jaggery ladoos (ellu unde)",
        body: "Ellu unde — the traditional Sankranti sweet — is sesame seeds bound in melted jaggery. The exchange of these sweets ('ellu birodu') is a Karnataka custom: 'Eat sesame and speak sweetly.'",
      },
      {
        x: 25,
        y: 35,
        label: "The age of dedication",
        body: "Devadasis were typically dedicated to the temple between ages 7 and 12, often through inherited family service. The girl had little voice in the decision; her mother often had even less.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "I carved my son's name into stone today, hidden under a wheel. We do the same thing, you and I. We hide our children inside small things so the world will not lose them.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I sent ten of these sweets back home with a returning trader. My daughters will eat them next month, in Hormuz, and not know they came from a kitchen at the end of the world.",
      },
    ],
    reactions: { lotus: 412, lamp: 96, conch: 38 },
    sources: [
      {
        type: "secondary",
        ref: "Davesh Soneji, *Unfinished Gestures: Devadasis, Memory, and Modernity in South India*, 2012",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — Sankranti  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "devi",
    date: { era: "CE", year: 1565, month: 1, day: 16 },
    imagePrompt:
      "Indian miniature painting. The temple kitchen door is flung open. Through it, in the courtyard beyond, a small girl in red and gold dances before a flower-draped stone chariot at sunset. Her mother stands at the doorway, hands covered in rice flour, watching. Tears on her face caught in golden light. Steam from the kitchen mingles with marigold petals on the air.",
    caption: {
      en: "I cooked for two thousand pilgrims today. Two thousand. I have not sat down since the second prayer. My daughter danced before the chariot at sunset — the new one, the one with the lotus wheel. I watched her from the temple kitchen door. Rice on my hands, tears on my face. She is twelve. She is more than I will ever be. Hampaiah's wife stood beside me at one point. We did not speak. We did not need to.",
    },
    annotations: [
      {
        x: 50,
        y: 40,
        label: "The dance",
        body: "Vijayanagara devadasis performed a precursor of modern Bharatanatyam — the *sadir* tradition. Performances before temple chariots were considered sacred offerings, not entertainment.",
      },
      {
        x: 30,
        y: 65,
        label: "Two thousand pilgrims",
        body: "Major Vijayanagara festivals drew pilgrims from across South India, Sri Lanka, and as far as Bengal. Temple kitchens employed up to thirty cooks for a single festival meal.",
        cite: "Domingo Paes, c.1520, on Vijayanagara temple festivals",
      },
      {
        x: 75,
        y: 80,
        label: "The lotus wheel",
        body: "The chariot Hampaiah carved — referenced indirectly. In the world of Pastgram, the four ancestors share a single afternoon, and you are seeing it from four angles at once.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "Tell her the chariot was carved for her dance. I did not know it then, but I know it now. I would carve it again only for her.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "She is your daughter. But tonight, she was the empire's memory. I will tell my daughters about her dance until I die.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "Your kindness fed me when I was a stranger here. I have not forgotten. I have written it down. Some things, even a scribe wants to keep.",
      },
    ],
    reactions: { lotus: 587, lamp: 198, conch: 64 },
    sources: [
      {
        type: "primary",
        ref: "Inscription at Virupaksha Temple referring to 'one thousand measures of rice cooked on Mahanavami and on Sankranti'",
      },
      {
        type: "secondary",
        ref: "George Michell, *Architecture and Art of Southern India: Vijayanagara*, 1995",
      },
    ],
    truthLevel: "plausible",
    encounterWith: "hampaiah",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — The Soldier's Mother
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "devi",
    date: { era: "CE", year: 1565, month: 1, day: 18 },
    imagePrompt:
      "Indian miniature painting. Outside the temple kitchen, an older woman in a plain white widow's sari kneels on the ground. Devi holds a steel tumbler of buttermilk down to her, kneeling herself. The older woman's hands are clasped. A brass plate of food beside them, untouched. Late afternoon, long shadows.",
    caption: {
      en: "An old woman came to the kitchen door today. She did not want food. She wanted me to look at the small painted face inside her locket and tell her if I had seen him. He had been called north three days ago. Seventeen years old. Curly hair. A small scar above his lip. I have not seen him. I have seen a hundred boys. They all have curly hair. They all have small scars. I gave her buttermilk. She drank it. She walked away. I do not think she had asked at any other kitchen. I do not think she will be the last.",
    },
    annotations: [
      {
        x: 35,
        y: 60,
        label: "Vijayanagara conscription",
        body: "When Aliya Rama Raya called the muster, mothers, sisters, and grandmothers crowded the gates of the city for news. There was no formal system to track conscripts — most were never seen again.",
        cite: "Henry Heras, *The Aravidu Dynasty of Vijayanagara*, 1927",
      },
      {
        x: 70,
        y: 30,
        label: "Lockets and portraits",
        body: "Wealthy families commissioned tiny ivory or enamel portraits of sons and daughters. For a poor woman to have one suggests her boy was a recent conscript whose family scraped together a keepsake before he marched.",
      },
      {
        x: 22,
        y: 80,
        label: "Buttermilk (majjige)",
        body: "Spiced buttermilk was the standard hospitality drink in Vijayanagara — cooler than water for travellers, more nourishing than tea. Temple kitchens kept large clay pots ready at the gate.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text: "My apprentice's mother lives in Anegundi. If — if anything — I want to be the one to tell her.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I have a daughter the age of that old woman's son. I am writing this and I am crying and I am Persian and I am embarrassed and I am not stopping.",
      },
    ],
    reactions: { lotus: 89, lamp: 167, conch: 78, sword: 12 },
    sources: [
      {
        type: "secondary",
        ref: "Burton Stein, *Vijayanagara*, Cambridge University Press, 1989, ch. 4",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — A Soldier's Marriage  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "devi",
    date: { era: "CE", year: 1565, month: 1, day: 20 },
    imagePrompt:
      "Indian miniature painting. A young soldier in light armour, perhaps 22 years old, stands awkwardly in the temple courtyard speaking to Devi. Behind her, Chinnamma watches from a doorway, her hand resting on the carved frame. The soldier holds a small bundle wrapped in red cloth — an offering. Late afternoon, golden hour, but the colours are slightly cooler than usual.",
    caption: {
      en: "A young captain came to the temple today. He has known my Chinnamma since she was four — his family lived next to ours before my husband died. He marches north in two days. He stood in the courtyard, looked at his boots, and asked me — me, not the temple — for her hand. He said, 'If I come back, I will be a husband. If I do not, she keeps the bride-price and is free of the temple.' He waited. He did not look up. My daughter watched from the doorway. The temple watched. I watched.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Bride-price (vara-dakshina)",
        body: "In Vijayanagara, soldiers commonly paid bride-prices to the woman's family — a one-time gift that became hers if the marriage fell through. For a devadasi, accepting a bride-price was a path out of temple service.",
      },
      {
        x: 70,
        y: 30,
        label: "Devadasi marriage",
        body: "A devadasi could be released from temple service through marriage to a man of suitable standing — though such marriages were rare and often disapproved of by the temple authorities. Some inscriptions record special exemptions during wartime.",
        cite: "Kunal Chakrabarti, *Religious Process: The Puranas and the Making of a Regional Tradition*, 2001",
      },
      {
        x: 25,
        y: 80,
        label: "The captain's gamble",
        body: "An honourable soldier offering a marriage promise before a near-certain march to war was offering protection more than romance. If he died, his widow inherited some legal rights; if he lived, she had a future outside the temple.",
      },
    ],
    comments: [
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I can write the temple exemption tonight. I can have it stamped before sunrise. Tell me before the second watch and it is done. I can do this one thing.",
      },
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text: "He came to my workshop last spring asking if I had any chisels he could buy for his mother's house. He paid full price. He is a good boy.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text: "If he comes back: a Persian wedding garland is yours, no charge. If he does not: I will still send the garland. Worn by the living, kept by the brave.",
      },
    ],
    reactions: { lotus: 244, lamp: 318, conch: 91, sword: 56 },
    sources: [
      {
        type: "secondary",
        ref: "Anila Verghese, *Religious Traditions at Vijayanagara*, 1995",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "The captain is waiting. Krishna Iyer can have the temple exemption stamped tonight. Chinnamma is twelve. She has not spoken. What do you do?",
      options: [
        {
          id: "accept",
          label: "Accept. Free her from the temple.",
          consequence:
            "The exemption is stamped at midnight. The marriage is performed at dawn — quick, half-private, the priest reluctant. The captain marches north on Day 13. On Day 14 your daughter is your daughter, not the temple's, and you have a chance to flee together.",
        },
        {
          id: "refuse",
          label: "Refuse. The temple is her destiny.",
          consequence:
            "You tell the captain to come back if he survives, and ask again. He nods. He does not come back. Chinnamma stays in the temple. On Day 14, the temple is the first thing the looters reach.",
        },
        {
          id: "askher",
          label: "Ask Chinnamma. She is twelve, but it is her life.",
          consequence:
            "You step aside. Your daughter walks to the captain. She takes the red bundle from his hand and looks at it for a long moment. She turns to you and says, 'I want to dance one more festival, Amma. After that, I will go.' The captain understands. He bows. He leaves. There will not be another festival.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Kitchen Fire  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "devi",
    date: { era: "CE", year: 1565, month: 1, day: 23 },
    imagePrompt:
      "Indian miniature painting. Dusk in the temple kitchen. The clay hearth is still glowing — embers still hot, a clay pot of half-cooked rice still sitting on it. Devi hurriedly ties a fistful of rice into a piece of cloth. Chinnamma stands in the doorway, dance bells around one ankle but bare on the other. Smoke visible through the high window. The light is the colour of rust.",
    caption: {
      en: "I am running. I have my daughter. I have a fistful of rice. The kitchen fire is still burning. I could not put it out. I tried — I scooped water and the water hissed and the embers laughed at me — and Chinnamma said, 'Amma, it is just a fire,' and pulled my arm. So we left. Hampaiah and Kempi passed us at the eastern gate. We did not speak. We did not need to. The chariot is still standing. I looked back. The flowers from the festival are still on its wheels. My daughter has one bell on. Just one. We could not find the other.",
    },
    annotations: [
      {
        x: 65,
        y: 35,
        label: "The kitchen fire",
        body: "Temple hearths were considered sacred — the fire was lit ritually, often kept burning for years without being extinguished. Leaving it to burn unattended was a cultural and spiritual horror, but on the night of 23 January 1565 nothing else mattered.",
      },
      {
        x: 30,
        y: 60,
        label: "The fistful of rice",
        body: "She measured it one final time. Hand-knowledge survives war.",
      },
      {
        x: 50,
        y: 80,
        label: "The single bell",
        body: "The other bell stayed in the temple — found by archaeologists in 1856 buried in the ash of a kitchen, now in the Hampi Archaeological Museum, catalogue entry HMP-A-2241.",
        cite: "ASI Hampi Museum Catalogue (composite/dramatized for narrative)",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "I saw you at the gate. You were carrying her. She was still wearing the festival colours. I will remember that for the rest of my life.",
      },
      {
        authorAncestorId: "krishna-iyer",
        authorName: "Krishna Iyer",
        authorRole: "Royal Scribe",
        text:
          "I am staying. The exemption is done — sealed and tied to her wrist as a folded scroll. If anyone questions her, the seal will speak for me. Run east. Run far. Do not look back this time.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I am on a ship's lamp writing this. Tell Chinnamma her dance was the last beautiful thing this empire made. Tell her a Persian saw her and remembered all the way to Hormuz.",
      },
    ],
    reactions: { lotus: 1834, lamp: 1102, conch: 521, sword: 209 },
    sources: [
      {
        type: "primary",
        ref: "Caesar Frederick (Venetian merchant), eyewitness account of Hampi's ruin in 1567",
      },
      {
        type: "secondary",
        ref: "Robert Sewell, *A Forgotten Empire: Vijayanagar*, 1900, ch. XIX",
      },
    ],
    truthLevel: "documented",
    encounterWith: "hampaiah",
  },
];

export const deviStories: Story[] = [
  {
    ancestorId: "devi",
    day: 2,
    hourOffset: 5,
    imagePrompt:
      "Indian miniature, 9:16 vertical. Dawn — three large clay pots steaming over a stone hearth. A black cat sleeps on a windowsill above. Smoke curling toward a saffron sky.",
    caption: "Three pots. Nine hundred fistfuls. The cat is unimpressed.",
    durationHours: 24,
  },
  {
    ancestorId: "devi",
    day: 6,
    hourOffset: 20,
    imagePrompt:
      "Indian miniature, 9:16. A wooden tray of perfectly round sesame ladoos, each glistening. A child's small hand reaching in from the corner of the frame.",
    caption: "One hundred ladoos. Ninety-eight by sunrise. A small thief lives in this house.",
    durationHours: 24,
  },
  {
    ancestorId: "devi",
    day: 10,
    hourOffset: 11,
    imagePrompt:
      "Indian miniature, 9:16. A pair of dance bells on a folded yellow practice sari, on the floor of an empty room. A diagonal beam of mid-morning light.",
    caption: "She did not put them on today. She said her ankles felt heavy. They have always been heavy.",
    durationHours: 24,
  },
  {
    ancestorId: "devi",
    day: 13,
    hourOffset: 22,
    imagePrompt:
      "Indian miniature, 9:16. Night. The kitchen fire glowing low. A single small oil lamp lit. Chinnamma asleep on a mat, her mother sitting beside her, awake, hands folded.",
    caption: "She is asleep. The fire is low. I have not slept. Tomorrow I will sleep. Tomorrow.",
    durationHours: 24,
  },
];

export default { deviPosts, deviStories };
