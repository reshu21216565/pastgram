import type { Ancestor } from "../../types";

export const hampaiah: Ancestor = {
  id: "hampaiah",
  siteId: "hampi",
  name: "Hampaiah",
  role: "worker",
  roleTitle: "Stone Carver",
  age: 34,
  family: "Married to Kempi; two children, Basava (10) and Lakka (6).",
  origin: "Born in the artisan quarter of Hampi; family has carved for five generations.",
  era: { start: 1531, end: 1565 },
  personality: ["patient", "perfectionist", "quiet", "proud", "devout"],
  bio: "Hampaiah's grandfather carved the elephant balustrade at Virupaksha Temple. His father carved the kalyana mandapa pillars. He has spent the last three years on a single chariot of stone — the wheels of which the Chief asked, last spring, to actually turn.",
  arcSummary:
    "Tasked with the most ambitious carving of his life — a stone chariot whose wheels rotate — Hampaiah races a deadline that is no longer artistic but military.",
  portraitPrompt:
    "Indian miniature portrait of a 34-year-old stone-carver in Vijayanagara dress, weathered hands, simple cotton dhoti, faint smile, granite dust on his arms, warm ochre background",
};

export const krishnaIyer: Ancestor = {
  id: "krishna-iyer",
  siteId: "hampi",
  name: "Krishna Iyer",
  role: "noble",
  roleTitle: "Royal Scribe",
  age: 28,
  family: "Unmarried. Lives with his mother and an aunt who keeps demanding grandchildren.",
  origin: "Brahmin family from Tirupati; called to court at twenty for his fluency in Sanskrit, Telugu, Kannada, and passable Persian.",
  era: { start: 1537, end: 1565 },
  personality: ["sharp", "ambitious", "secretly poetic", "loyal", "anxious"],
  bio: "Krishna Iyer records the daily decrees of King Sadashiva and the orders of Aliya Rama Raya, the regent who actually rules. He has written the words 'in the king's name' over twelve thousand times. He has yet to be in the same room as the king.",
  arcSummary:
    "From inside the court, he watches Rama Raya antagonise the northern sultans one by one — and slowly understands the empire is sleepwalking towards a single battlefield.",
  portraitPrompt:
    "Indian miniature portrait of a 28-year-old Brahmin scribe in white dhoti and angavastram, palm-leaf manuscript on lap, ink-stained fingers, pensive expression, oil lamp glow",
};

export const yusufBinAhmed: Ancestor = {
  id: "yusuf-bin-ahmed",
  siteId: "hampi",
  name: "Yusuf bin Ahmed",
  role: "trader",
  roleTitle: "Persian Horse Trader",
  age: 41,
  family: "Wife Zarrin and three daughters in Hormuz — has not seen them in nine months.",
  origin: "Born in Hormuz, Persian Gulf. Third trading season in Hampi. Speaks Persian, Arabic, broken Kannada, fluent gestures.",
  era: { start: 1524, end: 1580 },
  personality: ["diplomatic", "observant", "homesick", "shrewd", "dryly funny"],
  bio: "Yusuf brings Arabian warhorses across the Arabian Sea — the empire's military lifeline, since the basalt soil of the Deccan ruins horses bred locally. He sells thirty stallions in a season for the price of a small palace. He misses his daughters more than he admits.",
  arcSummary:
    "An outsider's eye on Vijayanagara's last bright season — slowly noticing the signs that say: leave now, before this market becomes a battlefield.",
  portraitPrompt:
    "Indian miniature portrait of a 41-year-old Persian merchant in green and indigo robes, well-trimmed beard, turban with gold thread, holding a horse's bridle, gentle laugh-lines",
};

export const devi: Ancestor = {
  id: "devi",
  siteId: "hampi",
  name: "Devi",
  role: "commoner",
  roleTitle: "Temple Cook",
  age: 22,
  family: "Widowed two years ago. One daughter, Chinnamma, age 12.",
  origin: "Born in a village three days east of Hampi; came to the city at sixteen with her late husband.",
  era: { start: 1543, end: 1610 },
  personality: ["warm", "observant", "fiercely protective", "stubborn", "spiritual"],
  bio: "Devi cooks prasadam — sanctified food — at Virupaksha Temple. Her hands have memorised the weight of a thousand fistfuls of rice. Her daughter Chinnamma has been pledged to the temple as a devadasi, and Devi has not yet made peace with that.",
  arcSummary:
    "A single act of kindness to a stranger ripples outward across her last weeks in Hampi — and decides who survives the day the city falls.",
  portraitPrompt:
    "Indian miniature portrait of a 22-year-old woman in plain saffron-and-red sari, hair tied with jasmine, brass cooking ladle in hand, kind eyes, kitchen smoke softening the background",
};

export const hampiAncestors = [hampaiah, krishnaIyer, yusufBinAhmed, devi];

export default hampiAncestors;
