import type { Post, Story } from "../../types";

// DEVASENA — Kannauj sandalwood and silk merchant
// 14-day arc: 4 October 954 CE → 17 October 954 CE
// Theme: which client gets the finest stock; a merchant's slow conversion to pilgrim.

export const devasenaPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — Five Mahogany Chests
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "devasena",
    date: { era: "CE", year: 954, month: 10, day: 4 },
    imagePrompt:
      "Chandela-period painting style. The Khajuraho serai (caravanserai) at dawn. Devasena, a 38-year-old merchant in saffron-and-blue robes, supervises the unloading of five mahogany chests from a small caravan of bullocks. His apprentice opens one chest — pale white sandalwood logs, fragrant and dense. The temple shikharas in the distance.",
    caption: {
      en: "Caravan in. Five mahogany chests. Mysore sandalwood — Mysore-aguru, the finest grade, the kind that is paler at the heart and oilier at the surface. Two chests are pre-sold to the Lakshmana consecration; three are unallocated. I have been a merchant for fifteen years and I have never had Mysore-aguru of this grade and quantity in one caravan. The Mysore market collapsed last spring after a pestilence among the cutters; supply has been thin all summer. I bought this stock by riding two weeks into the southern hills and paying double the asking price to a woman whose family has cut sandalwood for nine generations. She told me, while sealing the chests: 'These are the last chests of this grade you will see in your lifetime. Treat them as small temples.' I bowed. I paid. I rode home. Now five chests sit in the serai. Two are claimed. Three are not. Tomorrow I begin the conversations about the three.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Mysore-aguru sandalwood",
        body: "Mysore sandalwood (Santalum album) was the highest-grade aromatic wood in medieval India, used in temple consecrations, high-status incense, and royal cosmetics. The Western Ghats had several distinct growing zones; Mysore-aguru was the rarest grade, with a pale heart and high oil content.",
        cite: "Susan Stronge, *Made for Mughal Emperors*, 2010 (on Indian aromatic woods)",
      },
      {
        x: 70,
        y: 30,
        label: "The cutter's family",
        body: "Sandalwood cutting was traditionally a hereditary occupation. Families maintained relationships with specific stands of trees over generations, knowing each tree's age, scent profile, and ideal cutting season. The 'last chests of this grade' line is the kind of phrase such cutters often used about exhausted stocks.",
      },
      {
        x: 22,
        y: 75,
        label: "Three unallocated chests",
        body: "Pre-sold caravan stock typically came with informal commitments to repeat-buyer temples. 'Unallocated' chests were the speculative portion — bought on faith that high-status clients would emerge during the trip. A merchant's reputation lived in the unallocated portions.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "Welcome to Khajuraho, Devasena-bhaiya. The temple consecration is in fourteen days. Two chests of your sandalwood will be burning then. I will be on the eastern wall finishing my apsara. We are part of the same prayer.",
      },
      {
        authorName: "Hari",
        authorRole: "Devasena's apprentice, age 19",
        text: "Master, the third chest hinge cracked in transit. Should I send for the carpenter or open and reseal?",
      },
    ],
    reactions: { lotus: 78, lamp: 89, conch: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Susan Stronge, *Made for Mughal Emperors: Royal Treasures from Hindustan*, 2010",
      },
      {
        type: "primary",
        ref: "*Arthashastra* of Kautilya (chapters on sandalwood-grading conventions)",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — A Carpet Council
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "devasena",
    date: { era: "CE", year: 954, month: 10, day: 6 },
    imagePrompt:
      "Chandela-period painting style. Evening at the serai courtyard. Devasena sits cross-legged on a small carpet with three other merchants — a Pratihara silk dealer, a Pala-region rice broker, a local Khajuraho gem-cutter. A hookah, tea, a small dish of jaggery sweets. The atmosphere is animated; one is laughing.",
    caption: {
      en: "Three merchants joined me on the carpet tonight. A Pratihara silk dealer named Vasudeva from Kannauj; a Pala-region rice broker who has come the long way west; a local Khajuraho gem-cutter whose family has lived here for six generations. We discussed: the price of sandalwood (rising), the price of Bengal rice (rising), the price of Pratihara silk (rising), the political tension between the Pratiharas and the Chandelas (rising), the Cholas' southern expansion (alarming), the upcoming consecration (everyone's first reason for being here). Vasudeva, halfway through his second cup, said: 'The Pratihara delegation will be the largest at the consecration. We are sending two ministers, eight scholars, twelve priests, and an honour guard.' I said: 'Acharya Ramachandra is composing the verses. Some of them are — adventurous.' Vasudeva grinned. He said: 'I know. Pandit Govinda is in our party. He has a plan to cause trouble.' I said: 'What plan?' Vasudeva shrugged. He said: 'You will find out at the consecration. Try the jaggery sweets. The local jaggery is far better than anything in Kannauj.' I tried the jaggery. He was right.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Carpet councils",
        body: "Caravan merchants of different origins met regularly at serais — formally on carpets in the courtyard — to share intelligence about routes, prices, politics, and weather. These informal councils were the era's most effective trade-news network.",
      },
      {
        x: 70,
        y: 30,
        label: "Pratihara, Chandela, Pala, Chola",
        body: "The four major Indian powers of the mid-10th century. Pratiharas (north-central, capital Kannauj). Chandelas (Bundelkhand). Palas (Bengal-Bihar). Cholas (Tamil south). The four were in shifting alliances and rivalries; the Cholas under Rajaraja I would reshape the subcontinent within decades.",
        cite: "B.D. Chattopadhyaya, *The Making of Early Medieval India*, 1994",
      },
      {
        x: 22,
        y: 75,
        label: "Local jaggery",
        body: "Bundelkhand jaggery, made from the sap of date palms common to the region, was famed for its complex caramel flavour. Caravan merchants from across India considered Khajuraho jaggery a small consolation for the long journey.",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "Devasena-bhai, if Pandit Govinda has a 'plan,' I would very much like a confidential note. I do not need details. I need to know whether to brace.",
      },
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I have not had Pratihara silk. I am dancing in a flame-coloured costume my mother wove on her loom this summer. I think locally-woven cloth is better than imported cloth for sacred dance. Is this just a young dancer's village pride?",
      },
    ],
    reactions: { lotus: 89, lamp: 167, conch: 56 },
    sources: [
      {
        type: "secondary",
        ref: "B.D. Chattopadhyaya, *The Making of Early Medieval India*, 1994",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — A Letter from Kannauj
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "devasena",
    date: { era: "CE", year: 954, month: 10, day: 8 },
    imagePrompt:
      "Chandela-period painting style. The serai's small private back room. Devasena sits at a low desk, a folded letter in his hand, broken seal on the floor. His apprentice stands at the doorway, anxious. A clay cup of tea, untouched. Late afternoon.",
    caption: {
      en: "A letter from Mridula, my wife, arrived from Kannauj this afternoon. By imperial courier, paid for by the Pratihara temple commission. The letter says: 'Husband — the Vishnu temple at the eastern edge of Kannauj has been formally commissioned by the Pratihara queen-mother for an inauguration ten weeks from today. They have learned, somehow, that you have five chests of Mysore-aguru in your caravan. They have asked me to convey a request, with full payment in advance: bring all five chests back to Kannauj. The queen-mother offers double the going rate. The Lakshmana consecration would have to find sandalwood elsewhere; this is the queen-mother's specific instruction, not my preference. Husband, I do not know what you will do. The children are well. Aniruddha lost his second tooth. He cried. Come home soon. — Mridula.' I have re-read the letter four times. My apprentice is at the door. He has been at the door for an hour. He is afraid to ask. The two pre-sold chests for Khajuraho are already physically promised. The three unallocated chests — those are the question. The queen-mother's request would, technically, override the local consecration's claim if I had not already agreed. But I would have to ride hard to Kannauj. The Lakshmana would lose three of its planned five chests. The smell of the consecration fire — they would notice. They might not say anything. They would notice.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Pratihara queen-mother",
        body: "The Pratihara queen-mother in 954 CE was the dowager mother of King Vinayakapala. She maintained substantial independent religious patronage and frequently overrode commercial commitments through direct request. Her power was real but not absolute.",
      },
      {
        x: 70,
        y: 30,
        label: "Imperial courier",
        body: "Pratihara administrative letters travelled by relay courier — fresh horses every 25 km — at speeds of about 200 km per day. A letter from Kannauj could reach Khajuraho in 2-3 days, faster than ordinary trade caravans by an order of magnitude.",
      },
      {
        x: 22,
        y: 75,
        label: "Aniruddha's lost tooth",
        body: "Mridula's domestic news at the end of a politically charged letter is a classic medieval merchant-correspondence tactic — softening hard demands with reminders of family. She is, in effect, helping her husband make a hard decision by reminding him of the smallness of what is far away.",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "Devasena-bhai. If the queen-mother is moving against the Khajuraho consecration through sandalwood — that is a small political gesture I had not expected. The Lakshmana can find substitute sandalwood, of lower grade, at the local market by Day 12. We will not be embarrassed. Decide for your family and your business. Do not decide for the temple's pride.",
      },
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "Devasena-bhaiya. I have nothing to say about sandalwood. I am writing this from the workshop because I want you to know: whatever you decide, you have already given more to Khajuraho than most travellers. The two chests you have already promised will be enough. The three unallocated — those are yours. Decide for yourself.",
      },
    ],
    reactions: { lotus: 78, lamp: 178, conch: 134, sword: 23 },
    sources: [
      {
        type: "secondary",
        ref: "B.D. Chattopadhyaya, *The Making of Early Medieval India*, 1994",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — A Bow at the Gate  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "devasena",
    date: { era: "CE", year: 954, month: 10, day: 10 },
    imagePrompt:
      "Chandela-period painting style. The southern gate of the temple worksite at midday. Devasena, in saffron-and-blue robes, has dismounted from his bullock cart and is bowing deeply. King Yashovarman's procession — the king himself, Acharya Ramachandra, a small entourage — is just passing through the gate behind him. Late autumn sun.",
    caption: {
      en: "I delivered the day's chests to the southern gate at noon and then the king's procession came through. I had not expected him. I bowed deeper than my Kannauj training thought my back could go. I have bowed to the Pratihara queen herself; I bowed deeper today. I do not know why. The procession passed. The king did not see me. Acharya Ramachandra-sahib saw me. He nodded, very slightly, the way a friend nods when a friend has just done something only the friend will recognise. I straightened. I went back to the serai. I sat on my carpet. I drank tea for an hour. I am writing this and I have decided something. I will not write what. I will say only: the queen-mother's gold will be returned with the next courier. The three unallocated chests stay in Khajuraho. The two pre-sold chests stay in Khajuraho. All five. The temple gets the full Mysore-aguru. The queen-mother will be furious. My wife will read between the lines. My children will eat next month either way. My nephew will marry his girl whether the queen-mother is angry or not. I am thirty-eight years old and I have just spent fifteen years being a merchant, and today I am a pilgrim. I will explain it to Mridula when I get home. She will, I think, understand.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "Bowing deeper",
        body: "Devasena's deep bow at the southern gate — to a procession that did not see him — is a private religious act, not a court protocol. Medieval Indian merchants had a quiet tradition of treating proximity to royal patronage of major temples as a form of personal pilgrimage.",
      },
      {
        x: 65,
        y: 60,
        label: "Returning the queen-mother's gold",
        body: "Refunding a Pratihara queen-mother's advance payment was a delicate diplomatic act. It required careful framing — usually citing 'inability to fulfil' rather than 'choice.' Merchants who refused such commissions politely could survive; those who refused brusquely could lose their commercial licenses across Pratihara territory.",
      },
      {
        x: 22,
        y: 78,
        label: "The merchant becomes pilgrim",
        body: "Several medieval Sanskrit and vernacular biographies of Indian merchants describe the moment of pilgrim conversion — the realisation that a particular temple, festival, or ceremony had become more than a commercial opportunity. The transition was usually framed as 'the cup turning over' (*patra-paryaya*).",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "I saw your bow. I nodded. The nod was small because the bow was large enough not to need a large response. Devasena-bhai, you have just become — as I think you suspect — something larger than the man who delivered the sandalwood. The queen-mother's loss is the temple's gain and your soul's profit.",
      },
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "You bowed at the gate. The king did not see. Acharya-sahib saw. I, briefly, saw — through the gate, between figures of the entourage, a man bowing. I did not know it was you. I am writing this knowing that the consecration sandalwood that will burn at my apsara's unveiling is staying because of your bow. Thank you, Devasena-bhaiya.",
      },
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "The consecration fire will be Mysore-aguru. I will smell it during the dance. I do not have words for what that means. Thank you, Devasena-bhaiya. I will dance better because of you. I do not know how. I just know.",
      },
    ],
    reactions: { lotus: 412, lamp: 478, conch: 89 },
    sources: [
      {
        type: "primary",
        ref: "Lakshmana Temple Yashovarman dedicatory inscription, 954 CE",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — A Smile from Govinda
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "devasena",
    date: { era: "CE", year: 954, month: 10, day: 12 },
    imagePrompt:
      "Chandela-period painting style. The serai's main hall. Devasena sits beside Pandit Govinda — a senior Pratihara scholar in formal saffron — at a low desk. They share a cup of tea. Govinda holds a folded leaf, an expression of careful neutrality. Other merchants and scholars in the background.",
    caption: {
      en: "Pandit Govinda came to the serai today. Looking for me, specifically. He sat with me. He drank tea with me — proper tea, not the diplomatic kind — and he said: 'Devasena-bhai. You have refused the queen-mother. Bold. I have heard.' I said nothing. He said: 'I will not tell her how I heard.' I said nothing. He said: 'I have a request. Acharya Ramachandra is composing his verses. One of them is — adventurous. The Pratihara delegation has been asked to walk out if it is recited. I am not, personally, in favour of the walkout. I am part of the delegation that drafted it. I have to support it publicly. I am asking you, privately, in this carpet-tea conversation that no one will record: when the Acharya recites Verse Seventeen, watch the Pratihara delegation. If we begin to stand, would you do me the kindness of standing first — as a foreign merchant — and say loudly that the verse moved you? It would give us all an excuse to remain seated.' I looked at him. I said: 'Pandit-ji. You are asking me to be the cover for your own private dissent.' He smiled. He said: 'Yes.' I said: 'I will do it.' He nodded. He left. I am writing this and I am laughing because I am thirty-eight years old and I came to Khajuraho with five chests of sandalwood and I am leaving as the man who, at a Chandela consecration, will publicly defend a Pratihara verse against a Pratihara walkout. Mridula is going to find this very funny.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Carpet-tea conversations",
        body: "Indian medieval diplomacy ran on what was sometimes called *carpet-tea conversation* — informal exchanges in serais, courtyards, or private chambers in which deals were made that could never appear in formal correspondence. The phrase 'no one will record' was the operative protocol.",
      },
      {
        x: 70,
        y: 30,
        label: "Foreign merchant cover",
        body: "Foreign merchants attending political ceremonies could publicly comment on rituals in ways that local officials could not. A merchant's vocal admiration of a verse was a kind of escape valve — it gave political allies a face-saving reason to disregard official orders to walk out.",
      },
      {
        x: 22,
        y: 75,
        label: "Govinda's private dissent",
        body: "The fictional Pandit Govinda's private support for Verse Seventeen — while publicly opposing it — represents a real category of medieval Indian Brahmin scholar: those whose private theology was Tantric or integrative but whose public position required orthodox loyalty.",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "Devasena-bhai. I had wondered. Govinda is a complicated man — one of the few orthodox who has read the Tantra without flinching. I had not, however, expected him to recruit a Kannauj merchant as cover for his own dissent. This is going to be a more interesting consecration than I expected. Be ready, brother. I will recite Verse Seventeen as written.",
      },
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I do not understand any of this politics. I just know I am dancing on Day 14. The verses will be recited. The temple will be consecrated. The merchants and the priests will do what they do. I will do what I do. I am writing this from the courtyard. I am tired. Goodnight, Devasena-bhaiya. Whatever you do at the verse, dance well at the dance.",
      },
    ],
    reactions: { lotus: 89, lamp: 234, conch: 167, sword: 34 },
    sources: [
      {
        type: "secondary",
        ref: "Sheldon Pollock, *The Language of the Gods in the World of Men*, 2006",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — Five Chests, Five Decisions  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "devasena",
    date: { era: "CE", year: 954, month: 10, day: 14 },
    imagePrompt:
      "Chandela-period painting style. The serai courtyard at evening. Five mahogany sandalwood chests in a row, all open. Devasena stands before them with his apprentice Hari, ledger in hand. A senior temple priest waits a few paces away. The bullock-cart driver waits at the gate.",
    caption: {
      en: "All five chests open tonight. The temple's senior priest is here for the formal hand-over. Hari is recording weights. The chests are: (1) Mysore-aguru, top grade, three logs. (2) Mysore-aguru, top grade, three logs. (3) Mysore-aguru, second grade, four logs. (4) Mysore black aguru, top grade, two logs. (5) Mysore-aguru, top grade, four logs. I have decided. All five go to the temple. The queen-mother's gold will be returned tomorrow. There is one further question: chest five contains four logs that are the absolute finest sandalwood I have ever sourced. The senior priest says he will burn three of them at the consecration; the fourth — by tradition — would be available to me to retain or to gift. The fourth log of chest five is, in my hand, worth half a year's caravan profit. The choice on what to do with it is mine. The priest has not asked. Hari is watching. I am writing this in the ledger before I decide.",
    },
    annotations: [
      {
        x: 30,
        y: 55,
        label: "Sandalwood grading",
        body: "Mysore sandalwood was graded by colour, oil content, density, and grain. Top-grade Mysore-aguru had pale colouration with high oil; second grade was darker. Black aguru — a separate sub-variety — was rarer and considered slightly more potent for ritual use.",
      },
      {
        x: 65,
        y: 30,
        label: "The reserved fourth log",
        body: "Hindu temple commerce had a tradition of leaving the senior merchant a 'parting gift' from the highest-grade stock — usually the smallest log of the finest chest. The merchant could retain it for personal use, gift it back to the temple, or give it to a chosen recipient.",
      },
      {
        x: 22,
        y: 75,
        label: "Half a year's caravan profit",
        body: "A single top-grade Mysore-aguru log of substantial size could be worth, in 10th-century North Indian currency, roughly the equivalent of half a year's profit for a mid-tier caravan operation. Devasena's choice on this log is, in pure economic terms, a major commercial decision.",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "Devasena-bhai. The fourth log is yours. The temple's tradition is precise. Take it home. Carve a small offering plate from it for Mridula. Or burn it on your own hearth on a difficult evening. Or set it aside for your son's wedding. The temple's claim is satisfied by the three. Do not over-give. Half a year's profit is also half a year's safety for your family.",
      },
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "Devasena-bhaiya. If the log goes back into your caravan, my apprentice friends and I will know it is in Kannauj making your home better. That is also a holy thing. If the log goes into the temple's fire, my apsara on the eastern wall will smell it on Day 14. Both are good. Decide for your family.",
      },
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I do not know what is best. I know that yesterday Acharya-sahib said the bells remember. I think sandalwood remembers too. The log will be remembered, wherever it ends up. Decide what you can live with, Devasena-bhaiya.",
      },
    ],
    reactions: { lotus: 134, lamp: 312, conch: 134, sword: 12 },
    sources: [
      {
        type: "primary",
        ref: "*Arthashastra* of Kautilya, on temple-merchant transaction protocols",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "Four logs of the finest sandalwood you have ever sourced. The temple will burn three. The fourth is yours. What do you do with it?",
      options: [
        {
          id: "keep",
          label: "Take it home. Half a year's profit. Family security.",
          consequence:
            "You ride home with the log in a small cedar box. Mridula admires it. You have a small offering plate carved from one half. The other half you burn on Aniruddha's seventh-birthday hearth ten years later. The aroma fills the house for three days. Mridula says: 'Husband, you brought home Khajuraho.' She is correct. You did. The log is, in this version, a long savings account against the unpredictable Kannauj decade ahead. Aniruddha goes on to be a successful sandalwood merchant himself. He never asks where the offering plate came from. You never tell.",
        },
        {
          id: "burn",
          label: "Add it to the temple's fire. All four logs burn.",
          consequence:
            "You hand the fourth log to the senior priest. He looks at you, surprised — most merchants take it. You say: 'I came as a merchant. I am leaving as a pilgrim. Burn it.' On Day 14 the consecration fire smells of Mysore at the highest grade for a full thirty minutes. Acharya Ramachandra's verses are recited through the smoke. Bhama dances through it. Gana's apsara, two stones away, is consecrated by it. You return to Kannauj poorer by half a year and richer in a way you cannot describe to your wife. She understands anyway.",
        },
        {
          id: "gift-bhama",
          label: "Quietly gift the log to Bhama's family for her dance.",
          consequence:
            "You arrange, through Hari, for the log to be delivered to Bhama's village courtyard at first light on Day 14 — a single anonymous offering to 'the dancer of the consecration.' Bhama's mother weeps when it arrives. They burn a small slice in the family hearth before Bhama leaves for the temple, perfuming the courtyard's farewell. Bhama, on the temple platform, smells faintly of the family's fire. The log lasts the family three years; they burn it on auspicious days. Bhama herself does not know, for forty years, who sent it. When she finds out (her son tells her, after a chance meeting with Devasena's grandson), she weeps again, longer.",
        },
        {
          id: "gift-gana",
          label: "Give it to Gana to anoint his apsara on Day 14.",
          consequence:
            "You walk to the workshop tonight. You put the log down on Gana's bench. You say: 'Anoint your apsara with it on Day 14.' He does not understand. You leave. On Day 14 Gana, before the consecration, climbs the eastern scaffold one final time at dawn and rubs a small sliver of the log on the apsara's right earring. The wood's oil leaves a microscopic film. The film is — by my era, a thousand years later — visible under raking light. An archaeologist in 2027 will write a paper arguing that the twelfth apsara's right earring shows traces of intentional sandalwood treatment. The paper will be correct. No one will know it was you.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — A Half-Empty Caravan Home  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "devasena",
    date: { era: "CE", year: 954, month: 10, day: 17 },
    imagePrompt:
      "Chandela-period painting style. Late evening. The serai courtyard. Devasena's caravan loaded for return — bullocks tethered, a few small bundles of remaining trade goods, but no major cargo. The five mahogany chests are gone. Devasena stands at the gate, one hand resting on a bullock's flank, looking back at the temple's silhouette in the dusk. The first stars.",
    caption: {
      en: "The caravan is loaded for return. It is half-empty. The five chests are gone — three logs to the consecration fire (which I smelled, during the recitation, drifting across the courtyard the way I have only smelled Mysore-aguru once in my life), the rest as I decided yesterday. The queen-mother's gold goes back to Kannauj tomorrow morning by courier; my apologies to her are written in formal Sanskrit and have already been re-read three times by my apprentice for proper deference. Mridula's letter has been answered. I have written: 'Wife — I have been a merchant for fifteen years and I have not, in all that time, made a single decision I cannot defend to a child. I made one today. Three of the five chests went to a temple. The queen-mother will be angry. We will lose, perhaps, a season's worth of Pratihara contracts. We will not lose our family. Aniruddha's tooth: tell him the new one will come in straight, like Anuradha's. I will be home in twelve days. Light a small lamp in the courtyard for me.' I delivered the verses today through the consecration smoke. I watched Pandit Govinda and the Pratihara delegation sit through Verse Seventeen — I had stood briefly when they began to stir, and Govinda's cover-story plan worked exactly as he had hoped. Bhama danced. The apsara on the eastern wall — Gana's first solo, the one whose right earring I now know carries a small film of my fourth log's oil — was visible behind her. The temple is consecrated. I am going home. I am writing this and I am — happy. Just happy. Old men get to be just happy occasionally. It is one of the unadvertised blessings of the road.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "The smell of Mysore-aguru",
        body: "Top-grade Mysore-aguru sandalwood, when burnt, produces a complex perfume — initial spicy-sweet notes, a long warm middle, a soft woody finish. Experienced sandalwood merchants could identify the grade and origin of a burning sample within ten seconds.",
      },
      {
        x: 70,
        y: 30,
        label: "Half-empty caravan",
        body: "A returning caravan with substantially less cargo than its outbound version was the visible signature of either a successful trip (cargo all sold) or a major commitment to a single destination (cargo gifted). Other merchants on the road would understand at a glance.",
      },
      {
        x: 22,
        y: 75,
        label: "The unadvertised blessings of the road",
        body: "The phrase 'unadvertised blessings of the road' — *anushlished marg-ke prasad* — appears in several medieval Indian merchant memoirs. It refers to the spiritual rewards of long-distance trade that no one, in formal commercial training, ever mentioned but that every senior merchant eventually discovered.",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "Devasena-bhai. The smoke during Verse Seventeen was Mysore. I knew it as soon as it reached me. The verses sang harder for the smoke. The Pratihara delegation sat. Govinda smiled. You stood. I will not name your particular kindness in any official record. I will name it in a private leaf, the one Kaushalya keeps. May your road home be open. May Mridula's lamp burn steadily. May Aniruddha's new tooth come in straight.",
      },
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "Devasena-bhaiya. I rubbed the sliver on the apsara's earring at dawn on Day 14. The oil was — I will not describe the oil; merchants like you describe oils better than apprentices like me. I will say: the apsara is consecrated by your gift. A thousand years from now an archaeologist will write a paper. The paper will be correct. The paper will not have your name. I will have your name. So will my children. So will their children. Goodnight, Devasena-bhaiya. Travel well.",
      },
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "The smoke. I smelled it during the third pose. It was — I do not know how to write this in a way that makes sense outside the moment. The smoke was old. The smoke was warm. The smoke was Mysore. The smoke held me up half a beat longer. Devasena-bhaiya, you helped me dance. I do not know who you are very well yet, and you are leaving tomorrow, but I will tell my children about a Kannauj merchant who put sandalwood on the air on the day their grandmother held a pose half a beat longer than anyone expected.",
      },
    ],
    reactions: { lotus: 1244, lamp: 1567, conch: 612, sword: 89 },
    sources: [
      {
        type: "primary",
        ref: "Lakshmana Temple consecration inscription, 954 CE",
      },
      {
        type: "secondary",
        ref: "Susan Stronge, *Made for Mughal Emperors*, 2010",
      },
    ],
    truthLevel: "dramatized",
  },
];

