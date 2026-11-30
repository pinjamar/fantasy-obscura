import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "heist", name: "Heist", category: "plot",
  description: "A daring robbery or impossible infiltration.",
  intro: "A heist story is fundamentally a story about a plan meeting reality, and the gap between those two things is where all the drama lives. Fantasy gives heists a dimension that mundane crime fiction can't: magical defenses that need to be researched and countered, objects that are themselves dangerous, institutions built specifically to prevent exactly what the crew is attempting.\n\n*Six of Crows* is the genre standard because Leigh Bardugo understands that a heist story needs two things in equal measure: competence (watching smart people be brilliant) and complications (watching those same smart people improvise under conditions their brilliance didn't anticipate). *The Lies of Locke Lamora* uses the same bones with a con artist crew instead of a thief crew, and achieves the same satisfying effect.\n\nWhat a fantasy heist is really testing is whether a crew can dismantle a problem designed to be undismantlable. The best ones are honest about what happens once the plan stops matching the room they're actually standing in.",
  bestExamples: ["six-of-crows", "crooked-kingdom", "the-lies-of-locke-lamora", "going-postal", "the-emperors-soul", "skin-game", "ill-met-in-lankhmar"],
  booksLikeGuides: ["six-of-crows", "the-lies-of-locke-lamora", "artemis-fowl", "the-final-empire", "the-crown-tower", "kings-of-the-wyld", "red-rising"],
  editorialFaqs: [
    { q: "What makes a fantasy heist different from a fantasy quest with a single big objective?", a: "Scale and structure. A quest is usually linear: travel somewhere, overcome obstacles, reach the goal. A heist is procedural: a target, a plan with multiple moving parts, and a crew where each person's specific skill matters to a specific stage of the job. Six of Crows splits its crew by function (the thief, the spy, the fighter, the Grisha) and gives each one a scene where the plan would fail without them specifically. The pleasure is watching the pieces lock together, not just watching distance close." },
    { q: "Does a fantasy heist crew have to get along?", a: "No, and some of the best ones barely do. The Lies of Locke Lamora's Gentleman Bastards work well together because they trust each other's competence, not because they're constantly friendly. Six of Crows goes further: several crew members have genuine, specific reasons to distrust each other, and the heist forces them into proximity before any of that gets resolved. Friction between crew members is often what generates the complications a heist story needs, as long as the job still gets the attention it requires." },
  ],
};

export default trope;
