import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "hero-becomes-villain", name: "Hero Becomes Villain", category: "plot",
  description: "Protagonist descends into darkness.",
  intro: "A fall only lands if every step toward it makes sense from inside the character's own head. R.F. Kuang's *The Poppy War* earns Rin's descent by keeping her internal logic intact across three books. Every atrocity follows from the one before it, so by the time she commits genocide the reader has watched the exact chain of decisions that got her there, not a sudden personality swap. Seth Dickinson's *The Traitor Baru Cormorant* takes the opposite route: Baru chooses complicity deliberately, convinced she can use the empire's own tools against it from the inside, and the story's horror is watching her be right about the strategy and wrong about what executing it costs her.\n\nFantasy's high-stakes settings make either version plausible, since wars and empires turn private compromises into public atrocities faster than ordinary life does. What separates a convincing version of this arc from a cheap one is whether the turn still feels reversible in retrospect: whether a reader could point to the exact chapter where things might have gone differently.",
  bestExamples: [
    "the-poppy-war",
    "vicious",
    "the-traitor-baru-cormorant",
    "the-young-elites",
    "calamity",
    "horus-rising",
    "the-picture-of-dorian-gray",
  ],
  booksLikeGuides: [
    "the-poppy-war",
    "the-traitor-baru-cormorant",
    "horus-rising",
    "the-blade-itself",
    "elric-of-melnibon",
  ],
  editorialFaqs: [
    {
      q: "How is this different from a villain protagonist story?",
      a: "A villain protagonist starts the book already past the line, like Jorg Ancrath in Prince of Thorns committing atrocities from the opening pages. Hero Becomes Villain requires the reader to watch the crossing happen: Rin in The Poppy War begins as a scholarship student risking her life for her classmates, and the book earns the right to end with her ordering a genocide by showing every decision in between.",
    },
    {
      q: "Does the character ever get redeemed?",
      a: "Sometimes, but redemption isn't the point of the trope, the fall is. Victor Vale in Vicious never looks back, and that commitment is what makes the book work: Schwab isn't interested in walking him back to decency, she's interested in watching a scientist with a god complex follow his own logic all the way to the end. A story that reverses the fall in the last chapter to give the hero a clean conscience usually hasn't earned either version of the character.",
    },
  ],
};

export default trope;
