import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "trial-by-combat", name: "Trial by Combat", category: "plot",
  description: "Justice determined through combat.",
  intro: "George R.R. Martin's *The Hedge Knight* multiplies the duel into a small war. Dunk's trial of seven pits seven champions to a side instead of one, so a single knight's personal grievance escalates into a battle with its own body count before anyone's claim is actually settled. Tamora Pierce's *In the Hand of the Goddess* keeps the combat solitary and personal instead. Alanna's trial is one duel over one specific wrong, and the fact that she's fighting it at all is tangled up with the secret she's spent the whole series protecting.\n\nKendare Blake's *One Dark Throne* turns the combat into the succession mechanism itself: the triplet queens are required by tradition to kill each other, so there's no separate claim being tested, the fight is the whole system working as designed. J.K. Rowling's *Harry Potter and the Goblet of Fire* keeps its combat bounded by rules and judges instead, a sanctioned tournament rather than a stand-in for a court nobody trusts.",
  bestExamples: [
    "the-hedge-knight",
    "harry-potter-and-the-goblet-of-fire",
    "in-the-hand-of-the-goddess",
    "one-dark-throne-three-dark-crowns-2",
    "conan-the-invincible",
    "page",
    "the-sworn-sword",
  ],
  booksLikeGuides: [
    "a-game-of-thrones",
    "alanna",
    "harry-potter-philosophers-stone",
  ],
  editorialFaqs: [
    {
      q: "Does trial by combat have to involve just two people fighting?",
      a: "No. The Hedge Knight escalates it to seven champions on each side, and One Dark Throne turns it into a three-way fight to the death among sisters. What makes it trial by combat rather than just a battle is that the outcome is treated as binding: whoever survives is considered to have the rightful claim, regardless of how many people were actually fighting.",
    },
    {
      q: "Is trial by combat the same thing as a tournament?",
      a: "No, the two solve different problems even when they look similar. A tournament, like the one in Harry Potter and the Goblet of Fire, is a sanctioned contest with rules, judges, and a result everyone already agrees to accept. Trial by combat exists because there's no trusted authority left to judge a specific dispute, so the fight itself has to stand in for a verdict nobody believes a court could deliver fairly.",
    },
  ],
};

export default trope;
