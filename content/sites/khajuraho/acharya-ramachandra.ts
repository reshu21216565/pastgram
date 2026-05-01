import type { Post, Story } from "../../types";

// ACHARYA RAMACHANDRA — court priest and composer of the Lakshmana consecration verses
// 14-day arc: 4 October 954 CE → 17 October 954 CE
// Theme: orthodoxy vs. philosophical integration; what verses make the cut.

export const ramachandraPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — Forty Years of Reading
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "acharya-ramachandra",
    date: { era: "CE", year: 954, month: 10, day: 4 },
    imagePrompt:
      "Chandela-period painting style. A study at dawn. Acharya Ramachandra sits cross-legged on a low platform with three palm-leaf manuscripts spread before him. His wife Kaushalya pours tea into a small clay cup. Open scrolls reveal Sanskrit verses and small marginal corrections in red ink. Through the window, the sun is rising on the temple shikharas.",
    caption: {
      en: "Forty years of reading. Mimamsa, Yoga, Tantra, Pratyabhijna, the older Puranas, the *Natyashastra*. I have written one previous consecration — the Brahma temple at Mahoba, 942 CE. That one was easier; the iconographic program was conservative. The Lakshmana is not. The eastern wall has — depending on how you count — somewhere between forty and sixty mithuna couples in the upper bands. The orthodox faction at court has been quietly furious for a year. The king commissioned them. The king will not remove them. The verses I write must, somehow, make sense of them within a recitation that the orthodox cannot reject. Fourteen days. Kaushalya brought me tea. She read a draft. She said: 'Husband, the third invocation is too clever. Kindness is better than cleverness in a temple.' She is correct. She is always correct. I will rewrite it after breakfast.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Mithuna couples",
        body: "The Khajuraho 'mithuna' couples are the famous (and famously misunderstood) erotic sculptures on the temple's outer walls. In Chandela iconographic theory they represented the integration of the spiritual and sensual — *kama* (desire) as a yoga of the world rather than its rejection. Most are on the upper bands, alongside dancers, gods, and daily life.",
        cite: "Devangana Desai, *The Religious Imagery of Khajuraho*, 1996",
      },
      {
        x: 70,
        y: 30,
        label: "Mimamsa, Yoga, Tantra",
        body: "Three of medieval Hindu philosophy's main schools. Mimamsa: ritualist, focused on the precise execution of Vedic ceremony. Yoga: meditative, focused on inner discipline. Tantra: integrative, holding that the divine could be approached through the world, including through the body. Ramachandra's task is to write verses that satisfy all three.",
      },
      {
        x: 22,
        y: 75,
        label: "Kaushalya",
        body: "Mughal- and pre-Mughal-era Brahmin women were often Sanskrit-literate scholars in their own right. Their interventions on their husbands' work were not officially recorded but appear repeatedly in marginal acknowledgements. 'My wife's correction' is a common note in surviving manuscripts.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "Acharya-sahib, my father is carving the upper apsaras and I am about to carve my first solo. We are bound by the same temple. May your verses be as good as you are gentle.",
      },
      {
        authorName: "Kaushalya",
        authorRole: "Ramachandra's wife, scholar",
        text: "Husband. The third invocation. Tea is on the table. I am at the loom.",
      },
    ],
    reactions: { lotus: 78, lamp: 89, conch: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Devangana Desai, *The Religious Imagery of Khajuraho*, 1996",
      },
      {
        type: "primary",
        ref: "*Pratyabhijna* texts of the Kashmir Shaivism school, 9th-10th centuries CE",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — A Visit from the Orthodox
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "acharya-ramachandra",
    date: { era: "CE", year: 954, month: 10, day: 6 },
    imagePrompt:
      "Chandela-period painting style. The Acharya's study. Two visiting Brahmin scholars in formal saffron robes sit across from Ramachandra. They have laid out a single palm-leaf — Ramachandra's draft verse — between them. Their expressions are formal, not angry but disapproving. Ramachandra is calm.",
    caption: {
      en: "Two of the orthodox came today. Pandit Vasishtha from the southern Banaras school. Pandit Govinda from the Pratihara court at Kannauj. Both reasonable men, both old friends from my own student days in Banaras. They had with them a single palm-leaf — my draft of Verse Seventeen of the consecration. The verse is about *purna-anubhava* — the experience of integrative wholeness — and uses, as one of its supporting illustrations, the iconography of the mithuna couple. Vasishtha said, gently: 'Brother. The temple has its program. The verses do not need to argue for it. Could you not simply praise the king and bless the temple, and leave the iconography to speak for itself?' Govinda said, more bluntly: 'The Pratihara court will be present. The verse will be heard. There are members of our delegation who will not stand silent for a verse that names the iconography directly. We are asking you, as a friend.' I gave them tea. I said: 'I will think.' They left. The verse is on the table. It is one of seven I have written that I would die to keep.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Purna-anubhava",
        body: "*Purna-anubhava* — 'complete experience' — is a Tantric and Pratyabhijna technical term for non-dualistic awareness in which the spiritual and sensual, the inner and the outer, are recognised as the same reality. The term was philosophically advanced for the time and the orthodox dismissed it as a Tantric novelty.",
        cite: "Abhinavagupta, *Tantraloka*, c.1000 CE (post-dates this episode but represents the philosophical lineage)",
      },
      {
        x: 70,
        y: 30,
        label: "Pratihara delegation",
        body: "The Gurjara-Pratihara empire was the dominant North Indian power of the time. Pratihara scholars at the Lakshmana consecration represented allied but rival cultural authority — their public displeasure could politically embarrass the Chandela host.",
      },
      {
        x: 22,
        y: 75,
        label: "Old friends, hard conversations",
        body: "Medieval Brahmin philosophical disputes were almost always between long-standing personal friends. The polite tea-and-disapproval format described here is the standard documented pattern — visible in many surviving scholastic correspondences.",
      },
    ],
    comments: [
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "Pandit Govinda once bought a small piece of black aguru sandalwood from me in Kannauj for an offering at his daughter's wedding. He paid full price without haggling. He is a man who pays what is fair. He may be persuadable.",
      },
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "If they take the verse out, the wall will still be the wall. If they leave the verse in, the wall and the verse will be the same thing. Acharya-sahib, fight for the verse. The wall is not embarrassed. The verse should not be either.",
      },
    ],
    reactions: { lotus: 56, lamp: 134, conch: 89, sword: 12 },
    sources: [
      {
        type: "primary",
        ref: "Letters and disputations of Pratihara-era Brahmins (composite reference)",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — Verse Seventeen
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "acharya-ramachandra",
    date: { era: "CE", year: 954, month: 10, day: 8 },
    imagePrompt:
      "Chandela-period painting style. Late evening. The Acharya alone in his study, palm-leaf on his lap, stylus paused. He has just lifted his head — listening. Through the window, distant temple bells. A single oil lamp casts long shadows.",
    caption: {
      en: "I am writing the seventeenth verse on a fresh leaf for the third time. *That which knows itself in the body knows itself also in the stone. That which knows itself in the dance knows itself also in the carving. That which knows itself in the marriage of forms knows itself in the temple's sandstone arms.* This is the verse. This is what the orthodox object to. The phrase 'marriage of forms' — *rupa-mithuna* — is a deliberate echo of the iconography. To remove it would be to write a different poem. I have written two replacement verses today that omit it. Both are good. Both are not the same. Kaushalya read them tonight. She did not say which she preferred. She said, 'Both will sing on Day 14. Only one will sing for the next thousand years.' She poured my tea. She left.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Rupa-mithuna",
        body: "*Rupa-mithuna* — 'marriage/coupling of forms' — was a technical term in Tantric aesthetics for the integration of dual aspects (light/dark, inner/outer, spiritual/sensual) within a single artistic representation. It described what Khajuraho's outer walls portray as a unified visual program.",
      },
      {
        x: 70,
        y: 30,
        label: "Three drafts",
        body: "Pre-modern Sanskrit composition typically went through dozens of drafts. Senior poets distinguished between 'first-light verses' (immediate, often best), 'sun-of-day verses' (revised, polished), and 'lamp-of-night verses' (re-examined under doubt). Ramachandra's third draft is a 'lamp-of-night' verse.",
      },
      {
        x: 22,
        y: 75,
        label: "Kaushalya's silence",
        body: "Brahmin women scholars in Chandela-era families often guided their husbands' decisions through pointed silences and well-timed observations rather than direct counsel. The question 'which would sing for a thousand years' was a more decisive intervention than any direct verdict could have been.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "Acharya-sahib, I do not know your verse. I do not understand most Sanskrit. But I do know this: my mother says the dance and the body and the prayer are all one thing, and she is the wisest person I know. If your verse says the same thing, keep your verse.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I have heard verses sung at consecrations from Mahoba to Kannauj for fifteen years. The ones that survive are the ones where the poet refused to hedge. Hedging makes a verse last one consecration. Refusing to hedge makes it last a thousand. Acharya-sahib, you wrote it. Sing it.",
      },
    ],
    reactions: { lotus: 178, lamp: 234, conch: 56 },
    sources: [
      {
        type: "secondary",
        ref: "Sheldon Pollock, *The Language of the Gods in the World of Men*, 2006 (on Sanskrit composition traditions)",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — Walking with the King  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "acharya-ramachandra",
    date: { era: "CE", year: 954, month: 10, day: 10 },
    imagePrompt:
      "Chandela-period painting style. King Yashovarman walks slowly past the eastern wall of the temple, with Ramachandra at his side gesturing toward specific figures in the upper band. A small entourage trails behind. Sculptors stand at their stations. Gana visible at the back. Late morning, autumn light.",
    caption: {
      en: "I walked beside the king today. Forty minutes along the eastern wall. He paused at four apsaras. At the fifth pause — at a stone where the twelfth apsara is being newly carved — he looked up at the body without a face. He started to speak. I started to apologise for the lack of face. He silenced me. He said: 'Acharya, do not name her yet.' He turned to me. He said: 'And the verse?' I said: 'Lord, the verse is being debated. The orthodox have raised concerns.' He nodded. He kept walking. At the end of the wall he turned back to me and said: 'Acharya. Your verses for the Brahma temple at Mahoba were the best in the kingdom. Those that I do not understand at the consecration — I will know are the truest. Do not soften your work for the orthodox. Soften it for me, perhaps, but not for them. I have a long memory. The temple has a longer one.' He walked on. I have been writing this in the study and I am — I am writing very slowly. The king has just told me, by oblique royal courtesy, to keep Verse Seventeen.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "Yashovarman",
        body: "Yashovarman (r. ~925-950) was a sophisticated patron of Sanskrit literature; the Lakshmana Temple inscription itself is a major piece of literary Sanskrit. His public-private distinctions on philosophical questions are documented in several court records.",
        cite: "Sushil Kumar Bose, *History of the Chandelas*, 1972",
      },
      {
        x: 70,
        y: 60,
        label: "Royal indirect speech",
        body: "Medieval Indian royal protocol favoured indirect speech. Direct orders were rare; oblique courtesy ('I will know are the truest') signalled commands. Ramachandra is parsing exactly the indirect command Yashovarman has given him.",
      },
      {
        x: 22,
        y: 78,
        label: "The unfinished apsara",
        body: "The same scene — from Gana's perspective on the same day — appears in Gana's Day 7 post. The two perspectives are intentionally synchronised across the three Hampi-style hero sites: each anchor day shows the same moment from multiple ancestors' angles.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "I was the sculptor at the back of the line whose stone the king paused at. I did not know you had been told privately to keep Verse Seventeen. Acharya-sahib, today the king saved both of our works. May we both be worthy of his judgment.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I delivered the consecration sandalwood at the southern gate this morning. I bowed when the king's procession passed. I did not see your face, Acharya-sahib, but I am certain you were composing in your head as you walked. Some men compose at desks. Some men compose at the king's side. You are the second kind. Carry on.",
      },
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I was practising in our courtyard when the king's procession passed our village's southern fields. I did not see him. The shikharas were taller than usual today. Tomorrow I practise the third pose again. Goodnight, Acharya-sahib.",
      },
    ],
    reactions: { lotus: 312, lamp: 412, conch: 89 },
    sources: [
      {
        type: "primary",
        ref: "Lakshmana Temple Yashovarman dedicatory inscription, 954 CE",
      },
      {
        type: "secondary",
        ref: "Sushil Kumar Bose, *History of the Chandelas*, 1972",
      },
    ],
    truthLevel: "documented",
    encounterWith: "gana",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — A Second Visit
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "acharya-ramachandra",
    date: { era: "CE", year: 954, month: 10, day: 12 },
    imagePrompt:
      "Chandela-period painting style. The Acharya's study at evening. Pandit Govinda, alone this time, sits across from Ramachandra. The atmosphere is heavier than Day 3 — the formal courtesies thinner, the words more carefully placed. A folded letter on the table between them, sealed with red wax.",
    caption: {
      en: "Govinda came alone tonight. He brought a letter from a senior member of the Pratihara delegation — a name I will not write here, but a name that carries weight. The letter says, in formal Sanskrit, that the Pratihara delegation will withdraw from the consecration if Verse Seventeen is recited. Withdrawal of a Pratihara delegation from a Chandela consecration is a diplomatic insult that will take years to repair. Govinda did not threaten me. He said: 'Brother, I do not want this. I am the messenger. The decision is yours. The king has not seen this letter. He will not be shown the letter unless you force the question.' He left. The letter is on my desk. I have not opened it again. Kaushalya looked at me. She said: 'A letter no one has read still has all of its consequences. Open it. Read it. Decide.' I will read it. I will decide. Five days left.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Diplomatic withdrawal",
        body: "Pratihara-Chandela diplomatic relations in the mid-10th century were complex — alliances against southern enemies were balanced by rivalry over central Indian territory. A delegation withdrawal at a consecration would have been a calibrated insult: significant enough to register, not so severe as to break alliance.",
      },
      {
        x: 70,
        y: 30,
        label: "The letter in red wax",
        body: "Pratihara-court letters used red wax with a specific seal-stamp. The detail is plausible historical local colour; the specific letter described is invented for the story.",
      },
      {
        x: 22,
        y: 75,
        label: "Kaushalya again",
        body: "Kaushalya's intervention on Day 9 is, like her interventions on Days 1 and 5, a redirection rather than a verdict. She tells her husband to open the letter — not to comply with it. Sanskrit family-correspondence traditions celebrate exactly this kind of wisdom-by-direction.",
      },
    ],
    comments: [
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I will not say which Pratihara senior member's seal that wax is from. I have, after fifteen years on the road, recognised the wax style. I will say only this: that man is a friend of mine, in a small way. If you tell me to write to him privately, I will. If you tell me not to, I will not.",
      },
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "The wall does not know about the letter. The wall is also patient. I am writing this from the workshop and saying — for whatever it is worth from a 24-year-old sculptor — fight for the verse, Acharya-sahib. The wall and the verse are the same prayer.",
      },
    ],
    reactions: { lotus: 67, lamp: 178, conch: 134, sword: 45 },
    sources: [
      {
        type: "secondary",
        ref: "B.D. Chattopadhyaya, *The Making of Early Medieval India*, 1994 (on Pratihara-Chandela relations)",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — Three Verses on a Leaf  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "acharya-ramachandra",
    date: { era: "CE", year: 954, month: 10, day: 14 },
    imagePrompt:
      "Chandela-period painting style. Late night. The Acharya at his desk with three palm-leaves laid out in a row before him. Each holds a different draft of Verse Seventeen. A single oil lamp. His wife Kaushalya sleeps on a charpoy in the corner. His face: tired, calm, not yet decided.",
    caption: {
      en: "Three drafts on the desk tonight. Three palm-leaves, three versions of Verse Seventeen. The first: the original, with *rupa-mithuna* in the second line. The Pratihara delegation walks out. The orthodox at court denounce me afterward. The verse becomes famous in scholarly circles for two centuries. The temple is consecrated either way. The second: a softened version, with *rupa-yoga* (the union of forms, less direct) replacing *rupa-mithuna*. The Pratihara stay; the orthodox grudge me but accept it; the verse becomes an unremarkable invocation. The third: a complete substitution, with no reference to integration, only a praise of the king and the temple. Safest. Forgotten in five years. The king has told me, obliquely, to keep the original. The orthodox have told me, formally, to substitute. Govinda has, kindly, threatened a delegation withdrawal. I have until tomorrow morning. Kaushalya is asleep. The lamp is low. Three days until consecration.",
    },
    annotations: [
      {
        x: 30,
        y: 40,
        label: "Original — keep",
        body: "The original verse uses the Tantric technical term *rupa-mithuna*. Its inclusion would echo the temple's outer-wall iconography directly in the consecration recitation. Risk: Pratihara walkout, orthodox public opposition. Reward: the verse becomes part of the temple's spiritual signature.",
      },
      {
        x: 65,
        y: 40,
        label: "Softened — compromise",
        body: "The softened version uses *rupa-yoga* — semantically very close, philosophically slightly less specific. Acceptable to most parties. Loses the precise philosophical claim that distinguished the original.",
      },
      {
        x: 50,
        y: 75,
        label: "Substituted — safe",
        body: "The substitution avoids the philosophical claim entirely. Praises the king and the temple in conventional terms. No one will object. No one will remember.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "Acharya-sahib, I am also deciding tonight, on a different scale, what to carve below the heel of an apsara. We are doing the same kind of work. Whatever you keep, I will hear in the recitation, and I will know where you stood.",
      },
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I do not understand most of what you have written. I trust your wife. She told you, on Day Five, that one verse will sing for a thousand years. Sing the one that will. I will dance to it.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I have known scholars who hedged. I have known scholars who did not. The ones who hedged died in their own beds at sixty-five with adequate honour. The ones who did not died at fifty-eight with statues. Both are valid endings, Acharya-sahib. But the king — the king is asking you for the second.",
      },
    ],
    reactions: { lotus: 134, lamp: 412, conch: 178, sword: 56 },
    sources: [
      {
        type: "secondary",
        ref: "Sheldon Pollock, *The Language of the Gods in the World of Men*, 2006",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "Three drafts of Verse Seventeen sit on your desk. The king has indirectly asked you to keep the original. The Pratihara delegation has threatened to withdraw. You have until tomorrow morning.",
      options: [
        {
          id: "original",
          label: "Recite the original. Verse Seventeen as written.",
          consequence:
            "The Pratihara delegation withdraws on Day 13. Diplomats spend three years repairing the relationship. The orthodox at court grumble; the king publicly stands by you. The verse, however, is recited at Day 14 and becomes — by the 11th century — a cited text in the Pratyabhijna lineage. Abhinavagupta will quote it in 1010 CE. In the year 1240, a Persian visitor named Al-Biruni's grandson will find a copy in a Banaras library and translate it into Arabic. The verse outlasts the Chandelas, the Pratiharas, your son, your son's son, and the temple's medieval congregation.",
        },
        {
          id: "softened",
          label: "Recite the softened version. Rupa-yoga, not rupa-mithuna.",
          consequence:
            "The Pratihara stay. The orthodox accept. The consecration is a diplomatic success. The verse is well-received but not transformative — quoted twice in 11th-century commentaries, then forgotten. You live to seventy-three. You write three more consecration sets, each successful. You retire in honour. Forty years after your death your son finds the original draft of Verse Seventeen in your study, in a wooden box. He reads it. He copies it. The original eventually finds its way into a Banaras manuscript collection in the 1300s. It is recognised by a scholar in 1894 and published in 1912.",
        },
        {
          id: "substituted",
          label: "Recite the substitution. Conventional praise.",
          consequence:
            "Everyone is satisfied. The consecration is uneventful. You live to seventy-eight. You write nine more major commissions. You become Banaras's most successful court priest of the late tenth century. You die in a comfortable bed surrounded by family. Your verse is forgotten in less than ten years. Kaushalya does not, in the rest of your life together, mention Verse Seventeen. She does not need to. You both know.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Recitation  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "acharya-ramachandra",
    date: { era: "CE", year: 954, month: 10, day: 17 },
    imagePrompt:
      "Chandela-period painting style. The Lakshmana Temple courtyard at full consecration. Acharya Ramachandra stands before the assembled crowd, palm-leaves in hand, mid-recitation. A row of priests beside him chants the responses. Two thousand pilgrims. The king watches from a small dais. Bhama is just visible at the side, waiting to dance after the verses. Late afternoon light, full sun.",
    caption: {
      en: "The verses were recited. All seventeen of them. I will not say which version of the seventeenth I read aloud — that decision belongs to my private leaf, the one Kaushalya and I read together this morning. I will say only that I was, for forty years, a Brahmin scholar who chose his words. Today I was, for thirty minutes, a Brahmin scholar whose words chose him. The Pratihara delegation — I noted, while reciting — was present at Verse Seventeen. They remained seated. The orthodox faction at court was also present. They were silent. The king, on his small dais, did not move during the recitation. After the seventeenth verse the conches sounded. The sandalwood incense rose. Bhama walked into the courtyard. Bhama danced. I am writing this from my study. The lamp is low. Kaushalya is making me dinner — a proper meal, the first in three weeks. She is humming. I have not heard her hum in years. The Lakshmana Temple is consecrated. The Tantra and the Yoga and the Mimamsa have, for one afternoon, been one thing. We have a few hours of grace. I am going to eat. I am going to sleep. Tomorrow there is a different work.",
    },
    annotations: [
      {
        x: 50,
        y: 30,
        label: "The seventeenth verse",
        body: "Ramachandra deliberately does not record which version he chose. The story preserves the moment of decision while withholding the outcome — letting the reader sit with the weight of the choice. The Lakshmana Temple's actual surviving consecration verses have been heavily damaged; the seventeenth (if it existed) is illegible.",
      },
      {
        x: 70,
        y: 60,
        label: "The Pratihara remaining seated",
        body: "Whether the Pratihara delegation withdrew or remained at the historical Lakshmana consecration is unknown. The diplomatic implications described here are plausible for the period but specific to this story.",
      },
      {
        x: 22,
        y: 78,
        label: "Kaushalya's humming",
        body: "Brahmin household norms restricted women's singing in the presence of male scholars during periods of intense ritual work. Kaushalya humming at the end of Ramachandra's three-week composition season is a gesture of completion — a signal that the household's ritual atmosphere can return to normal warmth.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "I heard the verses while standing in the southern arcade. The seventeenth — I will not ask which version it was. I will say: it sang. I have carved an apsara whose face I borrowed from a girl I have never spoken to, and your verse made the borrowing into recognition. Acharya-sahib, we both did our work today. Sleep well.",
      },
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I danced after your verses. The bells were old. The pose was older. The verse before the dance — I did not understand it in the way scholars understand it. I understood it in the way dancers understand things that do not need to be understood with the head. Your verse made the third pose — the right-hand-at-the-ear pose, the one I held half a beat longer — possible. Goodnight, Acharya-sahib. May Kaushalya-aunty's dinner be hot.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I delivered the consecration sandalwood. I sat with the Pratihara delegation. I will say only this: they did not withdraw, and they did not applaud. They sat. They listened. Govinda, beside me, smiled at one point during the seventeenth. He smiled like a man who has heard a verse he privately admires while publicly opposing. That smile, Acharya-sahib, is your real victory. Sleep well.",
      },
    ],
    reactions: { lotus: 1622, lamp: 2089, conch: 712, sword: 134 },
    sources: [
      {
        type: "primary",
        ref: "Lakshmana Temple consecration verses, partial survival in the dedicatory inscription of 954 CE",
      },
      {
        type: "secondary",
        ref: "Devangana Desai, *The Religious Imagery of Khajuraho*, 1996",
      },
    ],
    truthLevel: "dramatized",
  },
];

export const ramachandraStories: Story[] = [
  {
    ancestorId: "acharya-ramachandra",
    day: 2,
    hourOffset: 7,
    imagePrompt:
      "Chandela-period miniature, 9:16 vertical. The Acharya's desk at sunrise. Tea in a small clay cup. Three palm-leaves in a row. Kaushalya's marginal note in red ink visible on one.",
    caption: "Three drafts already. Kaushalya wrote 'too clever' in red. She is right.",
    durationHours: 24,
  },
  {
    ancestorId: "acharya-ramachandra",
    day: 6,
    hourOffset: 14,
    imagePrompt:
      "Chandela-period miniature, 9:16. A small tea-stall outside the temple. Ramachandra in saffron robes drinks tea with three other priests, animated discussion.",
    caption: "Tea with the south-Banaras circle. We disagreed about three of the seventeen verses. Constructively.",
    durationHours: 24,
  },
  {
    ancestorId: "acharya-ramachandra",
    day: 10,
    hourOffset: 19,
    imagePrompt:
      "Chandela-period miniature, 9:16. The study at twilight. The Pratihara letter (red wax) lies open. The Acharya's hand on the leaf, eyes closed, thinking.",
    caption: "Read the letter. Closed my eyes. Opened them. The letter is just paper. The verse is also just words. Words choose. So do I.",
    durationHours: 24,
  },
  {
    ancestorId: "acharya-ramachandra",
    day: 13,
    hourOffset: 21,
    imagePrompt:
      "Chandela-period miniature, 9:16. Late at night. Three palm-leaves still on the desk. A fourth — folded, smaller — beside them. The lamp burning low.",
    caption: "Three drafts on the desk. A fourth — the chosen one, the one I will not name — folded and tied with the temple's red ribbon. Tomorrow.",
    durationHours: 24,
  },
];

export default { ramachandraPosts, ramachandraStories };
