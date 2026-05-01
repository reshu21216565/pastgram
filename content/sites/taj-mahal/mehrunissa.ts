import type { Post, Story } from "../../types";

// MEHRUNISSA BEGUM — court attendant to Princess Jahanara
// 14-day arc: 10 July 1644 → 23 July 1644
// Theme: the harem's view of an empire's grief and quiet succession storms.

export const mehrunissaPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — A Morning in Three Languages
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "mehrunissa",
    date: { era: "CE", year: 1644, month: 7, day: 10 },
    imagePrompt:
      "Mughal miniature painting style. The princess's chamber at dawn. Princess Jahanara, dressed in a pale-rose Mughal robe, sits at a low desk reading a letter. Mehrunissa, in pale-green, kneels beside her offering a small silver cup of rosewater. Through an open arched window, the white dome of the Taj is visible across the river — half-built, scaffolded.",
    caption: {
      en: "The princess wakes early. Three letters by sunrise: a note from Dara Shikoh in Persian about a Sufi text he is translating; a brief from her steward in Urdu about cloth shipments; a note from her brother Aurangzeb in Arabic, formal and chilly, about military expenses in the Deccan. She reads all three, in the order they were written, with a small smile that briefly touches each. She replies to Dara in Persian, the steward in Urdu, Aurangzeb in Arabic. I bring rosewater. She forgets to drink it. She always does. The Yamuna mist is on the unfinished dome and she does not look at it. She has not looked at it for a year.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Princess Jahanara",
        body: "Jahanara Begum (1614-1681), Shah Jahan's eldest and favourite daughter. After her mother Mumtaz's death in 1631, she became 'First Lady' of the empire at age 17. She corresponded with her brothers in three languages and authored two Sufi treatises.",
        cite: "Annemarie Schimmel, *The Empire of the Great Mughals*, 2004",
      },
      {
        x: 70,
        y: 30,
        label: "Three princes",
        body: "Shah Jahan's four sons — Dara Shikoh, Shah Shuja, Aurangzeb, Murad — were already, by 1644, beginning the rivalry that would erupt into civil war in 1658. Dara was the favoured heir; Aurangzeb was building a power base in the Deccan.",
      },
      {
        x: 22,
        y: 75,
        label: "Rosewater",
        body: "Mughal noblewomen drank rosewater (gulab) at sunrise — a Persian practice imported with Babur and refined by every subsequent generation. It was made in the imperial gardens of Lahore from Damask roses; one bottle was the price of a horse.",
      },
    ],
    comments: [
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I have just delivered the day's lapis. I saw the princess's window from the southern road. I bowed in that direction without thinking. I am too old to be moved by such things. Apparently I am not.",
      },
      {
        authorName: "Bibi Saheba",
        authorRole: "Senior harem matron",
        text: "Mehrunissa beti, the princess wants the Sindh muslin from the second cabinet, not the third. Bring it before the second hour.",
      },
    ],
    reactions: { lotus: 89, lamp: 134, conch: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Annemarie Schimmel, *The Empire of the Great Mughals*, Reaktion Books, 2004",
      },
      {
        type: "primary",
        ref: "Jahanara Begum, *Munis al-Arwah* (Confidant of Spirits), c.1640, on her own daily devotional life",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — A Sentence Overheard
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "mehrunissa",
    date: { era: "CE", year: 1644, month: 7, day: 12 },
    imagePrompt:
      "Mughal miniature painting. A latticed (jali) screen between two corridors of the imperial palace. Mehrunissa stands frozen on one side, holding a folded letter. On the other side, indistinct silhouettes of two men in court dress speaking quietly. The lattice casts a fine pattern of shadow on her face. Late afternoon.",
    caption: {
      en: "I was carrying letters past the south corridor when I heard them. Two men, voices low, on the other side of the jali. They did not see me. They were saying — discussing — a recent dispatch from Aurangzeb's camp. One said: 'If the elder brother stays in Allahabad through the autumn, we should send a second letter.' The other said: 'Not yet. Not until the dome is closed. The Emperor will not move while it is still building.' Then they walked away. I stood for a long time with my heart in my hand. I do not know if 'we should send a second letter' means what I think it means. I do not know if 'not until the dome is closed' is what I think it is. I know one thing: the people I serve are loved by these men, and these men were not speaking like brothers tonight.",
    },
    annotations: [
      {
        x: 45,
        y: 50,
        label: "The jali screen",
        body: "Pierced stone screens — *jalis* — divided men's and women's spaces in Mughal palaces and allowed sound to pass while obstructing vision. Court women were among the empire's best-informed listeners; they overheard everything and were rarely seen.",
      },
      {
        x: 70,
        y: 35,
        label: "Allahabad",
        body: "Dara Shikoh, the eldest prince and Shah Jahan's heir-apparent, was governor of the Allahabad province in the early 1640s. The 'second letter' here implies a conspiratorial communication — likely related to building a political base against Dara's succession.",
        cite: "Munis Faruqui, *The Princes of the Mughal Empire*, 2012",
      },
      {
        x: 22,
        y: 75,
        label: "The dome as political clock",
        body: "Mughal political insiders timed major moves to architectural events; the closure of the Taj's main dome was widely understood as the moment the Emperor's attention would partially return to imperial business. Court historians later noted this — though carefully, in passing.",
      },
    ],
    comments: [
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I have heard things on the road that match what you heard in the corridor. Aurangzeb's officers have been buying horses through proxies for months. They are not buying for parade. I will say no more here.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I do not know what your dispatch means. I know that when the rich whisper, the poor get conscripted. Whatever you are deciding to do, do it knowing that.",
      },
    ],
    reactions: { lotus: 67, lamp: 156, conch: 89, sword: 45 },
    sources: [
      {
        type: "secondary",
        ref: "Munis Faruqui, *The Princes of the Mughal Empire, 1504-1719*, Cambridge University Press, 2012",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — A Bolt of Muslin
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "mehrunissa",
    date: { era: "CE", year: 1644, month: 7, day: 14 },
    imagePrompt:
      "Mughal miniature painting. The imperial weaver's hall. Bolts of fine muslin laid out on a long marble table for inspection. Mehrunissa runs her fingers along one bolt — and pauses at one corner where a single tiny flash of lapis blue is woven in. She smiles, just a little. The weaver's stall keeper waits, watching her.",
    caption: {
      en: "A new bolt came up from the city today. White muslin so fine it could pass through a finger ring. I unrolled it carefully on the marble — and there, in the bottom corner, smaller than a mustard seed: a single chip of lapis lazuli woven into the cloth. The weaver did not put it there. The weaver was a girl, by the look of the work — Saraswati someone, the kahatri said. Sixteen, perhaps. The lapis came from somewhere it should not have come. I did not ask. I rolled the bolt up. I told the kahatri to set it aside for the princess. I did not say why. The princess will never know. The weaver will never know that the princess will never know. Some kindnesses are best when they remain anonymous, like a stone set inside a screen no one will ever read.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Imperial weaver's hall",
        body: "The Mughal court ran a network of imperial textile workshops (*karkhanas*) across India — Banaras, Patna, Sironj, Sindh. Inspectors graded cloth before sending samples to Agra; the best went to the women's apartments.",
      },
      {
        x: 70,
        y: 30,
        label: "Anonymous kindness",
        body: "The Mughal court ran on layered anonymity. Nameless craftsmen made imperial things; nameless women ordered them; named patrons received the credit. Mehrunissa's recognition of Saraswati's lapis chip is — across the chasm of class and gender — an act of seeing.",
      },
      {
        x: 22,
        y: 75,
        label: "Mustard seed",
        body: "Mughal court manuals measured fine work in 'mustard seeds' — about 2-3 millimetres. A flaw or a flourish smaller than a mustard seed was considered a private gift; a gift larger than that was an offering.",
      },
    ],
    comments: [
      {
        authorName: "Saraswati",
        authorRole: "Bishan's sister, age 16",
        text:
          "I do not know who you are. I am just the weaver who put the lapis in the corner. My brother gave it to me. He works on the screen. I think you saw it because you were looking. Thank you.",
      },
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "I gave my sister the lapis. I did not know she would weave it. I did not know it would reach the princess's wardrobe. I did not know any of you would meet, even like this. I am — I do not have a word.",
      },
    ],
    reactions: { lotus: 312, lamp: 256, conch: 67 },
    sources: [
      {
        type: "secondary",
        ref: "John Forbes Watson, *The Textile Manufactures and the Costumes of the People of India*, 1866",
      },
    ],
    truthLevel: "dramatized",
    encounterWith: "bishan",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — The Emperor at Dawn  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "mehrunissa",
    date: { era: "CE", year: 1644, month: 7, day: 16 },
    imagePrompt:
      "Mughal miniature painting. The Taj worksite at dawn. Princess Jahanara stands on a small platform near the cenotaph chamber, a fine veil pushed back. Behind her, Mehrunissa stands two paces back, holding a folded shawl. In front of them, Shah Jahan walks alone toward the Yamuna's edge. Mist on the river. Workers in lines, kneeling.",
    caption: {
      en: "He went alone to the river-side this morning. The princess and I stayed by the cenotaph chamber. Twelve workers in a line; the apprentices behind. Shah Jahan paused at one panel — a lily, I think, or a flower I did not recognise. He bent. He looked. He whispered something. The princess could not hear. I could. He said: 'She would have liked this.' He did not say her name. He has not said her name in public in thirteen years. The princess looked at her father's back as he walked away. Her hand reached toward me. She did not say 'shawl.' She did not need to. I set it on her shoulders. She held my hand for one second. That, in the imperial harem, is more than a thousand letters. We did not speak for the rest of the morning.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "'She'",
        body: "Persian and court protocol forbade the public mention of a deceased empress's name. Mumtaz Mahal — born Arjumand Banu Begum — was thereafter referred to in formal documents as 'the protected one' (al-mahjuba) or 'the chosen of the palace' (mumtaz-uz-zamani).",
        cite: "Ebba Koch, *The Complete Taj Mahal*, 2006",
      },
      {
        x: 65,
        y: 60,
        label: "Imperial restraint",
        body: "Mughal court protocol prohibited physical contact between an empress's attendants and the empress in public. A held hand — even briefly — was an act of intimacy of a kind the chronicles would never record.",
      },
      {
        x: 22,
        y: 78,
        label: "The shawl",
        body: "Imperial Kashmiri shawls woven from pashmina (Tibetan goat underbelly) were the warmest and finest cloth in the empire. Jahanara's personal shawls were among Mughal court's most jealously guarded objects.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "I was the apprentice at the back of the line. I saw your back. I did not know it was you with the shawl. I will never see the princess again. But — through you — I have, this morning.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I was on the upper scaffolding. I looked down. The Emperor looked small. So did everyone. Even princesses look small from above. I am writing this knowing how strange it is for a saqqi to see a princess from above. The world is sometimes upside down. Sometimes that is the only honest view.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I was at the gate. I did not enter. I have seen many courts. Mughal grief is a slow architecture. Persian grief is a fast poem. Each is the truth of the other.",
      },
    ],
    reactions: { lotus: 612, lamp: 489, conch: 134 },
    sources: [
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, vol. 2, c.1648",
      },
      {
        type: "secondary",
        ref: "Ebba Koch, *The Complete Taj Mahal*, 2006, ch. 4",
      },
    ],
    truthLevel: "documented",
    encounterWith: "bishan",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — A Letter from Allahabad
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "mehrunissa",
    date: { era: "CE", year: 1644, month: 7, day: 18 },
    imagePrompt:
      "Mughal miniature painting. A small private chamber. Princess Jahanara reads a letter, her face carefully composed but pale. Mehrunissa stands a few paces away, having just delivered it. The letter's seal — broken, in red wax — lies on the floor. A second sealed letter, unopened, sits on a low table.",
    caption: {
      en: "A letter came from Dara Shikoh in Allahabad today. The princess read it twice. Slowly. She did not look up. She set it down. She picked up the second letter — from Aurangzeb in the Deccan — and held it without breaking the seal. She held it for a long time. Then she said, quietly, 'Mehru, take this to the kitchen and tell them to use the wax for sealing pickle jars.' She handed me Aurangzeb's letter, unread. I bowed and left. I am writing this in the kitchen, and I have not yet given the letter to anyone. It is here on the kitchen counter beside a jar of green mango. I do not know what to do.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Refusing to read a brother's letter",
        body: "In Mughal court protocol, refusing to break the seal on a sibling's letter was a profound act of severance. It implied that the relationship had crossed a line beyond which information could no longer be exchanged in good faith.",
      },
      {
        x: 70,
        y: 30,
        label: "The pickle jar wax",
        body: "Court records from the Mughal harem occasionally note that letters from disgraced or rebellious correspondents were 'directed to common use.' The pickle jar usage is plausible if undignified — and signals exactly the contempt the princess intended.",
      },
      {
        x: 22,
        y: 75,
        label: "Dara Shikoh's correspondence",
        body: "Dara Shikoh wrote prolifically — Sufi treatises, comparative religion (his *Majma'-ul-Bahrain* synthesised Hindu and Islamic mysticism), and personal letters. Many of his Allahabad-period letters survive; they describe a quiet life of scholarship while his brothers conspired.",
        cite: "Supriya Gandhi, *The Emperor Who Never Was: Dara Shukoh in Mughal India*, 2020",
      },
    ],
    comments: [
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "Burn it. Do not bring it to a kitchen counter. Do not let it sit. Pickle jars deserve better than imperial cousins' poison. Burn it tonight, child.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "If your princess told you to make pickle jar wax of a prince's letter, she has decided already. Do not second-guess her. She knows brothers. We — those of us with one son — we do not.",
      },
    ],
    reactions: { lotus: 78, lamp: 89, conch: 134, sword: 67 },
    sources: [
      {
        type: "secondary",
        ref: "Supriya Gandhi, *The Emperor Who Never Was: Dara Shukoh in Mughal India*, Harvard University Press, 2020",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — The Princess's Sleeve  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "mehrunissa",
    date: { era: "CE", year: 1644, month: 7, day: 20 },
    imagePrompt:
      "Mughal miniature painting. The princess's evening chamber. Jahanara is preparing for sleep — sitting cross-legged on a low cushion as Mehrunissa gently brushes her hair. A folded letter is partially visible inside the princess's sleeve. Her face is unreadable. Mehrunissa has paused mid-stroke. A small oil lamp on a side table.",
    caption: {
      en: "I was brushing the princess's hair tonight when I saw the corner of a folded letter inside her sleeve. Cream paper. Aurangzeb's seal — I would know that seal in any light. She had read it after all. She had read it and not told me. I do not know when she fetched it from the kitchen. I do not know what it said. I know she has been quieter today than usual, and that she did not eat the second course at lunch, and that she asked me twice whether the south wind was unusually strong tonight, which it was not. I have been turning the corridor sentence over in my mind: *not until the dome is closed*. The dome is three days from closing. Princess Jahanara loves Dara Shikoh more than she loves any other person living. If her brother in the Deccan is moving against her brother in Allahabad — and she knows — she will try to stop it. If she tries, she may put herself between them. She is the empire's most beloved woman. She is also a woman, and women in the harem who put themselves between two princes do not always survive. I have served her for sixteen years. She does not know I overheard the corridor. She does not know I know.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Princess Jahanara and Dara Shikoh",
        body: "Jahanara and Dara Shikoh, the eldest two of Shah Jahan's children, were close throughout their lives. Both shared a deep interest in Sufi mysticism; Jahanara was Dara's most loyal political ally. Aurangzeb resented and (some scholars argue) feared this alliance.",
        cite: "Supriya Gandhi, *The Emperor Who Never Was*, 2020",
      },
      {
        x: 65,
        y: 30,
        label: "Sleeve letters",
        body: "Mughal court women carried important correspondence in their sleeves — between layers of muslin or in small embroidered pockets. A letter in the sleeve was a letter in motion; one in a desk was a letter in archive.",
      },
      {
        x: 22,
        y: 75,
        label: "Women in succession politics",
        body: "Mughal princesses played significant — often hidden — roles in succession disputes. Jahanara's later interventions on behalf of Dara during the 1657-58 war of succession failed; she spent two years under house arrest after Aurangzeb's victory.",
      },
    ],
    comments: [
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "Tell her. Tell her you heard the corridor. The truth, between two people who already trust each other, is just rearranging what is already in the room. Lying is making more rooms. Tell her tonight.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "Do not tell her. She is a princess. She has chosen what to know. Princesses do not need their attendants to tell them what their attendants overheard. They know already, in another way. Brush her hair. Wish her good sleep. Trust she is wiser than you.",
      },
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "I am setting a stone half a hair off in a place no one will see. You are deciding whether to set a sentence half a hair off in a place that will be forever. I cannot help you. I can only say: I am thinking of you tonight.",
      },
    ],
    reactions: { lotus: 134, lamp: 312, conch: 156, sword: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Supriya Gandhi, *The Emperor Who Never Was: Dara Shukoh in Mughal India*, 2020",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "The princess has read Aurangzeb's letter without telling you. You overheard a corridor sentence she does not know about. You are brushing her hair. You can speak now or stay silent forever.",
      options: [
        {
          id: "tell",
          label: "Tell her about the corridor. Trust her with everything.",
          consequence:
            "She listens without turning. She finishes the brush stroke. She says, quietly, 'I knew, Mehru. I have known longer than the corridor.' She holds your wrist for a moment — the second time in two days she has touched you. She does not ask you to keep silent. She does not need to. From this night you are something more than an attendant; you are a witness she has chosen. In 1658, when she joins her father in his prison, she will write you one final letter, and you will keep it your whole life.",
        },
        {
          id: "silent",
          label: "Stay silent. The princess has chosen what she knows.",
          consequence:
            "You finish the brushing. You wish her good sleep. You take the lamp and leave the chamber. You will keep the corridor sentence in your chest for the rest of your life. The civil war comes in 1658. Dara loses. Jahanara is imprisoned alongside her father. You serve her loyally throughout — but in the long quiet years of imprisonment she once asks you, looking out a barred window, 'Did anyone hear them coming, Mehru? Did anyone know?' You do not answer. You bring her rosewater. She forgets to drink it.",
        },
        {
          id: "warn-third-party",
          label: "Send word to Dara Shikoh anonymously, via Karim Beg's caravan.",
          consequence:
            "You write a single unsigned line in Persian and slip it into a packet of muslin going north with the next caravan. Karim takes it without asking. The line reaches Dara's secretary in Allahabad. He shows it to Dara. Dara reads it, nods, and says, 'I knew.' He puts the line into a fire. He does not move from Allahabad. The civil war comes anyway, in 1658, exactly as it would have. Some warnings are heard but cannot be acted upon. You will never know whether what you did mattered.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Dome Closes  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "mehrunissa",
    date: { era: "CE", year: 1644, month: 7, day: 23 },
    imagePrompt:
      "Mughal miniature painting. Inside the unfinished cenotaph chamber of the Taj. Princess Jahanara stands alone in the centre, looking up at the underside of the inner dome as it is being closed. Mehrunissa stands two paces back, holding a small folded shawl. Through the latticed marble screen behind them, a flash of late-afternoon sunlight pierces the chamber. The princess is very still.",
    caption: {
      en: "She stood inside the chamber when the inner dome closed. She looked up. She did not blink. She did not weep — at least not in any way I could see. The screen was set this morning; she ran her fingers across it once, slowly, paused at one cartouche in shadow that I do not think she would have noticed if she had not been told to. (I had told her, quietly, two days ago: 'Princess, the new apprentice's first piece is in the lower-left of the inner face. Look for it as you pass.' She had nodded.) She found it. She smiled once. She moved on. When the final stone went up, she said: 'Mehru. Father will come tomorrow at sunrise. I will not be here. He should be alone with his wife.' Just that. We left the chamber together. The dome is closed. The wife is sealed inside. The brothers' war is still three years away, by my calendar, four by the empire's. The princess has decided her own course. I have decided mine. The corridor sentence will travel north tomorrow morning, in a packet of muslin, unsigned. I do not know if Dara Shikoh will read it. I do not know if it will matter. I do know I have done what a discreet woman in a silent corridor was given the chance to do.",
    },
    annotations: [
      {
        x: 50,
        y: 35,
        label: "'My wife'",
        body: "Shah Jahan referred to Mumtaz Mahal as 'my wife' (zauja-e-zaiba) in the most private of his court documents — the only place her name was permitted to appear unaltered. After the Taj was completed, he visited the cenotaph chamber alone almost daily until his imprisonment in 1658.",
        cite: "Abdul Hamid Lahori, *Padshahnama*, c.1648",
      },
      {
        x: 70,
        y: 55,
        label: "Brothers' war",
        body: "The Mughal war of succession (1657-1658) ended with Aurangzeb's victory. Dara Shikoh was executed in 1659. Jahanara joined her imprisoned father at Agra Fort and remained there until his death in 1666.",
      },
      {
        x: 22,
        y: 78,
        label: "The princess's quiet command",
        body: "Mughal princesses commanded by understatement. 'I will not be here' meant: I have arranged my schedule so that this man can be alone with his memory. The empire ran on these small grants of privacy.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "She found it. Mir-sahib told me afterward that he had seen the princess pause at the cartouche. I had told no one I had a cartouche there. You told her. Thank you. I owe you a debt I cannot repay. Saraswati knows. Saraswati is weaving you a small kerchief. It will arrive at the kitchen tomorrow. It is not muslin — it is not fine enough — but it is hers and it is mine and now it is yours.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I was on the eastern scaffold when the dome closed. I poured water on the masons' mortar to slow its setting. I think I helped close the dome. Tell the princess. She would smile. Princesses know that water and stone make buildings.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "The packet leaves north tomorrow at the second hour after sunrise. The unsigned line is between the third and fourth bolts. The seal is mine. The reader will be Dara's secretary. The reading will be done by sunset on the fifth day from now. I cannot make any of this matter. I can only carry it. Some carries are enough.",
      },
    ],
    reactions: { lotus: 1623, lamp: 1844, conch: 612, sword: 134 },
    sources: [
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, vol. 2, on the closing of the inner dome",
      },
      {
        type: "secondary",
        ref: "Supriya Gandhi, *The Emperor Who Never Was*, 2020",
      },
    ],
    truthLevel: "dramatized",
    encounterWith: "bishan",
  },
];

