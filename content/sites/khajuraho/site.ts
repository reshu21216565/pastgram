import type { Site } from "../../types";

export const khajuraho: Site = {
  id: "khajuraho",
  name: "Khajuraho",
  state: "Madhya Pradesh",
  unescoYear: 1986,
  tier: "hero",
  arcDays: 14,
  oneLineHook: "A thousand-year-old conversation in stone about everything humans do.",
  era: { start: 950, end: 1050, label: "Chandela Empire" },
  coordinates: { lat: 24.852, lng: 79.922 },
  themeColors: {
    primary: "#7B3F1A", // Bundelkhand sandstone
    accent: "#D4A437", // temple gold
    paper: "#F4E5C8", // sandalwood
  },
  intro: [
    {
      index: 1,
      kind: "hero",
      title: "Khajuraho",
      body: "A thousand-year-old conversation in stone about everything humans do.",
      visualPrompt:
        "The Lakshmana Temple at sunrise — sandstone shikhara catching golden light, surrounded by the Bundelkhand plateau, banyan trees in the foreground, no people. Indian miniature painting style with sandstone-and-gold palette.",
      visualPath:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Lakshmana_Temple_05.jpg/1280px-Lakshmana_Temple_05.jpg",
    },
    {
      index: 2,
      kind: "what",
      title: "What is Khajuraho?",
      body: "A group of sandstone Hindu and Jain temples in central India, built between 950 and 1050 CE by the Chandela kings of Bundelkhand. Originally 85 temples; 25 survive. Famous for thousands of intricate carvings depicting gods, dancers, animals, daily life — and the celebrated 'mithuna' (couple) sculptures that once shocked Victorian explorers and have fascinated the world ever since. UNESCO listed in 1986.",
      visualPrompt:
        "Wide aerial illustration of the Khajuraho temple cluster — multiple shikhara towers rising from the Bundelkhand plain — surrounded by mango groves, a step-tank, the Khudar river. Indian miniature painting.",
      meta: {
        founded: "950 CE",
        peak: "954–1050 CE",
        templesOriginal: "85",
        templesStanding: "25",
        unesco: "Listed 1986",
      },
    },
    {
      index: 3,
      kind: "why",
      title: "Why does it matter?",
      body: "Khajuraho is the most complete surviving record of medieval Indian life carved into stone. Every wall is a thousand-year-old encyclopedia: gods and demons, but also farmers and merchants, dancers and warriors, lovers and ascetics, elephants and parrots, weddings and battles. The 'mithuna' sculptures were never primarily about shock — they were about the philosophy of integration: that the spiritual and the sensual, the inner and the outer, were two faces of one truth. The Chandelas believed it. They built it. They left it for us.",
      visualPrompt:
        "Detailed close-up of a Khajuraho temple wall — multiple bands of carving showing gods, dancers, elephants, lovers, musicians — sandstone, late afternoon golden light. Indian miniature with rich detail.",
    },
    {
      index: 4,
      kind: "when",
      title: "When did Khajuraho rise?",
      body: "Founded by Chandravarman, the founder of the Chandela dynasty, around 950 CE. Reached its glory under Yashovarman (r. ~925–950 CE), who built the Lakshmana Temple, and Vidyadhara (r. 1003–1035 CE), who built the Kandariya Mahadeva. Construction continued until the 1050s. The Chandelas declined under pressure from Delhi sultanate raids; the site was abandoned and forgotten for nearly 600 years. Rediscovered in 1838 by a young British army surveyor, T.S. Burt, who pushed his way through dense jungle and stopped at the first Apsara. World context: while Khajuraho rose, William the Conqueror was a child; the Vikings still ruled Greenland; the Song dynasty perfected printing in China.",
      visualPrompt:
        "Horizontal timeline illustration with Chandela milestones, the Lakshmana Temple's completion, the Kandariya Mahadeva, and small inset world events. Sandstone-and-gold palette.",
      meta: {
        founded: "950 CE",
        lakshmanaTemple: "954 CE",
        kandariya: "~1025 CE",
        rediscovered: "1838 CE",
      },
    },
    {
      index: 5,
      kind: "world",
      title: "The world you're about to enter",
      body: "It is autumn 954 CE. The Lakshmana Temple is being completed under King Yashovarman. The Bundelkhand sandstone is warm gold in the afternoon sun. Sculptors from across central India are finishing the upper bands of the temple. A consecration is fourteen days away. Pilgrims have begun to arrive. A Brahmin priest is composing the verses. A merchant from Kannauj has brought sandalwood. A young village dancer has been chosen to perform. You are about to follow four people who lived this — none of them kings.",
      visualPrompt:
        "Cross-section illustration showing four scenes vertically: a sculptor carving an apsara panel, a Brahmin scholar reading a manuscript, a merchant weighing sandalwood, a young woman practising a dance pose — sandstone-warm palette with gold borders.",
    },
  ],
};

export default khajuraho;
