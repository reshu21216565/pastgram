import type { Ancestor } from "../../types";

export const gana: Ancestor = {
  id: "gana",
  siteId: "khajuraho",
  name: "Gana",
  role: "worker",
  roleTitle: "Sculptor's Apprentice",
  age: 24,
  family: "Son of Bhojadeva, master sculptor; mother Sumitra; one younger brother apprenticing as a stone-cutter.",
  origin: "Born in Khajuraho's artisan quarter; family has carved Bundelkhand sandstone for four generations.",
  era: { start: 930, end: 992 },
  personality: ["devout", "observant", "self-effacing", "drawn to the apsara form", "meticulous"],
  bio: "Gana has carved the lower bands of the Lakshmana Temple's outer walls for two years — gods and processions, deer and elephants. His father is the master sculptor on the apsara (celestial dancer) panels. Recently Bhojadeva has begun to let Gana finish small portions of the apsara work, including the wrist and ankle ornaments and the curve of a heel.",
  arcSummary:
    "Fourteen days before the consecration, Gana is given the chance to carve a complete apsara on his own — a two-foot panel high on the eastern wall — and the question is not whether he can do it, but whether he should sign it.",
  portraitPrompt:
    "Indian miniature portrait of a 24-year-old sculptor in plain cotton dhoti, sandstone-dust on his arms, holding a small iron chisel, a quietly searching expression, late afternoon golden light",
};

export const acharyaRamachandra: Ancestor = {
  id: "acharya-ramachandra",
  siteId: "khajuraho",
  name: "Acharya Ramachandra",
  role: "noble",
  roleTitle: "Court Priest & Composer of Consecration Verses",
  age: 47,
  family: "Married to Kaushalya (also a Sanskrit scholar in her own right); two grown children — a son who has joined the Mahanadi school of Tantra at Nalanda, and a daughter married into a Banaras Brahmin family.",
  origin: "Born in Banaras; called to Khajuraho twenty years ago when King Yashovarman commissioned the Lakshmana Temple.",
  era: { start: 907, end: 968 },
  personality: ["learned", "sceptical", "playful in argument", "philosophically integrative", "wary of orthodoxy"],
  bio: "Ramachandra is composing the consecration verses for the Lakshmana Temple. He is also a quiet scholar of *kama-shastra* and has been a behind-the-scenes advisor on the iconographic program of the temple's outer walls — including, controversially, the mithuna couples on the upper bands. His private writings reconcile the philosophical schools of Mimamsa, Yoga, and Tantra in ways the orthodox Banaras pundits dislike.",
  arcSummary:
    "Two weeks before the consecration, Ramachandra has written a verse that the orthodox faction at court is demanding be removed. He has fourteen days to decide whether to fight for it.",
  portraitPrompt:
    "Indian miniature portrait of a 47-year-old Brahmin scholar in white dhoti and sacred thread, holding a palm-leaf manuscript, intelligent and slightly amused eyes, salt-and-pepper beard, an oil lamp throwing warm light",
};

export const devasena: Ancestor = {
  id: "devasena",
  siteId: "khajuraho",
  name: "Devasena",
  role: "trader",
  roleTitle: "Sandalwood & Silk Merchant from Kannauj",
  age: 38,
  family: "Wife Mridula in Kannauj; two daughters (Anuradha, 14; Ratna, 11) and a son (Aniruddha, 8).",
  origin: "Born in Kannauj — the great Pratihara capital. Has traded the Kannauj-Khajuraho-Mahoba route for fifteen years.",
  era: { start: 916, end: 980 },
  personality: ["sociable", "well-read", "loves a good argument", "secretly competitive", "homesick under the surface"],
  bio: "Devasena imports Mysore sandalwood, southern silks, Bengal cotton, and Himalayan musk to Khajuraho. He has been the official supplier of consecration sandalwood to three Chandela temple commissions. He is also a long-distance gossip carrier — every Pratihara, Chandela, and Pala court development passes through his caravan within months.",
  arcSummary:
    "His finest sandalwood — five mahogany chests of it — is being demanded simultaneously by the Lakshmana consecration and by a major rival temple commission in Kannauj. He has fourteen days to decide who gets which chests.",
  portraitPrompt:
    "Indian miniature portrait of a 38-year-old North Indian merchant in saffron-and-blue robes with a small turban, well-fed and well-travelled face, holding a polished sandalwood mala, jovial half-smile",
};

export const bhama: Ancestor = {
  id: "bhama",
  siteId: "khajuraho",
  name: "Bhama",
  role: "commoner",
  roleTitle: "Village Dancer (Pre-Consecration Performer)",
  age: 16,
  family: "Father Hariraj is a farmer who supplies grain to the worksite; mother Ratnamala dances for village weddings; one younger brother (8); one elder sister married into a Mahoba family.",
  origin: "Born in a village two days east of Khajuraho. Has lived within sight of the temple shikharas all her life.",
  era: { start: 938, end: 1009 },
  personality: ["fierce", "private", "devout", "lyrical", "secretly afraid"],
  bio: "Bhama has been chosen by the village elders to perform the lead solo at the temple's consecration — a thirty-minute dance honouring Vishnu in the form of Vaikuntha (Lakshmana). She has practised in the courtyard of her family compound for three years. She has never danced before more than thirty people. Fourteen days from now, she will dance before two thousand.",
  arcSummary:
    "From the village outside the city walls, Bhama prepares for the most important performance of her life — and learns, during these fourteen days, what it means to dance for someone other than yourself.",
  portraitPrompt:
    "Indian miniature portrait of a 16-year-old village dancer in red-and-yellow practice sari with simple jewellery, hair braided with jasmine, hands in a graceful mudra, eyes intense and very young",
};

export const khajurahoAncestors = [gana, acharyaRamachandra, devasena, bhama];

export default khajurahoAncestors;
