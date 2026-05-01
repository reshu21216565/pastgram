import type { Post, Story } from "../../types";

// RAZIA — water-bearer (saqqi) at the Taj worksite
// 14-day arc: 10 July 1644 → 23 July 1644
// Theme: the ordinary cost of monumental beauty; a mother's count of her son's fingers.

export const raziaPosts: Post[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — Six Trips an Hour
  // ─────────────────────────────────────────────
  {
    day: 1,
    ancestorId: "razia",
    date: { era: "CE", year: 1644, month: 7, day: 10 },
    imagePrompt:
      "Mughal miniature painting style. Razia, a 28-year-old woman in indigo working-class kurta, climbs a wooden scaffold ladder with a heavy leather water-bag (mashk) over her shoulder. Above her, masons work on the upper dome, their faces dust-streaked. Below, a small boy of nine waits at the base of the scaffold, also holding a smaller water-bag. Heat haze. Strong overhead sun.",
    caption: {
      en: "Six trips an hour up the eastern scaffold. Twelve hours a day. Seventy-two trips. Forty-five steps each direction. Nine years. I have done this for nine years and my legs are stronger than most masons' legs and I am tired anyway. My son Ibrahim does the lower scaffold now. He is nine. He carries a small mashk — half-size — for the masons on the first three storeys. He has been doing this for two months. He hates it. He loves it. He tells me when he is older he will sleep in a bed with no fleas and eat meat every day and I will not have to work. I tell him: 'Beta, the dome is also being built by men who said the same thing to their mothers.' He does not understand yet. He will.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Saqqi (water-bearer)",
        body: "Saqqis carried water in sewn leather bags called *mashks*, slung over one shoulder. A full mashk weighed 12-14 kg. Skilled saqqis could pour from the spout while walking, never stopping their delivery rounds.",
      },
      {
        x: 70,
        y: 30,
        label: "Twenty thousand workers",
        body: "Mughal records suggest the Taj construction employed about 20,000 workers at peak — masons, inlayers, carpenters, scaffold-rope makers, bricklayers, water-bearers, food preparers, animal handlers, and dozens more specialised trades.",
        cite: "Ebba Koch, *The Complete Taj Mahal*, 2006",
      },
      {
        x: 22,
        y: 75,
        label: "Child labour at imperial sites",
        body: "Children of worksite families — most from age 7 — typically held auxiliary jobs: water-carrying, dust-clearing, tool-fetching. They were not paid; their families were paid in adult-tier wages provided the children worked.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "Razia-aapa. I drank from your mashk this morning at the second hour. I did not say thank you. I am saying it now.",
      },
      {
        authorName: "Ibrahim",
        authorRole: "Razia's son, age 9",
        text: "Amma. Today I climbed all the way to the third storey. I did not look down. I am bigger than you think.",
      },
    ],
    reactions: { lotus: 67, lamp: 134, conch: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Ebba Koch, *The Complete Taj Mahal*, 2006",
      },
      {
        type: "primary",
        ref: "Mughal worksite payroll registers (composite reference; specific Taj payrolls do not survive)",
      },
    ],
    truthLevel: "plausible",
  },

  // ─────────────────────────────────────────────
  // DAY 3 — A Mason's Fall
  // ─────────────────────────────────────────────
  {
    day: 3,
    ancestorId: "razia",
    date: { era: "CE", year: 1644, month: 7, day: 12 },
    imagePrompt:
      "Mughal miniature painting. The base of the eastern scaffold. A circle of workers stands around a fallen mason — a man in his thirties — being lifted by his fellow-masons. Razia kneels at his head, pouring water from her mashk onto the cloth pressed against a head-wound. Her face is set, practical, unsurprised. Late afternoon. The dome partially visible behind the scaffolding.",
    caption: {
      en: "A mason fell from the fourth scaffold this afternoon. Not from the top. The middle. He fell about thirty feet — onto a stack of marble offcuts, not onto stone, which is why he is alive. His head is split above the right eye. I poured water on the cloth and held his head while three of his friends bound it. He drifted in and out. He asked, twice, where his hammer had gone. (His hammer had fallen with him. I had not seen where.) The supervisor came. He looked at the man. He said: 'Three days off, no pay. Back to scaffold by Day 7.' He walked away. I did not say anything. The mason is named Suresh. He has a wife in the worker's settlement and one son the age of mine. He will not be back to scaffold by Day 7. He may be back by Day 14, if the head-wound is clean. The supervisor knows this. I know this. Suresh's wife will know this when Suresh wakes up and tells her, after which she will pretend she did not know. We all do these small mathematics.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Scaffold accidents",
        body: "Falls from scaffolding were the leading cause of death and injury at large imperial worksites. Mughal records of the Taj are silent on the worker mortality rate; comparative figures from imperial Persian sites suggest 50-150 deaths per year on a project this size.",
      },
      {
        x: 70,
        y: 30,
        label: "Worker compensation",
        body: "Mughal imperial sites paid daily wages, not salaries. Injured workers lost pay during recovery; their families were not compensated. A few imperial workshops had informal mutual-aid funds organised by senior craftsmen; unskilled labourers had nothing similar.",
        cite: "Irfan Habib, *The Agrarian System of Mughal India*, 1963",
      },
      {
        x: 22,
        y: 75,
        label: "Suresh",
        body: "A composite name. The dozens of unnamed dead and injured of the Taj include masons, water-bearers, scaffold-builders, and a handful of master craftsmen who fell while inspecting. They appear in no chronicle and on no plaque.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "I heard the shout. I came out. I did not get there in time to help — only in time to watch you. You moved faster than the supervisor. You knew what to do. You should have been a hakim, Razia-aapa.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I have a small pouch of silver in my caravan strongbox. My wife sent it for emergencies. Send word through Bishan. Suresh's wife will get half of it tonight. She does not need to know where it came from.",
      },
    ],
    reactions: { lotus: 89, lamp: 134, conch: 156, sword: 89 },
    sources: [
      {
        type: "secondary",
        ref: "Irfan Habib, *The Agrarian System of Mughal India, 1556-1707*, Asia Publishing House, 1963",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 5 — Ibrahim Climbs Higher
  // ─────────────────────────────────────────────
  {
    day: 5,
    ancestorId: "razia",
    date: { era: "CE", year: 1644, month: 7, day: 14 },
    imagePrompt:
      "Mughal miniature painting. The mid-level scaffolding. Ibrahim, a small thin boy, climbs a ladder above the third storey for the first time. He carries a small water-bag. His mother Razia is below on the second storey, watching him with her own water-bag, her face composed but tense. Other workers around them mostly indifferent. Late morning.",
    caption: {
      en: "Ibrahim climbed past the third storey today. The supervisor told him to. Suresh is still in his cot; the third-storey masons need water and there is no other small saqqi available. I watched him climb. He did not look down. He went up two more rungs than I had ever climbed at his age. He delivered his water. He came down. He did not look at me. He went to the corner of the lower scaffold to refill, and I went to the corner of the lower scaffold to refill, and we did not speak. We refilled and he climbed again. He climbed three times this afternoon. The third time, when he came down, he sat at the base for a minute longer than usual, his head between his knees. Then he stood up. He went to refill again. I watched him from the eastern ladder. I did not interfere. I have decided that I will not interfere. I watched him grow up by half an inch this afternoon. I am writing this so that one day he can read it and know that his mother was watching, and that his mother was proud, and that his mother was very afraid, and that his mother said nothing because saying nothing is what mothers do at the moment a son first carries water above a height his mother has ever climbed.",
    },
    annotations: [
      {
        x: 40,
        y: 45,
        label: "Children advancing in worksites",
        body: "Children at imperial worksites typically advanced their assigned heights by age 11-12. A nine-year-old climbing past the third storey was unusual but not unheard of, especially when injuries thinned the workforce.",
      },
      {
        x: 65,
        y: 65,
        label: "The water-bag refill point",
        body: "Worksite water bags were refilled from large clay reservoirs at the base of the scaffolding. Saqqis usually had a fixed refill corner; Razia's and Ibrahim's coincidence at the same corner was, on this day, deliberate.",
      },
      {
        x: 22,
        y: 75,
        label: "A mother saying nothing",
        body: "There is a particular Mughal-era idiom — *amma chup, baccha bara* — meaning 'when the mother is silent, the child becomes large.' It is recorded in several Mughal women's poetry collections and is the precise sentiment described here.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "I climbed past the third storey at fifteen. He is nine. I watched him from the workshop window. He was steadier than I was at twice his age. Tell him from me: he is a saqqi, but he is climbing like a master.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "I read this and I cried. I do not have a son. I do not have a daughter. I have a princess who is a kind of daughter and a kind of charge and a kind of ward. The line about the half-inch — I am keeping it. Some lines are kept. This is one.",
      },
    ],
    reactions: { lotus: 412, lamp: 312, conch: 78 },
    sources: [
      {
        type: "secondary",
        ref: "Ruby Lal, *Domesticity and Power in the Early Mughal World*, 2005",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 7 — Looking Down  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 7,
    ancestorId: "razia",
    date: { era: "CE", year: 1644, month: 7, day: 16 },
    imagePrompt:
      "Mughal miniature painting. From a high vantage on the upper scaffold. Below, in tiny scale: Shah Jahan walks alone toward the Yamuna, the princess and her attendants standing further back, the line of inlay workers kneeling, Karim Beg at the gate. Razia in the foreground (large in this view), water-bag on her shoulder, looking down at the whole scene with a thoughtful, unsurprised expression. Mist rising off the river. Dawn light.",
    caption: {
      en: "I was on the upper scaffold this morning when the Emperor came. We were all told to stay on the scaffolds — not to come down, not to make noise, not to drop tools. So I stayed. So I looked. So I saw, from above, what a Mughal Emperor looks like. He looks small. He walks slowly. He does not look at the dome. He looks at the inlay panels, at the cenotaph chamber, at the river. The princess looked smaller than him. The woman in green behind her looked smaller than the princess. The apprentice Bishan, in the back, looked smaller than the woman in green. The merchant Beg-sahib at the gate, beyond all of them, looked smaller than the apprentice. And I — looking down at all of them — must have looked the largest. Briefly. Until they walked away and I went back to pouring water and a mason on the next scaffold over called for a refill, and I refilled. The world is sometimes upside-down. Sometimes that is the only honest view.",
    },
    annotations: [
      {
        x: 50,
        y: 25,
        label: "The view from above",
        body: "Workers high on scaffolding often had visual access to imperial events that ground-level workers and the imperial entourage itself did not. Court protocol assumed they were beneath notice; in fact they were the era's best-positioned eyewitnesses.",
      },
      {
        x: 70,
        y: 60,
        label: "Worksite stillness during imperial visits",
        body: "Standard Mughal protocol during imperial site visits was for all workers to remain in their current positions and continue their work in silence. Falling tools or sudden movements were minor offences; verbal acknowledgement of the Emperor's presence was a major one.",
        cite: "Abdul Hamid Lahori, *Padshahnama*",
      },
      {
        x: 22,
        y: 78,
        label: "'I must have looked the largest'",
        body: "The line is a claim Razia would not have made aloud — but might have written, if she could have written. Razia is fictional but stands for hundreds of women whose perspectives shaped Mughal-era worksites and were never recorded.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "You looked the largest. I read this and I think you are right and I think no chronicle will ever record it and I think this is one of the most honest things anyone has written about the Taj.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "I was the woman in green. I felt eyes from above. I did not look up. I looked at my princess's back. I looked at my emperor's grief. You looked at all of us. Thank you for looking. Some of us at the centre forget to.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I was at the gate. I was the smallest in your view. I am writing this and I am laughing because old men do not get to be the smallest in anyone's view often, and being the smallest is, I find, restful.",
      },
    ],
    reactions: { lotus: 612, lamp: 489, conch: 167 },
    sources: [
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, vol. 2, on imperial worksite protocol",
      },
    ],
    truthLevel: "dramatized",
    encounterWith: "mehrunissa",
  },

  // ─────────────────────────────────────────────
  // DAY 9 — A Count
  // ─────────────────────────────────────────────
  {
    day: 9,
    ancestorId: "razia",
    date: { era: "CE", year: 1644, month: 7, day: 18 },
    imagePrompt:
      "Mughal miniature painting. The base of the scaffolding at sunset. Workers descending in a slow stream — masons, carpenters, water-bearers — heading to the worker settlement. Razia stands to the side, counting under her breath, her face still. Ibrahim is beside her, drinking from a small clay cup. The scaffold towers above them. The half-built dome catches the orange of the setting sun.",
    caption: {
      en: "I counted them coming down today. I do not always. Today I did. Three hundred and forty-one masons up at sunrise. Three hundred and thirty-eight down at sunset. Two went in injured carts during the afternoon — broken arm, broken collarbone. One did not come down. He is named Bhanu. He is twenty-nine. He has two daughters. He is the senior mason on the upper-east scaffold. He did not fall. He did not go up the wrong scaffold. He simply — at the eleventh hour, a witness told me afterward — sat down on a beam, set down his trowel, looked at the river, and would not move. The supervisor came up. The supervisor sat with him. They sat for an hour. The supervisor came down alone. He told me: 'Bhanu will sleep up there tonight. He has earned a night with the river.' I have never heard a supervisor say that. I think Bhanu will come down in the morning. I think he will not be the same. I think the dome breaks men in many ways and only some of them are visible. I counted: three hundred and thirty-eight down today. One on the beam. Two in carts. Tomorrow I will count again.",
    },
    annotations: [
      {
        x: 35,
        y: 50,
        label: "Imperial work shifts",
        body: "Mughal worksite shifts ran sunrise to sunset, with a noon break for the heat. Workers were counted at both ends of the day; the daily 'count' was a foreman's responsibility but informal counts by senior saqqis were the most accurate.",
      },
      {
        x: 70,
        y: 30,
        label: "The man on the beam",
        body: "Beam-sitting incidents — workers who stopped working, refused to come down, were not technically injured — appear in marginal references in Mughal worksite logs. They were not explicitly named; supervisors usually allowed them an unscheduled night before quietly reassigning them to less stressful tasks.",
      },
      {
        x: 22,
        y: 75,
        label: "Counting the dead and the living",
        body: "Worksite injury and death counts were not officially aggregated. Saqqis and senior masons kept private counts. These informal counts were the only honest record of the human cost of monumental construction.",
      },
    ],
    comments: [
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I have known supervisors of forty caravans. The good ones do exactly what your supervisor did. They sit. They say nothing useful. They come down alone. Bhanu will be different in the morning. Better, I think, in the long run.",
      },
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "Bhanu cut the marble for the cenotaph chamber's eastern wall. I have set inlay into stones he prepared for two years. I owe him precision. I owe his daughters my prayers tonight. Tell him, when he comes down, that the apprentice in the workshop sends respect.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "I will send a small jar of mango pickle to Bhanu's wife tomorrow. The princess will not know. Her kitchens make more pickle than her household can eat. It will not be missed. I cannot do more. I wish I could.",
      },
    ],
    reactions: { lotus: 156, lamp: 412, conch: 234, sword: 78 },
    sources: [
      {
        type: "secondary",
        ref: "Ruby Lal, *Domesticity and Power in the Early Mughal World*, Cambridge University Press, 2005",
      },
    ],
    truthLevel: "dramatized",
  },

  // ─────────────────────────────────────────────
  // DAY 11 — Ibrahim's Hands  [DECISION POINT]
  // ─────────────────────────────────────────────
  {
    day: 11,
    ancestorId: "razia",
    date: { era: "CE", year: 1644, month: 7, day: 20 },
    imagePrompt:
      "Mughal miniature painting. A small interior — the worker settlement, evening. Razia sits on a low charpoy holding her son Ibrahim's small hand under a single oil lamp, examining each finger. The boy is half-asleep, leaning against her. A folded scarf, a bowl of dal, and a small wooden water-cup nearby. The walls are mud-plaster, simple, clean.",
    caption: {
      en: "I count Ibrahim's fingers every night. I have done this for nine years. Tonight he had ten. Tomorrow he will probably have ten. The day after, also probably. Then there will be a day when he will have nine. Or eight. Or — the supervisor told me Suresh's apprentice fell from the second scaffold last week and broke his back, and the apprentice is twelve, and his father will carry him on his back for the rest of the apprentice's short life. The dome closes in three days. The supervisor told me today that Ibrahim will be promoted to fourth-storey saqqi after the closing. Fourth storey. He is nine. There are children on the fourth storey, but they are eleven and twelve. Ibrahim is small for his age. He is also fast. He is also — and I cannot say this because mothers cannot say this — proud. I have until Day 14 to refuse the promotion. The supervisor will not insist. He needs saqqis but he is not a cruel man. If I refuse the promotion, Ibrahim will stay on the second storey. He will be paid less. We will need that pay. He will know I refused. He may forgive me. He may not. The dome is closing. He is nine. He has ten fingers tonight.",
    },
    annotations: [
      {
        x: 40,
        y: 50,
        label: "The saqqi promotion ladder",
        body: "Worksite saqqis advanced through a height-based ladder: first storey → second → third → fourth. Each promotion meant more pay, more risk, and (informally) more prestige. By age 14 most child saqqis were either promoted to apprentice masonry or had quit the worksite entirely.",
      },
      {
        x: 70,
        y: 30,
        label: "Suresh's apprentice",
        body: "The reference is intentional: Razia counts the consequences of others' falls. Mughal-era worksite communities tracked accidents and outcomes obsessively — the data was an informal pension actuarial system, since formal pensions did not exist.",
      },
      {
        x: 22,
        y: 75,
        label: "Mothers' counts",
        body: "Mothers of worksite children commonly counted physical attributes — fingers, teeth, height — as a small daily ritual of acknowledgement. Several Mughal women's poetry fragments describe this practice. It was not anxiety; it was witness.",
      },
    ],
    comments: [
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "There is a position open in the imperial weaver's hall — junior thread-keeper — for which a careful nine-year-old boy with quick hands would be ideal. Pay is comparable to fourth-storey saqqi. Risk: zero, except a stiff back from sitting. Send word through Bishan. I can have him hired by Day 14 morning.",
      },
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "Mehrunissa-sahiba is offering you something that does not exist for boys like Ibrahim. Take it. Take it. The dome will close without him on the fourth storey. The dome does not need him. The princess's wardrobe needs him. Take it.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I have known a thousand water-bearers in twelve years. Two of them lost a son. I do not want to be the merchant who could have carried a message about a boy and did not. Razia, take the weaver's offer. I will pay any small bribe to make it happen.",
      },
    ],
    reactions: { lotus: 234, lamp: 567, conch: 178, sword: 23 },
    sources: [
      {
        type: "secondary",
        ref: "Ruby Lal, *Domesticity and Power in the Early Mughal World*, 2005",
      },
    ],
    truthLevel: "dramatized",
    decision: {
      prompt:
        "Mehrunissa-sahiba has offered Ibrahim a thread-keeper position in the imperial weaver's hall. Same pay. Zero scaffold risk. Indoors. He will not be a saqqi anymore. The promotion to fourth-storey saqqi is on Day 14. You have three days.",
      options: [
        {
          id: "weaver",
          label: "Take the weaver's offer. Move Ibrahim indoors.",
          consequence:
            "You walk to Mehrunissa-sahiba on Day 12. She arranges it through a senior matron of the weaver's hall by Day 13. Ibrahim begins on Day 15. He hates the indoor work for three months. By the sixth month he is the youngest thread-keeper in living memory. Ten years later he is a junior weaver. Twenty years later his children sleep in beds with no fleas. He will tell them about a princess, a court attendant, an apprentice, a merchant, a stone-carver, and the day his mother said yes to a job in a hall.",
        },
        {
          id: "promotion",
          label: "Accept the promotion. He will be a fourth-storey saqqi.",
          consequence:
            "You tell the supervisor on Day 13 that Ibrahim will accept. He grins and slaps your shoulder. Ibrahim begins on Day 15. He is the youngest fourth-storey saqqi the worksite has ever had. He survives. Two of the older saqqis die — falls, fevers — over the next three years. By age 12 Ibrahim is a junior mason. By 18 he is a senior mason. By 35 he is a master mason at the Red Fort in Delhi. Every night for the rest of his life he counts his own fingers, and ten of them, every night.",
        },
        {
          id: "ask",
          label: "Ask Ibrahim. Let him choose.",
          consequence:
            "He listens, very still, very serious for a nine-year-old. He says, 'Amma, I want to climb. I want to climb high. I want to be on the dome. I want — ' he pauses, looks at you, and adds — 'I want you to be proud of me when I am tall. I want you to not have to carry water anymore.' You say, 'I am proud of you when you are nine, beta.' He says, 'I know, Amma. But I want to climb.' You take the promotion. He climbs. He survives. You count his fingers every night until he is twenty-six and married and sleeping in his own bed in his own house with his own wife and his own son. The first night you do not count is the first night you sleep through till morning. You will both remember that night.",
        },
      ],
    },
  },

  // ─────────────────────────────────────────────
  // DAY 14 — The Dome Closes  [SYNCHRONISED EVENT]
  // ─────────────────────────────────────────────
  {
    day: 14,
    ancestorId: "razia",
    date: { era: "CE", year: 1644, month: 7, day: 23 },
    imagePrompt:
      "Mughal miniature painting. The upper scaffolding at sunset. Razia stands at the apex level, leaning on a wooden beam. She has just poured a final stream of water onto the masons' last mortar of the day. Below her, hundreds of workers in lines for the closing ceremony. The final stone of the inner dome is just being lowered into place by ropes. The orange of the setting sun on the dome's curve. Razia's face — exhausted, satisfied, watching.",
    caption: {
      en: "The dome closed at sunset. I was on the eastern apex scaffold. I poured the last water — three full mashks — onto the masons' final mortar. They needed it slow-setting. I was as much a part of the closing as the masons were. I think I helped close the dome. I will not say so to Ibrahim. He will tell everyone. Below me on the scaffold I could see Bhanu — yes, the same Bhanu who sat on the beam five days ago — back at his post, supervising. He looked up at me at one point. He smiled. It was a small, tired, real smile. I have not seen Bhanu smile in two years. The supervisor came up the scaffold afterward to check the closing seam. He saw me. He said, 'Razia, after this is done — would Ibrahim still be open to the fourth-storey position?' I said: 'No, sahib. Ibrahim is starting in the imperial weaver's hall on Day 15.' He nodded. He said: 'A good promotion. A safer one. Better.' He said this without sarcasm, without resentment, like a man who was being asked to keep a small secret of someone else's. He said: 'But, Razia — if you ever want to come up and pour water at the apex on a closing day again, you have a standing invitation.' I bowed slightly. I said, 'Sahib, I am pouring water for the rest of my life. The next dome of the empire — I will be there.' He laughed. He went back down. I stayed up another hour. The sun went all the way down. The masons all came home. I came down last. Ibrahim was waiting at the base. He held out his hand. I counted his fingers. There were ten.",
    },
    annotations: [
      {
        x: 50,
        y: 25,
        label: "Slow-setting mortar",
        body: "The Taj's mortar was a complex mixture of lime, brick dust, jaggery, and various binding agents. Setting time mattered hugely on closing days; saqqis pouring water on it were a recognised auxiliary of the masonry team.",
      },
      {
        x: 70,
        y: 60,
        label: "Standing invitations",
        body: "Long-serving worksite supervisors maintained informal 'standing invitations' for trusted workers — open promotions, return offers, special access. These were almost never written down. They were the empire's most durable workplace bonds.",
      },
      {
        x: 22,
        y: 78,
        label: "The next dome",
        body: "Razia was right. The Mughal empire built dozens more major monumental projects over the next century. Working women like her were always present, always essential, and almost never named.",
      },
    ],
    comments: [
      {
        authorAncestorId: "bishan",
        authorName: "Bishan Das",
        authorRole: "Marble Inlay Apprentice",
        text:
          "Mehrunissa-sahiba arranged it. Ibrahim starts at the weaver's hall in two days. I will walk him there myself on his first morning. I will tell him to stand straight and to not be afraid of the matrons. He will be afraid anyway. He will be fine. He will have ten fingers in twenty years. Promise.",
      },
      {
        authorAncestorId: "mehrunissa",
        authorName: "Mehrunissa Begum",
        authorRole: "Court Attendant",
        text:
          "Ibrahim's cot is laid out in the junior dormitory. Bibi Saheba — the senior matron — has been told that this boy is mine. He will not be hazed. He will not be overworked. He will be a thread-keeper for two years, then a junior weaver, then whoever he wants to be. The princess's wardrobe will be his ladder. Welcome to the empire's quiet girls' service, Ibrahim. We accept boys who are sponsored by their mothers' decisions.",
      },
      {
        authorAncestorId: "karim-beg",
        authorName: "Karim Beg",
        authorRole: "Lapis Merchant",
        text:
          "I am leaving at dawn. The caravan is loaded. The dome is closed. The supervisor's standing invitation is the kindest sentence I have read in twelve years. Razia, may you pour water at every dome the empire builds. May Ibrahim weave. May the four of us — five, if I count Saraswati, six if I count Bhanu, twelve if I count all the half-recorded — be remembered by people who never knew us. Go home. Sleep. Tomorrow there is a new day, and I am not part of it. I will read these messages from a serai in Lahore. Goodnight, Razia.",
      },
    ],
    reactions: { lotus: 1834, lamp: 2244, conch: 612, sword: 89 },
    sources: [
      {
        type: "primary",
        ref: "Abdul Hamid Lahori, *Padshahnama*, vol. 2, on the closing of the inner dome",
      },
      {
        type: "secondary",
        ref: "Ebba Koch, *The Complete Taj Mahal*, 2006, ch. 7",
      },
    ],
    truthLevel: "plausible",
  },
];

