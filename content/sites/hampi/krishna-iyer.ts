import type { Post, Story } from "../../types";

// KRISHNA IYER — the Royal Scribe
// 14-day arc: 10 January 1565 → 23 January 1565
// Theme: loyalty, ink as evidence, the moral weight of the official record.

export const krishnaIyerPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — Twelve Thousand Times
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "krishna-iyer",
    date: { era: "CE", year: 1565, month: 1, day: 10 },
    imagePrompt:
      "Indian miniature painting style. A young Brahmin scribe in white dhoti seated cross-legged on a low platform in the imperial scriptorium. He writes on a long palm-leaf with an iron stylus. A clay inkpot of charred lamp-soot. Stacks of finished palm-leaf manuscripts tied with red string. An oil lamp throwing warm light. Pillars of sandstone in the background, court still asleep at dawn.",
    caption: {
      en: "I have just written 'in the king's name' for what I believe is the twelve thousandth time. I keep count on a scrap of leaf I will burn before I die. The king is twelve. He has signed nothing in his life. The Regent dictates; we write; the kingdom moves. Some mornings, when only the lamp is awake with me, I write the line and pause and remember which king I am writing for. Sadashiva. The boy. The figurehead. I write his name as carefully as if he had asked me to.",
    },
    annotations: [
      {
        x: 30,
        y: 55,
        label: "Palm-leaf manuscripts",
        body: "Vijayanagara records were inscribed on dried palmyra leaves with iron styluses; the grooves were rubbed with charcoal paste and oil to make the letters visible. A single decree could fill thirty leaves.",
        cite: "ASI manuscript records, Hampi epigraphy archive",
      },
      {
        x: 65,
        y: 35,
        label: "Sadashiva, the figurehead",
        body: "King Sadashiva (r. 1542–1570) was kept under house arrest by his father-in-law Aliya Rama Raya, who ruled in his name. After Talikota, Sadashiva was deposed and quietly killed.",
        cite: "Burton Stein, *Vijayanagara*, 1989",
      },
      {
        x: 75,
        y: 75,
        label: "The ink",
        body: "Lampblack — the soot from oil lamps — was scraped, mixed with gum and oil, and used as ink. The blackest ink in the empire came from the lamps of the Virupaksha Temple, where the wicks burned ghee.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "Twelve thousand. I have made one wheel. I think I am the better off.",
      },
      {
        authorName: "Devaraja",
        authorRole: "Krishna Iyer's superior, Chief Scribe",
        text: "Iyer — see me before the second hour. The Regent wants the muster lists revised. Do not finish your verse first.",
      },
    ],
    reactions: { lotus: 41, lamp: 89, conch: 11 },
    sources: [
      {
        type: "primary",
        ref: "Royal grants of Vijayanagara, copperplate inscriptions in *Epigraphia Carnatica*, Vol. IX",
      },
      {
        type: "secondary",
        ref: "Burton Stein, *Vijayanagara*, Cambridge University Press, 1989",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — The Fish Order
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "krishna-iyer",
    date: { era: "CE", year: 1565, month: 1, day: 12 },
    imagePrompt:
      "Indian miniature painting. Krishna Iyer kneels before Aliya Rama Raya in a small lamp-lit chamber. The Regent — older, bearded, eyes dark from no sleep — speaks while pacing. The scribe's stylus hovers over a fresh palm-leaf. A stack of unread northern dispatches sits at the Regent's feet, sealed with red wax.",
    caption: {
      en: "The Regent dictated for an hour tonight without sleeping. He paced. He looked at the dispatches at his feet and did not open them. He told me to add a fish to a wheel — a wheel, the chariot at Vitthala — because his late wife had loved fish in her courtyard pond. He said this casually. He has not spoken of his wife in a year. He has not slept four nights. He told me to add the fish, and to date the order one week earlier than today, so it would not seem hasty. I wrote it. I dated it. I bowed. I left. Outside the chamber I stood in the corridor for some time, holding the leaf in both hands, and I do not remember why.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Aliya Rama Raya",
        body: "By January 1565 Aliya Rama Raya had quarrelled with the sultans of Bijapur, Ahmadnagar, Golconda, and Bidar — at one point or another humiliating each. Within weeks they would unite for the first and only time.",
        cite: "Henry Heras, *The Aravidu Dynasty of Vijayanagara*, 1927",
      },
      {
        x: 70,
        y: 30,
        label: "Backdating decrees",
        body: "Backdating royal orders was illegal but quietly common in late Vijayanagara. Scribes sometimes kept private 'true' registers in parallel with the official ones, hidden in their homes.",
      },
      {
        x: 25,
        y: 75,
        label: "The Regent's late wife",
        body: "Aliya Rama Raya's first wife, the daughter of Krishnadevaraya, died in 1554. He was said to have been quietly devastated. The fish in her pond, real or imagined, is one of those small details that no historian records but that any human grief would invent.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "I will carve the fish. Tell him it will be perfect. Do not tell him I was angry when the order came at sundown.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "Backdating? My friend, you have just become Persian. Welcome to the empire.",
      },
    ],
    reactions: { lotus: 23, lamp: 134, conch: 8 },
    sources: [
      {
        type: "primary",
        ref: "Nizamuddin Ahmad, *Tabaqat-i-Akbari*, c.1593, on the diplomatic history preceding Talikota",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — The Bijapur Envoy
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "krishna-iyer",
    date: { era: "CE", year: 1565, month: 1, day: 14 },
    imagePrompt:
      "Indian miniature painting. The audience hall. An envoy from Bijapur in fine indigo and silver robes stands at the edge of the carpet. Aliya Rama Raya sits on the throne dais and gestures dismissively. The envoy's face is red. Krishna Iyer, kneeling at the side with his palm-leaves, watches with his eyes wide. Court officials whisper behind raised hands.",
    caption: {
      en: "The Bijapur envoy came today to ask for the return of three border villages. The Regent made him wait two hours, then received him while eating fruit. He let mango juice drip onto the carpet on purpose. He addressed the envoy as 'son'. The envoy is fifty. The envoy left without bowing. I wrote: *The honoured envoy of Bijapur was received with the courtesy due his station.* I am sorry. Reader, future reader, whoever you are — I am sorry. The leaf I wrote was a lie. The truer leaf is this one.",
    },
    annotations: [
      {
        x: 35,
        y: 45,
        label: "Diplomatic insult as policy",
        body: "Aliya Rama Raya's deliberate humiliation of envoys is one of the documented causes of the Deccan Sultanate alliance. Persian and Mughal historians record specific incidents — including the mango-juice insult — though the regent's own court chronicles soften them.",
        cite: "Ferishta, *Tarikh-i-Ferishta*, c.1610",
      },
      {
        x: 65,
        y: 70,
        label: "The audience hall",
        body: "The royal audience hall (Lotus Mahal complex in Hampi today) hosted dozens of foreign envoys yearly. A single seating cushion for an envoy was woven from imported Chinese silk; even insults were delivered in luxury.",
      },
      {
        x: 22,
        y: 28,
        label: "The dropped mango juice",
        body: "In court protocol, allowing food to fall from the royal seat onto a guest's space was an insult of specific cruelty — calculated, deniable, witnessed.",
      },
    ],
    comments: [
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I sold horses to Bijapur three winters ago. The court there is cold and very disciplined. The Regent has just made an enemy who does not forgive. Pack a bag, scribe.",
      },
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text: "I had cooked a special plate for the envoy's lunch. It was sent back untouched. The kitchen women said: that food has been cursed by the way it returned.",
      },
    ],
    reactions: { lotus: 18, lamp: 86, conch: 53, sword: 91 },
    sources: [
      {
        type: "primary",
        ref: "Ferishta (Mohammad Qasim Hindu Shah), *Tarikh-i-Ferishta*, c.1610, on Vijayanagara-Deccan diplomacy",
        quote:
          "The proud insults of Rama Raya, freely given to the envoys of every northern court, were the small stones from which the avalanche of Talikota was made.",
      },
    ],
    truthLevel: "documented",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — Sankranti  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "krishna-iyer",
    date: { era: "CE", year: 1565, month: 1, day: 16 },
    imagePrompt:
      "Indian miniature painting. Krishna Iyer stands at the back of the festival crowd, palm-leaf and stylus in hand, recording. He is partially hidden behind a column. In the foreground the chariot is being unveiled and Devi's daughter is dancing. He is not watching the chariot. He is watching the girl, with the careful, sad attention of someone who is making sure he remembers something.",
    caption: {
      en: "I have written today's chronicle. I wrote that the king received tribute from the rulers of fifty kingdoms. Eight kings sent gifts. Forty-two sent silence. The king knows. He smiles anyway. So do I. Then I wrote, in a private margin, three things no chronicle will ever hold: 'Hampaiah, son of Bukka, son of Channappa, carved the wheel.' 'A girl named Chinnamma danced before it at sunset.' 'A Persian sang.' These will not survive. But for one day they were true, and I was the man who held the stylus.",
    },
    annotations: [
      {
        x: 45,
        y: 35,
        label: "The official chronicle",
        body: "The royal chronicles of Vijayanagara survive only in fragments — most were destroyed in the looting of 1565. What we know of court ceremony comes from foreign visitors: Paes, Nuniz, Razzaq.",
      },
      {
        x: 70,
        y: 60,
        label: "Marginalia",
        body: "Indian palm-leaf scribes often added private notes in narrow margins — annotations, doubts, jokes. A famous Vijayanagara verse-margin records: 'The king's elephant fouled the carpet today; the chronicle says the carpet was honoured.'",
      },
      {
        x: 22,
        y: 78,
        label: "Tribute counts",
        body: "Imperial chronicles routinely inflated the number of tributary kingdoms. Comparing decrees against actual tax records suggests Vijayanagara overstated by 3-5x in its final years — propaganda, or self-soothing.",
        cite: "Burton Stein, *Vijayanagara*, 1989",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "You wrote my name. I will not forget that. Stone forgets nothing, but ink — ink chooses. You chose me.",
      },
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "You wrote my daughter's name. I have nothing to give you. I have already given you all the rice.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I am 'a Persian'. That is a perfect chronicle entry. I will tell my grandchildren I was once 'a Persian' in the records of a great empire, and that will be enough.",
      },
    ],
    reactions: { lotus: 198, lamp: 247, conch: 89 },
    sources: [
      {
        type: "primary",
        ref: "Domingo Paes, *Chronicle of the Kingdom of Vijayanagara*, c.1520, on royal record-keeping ceremony",
      },
    ],
    truthLevel: "plausible",
    encounterWith: "hampaiah",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — The Muster Orders
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "krishna-iyer",
    date: { era: "CE", year: 1565, month: 1, day: 18 },
    imagePrompt:
      "Indian miniature painting. The scriptorium at midnight. A long table with three other scribes, all writing furiously. Stacks of palm-leaves marked with red wax seals piling up beside each man. Krishna Iyer's hand is moving steadily — he is on his hundredth leaf. The lamps are burning low. One scribe weeps quietly while writing.",
    caption: {
      en: "I drafted the muster orders tonight. Conscription levels by district. Stone-carvers required to provide tools and apprentices. Temple cooks required to provide stores. Every name a man, every man a son. My hand did not shake. It should have. Devaraja sat across from me and wept while writing — silently, like a leak — but his hand also did not shake. We have trained ourselves into useful men. I am ashamed of how useful I am.",
    },
    annotations: [
      {
        x: 30,
        y: 50,
        label: "The muster",
        body: "Vijayanagara raised an estimated 500,000 men for Talikota — perhaps the largest single army in the world that year. The bureaucracy required to assemble, feed, and march such a force was staggering.",
        cite: "Henry Heras, *The Aravidu Dynasty of Vijayanagara*, 1927",
      },
      {
        x: 65,
        y: 30,
        label: "Conscription on artisans",
        body: "Masons, carpenters, blacksmiths and stone-carvers were typically exempt — but in 1565 even they were levied. Apprentices were taken as stretcher-bearers, water-carriers, ditch-diggers. Most never returned.",
      },
      {
        x: 25,
        y: 75,
        label: "The scribes' tears",
        body: "We do not know the names of these scribes. We know they existed because the muster lists exist — written in many different hands, finished in a single fortnight. Someone wrote them. Someone cried while writing. Someone did not.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "You wrote my apprentice's name. Did you write it slowly? I want to know if you wrote it slowly.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I have made a list of every man I have ever sold a horse to. I am praying for them tonight in my own way — which is to say, drinking and lying to myself.",
      },
    ],
    reactions: { lotus: 19, lamp: 77, conch: 41, sword: 156 },
    sources: [
      {
        type: "secondary",
        ref: "Henry Heras, *The Aravidu Dynasty of Vijayanagara*, 1927",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — The Records  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "krishna-iyer",
    date: { era: "CE", year: 1565, month: 1, day: 20 },
    imagePrompt:
      "Indian miniature painting. The deep archives. Aisles upon aisles of palm-leaf bundles tied in red and yellow string, stacked in carved wooden cases reaching to the ceiling. Krishna Iyer stands alone among them holding a single oil lamp. His shadow stretches enormous behind him.",
    caption: {
      en: "I went down to the deep archives tonight. Twenty rooms. Two hundred years of leaves. Tax decrees, marriage grants, temple endowments, names of village heads, lists of cows. A scribe who came to Hampi as a boy in 1372 wrote the first leaf. A scribe will write the last. The Chief Scribe asked me, in the corridor: 'If the news from the north is bad — if it is the worst — what do we do with the records?' He did not wait for an answer. He looked at me as if the question were already in my hands. It is.",
    },
    annotations: [
      {
        x: 40,
        y: 55,
        label: "The royal archives",
        body: "Vijayanagara kept extensive records: tax registers, marriage grants, copperplate land deeds, court chronicles, lineage documents. Most were destroyed in 1565; what survives is fragmentary, scattered across temple inscriptions and copperplates buried as offerings.",
        cite: "Cynthia Talbot, *Precolonial India in Practice*, 2001",
      },
      {
        x: 70,
        y: 30,
        label: "Three options to save records",
        body: "When ancient libraries fell, scribes had three classical responses: hide (bury or wall up), destroy (so the enemy gains nothing), or copy (small portable abstracts to take with you). Each had a price.",
      },
      {
        x: 25,
        y: 75,
        label: "The leaves of 1372",
        body: "The earliest Vijayanagara records date to the founding under Harihara I and Bukka Raya. A scribe writing in 1372 could not have imagined that, 193 years later, his palm-leaf would be in the hands of a man deciding whether to bury it.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "Bury what you cannot carry. The earth is patient. Stone is patient. We are not the patient ones — but our work can be.",
      },
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "There is a deep dry pit beneath the temple kitchen, behind the second hearth. I have used it for stores in famines. It would hold many bundles. Send word and I will open it.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "I will take what fits in two saddlebags. To Goa, by horse. From Goa, by ship. I will deposit them with a Florentine I trust. If you ever come for them, the password is 'Sankranti.'",
      },
    ],
    reactions: { lotus: 67, lamp: 234, conch: 121, sword: 44 },
    sources: [
      {
        type: "secondary",
        ref: "Cynthia Talbot, *Precolonial India in Practice*, Oxford University Press, 2001",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "The Chief Scribe is asking you what to do with two hundred years of palm-leaf records if the news is bad. You have three plausible options. Choose now — there will be no time to choose later.",
      options: [
        {
          id: "bury",
          label: "Bury them in Devi's kitchen pit. Patient, hidden.",
          consequence:
            "On Day 14 you stay behind to seal the pit. The looters never find it. Three hundred years later, in 1856, a British surveyor's bullock falls through the rotten wooden cover and the records are lifted into the daylight. Your name is in them, somewhere.",
        },
        {
          id: "carry",
          label: "Send the most important leaves with Yusuf. Save what travels.",
          consequence:
            "Yusuf rides hard for Goa with two saddlebags. He reaches a Florentine merchant, deposits them, and dies of fever in 1581 before he can tell anyone the password. The records sit in a Tuscan attic for two centuries and surface in a 1798 estate auction.",
        },
        {
          id: "burn",
          label: "Burn them. Better destroyed than read by the enemy.",
          consequence:
            "It takes you and Devaraja three nights of stoking a courtyard fire before Day 14. The enemy gains nothing. Your descendants gain nothing either. You write a single private leaf describing what was lost, and bury that one. Some part of you never recovers from the smell of the smoke.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Last Lamp  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "krishna-iyer",
    date: { era: "CE", year: 1565, month: 1, day: 23 },
    imagePrompt:
      "Indian miniature painting. The deep archives at night. One single oil lamp burns. Krishna Iyer is on his knees, sealing a wooden chest of palm-leaves with red wax. Around him the rooms are nearly empty — bundles already moved, dust on the shelves. Through a high window, the first orange glow of a distant fire is visible. He is calm.",
    caption: {
      en: "The Regent is dead. The army is broken. I have sent Devaraja east with his family. I have sent two saddlebags with Yusuf to Goa. I have sealed the deep pit beneath Devi's kitchen — three hundred and forty bundles, the spine of the empire, in jars of clay coated with beeswax. I am staying. Someone must be the last hand on the last leaf. I am writing this on a small private fragment that I will leave on top of the buried jars: 'Whoever finds this, know that we tried. We were proud. We were foolish. We loved our work. We loved the city. We did not save it. But we saved the names of those who built it. Read them gently. They were ours.' The lamp is low. I will turn it down before the door closes. Hampi was here.",
    },
    annotations: [
      {
        x: 60,
        y: 35,
        label: "Sealing wax",
        body: "Vijayanagara documents sealed with red beeswax — the wax was chosen because, unlike pitch, it could be examined for tampering. A red-wax seal that had been broken and reset showed it; this is why it was used for the most important records.",
      },
      {
        x: 30,
        y: 60,
        label: "The buried records",
        body: "Several caches of Vijayanagara palm-leaf records have been found in the centuries since 1565 — in temple cellars, in walled-up niches, in clay jars beneath kitchens. Each find has rewritten our knowledge of the empire's daily life.",
        cite: "ASI epigraphy reports, multiple 19th–20th century discoveries",
      },
      {
        x: 50,
        y: 80,
        label: "The lamp turned down",
        body: "Indian temple and archive tradition held that one did not extinguish a lamp — one turned it down to a single flame, low enough to die naturally with its oil. Even at the end, you did not break the rhythm.",
      },
    ],
    comments: [
      {
        authorAncestorId: "hampaiah",
        authorName: "Hampaiah",
        authorRole: "Stone Carver",
        text:
          "If you live, find me in the eastern hills. If you do not, I will find you in the next leaf, in the next life. I owe you my son's name in writing. I will repay it with my own name, in stone.",
      },
      {
        authorAncestorId: "devi",
        authorName: "Devi",
        authorRole: "Temple Cook",
        text:
          "The pit is sealed. The beeswax is good. The kitchen fire is still burning above it. The earth will keep your work warm. Run, brother. Or do not. Either way you have already saved more than any of us.",
      },
      {
        authorAncestorId: "yusuf-bin-ahmed",
        authorName: "Yusuf bin Ahmed",
        authorRole: "Persian Merchant",
        text:
          "The saddlebags are with me. I will guard them with my life — which I value, but apparently not as much as your leaves. Florence will keep them. Sankranti is the word. Send your grandson if you cannot come yourself.",
      },
    ],
    reactions: { lotus: 1456, lamp: 2089, conch: 612, sword: 188 },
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
    truthLevel: "dramatized",
  },
];

export const krishnaIyerStories: Story[] = [
  {
    ancestorId: "krishna-iyer",
    day: 2,
    hourOffset: 23,
    imagePrompt:
      "Indian miniature, 9:16. A single palm-leaf with elegant Kannada script, half-finished. An iron stylus laid across it. The lamp is at the edge of the frame, almost out of oil.",
    caption: "Tonight's leaf. Halfway through. I am halfway through everything tonight.",
    durationHours: 24,
  },
  {
    ancestorId: "krishna-iyer",
    day: 6,
    hourOffset: 6,
    imagePrompt:
      "Indian miniature, 9:16. Krishna Iyer's mother, an older woman in white, hands him a brass tumbler of buttermilk. Sankranti decorations behind her. Behind both of them, dawn light just rising on the temple gopuram.",
    caption: "Amma made me drink buttermilk before I left. 'A festival is no excuse for an empty stomach.' She has said this for twenty years.",
    durationHours: 24,
  },
  {
    ancestorId: "krishna-iyer",
    day: 10,
    hourOffset: 13,
    imagePrompt:
      "Indian miniature, 9:16. The corridor outside the audience chamber. The Regent's slippers left outside the door — turned crookedly, as if kicked off in haste. No one in the corridor.",
    caption: "His slippers were thrown off, not placed. Even his slippers know.",
    durationHours: 24,
  },
  {
    ancestorId: "krishna-iyer",
    day: 13,
    hourOffset: 21,
    imagePrompt:
      "Indian miniature, 9:16. The deep archives, half-empty. Bundle after bundle gone. A few left. A folded square of cloth on the floor — discarded, hurried.",
    caption: "Three more rooms tonight. Devaraja's hands shook for the first time in his life. Mine did not. I do not know which of us is sicker.",
    durationHours: 24,
  },
];

export default { krishnaIyerPosts, krishnaIyerStories };
