import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "elemental-magic", name: "Elemental Magic", category: "world-magic",
  description: "Magic tied to natural elements.",
  intro: "M.L. Wang's *The Sword of Kaigen* treats elemental magic as a martial art first: ice magic is inseparable from decades of physical dueling technique, and the book's climactic fight reads like a sport before it reads like sorcery. Jim Butcher's *Furies of Calderon* goes the opposite direction, making every element a semi-independent spirit bound to a specific person. A fury isn't a force its wielder simply shapes so much as a partner that has to be managed, bargained with, and occasionally placated.\n\nTerry Pratchett's *Wintersmith* pushes the personification further still, turning the season itself into a character with its own courtship logic rather than a force anyone channels on command. Jennifer Estep's *Web of Lies* keeps elemental magic plain and professional: Gin's Ice and Stone abilities are inherited, practical, and used the way any other tool of her trade would be, without ceremony or spirit-bargaining attached.",
  bestExamples: [
    "the-sword-of-kaigen",
    "furies-of-calderon",
    "web-of-lies-elemental",
    "wintersmith",
    "street-magic",
    "skandar-and-the-chaos-trials",
    "recurve",
  ],
  booksLikeGuides: [
    "the-sword-of-kaigen",
    "shadow-and-bone",
    "the-fifth-season",
    "the-magic-of-recluce",
    "a-wizard-of-earthsea",
  ],
  editorialFaqs: [
    {
      q: "Does elemental magic have to follow the classic four elements of fire, water, earth, and air?",
      a: "No, and plenty of the strongest versions narrow or reshape the list entirely. The Sword of Kaigen is built almost entirely around ice, with other elements barely featuring. Furies of Calderon adds metal and wood to the usual set and treats each one as belonging to a specific person's fury rather than a universal force anyone can learn.",
    },
    {
      q: "What keeps elemental magic from just being a simple power-up system?",
      a: "The culture built around the element, mostly. Web of Lies ties Gin's Ice and Stone magic to a criminal underworld where elemental ability functions like a trade skill with its own professional reputation. Wintersmith goes further and makes the element itself an active participant with its own motives, which turns the magic into a relationship instead of a resource.",
    },
  ],
};

export default trope;
