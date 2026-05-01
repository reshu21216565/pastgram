import type { Site } from "../../types";

export const ajanta: Site = {
  id: "ajanta-caves",
  name: "Ajanta Caves",
  state: "Maharashtra",
  unescoYear: 1983,
  tier: "standard",
  arcDays: 7,
  oneLineHook: "Buddhist monks painted seven hundred years of light into a cliff.",
  era: { start: -200, end: 480, label: "Satavahana to Vakataka" },
  coordinates: { lat: 20.5519, lng: 75.7033 },
  themeColors: {
    primary: "#3D2817",
    accent: "#C9A66B",
    paper: "#F2E8D5",
  },
  intro: [
    {
      index: 1,
      kind: "hero",
      title: "The Ajanta Caves",
      body: "Buddhist monks painted seven hundred years of light into a cliff.",
      visualPrompt:
        "The Ajanta cliff at sunrise — the horseshoe arc of caves cut into the basalt, the Waghora river curving below, monsoon green on the surrounding hills. Painted in the style of an Ajanta mural with mineral pigments.",
      visualPath:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Ajanta_caves.jpg/1280px-Ajanta_caves.jpg",
    },
    {
      index: 2,
      kind: "what",
      title: "What is Ajanta?",
      body: "A complex of 30 Buddhist rock-cut caves carved into a horseshoe-shaped cliff above the Waghora river in Maharashtra. Built in two phases: the Hinayana period (2nd century BCE – 1st century CE) and the Mahayana period (5th – 6th centuries CE). The walls bear the world's finest surviving early Buddhist murals — Bodhisattvas, Jataka tales, court life, ordinary people. UNESCO listed it in 1983.",
      visualPrompt:
        "Cross-section illustration of an Ajanta vihara cave — pillars, painted ceiling, central stupa, monk cells along the walls. Warm ochre palette with mineral pigments.",
      meta: {
        caves: "30",
        founded: "~200 BCE",
        peak: "5th–6th century CE",
        rediscovered: "1819 CE",
      },
    },
    {
      index: 3,
      kind: "why",
      title: "Why does it matter?",
      body: "Ajanta's murals are the best-preserved record of Indian painting from before the medieval era. They show what people wore, ate, fought, loved, prayed — in colours that have lasted 1,500 years. The technique — mineral pigments on dry plaster — has never been fully replicated. The caves were abandoned in the 7th century and forgotten until 1819, when a British army officer's tiger hunt led him into Cave 10 and changed our understanding of Indian art forever.",
      visualPrompt:
        "Detailed close-up of an Ajanta mural — a Bodhisattva's face, lapis blue, gold leaf, soft umber outlines. The eye half-closed, the smile small.",
    },
    {
      index: 4,
      kind: "when",
      title: "When did Ajanta live?",
      body: "First phase: 2nd century BCE under the Satavahanas — austere prayer halls and cells for the early Hinayana sangha. Second phase: 460–480 CE under the Vakataka dynasty — the great painted Mahayana caves we know today. Abandoned by ~650 CE; covered by jungle for over a thousand years; rediscovered 28 April 1819 by Captain John Smith of the 28th Madras Cavalry while on tiger hunt.",
      visualPrompt:
        "Timeline graphic showing two distinct construction phases separated by centuries of monastic continuity.",
      meta: {
        phase1: "200 BCE – 100 CE",
        phase2: "460 – 480 CE",
        abandoned: "~650 CE",
        rediscovered: "28 April 1819",
      },
    },
    {
      index: 5,
      kind: "world",
      title: "The world you're about to enter",
      body: "It is the year 478 CE. The painters are working on Cave 1 — a small commission funded by a minister of the Vakataka king Harishena. Three people will guide you: the master painter Buddhabhadra (a monk), a quiet pilgrim from a Banaras merchant family, and a teenage colour-mixer who grinds the lapis. Seven days. The painting that becomes one of the world's most famous murals is being finished as you watch.",
      visualPrompt:
        "Vertical cross-section illustration: monk-painter at the wall, pilgrim seated on the cave floor, young colour-mixer grinding pigment in a bronze bowl.",
    },
  ],
};

export default ajanta;
