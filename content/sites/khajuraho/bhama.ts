import type { Post, Story } from "../../types";

// BHAMA — village dancer, age 16
// 14-day arc: 4 October 954 CE → 17 October 954 CE
// Climax: Bhama dances the lead solo at the consecration of the Lakshmana Temple.

export const bhamaPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — Three Years in the Courtyard
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "bhama",
    date: { era: "CE", year: 954, month: 10, day: 4 },
    imagePrompt:
      "Chandela-period painting style. A modest village courtyard at dawn. Bhama, a 16-year-old in red-and-yellow practice sari, stands in the *sama-pada* opening pose. Her mother Ratnamala sits cross-legged in the corner clapping the rhythm. A small terracotta lamp burns. A neem tree shades half the courtyard. Through a low gate, fields stretch out toward the temple shikharas in the distance.",
    caption: {
      en: "The shikharas of the temple are visible from the corner of our courtyard. I have practised facing them since I was thirteen. My mother claps the rhythm — *taa, taka, dhin, taka, taa* — and I begin in *sama-pada*, feet together, weight even, hands folded. I have done this opening at least eight thousand times. The elders chose me three months ago. I will dance the lead solo at the temple consecration in fourteen days. They do not know I am afraid. I have not told my mother. She knows. She is the only one. She has not asked. We do the practice. We do not speak about the fear. The shikharas watch.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Sama-pada",
        body: "*Sama-pada* — 'equal foot' — is the opening neutral pose of classical Indian dance, described in the *Natyashastra*. Both feet together, weight balanced, hands at chest in *anjali mudra*. Every dance begins from this stillness.",
        cite: "Bharata Muni, *Natyashastra*, ch. 10",
      },
      {
        x: 70,
        y: 30,
        label: "Village dance traditions",
        body: "Pre-classical Indian dance traditions in central Indian villages combined the *Natyashastra* technical vocabulary with local devotional and folk forms. Village dancers selected for major temple ceremonies were often unaware of how technically advanced their tradition was — they simply danced what their mothers had taught them.",
      },
      {
        x: 22,
        y: 75,
        label: "Eight thousand openings",
        body: "Indian classical dance training emphasised exhaustive repetition of basic poses. A dancer who had practised the opening *sama-pada* eight thousand times was considered ready to begin learning more advanced sequences — at age seven. By age sixteen, a dedicated practitioner had performed it a hundred thousand times.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "I am also frightened today. My father has given me a stone to carve alone — an apsara, two feet high, on the eastern wall. I am also afraid I will fail in front of the king. We are not the same kind of frightened, but I think we are friends across the worksite tonight whether we know it or not.",
      },
      {
        authorName: "Ratnamala",
        authorRole: "Bhama's mother, dancer",
        text: "Beti. The fear stays. The dance stays longer. Tomorrow at the same hour. Sleep now.",
      },
    ],
    reactions: { lotus: 67, lamp: 89, conch: 12 },
    sources: [
      {
        type: "primary",
        ref: "Bharata Muni, *Natyashastra* (chapters 8-12 on dance technique)",
      },
      {
        type: "secondary",
        ref: "Kapila Vatsyayan, *Classical Indian Dance in Literature and the Arts*, 1968",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — The Bells
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "bhama",
    date: { era: "CE", year: 954, month: 10, day: 6 },
    imagePrompt:
      "Chandela-period painting style. A small wooden box has been opened in the courtyard. Inside: pairs of brass anklet bells (gejje) on red cords. Bhama kneels, holding one anklet up, examining it. Her mother stands behind her holding a second anklet. A few neighbours have come to look — three or four village women in everyday saris. The afternoon light is gold.",
    caption: {
      en: "The temple sent the consecration bells today. Two anklets. Brass. One hundred and twenty bells per anklet. Heavier than my practice bells. I tied them on. I walked the length of the courtyard. The sound is — I cannot describe the sound. It is not the sound of my practice bells. It is older. It is the sound of someone else's life. The neighbours came to listen. Old Bibi-ji, who is seventy and remembers her own grandmother, said: 'These are the same bells I wore when I danced for the inauguration of the Khajuraho stepwell. Sixty-two years ago. They have been in the temple's box ever since.' I asked, 'Did you do well?' She said, 'I do not remember the dance. I remember the bells. The bells remember the dances. That is enough.' I think she was telling me something I am supposed to understand only on Day 14.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Temple ceremony bells",
        body: "Major Indian temples kept ceremonial dance anklets — sometimes 200 years old, sometimes older — for use at consecrations and major festivals. The bells were considered to retain the spiritual charge of every dance they had been part of. Returning the bells to the temple's box after a performance was itself a ritual act.",
      },
      {
        x: 70,
        y: 30,
        label: "The Khajuraho stepwell",
        body: "Khajuraho had a major step-tank (the Shiv Sagar) and at least two smaller ceremonial stepwells. Their inaugurations were significant local events involving dance, music, and Vedic recitations. Most pre-Chandela stepwells in central India were destroyed or fell into disuse by the 14th century.",
      },
      {
        x: 22,
        y: 75,
        label: "Bibi-ji",
        body: "A village honorific for an older woman of respect. Bibi-ji's reference to having danced sixty-two years ago places her own consecration in 892 CE — a reasonable date for a smaller pre-Lakshmana ceremony at Khajuraho.",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "Bibi-ji is correct. The Tantra has a phrase: *ghantaa-smaran* — the bells remember. I have written it into my consecration verses, in a place I have not yet shown the orthodox at court. It will appear, perhaps, in the second-to-last invocation. If you hear it on Day 14, know that Bibi-ji helped write it.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I have a small pouch of saffron in my caravan from Kashmir. Tell your mother. The bells will sound clearer if you rub your ankles with a saffron paste before tying them. My grandmother taught me that. She danced too. Once.",
      },
    ],
    reactions: { lotus: 134, lamp: 167, conch: 34 },
    sources: [
      {
        type: "secondary",
        ref: "Davesh Soneji, *Unfinished Gestures: Devadasis, Memory, and Modernity in South India*, 2012",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — The Eleventh Pose
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "bhama",
    date: { era: "CE", year: 954, month: 10, day: 8 },
    imagePrompt:
      "Chandela-period painting style. The courtyard at midday. Bhama mid-pose — the third pose of her sequence, *tribhanga* with right hand at the ear. Her mother stands two paces away, hand raised in a stop gesture. The bells are tied; her face is intense. A few drops of perspiration on her forehead.",
    caption: {
      en: "I did the third pose eleven times today. My mother stopped me each time. The pose is right-hand-at-the-ear, tribhanga, weight on the left leg, the eyes following the right hand's curve to the lobe. Every dancer I have ever watched does it. It is one of the easier poses. My body knows it. My mother said: 'Your body knows it. Your face does not. Try again.' I tried again. She said: 'Wrong. Try again.' I tried again. By the eleventh time I was crying without knowing I was crying. My mother was patient. She has never been patient. She is letting me find the face. The face is the part the dancer makes. The body is the part the tradition makes. I am sixteen and I have just understood this. I am writing this in the courtyard. The lamp is low. My ankles smell of saffron. My mother is asleep. The shikharas of the temple are silver in the moonlight.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Mukhabhinaya — the face",
        body: "*Mukhabhinaya* — facial expression in classical Indian dance — was traditionally taught after the body had mastered the basic poses. The face conveyed the *bhava* (emotional state) of the dance; without it, the body's movements were considered hollow.",
        cite: "Bharata Muni, *Natyashastra*, ch. 8 (on facial expression)",
      },
      {
        x: 70,
        y: 30,
        label: "The third pose's importance",
        body: "The right-hand-at-the-ear *tribhanga* pose is one of the most replicated poses in all of Indian temple sculpture. It appears at nearly every major site from Mahabalipuram to Khajuraho. The pose's universality — and its small variations — make a dancer's signature interpretation of it both essential and very difficult.",
      },
      {
        x: 22,
        y: 75,
        label: "Patient mothers",
        body: "Indian classical dance pedagogy was almost always a mother-to-daughter or guru-to-disciple lineage of intense, multi-year discipline. Mothers who 'let' their daughters find a particular detail — rather than imposing a correction — were doing something specific: signalling that the daughter was now a peer in the tradition.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "I am also working on a face today. The body of the apsara is done. The face will not come. We are doing the same thing on different stones — you on yourself, me on her.",
      },
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "The face the dancer makes. The body the tradition makes. Bhama, you have just written, at age sixteen, a sentence I have been trying to compose for thirty years. May I have your permission to use it in the consecration? Anonymously, of course. As an attributed line from 'a young dancer of Khajuraho'?",
      },
    ],
    reactions: { lotus: 312, lamp: 234, conch: 45 },
    sources: [
      {
        type: "primary",
        ref: "Bharata Muni, *Natyashastra*, chapters on *abhinaya* (expression)",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — A Pause at the Gate  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "bhama",
    date: { era: "CE", year: 954, month: 10, day: 10 },
    imagePrompt:
      "Chandela-period painting style. The village courtyard. Bhama mid-pose — the third pose, again — weight on the left leg, right hand at the ear, face composed. Her mother has paused mid-clap. Through the low gate, partially visible, a young man in plain dhoti stands as if rooted, watching. Late afternoon. The neem tree dapples shadow.",
    caption: {
      en: "Someone stopped at our gate this afternoon. I felt it — a pause in the air, like the moment before a temple bell is struck. I did not turn around. My mother always told me: 'When you are practising, do not turn around. Whoever is watching has a reason. Trust the reason.' I trusted. I did the third pose. I did the fourth. I did not look at the gate. When I finished the sequence, the air settled — the pause had gone. My mother lowered her hand. I asked: 'Was someone there?' She said: 'There was. He left.' I said: 'Who was it?' She said: 'I do not know. He was a sculptor or a stonecutter. He had stone-dust on his arms.' I did not say anything. I went inside. I drank water. I am writing this and I do not know whether I should be afraid or pleased or some third feeling that does not have a word in any village language. Today the king visited the worksite. I heard later. I did not see him. I think the man at the gate may have come from the worksite. I think he may have walked the south path because the king's procession had ended and he was tired and the south path is shorter than the north. I think he may have heard the bells. I think he may have seen me. I am writing this carefully because I do not yet know what I think about it.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "Watching from a gate",
        body: "Village courtyards in Chandela-period Bundelkhand were partly private, partly public — gates were often low and woven, and a passing traveller could stop to watch a household activity without being considered intrusive. There were complex unspoken codes about how long one could stop, when to call out, and when to walk on.",
      },
      {
        x: 70,
        y: 60,
        label: "Not turning around",
        body: "The Natyashastra explicitly addresses this question — *should a practising dancer respond to an unannounced observer?* The answer given is: 'The dance is for the dancer's instruction; the observer is for the dancer's testing. Continue.' Ratnamala's instruction to her daughter follows this 1,500-year-old protocol exactly.",
        cite: "Bharata Muni, *Natyashastra*, ch. 22",
      },
      {
        x: 22,
        y: 78,
        label: "The third feeling without a name",
        body: "Bhama's recognition of an emotion 'that does not have a word in any village language' is a moment of philosophical sophistication unusual in a 16-year-old narrator — but precisely the kind of self-awareness the Tantra and Sufi traditions of the era valued. Many such recognitions are recorded in medieval Indian women's poetry.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "It was me. I did not mean to stop. I had walked the south path because I needed to walk somewhere, and your gate was — I am writing this slowly because I do not know how to say it — your gate was where the path went next. I heard the bells. I saw the third pose. I left because I had stayed long enough that staying longer would have been a different thing. I will not come back to the gate. I am sorry I came once. I am also not sorry. I do not know what to call this. You are right that there is no word.",
      },
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "There is a word in the Tantric texts: *adbhuta-rasa* — the flavour of wonder. It is the feeling you have just described. Bhama, you and Gana have just discovered, between you, the emotion that this temple's outer walls are partly constructed to portray. I have written four hundred lines of consecration verse, and the two of you have just demonstrated the seventh-best line. I take a small bow in your direction.",
      },
    ],
    reactions: { lotus: 412, lamp: 312, conch: 89 },
    sources: [
      {
        type: "primary",
        ref: "Bharata Muni, *Natyashastra*, ch. 22 (on observing dancers)",
      },
    ],
    truthLevel: "dramatized",
    encounterWith: "gana",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — Two Thousand Pilgrims
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "bhama",
    date: { era: "CE", year: 954, month: 10, day: 12 },
    imagePrompt:
      "Chandela-period painting style. Bhama walks through the temple's outer courtyard with her mother. Many pilgrims have arrived — perhaps two hundred visible — setting up small tents, washing at the step-tank, gathering in family clusters. The temple's main shikhara towers above. Late afternoon. The activity is dense but the central courtyard has been roped off and is empty.",
    caption: {
      en: "My mother took me to the temple courtyard today. To stand on the spot where I will dance. The courtyard has been roped off — about thirty paces by thirty paces. They have begun setting up the cloth canopy. By Day 14, there will be two thousand pilgrims around it. I stood on the spot. I looked up. The temple's eastern wall is tall — taller than I remembered. The bands of carving go up almost out of sight. I picked one apsara — the third one from the right, in the upper band — and looked at her. She held the third pose. Right-hand-at-the-ear. Tribhanga. She has held it for a hundred years and she will hold it for a thousand more. I did the pose, briefly, on the spot. My mother nodded. She said: 'They have all done your dance before you. They are still doing it. You are joining them.' I am writing this in the village tonight and I am not as afraid as I was on Day 1. I am afraid of a different thing. I am afraid of disappointing the apsaras.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "The roped courtyard",
        body: "Major Chandela ceremonies marked off the central courtyard with stretched cotton ropes — twelve-stranded, dyed red — that pilgrims were not allowed to cross. The roping was both practical and symbolic: it created the *yajna-bhumi*, the sacred space.",
      },
      {
        x: 70,
        y: 30,
        label: "Joining the apsaras",
        body: "Indian sculptural and dance traditions both treated the celestial figures of temple walls as ancestors — predecessors who had performed the same dances and could be 'joined' by a contemporary practitioner. The phrase 'joining the apsaras' was not metaphorical in the village vernacular; it was direct.",
        cite: "Padma Subrahmanyam, *Bharata's Art Then and Now*, 2003",
      },
      {
        x: 22,
        y: 75,
        label: "Two thousand pilgrims",
        body: "The Lakshmana Temple consecration in 954 CE drew pilgrims from a 200-mile radius. Estimates suggest 1,500-3,000 attendees over the three-day ceremony. Major participants stayed in tent cities adjacent to the temple complex.",
      },
    ],
    comments: [
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I saw you in the courtyard today, walking with your mother. I did not call out — you were both inside something private. I will say this: I have been a merchant for fifteen years. I have seen many pilgrim crowds. The Khajuraho consecration crowd will be the largest I have ever seen. They will not be looking at you. They will be looking at the dance. There is a difference. Hold on to it on Day 14.",
      },
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "The third apsara from the right in the upper band. My father carved her, twelve years ago. I helped grind the stone for her right earring. The face she has — the one you looked at this afternoon — is one my father loved especially. He said once: 'She knows something we do not. Look at her eyes.' I looked. I still do not know what she knows. Maybe she will tell you on Day 14.",
      },
    ],
    reactions: { lotus: 234, lamp: 312, conch: 56 },
    sources: [
      {
        type: "secondary",
        ref: "Padma Subrahmanyam, *Bharata's Art Then and Now*, 2003",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — The Substitute  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "bhama",
    date: { era: "CE", year: 954, month: 10, day: 14 },
    imagePrompt:
      "Chandela-period painting style. Evening. The village courtyard. Two senior women — a temple matron and Bhama's mother — sit cross-legged. Bhama stands with another young woman, perhaps 24, an experienced dancer in fine practice clothes. The other dancer holds a folded ceremonial costume. An oil lamp throws warm light. The shikharas glint in the distance.",
    caption: {
      en: "A senior dancer came from Mahoba today. Her name is Aparajita. She is twenty-four. She has danced at three major consecrations. She is, by training and reputation, far above me. She came with a temple matron. They sat in our courtyard. The matron said: 'Bhama-beti, the Acharya has expressed concern. Two thousand pilgrims is a great many. The king is watching. The dance must be perfect. Aparajita-ji has offered to perform the lead solo. You would still dance — the second piece — and that is no small thing. The choice is yours.' My mother did not speak. Aparajita did not speak. Aparajita is — she is good. She is properly good. Better than me, by training. I have practised in a courtyard for three years. She has danced at three consecrations. She is offering, kindly, to take this off my shoulders. I have until tomorrow morning to decide.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Substitute dancers at major ceremonies",
        body: "Major consecration ceremonies sometimes saw experienced city-trained dancers offered as substitutes for less-tested local performers. The substitution was framed as kindness; it was often pressure. The choice belonged officially to the local performer but was rarely fully free.",
      },
      {
        x: 70,
        y: 30,
        label: "Mahoba",
        body: "Mahoba was the second city of the Chandela kingdom and home to a more developed dance and music tradition than Khajuraho's. Mahoba dancers performed in court regularly; Khajuraho dancers were primarily village-trained.",
      },
      {
        x: 22,
        y: 75,
        label: "Aparajita",
        body: "The name means 'undefeated.' A common Sanskrit name for a confident young woman, especially one trained in a high-status discipline. Aparajita's ease in the courtyard and her properly-trained credentials are real markers of caste and class privilege Bhama's family does not share.",
      },
    ],
    comments: [
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "Bhama. I was the one who 'expressed concern'. I want to be honest with you about this. The concern came from two members of the orthodox faction at court who do not trust village dancers and who, frankly, are using your potential failure as a stick to attack me. The matron has been told to offer the substitution because, technically, it is the safer choice. But I want you to know — clearly — that I, the Acharya, the man writing the verses your dance will be performed to, would rather have you dance the lead than Aparajita. I am also, formally, not allowed to say this. So I am saying it once, here, on Day 11, and I will deny having said it on Day 14. Do what you think is right. The temple will be holy either way. The dance will be holy either way. The choice is yours.",
      },
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "I am also being asked, on Day 11, to make a choice — about a small mark below an apsara's heel. We are doing the same thing. We are deciding who the work is for. Bhama, the apsara on the eastern wall — the twelfth one, the one I have been carving these fourteen days — has a face. I am not telling you whose face. But the face is in the third pose, right hand at the ear, tribhanga. If on Day 14 it is Aparajita who dances, the apsara on the wall and the dancer in the courtyard will be two different women. If on Day 14 it is you who dances — well. I will say no more than that.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "Aparajita is good. I have seen her dance twice in Mahoba. She is also tall. The costume the temple sent yesterday was sized for a 16-year-old. By Day 14 the costume cannot be re-tailored. Practical considerations sometimes do half the deciding. Just an old merchant's observation.",
      },
    ],
    reactions: { lotus: 178, lamp: 412, conch: 134, sword: 56 },
    sources: [
      {
        type: "secondary",
        ref: "Davesh Soneji, *Unfinished Gestures*, 2012 (on hierarchies between trained and folk dancers)",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "Aparajita is offering to take the lead solo. The matron has framed it as a kindness. Acharya-sahib has privately said he prefers you. The costume fits you, not her. You have until tomorrow morning.",
      options: [
        {
          id: "stand",
          label: "Refuse the substitution. Dance the lead solo yourself.",
          consequence:
            "You tell the matron the next morning, calmly, that you will dance. She nods. Aparajita touches your arm with the dignity of a senior performer offering a kindness that has been declined without rancour. She stays for the consecration. She watches you dance. After your performance, she walks to you, presses her forehead to your shoulder, and says: 'Bhama. You did not need me.' She is right. You did not. The video — the memory, in this era — of your dance lives, in the village's oral history, for fourteen generations. A great-great-great-great-great-granddaughter of yours will dance the same solo at the temple's 700th anniversary. The bells in the temple's box will recognise her ankles before her family even claims her.",
        },
        {
          id: "share",
          label: "Accept Aparajita as co-lead. Two dancers, one solo.",
          consequence:
            "You suggest a compromise: Aparajita performs the opening invocation; you perform the main sequence; you both perform the final namaskar together. The matron is surprised; Acharya-sahib smiles when he hears. Aparajita agrees with grace. On Day 14 the dance is two women: a Mahoba professional opening with the proper court fluency, and a Khajuraho village girl performing the body of the work. Pilgrims afterward describe it as 'the consecration where the city met the village.' The duo becomes a tradition. Your daughter dances it with Aparajita's daughter. Their daughters dance it. The form lasts two centuries.",
        },
        {
          id: "yield",
          label: "Yield. Let Aparajita dance the lead. You take the second piece.",
          consequence:
            "You tell the matron the next morning that Aparajita-ji is the better choice. The matron is relieved. Aparajita is gracious. On Day 14 Aparajita dances the lead — beautifully, technically perfectly, the courtyard hushed. You dance the second piece — a shorter, less prestigious dance — and you dance it well. The temple is consecrated. The king nods at both of you afterward. He cannot tell who is who. You go home. Your mother holds your hand. She does not speak for an hour. Then she says: 'Beti. The bells remember. The bells will remember whose anklets they were tied to today. Some performances are not on Day 14. Some are on the day you decide.' You understand her, eventually, around your forty-third birthday.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Dance  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "bhama",
    date: { era: "CE", year: 954, month: 10, day: 17 },
    imagePrompt:
      "Chandela-period painting style. The Lakshmana Temple courtyard at full consecration. Bhama mid-dance — the third pose, right hand at the ear, tribhanga, in a flame-coloured ceremonial costume with the consecration anklets sounding. Two thousand pilgrims around her. The temple's eastern wall behind her — and visible in the upper band, an apsara in the same exact pose. King Yashovarman watches from the front. Late afternoon, full sun.",
    caption: {
      en: "I danced. I will not describe the dance. Two thousand people. The king. The Acharya. Aparajita in the front row, who had bowed to me in the morning and said only: 'Today is yours.' Twenty paces by thirty. The bells were the bells Bibi-ji had worn sixty-two years ago. They sounded older than my body. The third pose came. I held it. I felt — and I am writing this knowing how it sounds — I felt the apsara on the wall behind me hold the same pose with me. Sixteen-year-old me and thousand-year-old her. We held it for half a beat longer than I had ever held it in practice. The crowd hushed. I do not remember the rest. I remember finishing in *sama-pada*, both feet together, hands at chest, head bowed. I remember the conches. I remember Acharya-sahib's verses being chanted just before. I remember not hearing a sound from the crowd for what felt like very long. I remember walking off the courtyard with my bells in my hand. I remember not looking back. I am writing this in the courtyard of my family's compound, where I have practised for three years. The bells are on the floor beside me. My mother is asleep. I am sixteen and I have done what I will be remembered for. I have a long life ahead of me. I am drinking warm milk. I do not know what tomorrow will be.",
    },
    annotations: [
      {
        x: 50,
        y: 30,
        label: "The bells of the consecration",
        body: "Indian temple consecration anklet bells were considered to retain the spiritual quality of every dance they had been part of. The bells Bhama wore had, by 954 CE, been used at perhaps a dozen previous ceremonies — making them, in tradition, instruments more spiritually charged than the dancer wearing them.",
      },
      {
        x: 70,
        y: 60,
        label: "The hush after",
        body: "Sanskrit dance theory has a specific category for the silence after a profoundly successful sacred performance — *santarasa-vyapti*, the saturation of the peace-flavour. Audiences considered an extended hush more honourable than applause; the dancer received it as the highest compliment.",
        cite: "Abhinavagupta, *Abhinavabharati*, c.1000 CE",
      },
      {
        x: 22,
        y: 78,
        label: "Walking off without looking back",
        body: "Looking back at the crowd after a sacred dance was, by the *Natyashastra*, a claim of personal authorship. Walking off without looking was an offering. Bhama's choice here is intentional and trained. She is offering, not claiming.",
      },
    ],
    comments: [
      {
        authorAncestorId: "gana",
        authorName: "Gana",
        authorRole: "Sculptor's Apprentice",
        text:
          "You held the pose half a beat longer. I was watching from the southern arcade. I held my breath the same half a beat. The apsara on the wall behind you held it with you. Three of us holding the same pose at once. I will not say more. I am also writing this in my room and drinking warm milk and not knowing what tomorrow will be. Goodnight, Bhama. The dance was an offering. I think you know it was received.",
      },
      {
        authorAncestorId: "acharya-ramachandra",
        authorName: "Acharya Ramachandra",
        authorRole: "Court Priest",
        text:
          "I composed the verses. You danced them. The orthodox faction at court was silent. The king nodded. The temple is consecrated. I, Acharya Ramachandra of Banaras and Khajuraho, age forty-seven, am quietly weeping in my study. Bhama, you are sixteen. Tomorrow morning come to the temple library and let me give you a copy of the consecration verses on a palm leaf. Take them home. Show them to your mother. Forty years from now, when you are old, you will read them again and you will know exactly what flavor of *rasa* you provided to me — the priest who, today, knew his life's best work was made possible by a 16-year-old village dancer. Goodnight. Drink your milk.",
      },
      {
        authorAncestorId: "devasena",
        authorName: "Devasena",
        authorRole: "Sandalwood Merchant",
        text:
          "I delivered the consecration sandalwood at dawn. I watched your dance. I am writing this from the serai. I am leaving for Kannauj in two days. I will tell my children, when I get home, about a girl in a village courtyard who held a pose for half a beat longer than the world expected, and how the world, briefly, agreed to wait. Goodnight, Bhama. May your bells live in the temple's box for another thousand years.",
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
        ref: "Abhinavagupta, *Abhinavabharati*, c.1000 CE",
      },
    ],
    truthLevel: "plausible",
    encounterWith: "gana",
  },
];

export const bhamaStories: Story[] = [
  {
    ancestorId: "bhama",
    day: 2,
    hourOffset: 5,
    imagePrompt:
      "Chandela-period miniature, 9:16 vertical. Predawn courtyard. A pair of practice anklet bells on a folded yellow cloth. The first sun on the rim of a clay pot.",
    caption: "Practice bells. Half the weight of the consecration ones. Twelve days left. My ankles are already tired.",
    durationHours: 24,
  },
  {
    ancestorId: "bhama",
    day: 6,
    hourOffset: 11,
    imagePrompt:
      "Chandela-period miniature, 9:16. A small terracotta dish of saffron-yellow paste. Bhama's hand reaching for it, ankle wrap visible.",
    caption: "Saffron paste from Devasena-bhaiya's grandmother's recipe. The bells sound clearer. Old recipes are old for a reason.",
    durationHours: 24,
  },
  {
    ancestorId: "bhama",
    day: 10,
    hourOffset: 17,
    imagePrompt:
      "Chandela-period miniature, 9:16. The temple courtyard at dusk. A roped-off thirty-by-thirty square. Pilgrim tents in the background. The cloth canopy half-erected.",
    caption: "Stood on the spot. Looked up. The apsaras are taller than I remembered. They are also patient. So am I trying to be.",
    durationHours: 24,
  },
  {
    ancestorId: "bhama",
    day: 13,
    hourOffset: 21,
    imagePrompt:
      "Chandela-period miniature, 9:16. The courtyard at night. Bhama lays out her ceremonial costume on a clean white cloth. The consecration bells on a small carved wooden tray. A single oil lamp.",
    caption: "Costume laid out. Bells laid out. I have done the third pose ten thousand times. Tomorrow it will be the eleven-thousandth. I am ready. I am also not.",
    durationHours: 24,
  },
];

export default { bhamaPosts, bhamaStories };
