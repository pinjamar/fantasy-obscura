import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "portal-fantasy", name: "Portal Fantasy", category: "plot",
  description: "A character is transported to another world through a magical portal or doorway.",
  intro: "Portal fantasy's central move is to strip the protagonist of context and competence at the same time: they arrive with their whole personality intact and none of the knowledge that would let them use it. C.S. Lewis's *The Lion, the Witch and the Wardrobe* treats this as a gift. Narnia needs the Pevensies specifically, prophecy says so, and the unfamiliar world rearranges itself around their arrival.\n\nLev Grossman's *The Magicians* takes the same premise and refuses the reward. Quentin grew up loving a Narnia-coded series and gets exactly what he wished for, a magical world through a door, except that world has no interest in his nostalgia, doesn't need him specifically, and is actively hostile to the assumption that he's owed anything for showing up. The gap between those two books is the whole range of the trope: whether the new world was waiting for the protagonist, or just happened to let them in.",
  bestExamples: [
    "the-lion-the-witch-and-the-wardrobe",
    "the-magicians",
    "alice-in-wonderland",
    "every-heart-a-doorway",
    "stardust",
    "a-wrinkle-in-time",
    "heroes-die",
  ],
  booksLikeGuides: [
    "the-lion-the-witch-and-the-wardrobe",
    "the-golden-compass",
    "piranesi",
    "the-starless-sea",
    "lord-fouls-bane",
    "witch-world",
    "quicksilver",
  ],
  editorialFaqs: [
    {
      q: "Does the protagonist have to be from the real world?",
      a: "No, and that's the test for whether a story is a true portal fantasy rather than just a quest. Every Heart a Doorway asks this directly by following children after they've already gone through their doors and been sent back, treating the portal itself as the subject instead of a one-time plot device. If the only other world is a different region of the same invented setting, as in a lot of epic fantasy, that's a journey, not a portal.",
    },
    {
      q: "Why is the protagonist usually miserable in the real world right before they leave it?",
      a: "Because the contrast is the point. Lucy Pevensie is bored and displaced by the war before she finds the wardrobe; Quentin Coldwater is depressed and unimpressed by his own life before Brakebills finds him. The portal has to be more interesting than what it's replacing, and the fastest way to establish that is to make the real world specifically unbearable first.",
    },
  ],
};

export default trope;
