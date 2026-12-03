import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "necromancy", name: "Necromancy", category: "world-magic",
  description: "Raising or controlling the dead.",
  intro: "Tamsyn Muir's *Gideon the Ninth* treats necromancy as an aristocratic science: the Ninth House's bone magic is inherited, studied, and ranked the way any other noble discipline would be, which is exactly what makes the casual cruelty behind it so unsettling once the reader understands what that normalization actually costs. Jim Butcher's *Storm Front* keeps necromancy firmly on the villain's side of the ledger, with Harry Dresden investigating a ritual that raises something from a grave specifically because the White Council considers that kind of magic a death-penalty offense, full stop.\n\nDerek Landy's *Skulduggery Pleasant* turns the premise into comedy without losing its edge: the title detective is an animated, talking skeleton solving crimes, and the book treats his condition as a fact of his personality rather than a horror to dwell on. Ilona Andrews's *Magic Rises* roots necromancy in labor politics instead, with the city's necromancer guild functioning as an actual trade union that negotiates rights and jurisdiction for its members.",
  bestExamples: [
    "gideon-the-ninth",
    "storm-front",
    "skulduggery-pleasant",
    "magic-rises",
    "the-coming-of-conan-the-cimmerian",
    "emperor-of-thorns",
    "the-cycle-of-galand",
  ],
  booksLikeGuides: [
    "gideon-the-ninth",
    "storm-front",
    "sabriel",
    "magic-bites",
    "the-black-company",
    "warbreaker",
  ],
  editorialFaqs: [
    {
      q: "Does necromancy have to mean literally raising corpses, or does it cover other death magic too?",
      a: "It usually does mean raising or controlling the dead specifically, though the method varies widely. Gideon the Ninth treats it as a structured discipline with its own sub-specialties, some necromancers animate bone constructs, others manipulate souls directly, all within one aristocratic tradition. Storm Front keeps it narrower and more literal: the ritual Harry Dresden investigates is specifically about raising something physical from a grave, which is exactly the kind of act the White Council's Laws single out for execution.",
    },
    {
      q: "Why do necromancer protagonists get written sympathetically so much more often now than in older fantasy?",
      a: "Because treating necromancy as a normalized profession rather than an automatic villain marker opens up more interesting questions than simple condemnation does. Gideon the Ninth is the clearest case: the Ninth House's bone magic is inherited and institutionally respected, so the horror comes from what that normalization has let people get away with, not from the magic being inherently evil. Skulduggery Pleasant takes the lightest version of this shift, making its animated-skeleton detective a hero by simply never treating his condition as something to be ashamed of.",
    },
  ],
};

export default trope;
