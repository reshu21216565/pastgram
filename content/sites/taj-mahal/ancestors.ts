import type { Ancestor } from "../../types";

export const bishan: Ancestor = {
  id: "bishan",
  siteId: "taj-mahal",
  name: "Bishan Das",
  role: "worker",
  roleTitle: "Marble Inlay Apprentice",
  age: 24,
  family: "Unmarried; lives with his widowed mother and a younger sister, Saraswati (16), who weaves muslin.",
  origin: "Born in Agra to a family of carpet-weavers. Apprenticed to the parchin kari (stone inlay) workshop at sixteen.",
  era: { start: 1620, end: 1684 },
  personality: ["meticulous", "self-doubting", "quietly devout", "homesick despite living at home"],
  bio: "Bishan grinds and shapes coloured stones for eight hours a day under Ustad Ahmad Lahori's deputy, Mir Abd-ul Karim. His hands smell perpetually of marble dust and sandalwood. He has not been allowed to set a single piece into the master's panels yet — but Lahori has begun, in the last month, to nod at him in the mornings.",
  arcSummary:
    "The dome is closing. Bishan is given a single private commission of his own — a hidden cartouche on the cenotaph screen — and the pressure threatens to undo him.",
  portraitPrompt:
    "Mughal miniature portrait of a 24-year-old Hindu craftsman in plain cotton kurta with stone-dust on his hands, holding a tiny iron pick, soft-eyed and tired",
};

export const mehrunissa: Ancestor = {
  id: "mehrunissa",
  siteId: "taj-mahal",
  name: "Mehrunissa Begum",
  role: "noble",
  roleTitle: "Court Attendant to Princess Jahanara",
  age: 31,
  family: "Daughter of a Kashmiri minor noble family fallen on hard times; one elder brother (a soldier in the Deccan), no children.",
  origin: "Born in Srinagar; brought to the imperial harem at fourteen as a learned attendant. Reads Persian, writes Urdu, speaks Kashmiri and broken Sanskrit.",
  era: { start: 1613, end: 1672 },
  personality: ["observant", "discreet", "wry", "quietly devout", "fiercely loyal to Jahanara"],
  bio: "Mehrunissa attends Princess Jahanara — Shah Jahan's eldest daughter, who has effectively run the imperial household since Mumtaz's death. Mehrunissa sees the emperor in his unguarded hours: when he visits the worksite alone at dawn, when he weeps quietly into his hand at small things, when he asks for a glass of water and forgets to drink it.",
  arcSummary:
    "From inside the women's quarters, she watches an empire bend itself toward a single building — and quietly notes the small sounds of an imperial family beginning to break.",
  portraitPrompt:
    "Mughal miniature portrait of a 31-year-old Kashmiri noblewoman in fine pale-green Mughal robes with silver embroidery, light gauze veil pushed back, intelligent eyes, holding a small Persian book",
};

export const karimBeg: Ancestor = {
  id: "karim-beg",
  siteId: "taj-mahal",
  name: "Karim Beg",
  role: "trader",
  roleTitle: "Lapis & Turquoise Merchant",
  age: 47,
  family: "Wife Gulbadan in Bukhara; two adult sons (Hassan, Tariq) who run a Samarkand workshop; one daughter, Nargis, married into a Lahore family.",
  origin: "Born in Bukhara, Central Asia. Has traded the Badakhshan-Lahore-Agra route for twenty-five years. Speaks Persian, Chagatai Turkish, and Hindavi.",
  era: { start: 1597, end: 1660 },
  personality: ["weary", "shrewd", "deeply read", "loyal to old friends", "drinks too much tea"],
  bio: "Karim Beg supplies the Taj's lapis lazuli — a deep blue mined only in the Badakhshan mountains of Afghanistan — and Persian turquoise. His caravans have been arriving in Agra for twelve years. He has stayed in the same Yamuna-bank serai every winter, and the innkeeper now keeps a copper cup specifically for him.",
  arcSummary:
    "His twenty-fifth caravan brings the last lapis the dome will need — and quiet news of unrest along the Khyber that may end the route forever.",
  portraitPrompt:
    "Mughal miniature portrait of a 47-year-old Bukharan merchant in long indigo coat with fur collar, white-streaked beard, wise tired eyes, holding a small leather pouch of blue stones",
};

export const razia: Ancestor = {
  id: "razia",
  siteId: "taj-mahal",
  name: "Razia",
  role: "commoner",
  roleTitle: "Water-Bearer (Saqqi)",
  age: 28,
  family: "Widowed three years ago when her husband fell from a scaffold. One son, Ibrahim (9), apprentice to a stone-cutter at the worksite.",
  origin: "Born in a village two days east of Agra. Came to the city with her husband at eighteen.",
  era: { start: 1616, end: 1681 },
  personality: ["practical", "physically strong", "soft-tongued", "watchful of her son", "irreverent"],
  bio: "Razia carries water in a leather mashk — twelve hours a day, six trips an hour — to the workers on the upper scaffolds of the dome. She knows every man's name. She knows whose throat is dry from grief and whose is dry from fever. She has been pouring water at the Taj for nine years.",
  arcSummary:
    "From the bottom of the scaffolding, looking up at a building everyone calls eternal, Razia counts the men who do not come down at sunset — and counts her son's fingers each evening to make sure he still has all ten.",
  portraitPrompt:
    "Mughal miniature portrait of a 28-year-old water-bearer in plain working-class indigo kurta, leather water-bag (mashk) over her shoulder, weathered hands, watchful eyes, slight smile of someone who has decided not to be angry",
};

export const tajMahalAncestors = [bishan, mehrunissa, karimBeg, razia];

export default tajMahalAncestors;
