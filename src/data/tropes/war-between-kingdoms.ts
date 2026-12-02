import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "war-between-kingdoms", name: "War Between Kingdoms", category: "plot",
  description: "Large-scale war between nations.",
  intro: "Brandon Sanderson's *The Way of Kings* starts its war on a lie: the Alethi believe they're avenging an assassinated king, and most of the book is spent on characters slowly discovering that the justification for years of fighting doesn't hold up. R.F. Kuang's *The Poppy War* keeps the cause genuinely just throughout. Nikan really is defending itself from invasion, and the horror isn't that the war was a mistake but that defending a righteous cause turns Rin into someone capable of the same atrocities as the invaders.\n\nGlen Cook's *The Black Company* tells its war entirely from inside one mercenary company that doesn't know or particularly care about the grand strategy behind any battle, just the next contract and the next march. George R.R. Martin's *A Storm of Swords* does the opposite, moving between the noble houses actually making the decisions, so the reader sees the whole political board that The Black Company's soldiers never get to.",
  bestExamples: [
    "the-way-of-kings",
    "the-poppy-war",
    "a-storm-of-swords",
    "kingdom-of-ash",
    "the-black-company",
    "legend",
    "gardens-of-the-moon",
  ],
  booksLikeGuides: [
    "the-way-of-kings",
    "legend",
    "the-black-company",
    "gardens-of-the-moon",
    "best-served-cold",
    "witch-world",
    "promise-of-blood",
  ],
  editorialFaqs: [
    {
      q: "Does the war have to be morally justified on at least one side for the trope to work?",
      a: "No, and the best versions often refuse to let either side stay clean. The Way of Kings spends its length undermining the justification for the war the Alethi are already fighting. The Black Company goes further and doesn't make moral justification the subject at all. The mercenaries fight whoever's paying them, and the book is more interested in what that does to them than in who's actually right.",
    },
    {
      q: "What's the difference between this trope and a rebellion story?",
      a: "Symmetry, mostly. A rebellion is a fight between an established power and a force trying to unseat it from inside. A war between kingdoms is a fight between two already-sovereign powers with competing claims and no internal hierarchy between them. A Storm of Swords has elements of both since the Seven Kingdoms were briefly one realm, but the fighting plays out as kingdom against kingdom rather than subjects against a throne.",
    },
  ],
};

export default trope;
