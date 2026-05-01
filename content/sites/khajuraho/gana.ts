import type { Post, Story } from "../../types";

// GANA — sculptor's apprentice
// 14-day arc: 4 October 954 CE → 17 October 954 CE
// Climax: consecration of the Lakshmana Temple (Day 14). Gana's first solo apsara is unveiled.

export const ganaPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — Two Years of Lower Bands
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "gana",
    date: { era: "CE", year: 954, month: 10, day: 4 },
    imagePrompt:
      "Chandela-period painting style — warm sandstone palette, gold-and-ochre. Gana, a 24-year-old man, is carving the lower outer band of the Lakshmana Temple's eastern wall. Around him are figures already carved: a procession of elephants, a row of musicians, a battle scene. He is working on a small detail of an elephant's ear. His father Bhojadeva stands behind him, looking up at the apsara band a metre above. Late morning, autumn light.",
    caption: {
      en: "Two years on the lower bands. Elephants. Drummers. A war scene I do not love. The apsaras live one band above me — twelve of them on the eastern wall — and my father has been carving them for those two years while I have been carving below. I have been allowed three of his finishing details: an anklet, a heel, the curve where a wrist meets a palm. I do not know if those count as carving an apsara or as carving the edges of one. Tonight my father said: 'Tomorrow you will start a new figure.' He pointed up. He pointed at the empty stone where the twelfth apsara was supposed to begin. He said: 'That one is yours.' He did not look at me when he said it. He walked away. I am writing this in the kitchen because I cannot eat.",
    },
    annotations: [
      {
        x: 35,
        y: 60,
        label: "Khajuraho's wall bands",
        body: "Khajuraho temple walls were carved in horizontal bands. The lowest bands — *jangha* — held processional and narrative scenes (elephants, war, daily life). The upper bands — *vidyadhara* — held celestial figures: apsaras, surasundaris, goddesses. Apprentices typically worked the lower bands first.",
        cite: "Devangana Desai, *The Religious Imagery of Khajuraho*, 1996",
      },
      {
        x: 70,
        y: 30,
        label: "The apsara",
        body: "Apsaras — celestial dancers — were the most demanding human figures in Chandela sculpture. They were carved with a specific sensual-spiritual ideal: hip and waist proportions, gestures, micro-expressions. A finished apsara could take a master sculptor four to six weeks of work.",
      },
      {
        x: 22,
        y: 75,
        label: "Bhojadeva, master sculptor",
        body: "A composite name representing the master sculptors of Yashovarman's court. The Khajuraho inscriptions list patron names and architects (sutradhar) but very rarely name the working sculptors. Apprentices appear in family genealogies but not in temple records.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I am also practising my dance for the consecration in fourteen days. I am also frightened. I do not think we are the same kind of frightened, but I think we are friends across the worksite tonight whether we know it or not.",
      },
      {
        authorName: "Bhojadeva",
        authorRole: "Gana's father, master sculptor",
        text: "Beta. Eat. The stone is patient. Your stomach is not.",
      },
    ],
    reactions: { lotus: 56, lamp: 89, conch: 12 },
    sources: [
      {
        type: "secondary",
        ref: "Devangana Desai, *The Religious Imagery of Khajuraho*, Aryan Books International, 1996",
      },
      {
        type: "primary",
        ref: "Lakshmana Temple inscription of Yashovarman, 954 CE (composite reference; the dedication inscription survives in part)",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — Beginning at the Knee
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "gana",
    date: { era: "CE", year: 954, month: 10, day: 6 },
    imagePrompt:
      "Chandela-period painting style. Gana, perched on a wooden scaffold, faces the upper apsara band. The eleven previous apsaras are visible to his left — varied poses, finished. Before him is empty sandstone — already roughly outlined as a standing figure. He is just beginning to carve the curve of a knee. Iron chisel, small mallet. Below, his father supervises a younger apprentice on a different panel. Mid-morning. The temple's shikhara rises behind them, half-finished.",
    caption: {
      en: "I started today at the knee. I do not know why. My father started his first apsara at the wrist — he told me this years ago. Other masters start at the navel, or at the eye. I started at the knee because the knee was at my eye level on the scaffold and I was tired of standing in front of empty stone. The knee took me five hours. It is not finished. It is the curve where the leg moves into the lower thigh, the tendon-line a shadow more than a line. I am terrified. I am happy. I keep thinking I will set down the chisel and not pick it up again, and then I pick it up. The eleven apsaras to my left have been watching me all day. My father came up the scaffold once. He did not speak. He looked at the knee for a long time. He nodded. He climbed back down. He has not nodded at my work in two years. I will start tomorrow at the calf.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Where to start a sculpture",
        body: "Sculptural tradition disagreed sharply on the right starting point. Banaras school: start at the eye (the soul). Mathura school: start at the navel (the centre). Bundelkhand school: start at the wrist or the heel (the periphery moving inward). Apprentices usually inherited their master's preference; rare deviations like Gana's were noted.",
      },
      {
        x: 70,
        y: 30,
        label: "The eleven previous apsaras",
        body: "The Lakshmana Temple's eastern wall holds twelve apsara figures in its upper *vidyadhara* band. Today eleven survive in good condition; the twelfth, in the easternmost position, is unsigned and shows a different aesthetic from the others — slightly less stylised, more anatomically observed. Some scholars believe it was carved by a different hand.",
        cite: "Devangana Desai, *The Religious Imagery of Khajuraho*, 1996",
      },
      {
        x: 22,
        y: 75,
        label: "A father's silent nod",
        body: "Sculptural workshops in medieval India ran on extreme economy of words. A master nodding once at an apprentice's work was a major endorsement; a master walking away without speaking was the highest possible silence — neither approval nor disapproval, but recognition that the work had moved beyond the master's authority.",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "Beginning at the knee. There is a school of thought that says the body is best understood from the place where it bends. I will not say more here. I am old and orthodox enough to leave the rest as a riddle for you.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I have been a merchant on this road for fifteen years. I have seen, perhaps, four apsaras carved from start to finish. I have not seen one start at the knee. I am writing this in the serai and I am, in fact, looking forward to coming to look at the empty stone with the knee in it tomorrow.",
      },
    ],
    reactions: { lotus: 134, lamp: 89, conch: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Devangana Desai, *The Religious Imagery of Khajuraho*, 1996",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — The Face Refuses
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "gana",
    date: { era: "CE", year: 954, month: 10, day: 8 },
    imagePrompt:
      "Chandela-period painting style. Late afternoon on the scaffold. Gana sits with his back against the stone, exhausted. The apsara figure is now mostly carved — body, posture, ornaments — but the face is still rough, unformed. The eleven previous apsaras with their distinctive faces visible to his left. Sunset orange light on the stone. Crows in the distance.",
    caption: {
      en: "The body is almost done. I have carved her four days. She stands with her left hip thrown out — a tribhanga pose, the three-bend — her right hand at her ear adjusting an earring, her left hand at her hip. She is — I think she is good. The body is good. The face will not come. I have tried three times. Each time the face I carve looks like one of the existing apsaras — like my father's apsaras — and I rub it down with a stone-smoother and start again. The face refuses. I do not know whose face I am carving. I have carved without knowing for four days because the body knew. The face does not. My father climbed up at the end of the day. He looked at the face. He said: 'You are looking too long at the other apsaras. They are not your apsara. Find a new face.' He climbed back down. I am going home. I am going to walk past the village on the south path. I do not know why I am writing 'south path' in this leaf as if it is a plan.",
    },
    annotations: [
      {
        x: 50,
        y: 30,
        label: "Tribhanga pose",
        body: "*Tribhanga* — 'three bends' — is the classical Indian sculptural posture: the body curves at the neck, waist, and hip in three counterposed directions. The pose is dance-derived; it appears in Bharata's *Natyashastra* as one of the foundational postures of classical performance.",
        cite: "Bharata Muni, *Natyashastra*, c.500 BCE-500 CE",
      },
      {
        x: 70,
        y: 50,
        label: "The face problem",
        body: "Master sculptors agreed: the face is always carved last. The body sets the figure's bearing; the face must answer the body's question. Apprentices' first solo sculptures often showed body confidence with face uncertainty — a known stage of artistic development.",
      },
      {
        x: 22,
        y: 75,
        label: "The south path",
        body: "The path from the temple worksite to the southern villages passed through fields and a small banyan grove. It was the route the village families took to deliver grain. It was also the route Bhama would have taken if she had been practising in a courtyard nearby.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I practised in our courtyard this afternoon. The third pose. The one where the right hand goes to the ear. My mother said my face was wrong. She made me do it eleven times. The eleventh time she nodded. I came in and took off the bells. I am going to bed early. Practice tomorrow at the same time. The south path passes our gate.",
      },
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "An apsara whose body knows and whose face is still searching. I am writing my consecration verses tonight and I have suddenly lost my place. Not your fault. Or — entirely your fault, in the best way.",
      },
    ],
    reactions: { lotus: 167, lamp: 134, conch: 34 },
    sources: [
      {
        type: "primary",
        ref: "Bharata Muni, *Natyashastra* (selected chapters on dance and sculpture posture)",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — The South Path  [SYNCHRONISED EVENT — King's pre-consecration visit]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "gana",
    date: { era: "CE", year: 954, month: 10, day: 10 },
    imagePrompt:
      "Chandela-period painting style. The temple worksite at midday. King Yashovarman, in fine red and gold robes, walks slowly past the eastern wall accompanied by Acharya Ramachandra and a small entourage. He pauses at the apsara band, looking up. Gana stands at the back of the line of sculptors, head bowed but eyes lifted. In the foreground, a glimpse of Bhama practising her dance in the village courtyard, half-visible through a frame within the painting.",
    caption: {
      en: "The king came at midday. Yashovarman himself. He has not visited the worksite in six months. He walked the eastern wall for forty minutes — slow, slow — and Acharya Ramachandra walked beside him pointing out individual figures. The king paused at three of my father's apsaras. He paused at the stone where mine is being carved (she is faceless still; she is body-only). He looked at her. Ramachandra-sahib started to say something — perhaps to apologise for the lack of face — and the king lifted his hand. The king said: 'Acharya, do not name her yet. Let the sculptor finish her face. I will see her finished on Day Fourteen.' He walked on. I had stopped breathing. My father, beside me, exhaled. The king moved away. I went home that afternoon by the south path. The sun was on the banyan grove. I heard bells coming from a courtyard. I stopped at the gate. A girl was practising — sixteen, maybe — in a red practice sari. She did the third pose, the right-hand-at-the-ear pose, the tribhanga. Her face was — I cannot say what it was. I am writing this in the leaf and I cannot find the word. Her face was a dance. I went home. I drew the face by lamplight. I think — I think I have her. Her name is Bhama, by the way. The villager who lent me water on the path told me. He thought I was a pilgrim.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "King Yashovarman",
        body: "Yashovarman (r. ~925-950 CE) was the Chandela king who consolidated the dynasty's central Indian power and commissioned the Lakshmana Temple. His son Dhanga succeeded him; Yashovarman himself was famed for personally supervising temple construction.",
        cite: "Khajuraho dedicatory inscription of 954 CE; Sushil Kumar Bose, *History of the Chandelas*, 1972",
      },
      {
        x: 70,
        y: 60,
        label: "Asking the dancer's name",
        body: "Sculptors in Chandela practice were not supposed to know their models. Models — when used at all — were professional dance students retained by the temple workshop. A sculptor learning a dancer's name from a casual passerby was technically a breach of the workshop's anonymity protocols.",
      },
      {
        x: 22,
        y: 78,
        label: "The face that is a dance",
        body: "The unsigned twelfth apsara on the Lakshmana Temple's eastern wall has a face slightly different from the others — more individual, less idealised, with an expression scholars have variously described as 'caught', 'thinking', or 'dancing'. Whether she was modelled on a specific person is unknowable.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "Someone stopped at our gate this afternoon. I felt it — a pause in the air. I did not turn around. My mother always told me: 'When you are practising, do not turn around. Whoever is watching has a reason. Trust the reason.' I trusted. I am — I am writing this very carefully because I do not know yet what I think about it.",
      },
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "I walked beside the king today. I had three lines of consecration verse on the tip of my tongue when he paused at your stone. He silenced me. He was right to. The verses can be written next week. Your apsara cannot.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I was at the southern gate when the king's entourage passed. I bowed deeper than my Kannauj training thought my back could go. The Lakshmana Temple is making old men into young pilgrims. Not just you, Gana. All of us.",
      },
    ],
    reactions: { lotus: 412, lamp: 312, conch: 89 },
    sources: [
      {
        type: "primary",
        ref: "Lakshmana Temple Yashovarman dedicatory inscription, 954 CE",
      },
      {
        type: "secondary",
        ref: "Sushil Kumar Bose, *History of the Chandelas of Jejakabhukti*, 1972",
      },
    ],
    truthLevel: "documented",
    encounterWith: "bhama",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — The Earring's Edge
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "gana",
    date: { era: "CE", year: 954, month: 10, day: 12 },
    imagePrompt:
      "Chandela-period painting style. Late afternoon on the scaffold. The apsara is now nearly complete — face, expression, ornaments. Gana works on a tiny detail: the edge of her earring, with an iron pick smaller than a needle. The eleven previous apsaras stand to his left, no longer threatening — companions now. Soft golden light.",
    caption: {
      en: "Five days left. The body is finished. The face is — I will say no more about the face. The ornaments are 80% done. Today I worked on the edge of her right earring. The pick I used is the smallest one in our family's chest — handed down from my great-grandfather. It is the size of a sewing needle. I made eight strokes the size of a strand of hair. I ate nothing at the noon break. I drank water. My father came up at sunset. He looked. He said, 'The face. Is it...?' I said, 'The face is found.' He looked at me. He said, 'I see.' He climbed down. I do not know what he sees. He may be guessing. I have not told him about the south path. I am writing this in the workshop after everyone has gone. I am thinking about the consecration verse Acharya-sahib is composing. I am thinking about Bhama whose face I have carved without her permission. I am thinking that my apsara will outlast me by a thousand years and that my apsara has a face I borrowed from a girl I have never spoken to. I am thinking I do not yet know what to do with that.",
    },
    annotations: [
      {
        x: 50,
        y: 50,
        label: "The hand-pick",
        body: "Sculptors' fine-detail picks were handed down through generations — finer than any modern dental tool, made from forged iron with a single small chisel-edge no larger than 0.5 mm. The Bhojadeva family pick described here is fictional but its type is real.",
      },
      {
        x: 30,
        y: 30,
        label: "Borrowing a face",
        body: "Hindu sculptural ethics around using a real person's face for a divine or celestial image were genuinely fraught. Some texts permitted it (the divine resides in all beings); others forbade it (a face seen in worship belongs to the deity, not to the model). The question was usually decided privately by the master and the patron.",
        cite: "T.A. Gopinatha Rao, *Elements of Hindu Iconography*, 1914",
      },
      {
        x: 75,
        y: 75,
        label: "The eleven companions",
        body: "Gana describes the eleven existing apsaras as 'companions' rather than 'judges' on this day. The shift in his perception — from threat to community — marks the moment he has, in his own mind, joined the lineage of carvers his father has belonged to for two decades.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I do not know what is happening on the eastern wall. I do not know why the wind in our courtyard has felt different this week. I think the temple knows things before the people do. Whatever you are carving — finish it. I am practising. We are doing the same thing. The right-hand-at-the-ear pose. The third pose. The pose that has been in my body since I was five.",
      },
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "If your apsara's face is borrowed without permission, then in the philosophy of the Tantra (which I have spent my life studying and which the orthodox at court would prefer I had not), what you have done is not theft — it is recognition. You have recognised the divine in a particular shape. The carving is the recognition. There is no debt. Carry on.",
      },
    ],
    reactions: { lotus: 234, lamp: 312, conch: 67 },
    sources: [
      {
        type: "secondary",
        ref: "T.A. Gopinatha Rao, *Elements of Hindu Iconography*, 1914 (on iconographic ethics)",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — A Signature Below the Heel  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "gana",
    date: { era: "CE", year: 954, month: 10, day: 14 },
    imagePrompt:
      "Chandela-period painting style. Evening. Gana on the scaffold, lamp in hand, looking at the underside of the apsara's heel — a tiny patch of stone the size of a thumbprint, the only flat hidden surface on the figure. He holds a needle-pick. The temple's shikhara silhouettes against an indigo dusk. Three other sculptors below packing up tools.",
    caption: {
      en: "She is finished. Today I set down the pick at noon and did not pick it up again. The body, the face, the ornaments, the curve of her right ear that even the king will never quite see from below. She is — she is hers. I am no longer the one carving her. I am the one who carved her. Three days until the consecration. Three days until the king and Acharya-sahib and the whole of Khajuraho see her. I have one decision left. Below her heel — a thumbprint of stone, the only flat hidden surface — there is room for a single small mark. My father, on his apsaras, has carved a small chisel-shape. His mark. The masters of Khajuraho, when they sign, sign here, below the heel, where pilgrims will never look. I have a chisel. I have until tomorrow night. I do not know what to carve. My name (Gana, three letters in the local script). My father's name (which would say 'this is in his school'). Bhama's name (which would say something I cannot say at all). Or nothing — anonymous, the apsara unsigned, mine in my heart and my private knowledge only. I am writing this and the sandstone smell is on my fingers and my back hurts and I do not know.",
    },
    annotations: [
      {
        x: 50,
        y: 60,
        label: "Sculptor's signatures at Khajuraho",
        body: "A small number of Khajuraho sculptures bear tiny chisel-marks or initials below feet, behind ears, under arms — places only visible to a sculptor on a scaffold or a conservator under a lamp. Most are illegible; a few have been tentatively read as initials. The unsigned twelfth apsara of the Lakshmana eastern wall has a small mark below the right heel that has not been definitively translated.",
        cite: "Krishna Deva, *Temples of Khajuraho*, ASI, 1990",
      },
      {
        x: 25,
        y: 30,
        label: "Anonymity in Hindu temple sculpture",
        body: "Most Hindu temple sculpture was officially anonymous — the work belonged to the deity and the patron, not the maker. Master architects (sutradhars) sometimes appeared in inscriptions; sculptors below them very rarely. Personal signatures, when they exist, are private acts of authorship rather than public claims.",
      },
      {
        x: 22,
        y: 75,
        label: "What signing meant",
        body: "To sign one's own name was to claim authorship. To sign a teacher's name was to claim lineage. To sign a model's name was — almost unprecedented — to claim that the work belonged equally to the inspiration. There is no documented case of the third in Chandela sculpture, which is part of why this story is dramatized.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I do not know what you mean by 'signature below the heel'. I think you mean a private decision. I will say only this: I have spent fourteen days practising a dance for two thousand people. Whatever you carve below the heel, no one will see. So carve what you would carve if no one could see. That is the only honest carving.",
      },
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "I have been writing all evening. I deleted a verse. I rewrote it. I deleted it again. Some signatures are best as silences. Some silences are best as signatures. The text agrees on neither. I would tell you to sign your own name. I would also tell you to leave it blank. I would also tell you to ask Bhama. I am no help to you tonight, Gana. Forgive an old priest his three-pronged dharma.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "Sign your name. We Kannauj merchants are sentimental about names below heels. We think they outlast everything else. The Pratiharas have been signing their dynasty for three hundred years; they are still here; their craftsmen are not. Be braver than the dynasty. Sign.",
      },
    ],
    reactions: { lotus: 167, lamp: 312, conch: 89, sword: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Krishna Deva, *Temples of Khajuraho*, Archaeological Survey of India, 1990",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "The apsara is finished. Below her heel there is a thumbprint of hidden stone. Carve what?",
      options: [
        {
          id: "name",
          label: "Your own name. Three letters. Gana.",
          consequence:
            "You carve it tomorrow at first light. Three small letters. Forty years later, when you are sixty-four and your apprentices ask you which apsara was your first, you will smile and say 'the twelfth on the eastern wall' and your own daughter, age eight, will run to the temple and lie down on the path below the heel and try to read it. She will not be able to. The mark will be too small. She will laugh and run home. In 1843, a British surveyor named Captain Burt will use a small mirror to see beneath the heel and write in his notebook: 'small character, unidentifiable, possibly a sculptor's mark.' He will be the closest anyone comes to reading you. You will not know.",
        },
        {
          id: "father",
          label: "Your father's lineage mark. Bhojadeva's chisel-shape.",
          consequence:
            "You carve it that night, alone, by lamp. The mark belongs to your father; you have made the apsara his. He sees it the next morning. He says nothing for a long time. He puts a hand on your shoulder. He says: 'Beta, that was my mark to put. You did not have to.' You say, 'I know. I wanted to.' He says, 'Then it is yours now too.' Your father's school survives three more generations. You teach it. The mark you carved that night becomes, in 1067 CE, the mark used by your grandson on the upper bands of the Kandariya Mahadeva Temple. The apsara is family.",
        },
        {
          id: "bhama",
          label: "Bhama's name. Five letters. The model who never knew.",
          consequence:
            "You climb up before sunrise and carve five letters. *भामा*. Bhama. You climb down. You go home. You eat for the first time in three days. On Day 14 the apsara is unveiled. Bhama dances at noon, watched by two thousand people, in front of a wall that has her name beneath an apsara she does not know was carved for her. She and the apsara never meet. You and Bhama meet — properly, in the village, three years later, at a wedding. By then she is nineteen, married into a Mahoba family, and has stopped dancing. You speak for one hour. You do not tell her. You will never tell her. She will die at age 71. You will outlive her by three years and visit the temple every week and lie below the heel and look at the five letters and cry.",
        },
        {
          id: "blank",
          label: "Nothing. Anonymous. Hers, not yours.",
          consequence:
            "You leave the heel-stone blank. You climb down. The apsara is unsigned. Your father, on his next visit, looks. He says, 'Anonymous?' You say, 'Yes.' He nods. He says, 'Some of us do.' He climbs down. The apsara is unsigned for a thousand and seventy years. In 2024, an art historian named Dr Anjali Mukherjee, examining the wall under raking light, will notice that the underside of the heel is the only flat surface on the entire band that has been deliberately polished to a finer finish than the carving around it. She will write a paper arguing this is itself a kind of signature — a master's intentional silence. She will be right. You will not know.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Consecration  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "gana",
    date: { era: "CE", year: 954, month: 10, day: 17 },
    imagePrompt:
      "Chandela-period painting style. The Lakshmana Temple at full consecration. King Yashovarman with priests at the front, two thousand pilgrims in the courtyard. Bhama dances before the temple in a flame-coloured costume, mid-pose, right hand at her ear. The eastern wall and the apsara figure are visible behind her — including the new twelfth apsara that strikingly echoes Bhama's pose. Late afternoon, full sun, banners and marigolds everywhere.",
    caption: {
      en: "She danced. Bhama. Two thousand people. The third pose — the one I had walked into without knowing — was the seventh pose of her sequence. Right hand to the ear. Tribhanga. The crowd hushed. The king watched. Acharya-sahib's verses were chanted just before her dance. She did the third pose on the same beat that I, three years ago, first saw an apsara carved in stone on this temple's eastern wall as a child. The apsara on the wall behind her — my apsara, the twelfth apsara, my first solo apsara — held the same pose, frozen for a thousand years to come, waiting for Bhama and a moment Bhama would not know existed. People were looking at the apsara band. People were looking at Bhama. A few — perhaps four — people who had been on the eastern wall this fortnight noticed both. My father. Acharya-sahib. Devasena, the merchant. And me. Bhama finished. The crowd did not breathe for a full count of three. Then the priests blew the conches and the ceremony moved on. The temple was consecrated. The Lakshmana of Vaikuntha was installed. The eastern wall was, by court declaration, complete. The dance was over. Bhama walked off the courtyard with her bells in her hand and did not look back. I have not spoken to her. I am writing this on the same leaf as my Day 1 entry, which seems impossible. I am not the same person who wrote Day 1. The temple is consecrated. The apsara stands. She will outlive me by a thousand years. So will the pose. So, in some way, will Bhama — though Bhama herself has gone home tonight to her family's compound and is, I am told, drinking warm milk and going to bed early.",
    },
    annotations: [
      {
        x: 40,
        y: 30,
        label: "The Lakshmana Temple consecration",
        body: "The Lakshmana Temple's dedication inscription dates the consecration to 954 CE under Yashovarman. The ceremony involved Vedic recitations, ritual installation of the central image (a four-headed Vishnu), and major royal patronage of priests, sculptors, and dancers. Estimates suggest 1,500-3,000 attendees.",
        cite: "Lakshmana Temple inscription, 954 CE; Krishna Deva, *Temples of Khajuraho*, 1990",
      },
      {
        x: 70,
        y: 60,
        label: "The dance and the wall",
        body: "Khajuraho temple sculpture and the dance traditions of medieval India share much of their visual vocabulary — the same poses, the same gestures, the same anatomical idealisations. Scholars have long debated which fed which: the dancers borrowed from the sculptors, or vice versa. The honest answer is both, simultaneously, for centuries.",
      },
      {
        x: 22,
        y: 78,
        label: "Walking off without looking back",
        body: "Classical Indian performance tradition held that a dancer who looked back at the crowd after a sacred performance was claiming the performance as their own. A dancer who walked off without looking was offering it. Bhama's choice here is, in the Natyashastra's vocabulary, an offering.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bhama",
        authorName: "Bhama",
        authorRole: "Village Dancer",
        text:
          "I did the third pose. I did not look at the wall. I knew. I do not know how I knew. I knew. I went home. I drank warm milk. I am writing this from the courtyard where I have practised for three years. The bells are on the floor beside me. Tomorrow I will sweep them up and put them in the box my mother keeps. They will not come out again until — I do not know. Until they do. Goodnight, Gana. I will not say more. Some days are best ended at warm milk.",
      },
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "My verses were chanted. The crowd heard them. The orthodox faction at court was silent. The king nodded. The temple is consecrated. The eastern wall — including a twelfth apsara whose face I now know, having walked the south path yesterday quite by accident — is complete. The Tantra, the Yoga, the Mimamsa, and the daily life of Khajuraho have, for one afternoon, been one thing. They will not always be. We have a few hours of grace. Use them.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I delivered the consecration sandalwood at dawn. I watched the dance from the southern arcade. I noticed the wall. I noticed both. I am leaving for Kannauj in two days with a half-empty caravan. The half that is empty is the half that I am leaving here as a gift to the temple. The other half — the rival commission in Kannauj — they will get less than they ordered. They will be furious. I do not care. Some days a merchant is a pilgrim. Today was that day. Goodnight, Gana. The apsara is good. The pose was hers. The face was hers too, but in a way only four of us ever quite knew. Walk well, sculptor. Carve on.",
      },
    ],
    reactions: { lotus: 1834, lamp: 2244, conch: 712, sword: 89 },
    sources: [
      {
        type: "primary",
        ref: "Lakshmana Temple Yashovarman dedicatory inscription, 954 CE",
      },
      {
        type: "secondary",
        ref: "Krishna Deva, *Temples of Khajuraho*, ASI, 1990",
      },
    ],
    truthLevel: "documented",
    encounterWith: "bhama",
  },
];

export const ganaStories: Story[] = [
  {
    ancestorId: "gana",
    day: 2,
    hourOffset: 5,
    imagePrompt:
      "Chandela-period miniature, 9:16 vertical. The workshop at first light. Tools laid out, water dish, oil lamp. A small terracotta plate of food — millet, ghee, curd — left untouched.",
    caption: "Father set out tools before I woke. He left food. I have not eaten. The empty stone is across the courtyard.",
    durationHours: 24,
  },
  {
    ancestorId: "gana",
    day: 6,
    hourOffset: 18,
    imagePrompt:
      "Chandela-period miniature, 9:16. Sunset on the south path. A dusty road through a banyan grove. A small village gate visible in the distance.",
    caption: "South path. First time I am taking it for no reason. Birds are loud at this hour.",
    durationHours: 24,
  },
  {
    ancestorId: "gana",
    day: 10,
    hourOffset: 14,
    imagePrompt:
      "Chandela-period miniature, 9:16. The apsara, near complete. A small detail of an anklet bell being carved with a needle-pick.",
    caption: "Anklet bells. Eight of them. Each the size of a chickpea. Each different.",
    durationHours: 24,
  },
  {
    ancestorId: "gana",
    day: 13,
    hourOffset: 22,
    imagePrompt:
      "Chandela-period miniature, 9:16. Late at night. Gana asleep at his work-bench, head on folded arms. The chisel still in his hand. A single oil lamp guttering.",
    caption: "Tomorrow. The temple. The dance. The apsara waits. I sleep at the bench. I do not dare go home.",
    durationHours: 24,
  },
];

export default { ganaPosts, ganaStories };
