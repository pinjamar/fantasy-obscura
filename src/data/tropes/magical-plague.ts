import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "magical-plague", name: "Magical Plague", category: "plot",
  description: "A supernatural disease spreads.",
  intro: "What a magical plague actually does to a story depends on whether it's something you catch or something you're born with. Stephen King's *The Stand* uses the first version: Captain Trips wipes out most of humanity in weeks, and the survivors left standing get sorted by the plague itself into opposing camps pulled toward Mother Abagail or Randall Flagg. N.K. Jemisin's *The Fifth Season* uses the second: orogeny isn't contagious, it's hereditary, and the Stillness has built an entire caste system and training apparatus (the Fulcrum) around controlling people born with a condition it has decided to treat as a disease.\n\nBoth versions use the plague to ask what a community does under pressure, but from opposite directions. King's survivors have to build a society from nothing after the old one is gone. Jemisin's orogenes already have a society built entirely around containing them, and the unsettling part is how functional and longstanding that containment already is.",
  bestExamples: [
    "the-fifth-season",
    "the-stand",
    "the-wrack",
    "the-ninth-rain",
    "gone-gone-1",
    "the-girl-with-all-the-gifts",
    "world-war-z-an-oral-history-of-the-zombie-war",
  ],
  booksLikeGuides: [
    "the-fifth-season",
    "uprooted",
  ],
  editorialFaqs: [
    {
      q: "Is this the same as a zombie outbreak story?",
      a: "Not necessarily. World War Z and The Girl With All the Gifts use literal zombie contagion, but The Fifth Season's orogeny isn't contagious at all: it's a condition people are born with that an entire society has decided to manage like a disease. The common thread isn't the biology, it's a population responding to a condition by building infrastructure (quarantine camps, the Fulcrum, a vaccine effort) around containing it.",
    },
    {
      q: "Why do these stories so often use an ensemble cast instead of following one protagonist?",
      a: "Because the actual subject is the society's response, not one person's infection. The Stand splits its cast across both sides of the plague's dividing line, Boulder's survivors against Las Vegas's, and World War Z drops a single protagonist entirely in favor of oral-history interviews, because the point of the book is how differently people, governments and institutions reacted, not how any one person felt about getting sick.",
    },
  ],
};

export default trope;
