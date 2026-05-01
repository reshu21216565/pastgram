import type { Site } from "../../types";

export const hampi: Site = {
  id: "hampi",
  name: "Hampi",
  state: "Karnataka",
  unescoYear: 1986,
  tier: "hero",
  arcDays: 14,
  oneLineHook: "The city that was once the richest in the world.",
  era: { start: 1336, end: 1565, label: "Vijayanagara Empire" },
  coordinates: { lat: 15.335, lng: 76.46 },
  themeColors: {
    primary: "#8B2E1F", // Vijayanagara red ochre
    accent: "#D4A437", // temple gold
    paper: "#F5E9CF", // aged palm leaf
  },
  intro: [
    {
      index: 1,
      kind: "hero",
      title: "Hampi",
      body: "The city that was once the richest in the world.",
      visualPrompt:
        "Stone chariot at Vitthala Temple at golden hour, soft warm light, weathered granite, distant boulder hills, no people, painterly miniature style with subtle gold leaf accents",
      visualPath:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Stone_Chariot_in_Hampi.jpg/1280px-Stone_Chariot_in_Hampi.jpg",
    },
    {
      index: 2,
      kind: "what",
      title: "What is Hampi?",
      body: "Hampi was the capital of the Vijayanagara Empire — once a city of 500,000 people, twice the size of Paris at the time. Today its ruins sprawl across 4,100 hectares of red boulders and granite hills in Karnataka. Stone temples, palaces, markets, and water tanks survive. UNESCO listed it in 1986.",
      visualPrompt:
        "Wide aerial illustration of Hampi's ruins among Deccan boulder fields, Tungabhadra river curving through, granite temples, scattered palms, vibrant Indian miniature painting style",
      meta: {
        founded: "1336 CE",
        peakPopulation: "500,000",
        area: "4,100 hectares",
        unesco: "Listed 1986",
      },
    },
    {
      index: 3,
      kind: "why",
      title: "Why does it matter?",
      body: "Foreign travellers like the Persian ambassador Abdur Razzaq called it 'the most beautiful city the eye has ever seen'. Diamonds were sold by the bushel in its bazaars. It was the last great Hindu empire to resist the Islamic sultanates from the north. When it fell in 1565, it fell in a single day — and was never rebuilt.",
      visualPrompt:
        "Illustrated bazaar scene with merchants selling rough diamonds in baskets, Persian and Portuguese figures, stone arcade columns, marigold garlands, warm Indian miniature aesthetic",
    },
    {
      index: 4,
      kind: "when",
      title: "When did Hampi live?",
      body: "1336 to 1565 CE — 229 years. Founded by the brothers Harihara and Bukka. Reached its peak under Krishnadevaraya (1509–1529). Fell at the Battle of Talikota on 23 January 1565, destroyed in a single afternoon by an alliance of Deccan sultanates. While Hampi rose, Vikings still raided Europe. While it burned, Shakespeare's grandfather was alive in England.",
      visualPrompt:
        "Horizontal timeline illustration with key Hampi milestones, dynasty markers, and small inset world events, aged-parchment palette",
      meta: {
        founded: "1336 CE",
        goldenAge: "1509–1529 CE",
        fell: "23 January 1565",
        duration: "229 years",
      },
    },
    {
      index: 5,
      kind: "world",
      title: "The world you're about to enter",
      body: "Hampi is a city of contrasts. Stone-carvers work beside diamond merchants. Persian horse-traders share toddy with Brahmin scribes. Devadasis dance in temple courtyards while Portuguese ambassadors take notes. You're about to follow four people who lived here — none of them kings.",
      visualPrompt:
        "Cross-section illustration showing four scenes vertically: stone carver chiselling, scribe writing palm-leaf, trader weighing horses, woman cooking at a temple kitchen — Indian miniature style with gold and ochre",
    },
  ],
};

export default hampi;
