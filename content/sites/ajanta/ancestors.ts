import type { Ancestor } from "../../types";

export const buddhabhadra: Ancestor = {
  id: "buddhabhadra",
  siteId: "ajanta-caves",
  name: "Buddhabhadra",
  role: "worker",
  roleTitle: "Master Painter & Monk",
  age: 52,
  family: "Took monastic vows at twenty; family in Pratishthana long since let go.",
  origin: "Born near Pratishthana (modern Paithan), entered the Ajanta sangha at twenty.",
  era: { start: 426, end: 502 },
  personality: ["patient", "quietly virtuosic", "monk-disciplined", "tender"],
  bio: "Buddhabhadra leads the painting of Cave 1's left wall. Thirty-two years of mineral pigments, dry-plaster brushwork, and the slow ritual of mixing colours by lamplight. He has trained eleven apprentices; only three are still painting.",
  arcSummary:
    "Seven days to finish the central Bodhisattva's face — the face that, in 1483 years, will be the most photographed face from ancient India.",
  portraitPrompt:
    "Mural-style portrait of a 52-year-old monk-painter in saffron robe, paint-stained hands, gentle eyes, brush behind the ear",
};

export const sumati: Ancestor = {
  id: "sumati",
  siteId: "ajanta-caves",
  name: "Sumati",
  role: "trader",
  roleTitle: "Banaras Pilgrim & Merchant",
  age: 36,
  family: "Wife and three children in Banaras.",
  origin: "Born to a Vaishya merchant family in Banaras (Varanasi); third pilgrimage to Ajanta.",
  era: { start: 442, end: 506 },
  personality: ["devout", "observant", "sceptical", "well-read"],
  bio: "Sumati travels south every monsoon — partly trade, partly pilgrimage. He commissions a small donor inscription in Cave 1 each year; he sits, reads, and watches the painters work. He has been the painters' quiet patron-witness for eight seasons.",
  arcSummary:
    "His final pilgrimage. He has decided not to come back. Seven days to commission one last small thing — and to decide what it should be.",
  portraitPrompt:
    "Mural-style portrait of a 36-year-old Banaras merchant in fine cotton, palm-leaf book in hand, watchful eyes",
};

export const lila: Ancestor = {
  id: "lila",
  siteId: "ajanta-caves",
  name: "Lila",
  role: "commoner",
  roleTitle: "Apprentice Colour-Mixer",
  age: 14,
  family: "Daughter of a local farmer; younger of two children; mother dyes cloth.",
  origin: "Born in a village four hours' walk from the cliff. Apprenticed at the painters' workshop at twelve.",
  era: { start: 464, end: 535 },
  personality: ["sharp", "quick-handed", "fearless", "secretly ambitious"],
  bio: "Lila grinds the lapis lazuli, the green earth, the cinnabar. She has watched Buddhabhadra paint for two years. She is the only girl in the workshop; nobody talks about it; everybody knows.",
  arcSummary:
    "She has perfected the ultramarine. The master is going to let her mix the Bodhisattva's blue. Seven days. She is fourteen.",
  portraitPrompt:
    "Mural-style portrait of a 14-year-old girl in plain brown cotton, blue lapis dust on her fingertips, grinning crooked",
};

export const ajantaAncestors = [buddhabhadra, sumati, lila];

export default ajantaAncestors;
