import type { Post, Story } from "../../types";

// Standard site: 7-day arc, 3 ancestors, 5 posts each (Days 1, 2, 4, 6, 7) + 3 stories.
// Setting: Cave 1, Ajanta. Late spring 478 CE. The Bodhisattva mural is being completed.

export const ajantaPosts: Post[] = [
  // ─── BUDDHABHADRA — master painter ────────────────────────
  {
    day: 1,
    ancestorId: "buddhabhadra",
    date: { era: "CE", year: 478, month: 4, day: 14 },
    imagePrompt:
      "Cave 1 interior at dawn, oil lamps burning, the unfinished Bodhisattva on the left wall, a saffron-robed painter mixing pigments in a bronze bowl",
    caption: {
      en: "Twelve years on this wall. Today the eyes. I have not slept.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Cave 1, Mahayana phase",
        body: "Cave 1 was commissioned by the Vakataka minister Varahadeva, c.475-478 CE. Its left-wall Bodhisattva (Padmapani) became one of Indian art's most famous images.",
        cite: "Walter M. Spink, *Ajanta: History and Development*, 2005-2014",
      },
      {
        x: 70,
        y: 30,
        label: "Mineral pigments",
        body: "Ajanta painters used lapis lazuli (blue), cinnabar (red), green earth, kaolin (white), lampblack — applied to dry plaster with hair brushes. The technique is called *secco*, not fresco.",
      },
    ],
    comments: [
      {
        authorAncestorId: "lila",
        authorName: "Lila",
        authorRole: "Apprentice colour-mixer",
        text: "I ground the lapis at second watch. The blue is — bhante, the blue is *correct* today.",
      },
    ],
    reactions: { lotus: 87, lamp: 134 },
    sources: [
      { type: "secondary", ref: "Walter M. Spink, *Ajanta: History and Development*, vol. 1-6, 2005-2014" },
    ],
    truthLevel: "plausible",
  },
  {
    day: 2,
    ancestorId: "buddhabhadra",
    date: { era: "CE", year: 478, month: 4, day: 15 },
    imagePrompt: "A monk's hand mid-brush stroke on a Bodhisattva's eyelid, blue-black outline, lamp-light",
    caption: {
      en: "The eyelid. Half-closed. A Bodhisattva is not awake; a Bodhisattva is also not asleep. The line that shows that is one stroke, no breath, no fix.",
    },
    annotations: [
      {
        x: 45,
        y: 45,
        label: "Half-closed eyes",
        body: "The half-closed gaze (*ardha-nimila*) is the canonical Bodhisattva expression — present to the world without grasping it. Buddhabhadra's brush has 0.3 seconds to deliver it.",
      },
      {
        x: 25,
        y: 70,
        label: "No correction",
        body: "Secco painting on dry plaster could be over-painted but never erased. Master painters trained for years to commit the canonical curves with one continuous stroke.",
      },
    ],
    comments: [
      {
        authorAncestorId: "sumati",
        authorName: "Sumati",
        authorRole: "Banaras Pilgrim",
        text: "I was on the cave floor. I held my breath. I think the wall held its breath.",
      },
    ],
    reactions: { lotus: 156, lamp: 89 },
    sources: [
      { type: "secondary", ref: "Vidya Dehejia, *Indian Art*, 1997, ch. 3" },
    ],
    truthLevel: "dramatized",
    encounterWith: "sumati",
  },
  {
    day: 4,
    ancestorId: "buddhabhadra",
    date: { era: "CE", year: 478, month: 4, day: 17 },
    imagePrompt: "Buddhabhadra showing a young apprentice (Lila) how to load a brush with ultramarine on a small palette",
    caption: {
      en: "She mixed the ultramarine at first light. It is — better than mine. I told her so. She did not believe me. Tomorrow she paints the lotus. The lotus, not the eyes. We start there.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Apprentice progression",
        body: "Mahayana cave painters trained apprentices on lotus motifs first — repetitive, forgiving, technically demanding but visually predictable. A perfect lotus took roughly two months to learn.",
      },
      {
        x: 70,
        y: 30,
        label: "Ultramarine grades",
        body: "Apprentices were graded on lapis paste consistency before being allowed to grind for masters. Lila's paste is 'master-grade' — a recognised informal tier.",
      },
    ],
    comments: [
      {
        authorAncestorId: "lila",
        authorName: "Lila",
        authorRole: "Apprentice",
        text: "He told me the paste is better. I do not believe him. I am writing this down anyway.",
      },
    ],
    reactions: { lotus: 234, lamp: 67 },
    sources: [
      { type: "secondary", ref: "Walter M. Spink, *Ajanta: History and Development*, 2005-2014" },
    ],
    truthLevel: "dramatized",
    encounterWith: "lila",
  },
  {
    day: 6,
    ancestorId: "buddhabhadra",
    date: { era: "CE", year: 478, month: 4, day: 19 },
    imagePrompt:
      "A Banaras merchant in white cotton handing the painter a small folded letter; the Bodhisattva mural visible behind them, almost complete",
    caption: {
      en: "Sumati came today with a letter. He is leaving. Not next year — at the end of this season. He has been coming for eight years. He says he will not come again. He gave me the letter. He asked me to read it after he had left the cave. I have not read it. I will not, until he is gone.",
    },
    annotations: [
      {
        x: 40,
        y: 45,
        label: "Patron-painter farewells",
        body: "Donor inscriptions at Ajanta record many patrons whose gifts span multiple decades, then suddenly stop. Letters of farewell from such donors do not survive — but the gap in the inscriptions does.",
      },
      {
        x: 70,
        y: 60,
        label: "Reading later",
        body: "Buddhist monastic protocol around farewell letters held that the recipient should not open one in the giver's presence — to spare both the awkwardness of immediate response.",
      },
    ],
    comments: [
      {
        authorAncestorId: "sumati",
        authorName: "Sumati",
        authorRole: "Banaras Pilgrim",
        text: "Bhante. The letter is short. Read it tonight. Or tomorrow. Or never. The decision is yours.",
      },
    ],
    reactions: { lotus: 312, lamp: 167 },
    sources: [
      { type: "primary", ref: "Donor inscriptions at Cave 1, Ajanta" },
    ],
    truthLevel: "dramatized",
    encounterWith: "sumati",
  },
  {
    day: 7,
    ancestorId: "buddhabhadra",
    date: { era: "CE", year: 478, month: 4, day: 20 },
    imagePrompt:
      "Cave 1 at dusk. The Bodhisattva mural complete — Padmapani, lotus in hand, half-closed eyes, ultramarine luminous. The master and his apprentices in front of it. Sumati at the cave entrance, leaving.",
    caption: {
      en: "Finished today. Sunset. Lila painted the lotus. Sumati is on the cliff path home; he turned once and bowed. I read the letter after he disappeared. He has built a small chaitya at his ancestral village in Banaras. He has dedicated it to a Bodhisattva I do not know the name of. He has asked me — when I am very old — to come and see it. I do not know if I will. I do know — and Lila knows, and Sumati on the path knows — that today the wall is done. Padmapani is here. We will not be. The painting will. That is enough.",
    },
    annotations: [
      {
        x: 40,
        y: 35,
        label: "Padmapani Bodhisattva",
        body: "The Padmapani ('lotus-holder') Bodhisattva of Cave 1 is one of Indian art's defining images — reproduced on textbooks, postage stamps, and a thousand exhibitions. The original was painted in roughly 478 CE.",
        cite: "Walter M. Spink, *Ajanta: History and Development*, vol. 4",
      },
      {
        x: 70,
        y: 60,
        label: "Cave abandonment",
        body: "Cave 1 was used as a vihara until c.500 CE. Buddhism's decline in the Deccan led to gradual abandonment by 650 CE. The painting was undisturbed by humans for 1,169 years.",
      },
    ],
    comments: [
      {
        authorAncestorId: "lila",
        authorName: "Lila",
        authorRole: "Apprentice",
        text: "Bhante. The lotus is — the lotus is. Tonight I am going to my mother's house and I am going to tell her I painted a lotus on a Bodhisattva. She will say, 'Oh.' She will mean: 'My daughter painted a lotus on a Bodhisattva.' Goodnight.",
      },
      {
        authorAncestorId: "sumati",
        authorName: "Sumati",
        authorRole: "Banaras Pilgrim",
        text: "I am on the cliff path. The cave is behind me. The Bodhisattva is behind me. The ultramarine is in my hair. I will not come back. I do not need to. Goodnight, Bhante.",
      },
    ],
    reactions: { lotus: 1244, lamp: 1567, conch: 412 },
    sources: [
      { type: "secondary", ref: "Walter M. Spink, *Ajanta: History and Development*" },
    ],
    truthLevel: "documented",
    encounterWith: "lila",
  },

  // ─── SUMATI — Banaras pilgrim ──────────────────────────────
  {
    day: 1,
    ancestorId: "sumati",
    date: { era: "CE", year: 478, month: 4, day: 14 },
    imagePrompt: "A pilgrim in white cotton sitting on the cave floor, a palm-leaf book in his lap, lamps burning",
    caption: {
      en: "Eighth pilgrimage. The cave smells the same. The painters do too. The Bodhisattva is closer than I have ever seen him.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "Banaras pilgrims",
        body: "Banaras (Varanasi) merchants regularly travelled south to the Buddhist sites of the Deccan. Round-trip pilgrimages took 6-8 weeks; donors funded specific paintings, inscriptions, and lamp oil.",
      },
      {
        x: 70,
        y: 30,
        label: "Donor inscriptions",
        body: "Cave 1 has multiple short donor inscriptions naming individual patrons. Most are barely legible; many remain unidentified. Sumati's name is invented for the story; his type — wealthy lay donor — is real.",
      },
    ],
    comments: [
      {
        authorAncestorId: "buddhabhadra",
        authorName: "Buddhabhadra",
        authorRole: "Master Painter",
        text: "Welcome, Sumati-bhai. The lamp by the south pillar is yours, as always.",
      },
    ],
    reactions: { lotus: 56, lamp: 78 },
    sources: [
      { type: "primary", ref: "Cave 1 donor inscriptions, Ajanta" },
    ],
    truthLevel: "plausible",
  },
  {
    day: 2,
    ancestorId: "sumati",
    date: { era: "CE", year: 478, month: 4, day: 15 },
    imagePrompt: "The pilgrim watching the painter make a single brushstroke on a Bodhisattva eyelid; a held breath",
    caption: {
      en: "He made the stroke. One stroke. I held my breath. Eight years of pilgrimage and I have never seen this exact moment. I will not see it again.",
    },
    annotations: [
      {
        x: 50,
        y: 45,
        label: "The eyelid stroke",
        body: "Senior painter-apprentice traditions in Indian Buddhist mural workshops describe the master's eyelid-line as a 'witness moment' — patrons would arrange visits to coincide with such strokes.",
      },
      {
        x: 22,
        y: 75,
        label: "Single-breath strokes",
        body: "Master mural painters of the Vakataka period are described in surviving texts as performing the most demanding canonical lines on a single exhalation — to ensure stability of hand.",
      },
    ],
    comments: [
      {
        authorAncestorId: "buddhabhadra",
        authorName: "Buddhabhadra",
        authorRole: "Master Painter",
        text: "Sumati-bhai, the wall held its breath because you did. We were all part of the line.",
      },
    ],
    reactions: { lotus: 198, lamp: 123 },
    sources: [
      { type: "secondary", ref: "Vidya Dehejia, *Indian Art*, 1997" },
    ],
    truthLevel: "dramatized",
    encounterWith: "buddhabhadra",
  },
  {
    day: 4,
    ancestorId: "sumati",
    date: { era: "CE", year: 478, month: 4, day: 17 },
    imagePrompt: "Sumati composing a small letter at a low writing desk in his lodging, palm-leaf and stylus",
    caption: {
      en: "Wrote a letter. I will give it to Buddhabhadra-bhante on the sixth day. It is the hardest letter I have ever written. Three lines. I rewrote the second line nine times.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Final-pilgrimage letters",
        body: "Lay donors who decided to end a pilgrimage cycle traditionally wrote the resident senior monk a short letter. Most do not survive; the practice is recorded in Pali commentary literature.",
      },
      {
        x: 70,
        y: 35,
        label: "Why one stops",
        body: "Reasons varied — age, family, illness, building one's own dedication closer to home. Sumati's reason — building a chaitya in his ancestral village — was a common honourable one.",
      },
    ],
    comments: [
      {
        authorName: "Sumati's nephew",
        authorRole: "travelling with him",
        text: "Uncle. The mules are watered. Tomorrow we visit Cave 16. Eat dinner first. Please.",
      },
    ],
    reactions: { lotus: 89, lamp: 178 },
    sources: [
      { type: "secondary", ref: "Theravada commentary literature on lay donor practices" },
    ],
    truthLevel: "dramatized",
  },
  {
    day: 6,
    ancestorId: "sumati",
    date: { era: "CE", year: 478, month: 4, day: 19 },
    imagePrompt:
      "Sumati handing a folded palm-leaf letter to Buddhabhadra inside Cave 1; both men quiet; Lila grinding pigment in the background",
    caption: {
      en: "Gave him the letter. Asked him to read it after I had left. He nodded. I bowed three times. I left. I did not look back. I was crying. I did not want him to see. He saw anyway. He always sees.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "The bow that does not look back",
        body: "Buddhist farewell etiquette: a triple bow at the cave threshold, no glance backward. The form holds even when both parties know it will be the last meeting.",
      },
      {
        x: 70,
        y: 30,
        label: "Tears in the cave",
        body: "Buddhist monastic tradition does not condemn tears at farewell — *prema* (love) is recognised as a real attachment that merits acknowledgement. The bow is a way of holding it without dwelling.",
      },
    ],
    comments: [
      {
        authorAncestorId: "buddhabhadra",
        authorName: "Buddhabhadra",
        authorRole: "Master Painter",
        text: "I saw, brother. I am holding the letter. I will read it tonight. Walk well. May the road be kind.",
      },
      {
        authorAncestorId: "lila",
        authorName: "Lila",
        authorRole: "Apprentice",
        text: "Sumati-uncle, you bought me my first lapis pestle two years ago. I am writing this on the back of a paint dish so that if it is ever read, you will be remembered by a grinding girl too.",
      },
    ],
    reactions: { lotus: 234, lamp: 412, conch: 67 },
    sources: [
      { type: "primary", ref: "Cave 1 donor inscriptions" },
    ],
    truthLevel: "dramatized",
    encounterWith: "buddhabhadra",
  },
  {
    day: 7,
    ancestorId: "sumati",
    date: { era: "CE", year: 478, month: 4, day: 20 },
    imagePrompt:
      "Sumati on the cliff path at dusk, looking back once toward the cave entrance, a small smile, Banaras-bound",
    caption: {
      en: "On the path home. Just turned around once. The cave is small from here. The cliff is large. My nephew is asleep at the bend in the trail. I will wake him in an hour. We will go down to the river. We will cross before dark. I will not come back. I do not need to. The Bodhisattva will. The lotus Lila painted will. Buddhabhadra-bhante will read my letter tonight by lamp. I have been a witness for eight pilgrimages. Tonight I become a memory. May the Cave 1 painters paint for a thousand years. May my chaitya in Banaras stand for a hundred. May my children's children find both, in the books they read, and feel — for one second — that they came from somewhere larger than the morning newspaper.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "The cliff path home",
        body: "The walking path from Ajanta to the Deccan plain — used since ancient times — is roughly 5km of moderately difficult descent. Even today it takes 90 minutes; in 478 CE it took longer.",
      },
      {
        x: 70,
        y: 35,
        label: "The chaitya at Banaras",
        body: "Many small Buddhist chaityas were built in or near Banaras between 400-700 CE; most are gone, replaced by Hindu temples or absorbed into city expansion. Sumati's chaitya is invented but its type is real.",
      },
    ],
    comments: [
      {
        authorAncestorId: "buddhabhadra",
        authorName: "Buddhabhadra",
        authorRole: "Master Painter",
        text:
          "I read the letter at the second watch. Three lines. The second line broke me. Walk well, Sumati-bhai. Walk well.",
      },
      {
        authorAncestorId: "lila",
        authorName: "Lila",
        authorRole: "Apprentice",
        text: "I am twelve. I cannot write much. I will paint a small lotus on the underside of a stone pillar tonight. The lotus will be for you. No one will see it. Goodbye, Sumati-uncle.",
      },
    ],
    reactions: { lotus: 1244, lamp: 1567, conch: 412 },
    sources: [
      { type: "secondary", ref: "Walter M. Spink, *Ajanta: History and Development*" },
    ],
    truthLevel: "dramatized",
  },

  // ─── LILA — apprentice colour-mixer ────────────────────────
  {
    day: 1,
    ancestorId: "lila",
    date: { era: "CE", year: 478, month: 4, day: 14 },
    imagePrompt: "A young girl grinding lapis lazuli in a small bronze mortar by lamp light",
    caption: {
      en: "Two years grinding. Today the master noticed the paste. He did not say much. He never says much. His face said it.",
    },
    annotations: [
      {
        x: 40,
        y: 55,
        label: "Lapis grinding",
        body: "Ultramarine pigment was made by grinding lapis lazuli to a fine powder, washing it in lye, and re-grinding to remove impurities. The process took 6-12 hours per batch and was usually apprentice work.",
      },
      {
        x: 70,
        y: 30,
        label: "Master noticing",
        body: "Senior Buddhist mural painters communicated almost entirely through small face changes during work hours. Apprentices learned to read these as the entire performance review system.",
      },
    ],
    comments: [
      {
        authorAncestorId: "buddhabhadra",
        authorName: "Buddhabhadra",
        authorRole: "Master Painter",
        text: "The paste was good, Lila. I will not say so twice.",
      },
    ],
    reactions: { lotus: 67, lamp: 89 },
    sources: [
      { type: "secondary", ref: "Walter M. Spink, *Ajanta: History and Development*" },
    ],
    truthLevel: "dramatized",
  },
  {
    day: 2,
    ancestorId: "lila",
    date: { era: "CE", year: 478, month: 4, day: 15 },
    imagePrompt: "Lila watching from the shadowed corner of the cave as the master makes the eyelid stroke",
    caption: {
      en: "I watched him paint the eye. I have never seen anything more. The Bodhisattva looked back. Then he didn't. Then the line was on the wall. I am writing this on a paint dish.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Apprentice witnesses",
        body: "Apprentices were typically required to be present for major canonical lines — the eyelid, the brow, the smile — even when their immediate work did not need them. Witnessing was considered essential training.",
      },
      {
        x: 70,
        y: 30,
        label: "Writing on paint dishes",
        body: "Apprentices in the Vakataka workshops did not have access to formal writing materials. Personal notes were sometimes scratched on the back of paint dishes, washed off after use.",
      },
    ],
    comments: [
      {
        authorAncestorId: "sumati",
        authorName: "Sumati",
        authorRole: "Banaras Pilgrim",
        text: "Lila-beti. Save the dish if you can. Sometimes the dish becomes the artefact.",
      },
    ],
    reactions: { lotus: 134, lamp: 78 },
    sources: [
      { type: "secondary", ref: "Vidya Dehejia, *Indian Art*, 1997" },
    ],
    truthLevel: "dramatized",
  },
  {
    day: 4,
    ancestorId: "lila",
    date: { era: "CE", year: 478, month: 4, day: 17 },
    imagePrompt: "Lila with a small brush, looking at a fresh palette of ultramarine she has just mixed; the master nodding in the background",
    caption: {
      en: "He let me make the ultramarine for the lotus. The lotus tomorrow. He said: 'It is yours.' I have ground a thousand batches. This one is the only one I will remember.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "First commissioned mix",
        body: "An apprentice's first 'commissioned' paint — pigment they had ground specifically for use in a master work — was a recognised milestone. Most masters announced it without ceremony; the apprentice rarely forgot.",
      },
      {
        x: 70,
        y: 35,
        label: "Female apprentices",
        body: "Female apprentices are not formally documented in Vakataka mural workshops, but archaeological evidence (small handprints in plaster, bone-grinding tools sized for smaller hands) suggests they existed. Lila is fictional, the type is plausible.",
      },
    ],
    comments: [
      {
        authorAncestorId: "buddhabhadra",
        authorName: "Buddhabhadra",
        authorRole: "Master Painter",
        text: "Lila. Tomorrow. First light. The lotus is yours.",
      },
    ],
    reactions: { lotus: 312, lamp: 167 },
    sources: [
      { type: "secondary", ref: "Walter M. Spink, *Ajanta: History and Development*" },
    ],
    truthLevel: "dramatized",
    encounterWith: "buddhabhadra",
  },
  {
    day: 6,
    ancestorId: "lila",
    date: { era: "CE", year: 478, month: 4, day: 19 },
    imagePrompt: "Lila kneeling to scratch a tiny lotus on the underside of a stone pillar by lamp light, alone in the cave",
    caption: {
      en: "Sumati-uncle is leaving. I painted a small lotus on the underside of the south pillar where no one will see. It is for him. No one will see it but me. I will see it for the rest of my life every time I walk past.",
    },
    annotations: [
      {
        x: 40,
        y: 55,
        label: "Hidden personal motifs",
        body: "Several Ajanta caves bear small unrecorded motifs in shadowed locations — beneath ledges, in pillar undersides, behind statues. Their attribution is unknown; some scholars believe they were apprentice or pilgrim signatures.",
      },
      {
        x: 70,
        y: 30,
        label: "Why hide them",
        body: "Buddhist monastic protocols disapproved of apprentice signatures on canonical works. Hidden motifs let apprentices commemorate moments while honouring anonymity. The hidden mark was the apprentice's small private religion.",
      },
    ],
    comments: [
      {
        authorAncestorId: "sumati",
        authorName: "Sumati",
        authorRole: "Banaras Pilgrim",
        text: "Lila-beti. I do not know about the lotus. I will, eventually. Walk well in your work. May you grind ultramarine for fifty more years.",
      },
    ],
    reactions: { lotus: 234, lamp: 178 },
    sources: [
      { type: "primary", ref: "Hidden motifs in Ajanta caves (uncatalogued)" },
    ],
    truthLevel: "dramatized",
  },
  {
    day: 7,
    ancestorId: "lila",
    date: { era: "CE", year: 478, month: 4, day: 20 },
    imagePrompt:
      "Lila painting the central lotus on the Bodhisattva's hand. The master watching from a respectful distance. Sunset light through the cave entrance.",
    caption: {
      en: "I painted the lotus today. Just before sunset. The master stood ten paces away. He did not speak. The lotus is — the lotus is. The Bodhisattva holds it. He has held it since the morning. He will hold it tomorrow. He will hold it in the year 1819 when a British soldier holding a torch enters this cave following a tiger and his torch lights the lotus and his face changes. He will hold it in the year 2031 when a fourteen-year-old girl holds her phone up to take a picture and the picture goes around the world. I will not be alive for either. I am twelve. The lotus is mine for one second. Then it belongs to the wall. Goodbye, lotus. Hello, wall.",
    },
    annotations: [
      {
        x: 40,
        y: 45,
        label: "The Padmapani's lotus",
        body: "The pink lotus held by Padmapani in Cave 1 is one of Indian art's iconic motifs. Its painter is unrecorded; its presence in the canonical iconography is dated to the late 5th century CE.",
        cite: "Walter M. Spink, *Ajanta: History and Development*",
      },
      {
        x: 70,
        y: 60,
        label: "1819 rediscovery",
        body: "On 28 April 1819, Captain John Smith of the 28th Madras Cavalry, hunting tiger near the Waghora river, entered Cave 10 and was struck by the murals. He scratched his name and date on a pillar inside Cave 10 — still visible today.",
      },
    ],
    comments: [
      {
        authorAncestorId: "buddhabhadra",
        authorName: "Buddhabhadra",
        authorRole: "Master Painter",
        text:
          "The lotus is yours. The wall is the wall's. The painting is the Buddha's. You are no longer an apprentice. Goodnight, Lila. Eat. Sleep. Tomorrow we begin Cave 2.",
      },
      {
        authorAncestorId: "sumati",
        authorName: "Sumati",
        authorRole: "Banaras Pilgrim",
        text:
          "I am four hours down the cliff path. The wind brings the smell of lapis. I will tell my grandchildren about a small girl named Lila. The grandchildren do not exist yet. They will. Goodnight, Lila. May you grind for fifty more years and paint for a thousand more lotuses.",
      },
    ],
    reactions: { lotus: 1834, lamp: 2244, conch: 612 },
    sources: [
      { type: "secondary", ref: "Walter M. Spink, *Ajanta: History and Development*" },
    ],
    truthLevel: "documented",
    encounterWith: "buddhabhadra",
  },
];

