import type { Site } from "../../types";

export const tajMahal: Site = {
  id: "taj-mahal",
  name: "Taj Mahal",
  state: "Uttar Pradesh",
  unescoYear: 1983,
  tier: "hero",
  arcDays: 14,
  oneLineHook: "An emperor's grief carved into white stone.",
  era: { start: 1632, end: 1653, label: "Shah Jahan's reign" },
  coordinates: { lat: 27.1751, lng: 78.0421 },
  themeColors: {
    primary: "#2C3E78", // Mughal indigo
    accent: "#D4A437", // Mughal gold
    paper: "#F8F4EA", // ivory marble
  },
  intro: [
    {
      index: 1,
      kind: "hero",
      title: "The Taj Mahal",
      body: "An emperor's grief, carved into white stone for twenty-two years.",
      visualPrompt:
        "The Taj Mahal at first light, mist rising from the Yamuna river behind it, the white marble dome flushing pink in the dawn. Mughal miniature painting style with sumi-ink edging.",
      visualPath:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1280px-Taj_Mahal_%28Edited%29.jpeg",
    },
    {
      index: 2,
      kind: "what",
      title: "What is the Taj Mahal?",
      body: "A white marble mausoleum on the south bank of the Yamuna in Agra. Commissioned by the Mughal emperor Shah Jahan in 1632 for his late wife Mumtaz Mahal, who died giving birth to their fourteenth child. Built by some 20,000 craftsmen over 22 years. UNESCO listed it in 1983, calling it 'the jewel of Muslim art in India.'",
      visualPrompt:
        "Architectural cross-section illustration of the Taj Mahal showing dome, finial, mausoleum, charbagh garden, mosque and jawab. Mughal miniature painting with detailed inlay motifs.",
      meta: {
        commissioned: "1632 CE",
        completed: "1653 CE",
        built: "22 years",
        workers: "~20,000",
        unesco: "Listed 1983",
      },
    },
    {
      index: 3,
      kind: "why",
      title: "Why does it matter?",
      body: "Mumtaz Mahal asked Shah Jahan, on her deathbed, to build her a monument unequalled in the world. He spent the rest of his life trying. The Taj fuses Persian, Indian, and Central Asian architecture into something none had achieved alone. Twenty-eight kinds of precious and semi-precious stones — lapis from Afghanistan, jade from China, sapphires from Sri Lanka — are inlaid by hand into the marble. It is a building, but it is also an essay on grief written by 20,000 strangers.",
      visualPrompt:
        "Detailed close-up of pietra dura (parchin kari) inlay work — coloured stones in marble forming flowers and arabesques. Mughal miniature.",
    },
    {
      index: 4,
      kind: "when",
      title: "When did the Taj rise?",
      body: "1632 to 1653 CE. Begun the year after Mumtaz died in Burhanpur. The mausoleum proper was largely complete by 1648, when Shah Jahan walked into it for the first time. The full complex — gardens, mosque, gateway — finished in 1653. While the Taj rose, Galileo was exiled in Italy, the English Civil War broke out, and the first European stepped onto Manhattan island. While its dome was being closed, Shah Jahan's four sons were quietly preparing the war that would imprison their father in 1658.",
      visualPrompt:
        "Horizontal timeline illustration with Taj Mahal milestones and small inset world events 1631-1658. Aged-paper palette with indigo and gold accents.",
      meta: {
        mumtazDied: "17 June 1631",
        constructionBegan: "1632",
        domeClosed: "~1644",
        firstEntered: "1648",
        complexCompleted: "1653",
      },
    },
    {
      index: 5,
      kind: "world",
      title: "The world you're about to enter",
      body: "It is summer 1644. The dome is going up. Twenty thousand workers live in temporary cities around the worksite. Marble carts arrive daily from Makrana, lapis from Badakhshan, jade from Khotan. The empire's treasury is being emptied stone by stone. The emperor visits in silence and walks alone. You're about to follow four people who lived this — none of them Shah Jahan.",
      visualPrompt:
        "Cross-section illustration: marble inlay apprentice, court attendant, gem trader, water-bearer — four scenes vertically. Mughal miniature with indigo and gold borders.",
    },
  ],
};

export default tajMahal;