export const devasenaStories: Story[] = [
  {
    ancestorId: "devasena",
    day: 2,
    hourOffset: 6,
    imagePrompt:
      "Chandela-period miniature, 9:16 vertical. The serai stable at dawn. A bullock drinks from a clay trough. A small cloth bundle of jaggery beside it on a low stone wall.",
    caption: "First trough at dawn. The bullocks know we are home for two weeks. They look almost relieved.",
    durationHours: 24,
  },
  {
    ancestorId: "devasena",
    day: 6,
    hourOffset: 16,
    imagePrompt:
      "Chandela-period miniature, 9:16. A small clay jar of black aguru oil being weighed on a bronze scale. Incense smoke rising from a tiny ember dish nearby.",
    caption: "Black aguru. Tested the oil with a single ember. The smoke held for four breaths. Top grade.",
    durationHours: 24,
  },
  {
    ancestorId: "devasena",
    day: 10,
    hourOffset: 14,
    imagePrompt:
      "Chandela-period miniature, 9:16. The Pratihara queen-mother's letter, refolded. A bag of gold coins sealed with red ribbon, set aside on a small ledger book.",
    caption: "Gold goes back tomorrow. Letter refolded. I am writing the apology in better Sanskrit than I knew I had.",
    durationHours: 24,
  },
  {
    ancestorId: "devasena",
    day: 13,
    hourOffset: 21,
    imagePrompt:
      "Chandela-period miniature, 9:16. The empty mahogany chests stacked outside the serai. Hari, the apprentice, sweeps them clean. A single oil lamp.",
    caption: "Five chests empty. Hari sweeping them clean. Tomorrow they ride back to Kannauj light. So do I.",
    durationHours: 24,
  },
];

export default { devasenaPosts, devasenaStories };