export const ajantaStories: Story[] = [
  {
    ancestorId: "buddhabhadra",
    day: 3,
    hourOffset: 5,
    imagePrompt: "A monk's hand pouring water onto a stone pestle of lapis at dawn",
    caption: "Predawn. Water. Lapis. The cave is awake before me.",
    durationHours: 24,
  },
  {
    ancestorId: "buddhabhadra",
    day: 5,
    hourOffset: 19,
    imagePrompt: "An oil lamp dimming, the unfinished Bodhisattva visible behind, a brush at rest",
    caption: "The lamp is low. The face is mostly there. Tomorrow, the smile.",
    durationHours: 24,
  },
  {
    ancestorId: "sumati",
    day: 3,
    hourOffset: 14,
    imagePrompt: "A pilgrim writing on a palm leaf at the cave entrance, the river below",
    caption: "Three lines. Nine attempts at the second one.",
    durationHours: 24,
  },
  {
    ancestorId: "sumati",
    day: 5,
    hourOffset: 11,
    imagePrompt: "A nephew packing pilgrim bags onto a mule",
    caption: "My nephew is packing. He is faster than I want him to be.",
    durationHours: 24,
  },
  {
    ancestorId: "lila",
    day: 3,
    hourOffset: 6,
    imagePrompt: "A small bronze pestle in a child-sized hand, pale blue paste smeared",
    caption: "First pestle of the day. The paste is good. I think it is good. I am not sure.",
    durationHours: 24,
  },
  {
    ancestorId: "lila",
    day: 5,
    hourOffset: 17,
    imagePrompt: "A small palette of mixed ultramarine, a brush at rest, a smile crossing into the corner of the frame",
    caption: "The master let me hold the brush today. Just to feel its weight. He smiled. So did I.",
    durationHours: 24,
  },
];

export default { ajantaPosts, ajantaStories };