export const raziaStories: Story[] = [
  {
    ancestorId: "razia",
    day: 2,
    hourOffset: 5,
    imagePrompt:
      "Mughal miniature, 9:16 vertical. Predawn. A leather mashk being filled at a clay water reservoir. The first sun of the day on the rim.",
    caption: "First fill. Fourteen kilos. The mashk is older than Ibrahim. So is the wood of the scaffold.",
    durationHours: 24,
  },
  {
    ancestorId: "razia",
    day: 6,
    hourOffset: 13,
    imagePrompt:
      "Mughal miniature, 9:16. Noon break. A small group of saqqis sitting in shade against a wall, sharing a single round bread and a brass pot of dal. Ibrahim leans against his mother's shoulder, half-asleep.",
    caption: "Noon. Bread and dal. He fell asleep on me. I let him for fifteen minutes. The mashks waited.",
    durationHours: 24,
  },
  {
    ancestorId: "razia",
    day: 10,
    hourOffset: 17,
    imagePrompt:
      "Mughal miniature, 9:16. The base of the scaffold at sunset. Razia counts on her fingers as workers descend.",
    caption: "Three hundred and thirty-eight today. One on the beam. Two in carts. The dome does not know my count.",
    durationHours: 24,
  },
  {
    ancestorId: "razia",
    day: 13,
    hourOffset: 21,
    imagePrompt:
      "Mughal miniature, 9:16. The worker settlement at night. Razia sits on a charpoy. Ibrahim asleep beside her. She holds a small cloth in her lap — the kerchief Saraswati embroidered, with B.D. and a corner of lapis.",
    caption: "I have a kerchief Saraswati embroidered. She does not know me. I do not know her. Tonight she is family.",
    durationHours: 24,
  },
];

export default { raziaPosts, raziaStories };
