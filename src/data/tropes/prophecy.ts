import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "prophecy", name: "Prophecy", category: "plot",
  description: "Events driven by foretold destiny.",
  intro: "In *Harry Potter and the Order of the Phoenix*, the prophecy about Harry and Voldemort turns out to be only half true until Dumbledore explains that Voldemort's own reaction to hearing it is what made it accurate: a loop where believing the prophecy is what causes it. Brandon Sanderson's *The Hero of Ages* goes further and makes the prophecy itself the lie. The Terris scriptures the entire trilogy has been building toward turn out to have been edited by the villain centuries earlier, so the hero everyone expected was exactly what the villain needed them to expect.\n\nStephen King's *The Stand* uses prophecy as a compass instead of a verdict. Mother Abagail's and Randall Flagg's dreams don't predict one fixed outcome so much as pull survivors toward two opposing camps, so the visions function as the plot's organizing structure rather than a question of fate versus free will.",
  bestExamples: [
    "harry-potter-and-the-order-of-the-phoenix",
    "the-hero-of-ages",
    "the-stand",
    "the-titans-curse",
    "a-memory-of-light",
    "fools-fate",
    "deadhouse-gates",
  ],
  booksLikeGuides: [
    "percy-jackson-and-the-lightning-thief",
    "eragon",
    "the-black-company",
    "legend",
    "witch-world",
    "foundation",
    "a-deadly-education",
  ],
  editorialFaqs: [
    {
      q: "Does a prophecy have to come true exactly as it was stated?",
      a: "Not in the versions that work. Harry Potter and the Order of the Phoenix makes the wording's ambiguity the whole point. Percy Jackson's Great Prophecy spends several books being misread by multiple factions, each certain they already know which hero and which outcome it describes, before the actual subject is revealed. A prophecy that's immediately legible on first read has nowhere left for the story to go.",
    },
    {
      q: "Why do so many prophecy stories eventually reveal the prophecy was fake, altered, or deliberately misleading?",
      a: "Because a prophecy that's simply true removes suspense once the characters learn it. The Hero of Ages makes this the climax of an entire trilogy: the scripture the Terris people built a religion around turns out to have been rewritten by the villain to manufacture the hero he wanted. Once the text itself can't be trusted, the question stops being what fate has planned and becomes who controls the story everyone else believes.",
    },
  ],
};

export default trope;
