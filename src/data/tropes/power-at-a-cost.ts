import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "power-at-a-cost", name: "Power at a Cost", category: "plot",
  description: "Magic requires sacrifice.",
  intro: "Brent Weeks's *The Black Prism* makes the cost involuntary: casting burns through a caster's life the same way regardless of why they're using magic, so the price is a ticking clock no choice can slow down. Naomi Novik's *A Deadly Education* makes the cost a decision instead. Mana can be earned slowly through deliberate discomfort, or taken instantly by killing something else for it, which turns every spell into a question about which version of power the caster is willing to be.\n\nThat contrast is where the trope's strongest stories live: whether the cost is a fixed bill everyone pays the same way, or a choice that reveals what the caster values. Lois McMaster Bujold's *The Curse of Chalion* moves the cost somewhere else entirely. Calling on a god's favor there can cost the petitioner's own life, so the person who benefits from a miracle isn't always the one who pays for it.",
  bestExamples: [
    "the-black-prism",
    "the-curse-of-chalion",
    "a-deadly-education",
    "magic-breaks",
    "a-court-of-silver-flames",
    "best-served-cold",
    "the-hero-of-ages",
  ],
  booksLikeGuides: [
    "a-deadly-education",
    "the-curse-of-chalion",
    "a-court-of-silver-flames",
    "best-served-cold",
    "the-traitor-baru-cormorant",
    "children-of-blood-and-bone",
    "horus-rising",
  ],
  editorialFaqs: [
    {
      q: "Does the cost of using power always have to be physical?",
      a: "No. The Black Prism and Magic Breaks both make the cost bodily, burning through the caster's own life and stamina directly. The Curse of Chalion moves the cost onto someone other than the caster: the favor a god grants there can cost the person who asked for it their own life, not the saint channeling it. Physical exhaustion is the most common version, but it's not the only shape the price can take.",
    },
    {
      q: "What separates a cost-based magic system that actually matters from one that's just flavor text?",
      a: "Whether the cost ever changes a decision. In A Deadly Education, the choice between earning mana through discomfort or stealing it by killing is the engine of the whole plot, not a rule stated once and forgotten. A system where the cost is mentioned early and never factors into a choice again is a cost in name only.",
    },
  ],
};

export default trope;
