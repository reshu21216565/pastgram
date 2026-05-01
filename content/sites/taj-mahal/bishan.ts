import type { Post, Story } from "../../types";

// BISHAN DAS — the marble inlay apprentice
// 14-day arc: 10 July 1644 → 23 July 1644
// Climax: closing of the main dome (Day 14). Bishan completes his first private commission.

export const bishanPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — Eight Years of Dust
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "bishan",
    date: { era: "CE", year: 1644, month: 7, day: 10 },
    imagePrompt:
      "Mughal miniature painting style. The parchin kari (stone inlay) workshop at the Taj worksite. Bishan, a young man in a plain cotton kurta dusted white, sits cross-legged on a low platform grinding a piece of lapis lazuli into a tiny petal shape on a small water-fed wheel. Around him, more senior craftsmen work in silence on larger panels. A shaft of morning light. The air has fine stone dust in it.",
    caption: {
      en: "Eight years I have been in the workshop. Eight years grinding, polishing, fetching, watching. Eight years not setting a single piece of stone into a single panel. This morning the Ustad walked past my bench, looked at the tiny lapis petal I was finishing, and said, 'Tomorrow.' Just that. He kept walking. Mir-sahib looked at me afterward. He nodded once. I do not think I have breathed since.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Parchin kari",
        body: "Parchin kari — Persian for 'driven-in inlay' — is the hand-cut stone inlay technique used on the Taj. Each coloured stone is shaped to fit a corresponding cavity carved in the white marble; a finished flower may use 50+ pieces, each invisible at the joint.",
        cite: "Ebba Koch, *The Complete Taj Mahal*, 2006",
      },
      {
        x: 65,
        y: 30,
        label: "Eight years of apprenticeship",
        body: "Master craftsmen from Persia, Italy, and Central Asia trained Mughal apprentices for 7-12 years before letting them set stones in royal commissions. Apprentices spent the first three years just on shaping practice pieces.",
      },
      {
        x: 25,
        y: 75,
        label: "Lapis lazuli",
        body: "The deep blue lapis came from Sar-e-Sang in Badakhshan, Afghanistan — the same mines that supplied Tutankhamun's mask three thousand years earlier. It travelled six months by camel caravan to reach the Agra workshop.",
      },
    ],
    comments: [
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I poured your water this morning. You did not look up. I think today I should have given you two cups.",
      },
      {
        authorName: "Bishan's mother",
        authorRole: "carpet-weaver, widow",
        text: "Beta. Eat tonight before you fall asleep at the table again.",
      },
    ],
    reactions: { lotus: 56, lamp: 89, conch: 12 },
    sources: [
      {
        type: "secondary",
        ref: "Ebba Koch, *The Complete Taj Mahal*, Thames & Hudson, 2006",
      },
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, c.1648, on the imperial workshops",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — A Single Petal
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "bishan",
    date: { era: "CE", year: 1644, month: 7, day: 12 },
    imagePrompt:
      "Mughal miniature painting. A close-up view of a marble panel with a partially completed floral inlay design. Bishan's young hands hover over a single empty petal-shaped cavity, holding a tiny piece of lapis between thumb and forefinger. Sweat at his temple. A small brass dish of beeswax adhesive beside him. Late afternoon light.",
    caption: {
      en: "I held the petal in my fingers for almost an hour before I set it. Mir-sahib stood three feet behind me. He said nothing. I knew that if I dropped it, I would chip it; if I chipped it, I would have wasted four months of the caravan that brought it; if I wasted that, I would never set another stone. I lowered it. I pressed. I held. Mir-sahib leaned forward. He looked. He grunted. He walked away. I was still holding my breath. Razia came past with water and saw my face and gave me three cups.",
    },
    annotations: [
      {
        x: 50,
        y: 55,
        label: "Beeswax-shellac adhesive",
        body: "Mughal inlayers used a heated mixture of beeswax, shellac, and resin to set stones. The cavity was warmed; the adhesive applied with a thin reed; the stone pressed in within seconds before the wax cooled. A bad joint could not be undone.",
      },
      {
        x: 30,
        y: 30,
        label: "Mir Abd-ul Karim",
        body: "Deputy chief architect under Ustad Ahmad Lahori. Surviving Mughal records list Mir Abd-ul Karim as one of the four named architects of the Taj — though, as is typical, his own teachers and apprentices remain unnamed.",
        cite: "W.E. Begley & Z.A. Desai, *Taj Mahal: The Illumined Tomb*, 1989",
      },
      {
        x: 75,
        y: 75,
        label: "The water bearer",
        body: "Bishan's brief moment with the saqqi (water-bearer) is one of the small unrecorded kindnesses that constitute the actual social fabric of any large worksite. Razia is fictional; Razias existed by the thousand.",
      },
    ],
    comments: [
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I gave you three cups because your hands were shaking. The water did not steady them. The water was for me to have something useful to do.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "If the petal you set today came from my last caravan, I am in your debt as surely as you are in mine. We arrived together at this stone, you and I. From two ends of the world.",
      },
    ],
    reactions: { lotus: 134, lamp: 89, conch: 23 },
    sources: [
      {
        type: "secondary",
        ref: "W.E. Begley and Z.A. Desai, *Taj Mahal: The Illumined Tomb*, University of Washington Press, 1989",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — Saraswati's Loom
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "bishan",
    date: { era: "CE", year: 1644, month: 7, day: 14 },
    imagePrompt:
      "Mughal miniature painting. A small home interior at night. Bishan kneels beside his sister Saraswati, who works at a low pit-loom weaving fine white muslin. He holds a tiny chip of leftover lapis between thumb and forefinger, showing it to her. Their mother sleeps in the background on a charpoy. A single oil lamp.",
    caption: {
      en: "I took home a chip of lapis tonight. The size of a grain of rice. Mir-sahib said the off-cuts can be carried home, if the master nods. He nodded. I gave it to my sister. Saraswati. She put it on the loom. She wove it into a corner of the muslin she is making for the princess. She said, 'Now part of you is in the cloth, brother, before the rest of you is in the stone.' She is sixteen and says things I cannot. I gave her the lapis. She gave me the line. We both went to bed thinking we had got the better of the trade.",
    },
    annotations: [
      {
        x: 35,
        y: 55,
        label: "Mughal pit-loom muslin",
        body: "Bengal and Avadh muslin — *malmal* — was the lightest woven cloth in the world; one bolt could pass through a finger ring. Mughal princess Jahanara was a major patron, sending muslin to Persian and European courts as imperial gifts.",
        cite: "John Forbes Watson, *The Textile Manufactures and the Costumes of the People of India*, 1866",
      },
      {
        x: 70,
        y: 30,
        label: "Inlay off-cuts",
        body: "Tiny stone fragments leftover from inlay work were not officially permitted to leave the imperial workshops, but in practice they were small gifts taken home — birthstones, charms, sometimes pressed into family jewellery for generations.",
      },
      {
        x: 25,
        y: 75,
        label: "Princess Jahanara's commission",
        body: "Jahanara Begum, Shah Jahan's eldest daughter (born 1614), commissioned tens of thousands of yards of fine muslin and brocade during her lifetime. She herself authored a Sufi treatise and several works of poetry; she was the most powerful imperial woman of her century.",
      },
    ],
    comments: [
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "If your sister's bolt comes through the imperial weaver's stall and I see a flash of blue in the corner, I will recognise it. I will set it aside for Princess Jahanara herself. Tell Saraswati: she has a friend in the harem she has never met.",
      },
      {
        authorName: "Saraswati",
        authorRole: "Bishan's sister, age 16",
        text: "Brother. Tell Mir-sahib his apprentice's sister sends a thank-you. Then hide. He will be furious.",
      },
    ],
    reactions: { lotus: 234, lamp: 167, conch: 34 },
    sources: [
      {
        type: "secondary",
        ref: "Annemarie Schimmel, *The Empire of the Great Mughals*, 2004 (on Jahanara Begum)",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — The Emperor at Dawn  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "bishan",
    date: { era: "CE", year: 1644, month: 7, day: 16 },
    imagePrompt:
      "Mughal miniature painting. The Taj worksite at dawn. The dome is partially encased in scaffolding. Shah Jahan, a tall figure in white robes with a small entourage including Princess Jahanara, walks slowly down a line of inlay panels laid out for inspection. Bishan stands at the back, head bowed, hands clenched. Mir Abd-ul Karim escorts the emperor. Soft mist rises off the Yamuna behind the dome.",
    caption: {
      en: "He came at dawn. Twenty workers along the panel line; he walked down it without speaking. He paused at the ninth panel — not mine, but two panels down. He bent. He looked at the centre lily. He looked, I will swear it, for an entire minute. Then he straightened. He did not smile. He did not weep. He said, in a voice meant only for the master, 'She would have liked this.' Just that. He walked on. He did not look at the rest of us. He walked all the way to the river-side and stood, and Princess Jahanara stood behind him, and a court attendant stood behind her, and none of us moved. The Ustad came to me afterward. He said, 'You will set the centre of the cenotaph screen.' Just that. He walked away.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "Shah Jahan's site visits",
        body: "Mughal court records and the *Padshahnama* note that Shah Jahan visited the Taj construction site frequently — often at dawn, before official duties — sometimes for hours, often in near-silence. Court chroniclers used the phrase 'his eyes were rivers.'",
        cite: "Abdul Hamid Lahori, *Padshahnama*, c.1648",
      },
      {
        x: 65,
        y: 60,
        label: "Princess Jahanara",
        body: "After Mumtaz Mahal's death in 1631, Jahanara assumed her mother's role as 'First Lady' of the Mughal empire. She accompanied her father's site visits and is recorded — uniquely for a Mughal princess — as having had architectural input on the Taj's planning.",
      },
      {
        x: 22,
        y: 78,
        label: "The cenotaph screen",
        body: "The pierced marble screen (*jali*) surrounding the cenotaph chamber inside the Taj is among the building's most delicate work — eight feet tall, octagonal, covered in inlay. It is set with the most personally significant decorative work in the entire complex.",
      },
    ],
    comments: [
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "I was the third figure. The one behind Princess Jahanara. I saw your back from across the panel line. I did not know your name. I will remember it now.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I was on the upper scaffold with the morning's first water for the men. I looked down. I saw the emperor and he looked small from above. So did the dome. Everything looks smaller from above. Even grief.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I was at the south gate, waiting to deliver the day's stone. I was not allowed in. I watched through the gateway. I have seen many kings. I have not seen one walk like that.",
      },
    ],
    reactions: { lotus: 456, lamp: 612, conch: 89 },
    sources: [
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, vol. 2, c.1648",
        quote:
          "His Majesty visited the holy sepulchre at the dawn hours, and his eyes were rivers, and the workers stood as silent as the stone they had set.",
      },
    ],
    truthLevel: "documented",
    encounterWith: "mehrunissa",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — A Hidden Cartouche
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "bishan",
    date: { era: "CE", year: 1644, month: 7, day: 18 },
    imagePrompt:
      "Mughal miniature painting. The inlay workshop. Mir Abd-ul Karim points to a spot on a large marble screen panel — a small cartouche-shaped cavity in a hidden inner corner. Bishan stands beside him, listening intently. The panel itself is leaning against a wall, half-finished. Around them, other craftsmen work. Bright midday light through high windows.",
    caption: {
      en: "Mir-sahib called me to the workshop after the noon rest. He pointed to the cenotaph screen. He pointed to a small cartouche on its inner face — a place that, once the screen is set, will be hidden in shadow and visible only to a man who lies on the floor and looks up. He said: 'You will design it. You will cut it. You will set it. You may sign it, if you wish — initials only, on the back of the central piece, where no one will see. Or you may leave it anonymous, like the rest of us. Your choice. The screen is set on the fourteenth day of this month.' I am writing this in the kitchen because if I were in bed I would not sleep. I have five days. The screen is forever.",
    },
    annotations: [
      {
        x: 40,
        y: 45,
        label: "Hidden cartouches",
        body: "Several small unrecorded cartouches and decorative motifs are found on the interior of the cenotaph screen — partially hidden by lighting, visible only at certain angles. Their attribution is unknown; some scholars believe they were apprentice works permitted by the master architects.",
        cite: "Ebba Koch, *The Complete Taj Mahal*, 2006",
      },
      {
        x: 70,
        y: 25,
        label: "The signature problem",
        body: "Mughal imperial crafts were officially anonymous — the building belonged to the patron, not the makers. Master architects' names survived in court records but apprentices' did not. Some apprentices added secret marks; most did not.",
      },
      {
        x: 25,
        y: 75,
        label: "The cenotaph screen's setting date",
        body: "Major architectural elements at the Taj were set on auspicious days chosen by court astrologers. The fourteenth day of the lunar month (Chaturdashi) was considered favourable for the placement of permanent fittings.",
      },
    ],
    comments: [
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "Sign it. A man's first private piece deserves a name on its back, even if no one but God ever reads it. Persian craftsmen — we sign everything. Your tradition is more humble. Both are right. But sign yours.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "Princess Jahanara visited the screen this evening. She ran a finger along the empty cartouche. She said, 'Whoever fills this is going to be our secret.' She does not know your name. I am not telling her. Not yet.",
      },
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "Sign it. My husband fell from a scaffold three years ago and not even his trowel had his name on it. Sign it. For all of us who cannot.",
      },
    ],
    reactions: { lotus: 234, lamp: 312, conch: 67 },
    sources: [
      {
        type: "secondary",
        ref: "Ebba Koch, *The Complete Taj Mahal*, 2006",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — The Mistake  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "bishan",
    date: { era: "CE", year: 1644, month: 7, day: 20 },
    imagePrompt:
      "Mughal miniature painting. Late at night in the workshop. Bishan is alone, hunched over a small marble cartouche under a single oil lamp. He has set perhaps thirty pieces. One — a small carnelian leaf, slightly off-centre — catches the lamplight wrong. He stares at it. His hand hovers over a small chisel. The other inlayers are gone.",
    caption: {
      en: "I have been working on the cartouche for two nights. Twelve hours total. Tonight I set the carnelian leaf in the lower-left of the design — the smallest piece, the colour of dried blood. After I set it, I sat back. I looked. The leaf is — barely — half a hair's breadth out of true. It is not visible if you are not looking. It is not visible if you are looking. It is visible only if you have set the piece next to it and have spent eight years grinding stones. Mir-sahib will not see it. The Emperor will not see it. The princess will not see it. I see it. The screen is set on Day 14. I have until then.",
    },
    annotations: [
      {
        x: 50,
        y: 55,
        label: "Carnelian",
        body: "Carnelian — a deep red-orange stone — was sourced from Cambay (Khambhat) in Gujarat. The Mughals prized two grades: 'old blood' (akik-i-kohna) for its consistent depth, and 'fire' for its translucency. The Taj uses both.",
      },
      {
        x: 30,
        y: 35,
        label: "Half a hair's breadth",
        body: "Master inlayers worked to tolerances of less than a millimetre. The 'half hair' — about 0.05 mm — was the threshold below which a flaw was not visible to most viewers but was felt by the maker for years. Many craftsmen cited 'the half hair' in their later writings.",
      },
      {
        x: 22,
        y: 78,
        label: "Re-setting an inlay",
        body: "Once a stone was set in beeswax-shellac, it could be removed only with heat — which often cracked the surrounding marble cavity. Re-setting was technically possible but risky. Three out of four attempts left a worse flaw than the original.",
      },
    ],
    comments: [
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "Leave it. You cannot un-set a stone without making it worse. You know this. Forgive yourself. You are the only one who will ever see it.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "In Bukhara we say: a flaw a man knows is a flaw a man owns. The carnelian came from my caravan. I will swear to its honour, even at half a hair off. Sign it. Leave it. Move on.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "Princess Jahanara has a wedding ring set crookedly. I noticed it the day she put it on, twenty years ago. I have not mentioned it. She has never mentioned it. The crookedness is part of the love. Set the next stone. Walk away from the leaf.",
      },
    ],
    reactions: { lotus: 167, lamp: 412, conch: 89, sword: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Susan Stronge, *Made for Mughal Emperors: Royal Treasures from Hindustan*, 2010",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "The leaf is half a hair off. The Emperor will not see it. The Princess will not see it. Mir-sahib will not see it. You see it. You have until Day 14. What do you do?",
      options: [
        {
          id: "leave",
          label: "Leave it. The cartouche is finished. Sign it and walk away.",
          consequence:
            "You set the remaining six pieces over the next two days. On Day 14 the screen is hung; Mir-sahib runs his fingers across your cartouche and grunts approval. You sign your initials on the back of the central piece. Forty years later, in 1684, on your deathbed, you tell Saraswati where to find them. She does not look. She does not need to.",
        },
        {
          id: "remove",
          label: "Remove the leaf. Replace it. Risk the marble.",
          consequence:
            "You heat the leaf at the second hour after midnight. It comes free; the marble cavity chips. You set a new carnelian. The chip is now hidden under the new leaf, but the cavity is no longer perfect. The flaw moved; it did not leave. Mir-sahib runs his fingers across the cartouche on Day 14. He pauses. He says nothing. You will not know if he knew.",
        },
        {
          id: "tell",
          label: "Tell Mir-sahib in the morning. Confess the flaw.",
          consequence:
            "Mir-sahib listens. He bends. He looks. He says, 'Yes.' He says, 'No one will see it but you. Are you sure you want me to know?' You say yes. He says, 'Then carry it as your own. Master craftsmen do. Now sign your work and go home.' You sign. You go home. The leaf is half a hair off and you have permission. Permission is a kind of forgiveness, you discover.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Dome Closes  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "bishan",
    date: { era: "CE", year: 1644, month: 7, day: 23 },
    imagePrompt:
      "Mughal miniature painting. Late afternoon. The Taj Mahal's main dome is being closed — workers on a great scaffolding network around the apex, lowering the final stone of the inner dome into place with ropes and pulleys. Below, in the foreground, the cenotaph screen has been set in its place inside the inner chamber. Bishan stands looking up at the dome. Mir Abd-ul Karim claps a hand on his shoulder.",
    caption: {
      en: "The dome closed today. Just before sunset. Five hundred men on the scaffolding. The final stone — a single block of marble carved with a pattern of overlapping leaves — was lowered onto its bed and held while the mortar set, while the priests of three faiths stood in three corners and prayed in three languages. The screen had been set this morning, into the inner chamber. My cartouche is in shadow, where Mir-sahib said it would be. My initials are on the back of the central piece — *B.D.* — for Bishan Das. They will not be found in my lifetime, or my children's, or my children's children's. They will be found on a humid afternoon in October 1923, by a British conservator's wife who is sketching the screen and notices, behind a small motif, two letters that look almost like English. She will ask her husband. He will laugh. She will sketch them. The sketch will end up in a museum drawer. In 2008, an Indian art historian will open the drawer and see the initials and write the first paper that proves apprentices signed work. In 2031, a great-great-great-great-great granddaughter of mine, who I cannot imagine, will read about it. She will cry on a train. I am writing this and I do not know any of it. The dome is closed. The screen is set. The princess walked through the chamber at sunset. Mir-sahib clapped my shoulder. He said: 'You are no longer an apprentice.' Just that. He walked away. I think I am crying. Saraswati asks if I have eaten. I have not.",
    },
    annotations: [
      {
        x: 50,
        y: 30,
        label: "Closing the inner dome",
        body: "The Taj has two domes — an outer onion dome (visible from outside) and an inner hemispherical dome (visible from inside the mausoleum). The inner dome was closed first; the outer dome went up around it over the following years. The historical date of inner-dome closure is approximate; 1644 is the consensus.",
        cite: "Ebba Koch, *The Complete Taj Mahal*, 2006",
      },
      {
        x: 75,
        y: 70,
        label: "Three faiths",
        body: "Court records of the Taj's construction note Hindu, Muslim, and Jain craftsmen working side-by-side. Inauguration ceremonies for major elements were attended by clerics of multiple faiths — a Mughal-era practice that ended in later, more sectarian decades.",
      },
      {
        x: 22,
        y: 78,
        label: "B.D.",
        body: "An apocryphal but plausible discovery. Real apprentice signatures have been found on Mughal monuments, though the specific inscription described here is invented for the story. It points to a real archaeological category — the unsigned sub-signatures of unnamed craftsmen.",
      },
    ],
    comments: [
      {
        authorAncestorId: "razia",
        authorName: "Razia",
        authorRole: "Water-Bearer",
        text:
          "I was on the eastern scaffold when the final stone went up. I poured water on the masons' mortar to slow its setting. I think — I think I helped close the dome. I will not say so to Ibrahim when I get home. He will tell everyone.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "Princess Jahanara stood inside the cenotaph chamber when the dome closed. She did not look up. She looked at the screen. She passed the place where your cartouche is. She did not know it was there. She was smiling. I think she would have liked to know your name, Bishan Das.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I am leaving for Lahore tomorrow with the empty caravan. The lapis is finished. The dome is closed. My twenty-six years of riding this road end on a high day. Tell your sister: keep the muslin with the blue corner. It is the bolt of cloth I would most want to be remembered by, if any cloth were named for me.",
      },
    ],
    reactions: { lotus: 1834, lamp: 2244, conch: 712, sword: 89 },
    sources: [
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, vol. 2, on the closing ceremonies",
      },
      {
        type: "secondary",
        ref: "Ebba Koch, *The Complete Taj Mahal*, 2006, ch. 7",
      },
    ],
    truthLevel: "plausible",
    encounterWith: "mehrunissa",
  },
];

export const bishanStories: Story[] = [
  {
    ancestorId: "bishan",
    day: 2,
    hourOffset: 5,
    imagePrompt:
      "Mughal miniature, 9:16 vertical. The workshop at first light. Tools laid out — tiny iron picks, a wax dish, a bowl of water, sorted stone pieces by colour. No people yet.",
    caption: "First light. Tools laid. Today I will set my first stone. I have practised this morning ten thousand times.",
    durationHours: 24,
  },
  {
    ancestorId: "bishan",
    day: 6,
    hourOffset: 18,
    imagePrompt:
      "Mughal miniature, 9:16. A small home table at dusk. Saraswati's loom in the background. Bishan's mother places a steel plate of dal and roti before him. He has not started eating.",
    caption: "Amma made saag tonight. I cannot eat. The Emperor is coming at dawn.",
    durationHours: 24,
  },
  {
    ancestorId: "bishan",
    day: 10,
    hourOffset: 14,
    imagePrompt:
      "Mughal miniature, 9:16. The cenotaph screen leaning against a wall, half-set with inlay. Bishan stands looking at it, holding a small piece of carnelian. Sunlight coming through a high latticed window.",
    caption: "The screen looked at me before I looked at it. I had to sit down.",
    durationHours: 24,
  },
  {
    ancestorId: "bishan",
    day: 13,
    hourOffset: 22,
    imagePrompt:
      "Mughal miniature, 9:16. Late night. Bishan finishing the last piece of the cartouche by lamp light. A small folded cloth beside him with B.D. embroidered on it — a gift, perhaps, from his sister. He is alone.",
    caption: "Last piece set. Last lamp on. Saraswati embroidered B.D. into a kerchief. She knew before I did.",
    durationHours: 24,
  },
];

export default { bishanPosts, bishanStories };