export const mehrunissaStories: Story[] = [
  {
    ancestorId: "mehrunissa",
    day: 2,
    hourOffset: 6,
    imagePrompt:
      "Mughal miniature, 9:16 vertical. A silver tray with a tiny rose-pink cup and three folded letters tied with ribbons of three colours.",
    caption: "Three letters this morning. Three brothers. Three colours of ribbon. The princess will read all three. I will deliver one reply at a time.",
    durationHours: 24,
  },
  {
    ancestorId: "mehrunissa",
    day: 6,
    hourOffset: 11,
    imagePrompt:
      "Mughal miniature, 9:16. The bolt of muslin laid out on a marble table, with the tiny lapis chip glinting in the corner. A ray of sunlight on it.",
    caption: "I unrolled the bolt. The corner glinted. I have not told the princess. Some things are kept for later, like fruit ripening in a basket.",
    durationHours: 24,
  },
  {
    ancestorId: "mehrunissa",
    day: 10,
    hourOffset: 19,
    imagePrompt:
      "Mughal miniature, 9:16. A pickle jar half-sealed with red wax. The folded letter from Aurangzeb still beside it, unopened. The kitchen lamp casts a long shadow.",
    caption: "The wax is dry. The jar is sealed. The letter is still here. I have not done anything with it. I have not done anything against it. Somewhere between is where I live tonight.",
    durationHours: 24,
  },
  {
    ancestorId: "mehrunissa",
    day: 13,
    hourOffset: 22,
    imagePrompt:
      "Mughal miniature, 9:16. Late at night. Mehrunissa at a small writing desk. A single sheet of paper, one line of Persian script. No signature.",
    caption: "One line. No signature. The packet leaves at the second hour after sunrise. I will not sleep tonight. I will sleep for forty years afterward.",
    durationHours: 24,
  },
];

export default { mehrunissaPosts, mehrunissaStories };
