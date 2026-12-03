import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "desert-kingdom", name: "Desert Kingdom", category: "world-magic",
  description: "Fantasy set in arid lands.",
  intro: "Frank Herbert's *Dune* makes the desert the whole political system. Arrakis's spice can only be found in its deserts, so whoever controls the sand controls the one resource every other power in the universe needs. Steven Erikson's *Deadhouse Gates* uses a desert, Raraku, as something closer to a trap: an army has to cross it under siege, and the desert kills soldiers on both sides without taking sides itself.\n\nS.A. Chakraborty's *The Empire of Gold* keeps the desert as a border rather than a battlefield. Daevabad is besieged from within while the desert around it stays simply impassable, cutting the city off from the kind of outside help a siege would otherwise invite. Peter V. Brett's *The Desert Spear* flips the usual outsider's view of desert life, spending its length on the Krasian warrior culture that the earlier books in the series had only ever shown from a distance.",
  bestExamples: [
    "dune",
    "deadhouse-gates",
    "the-empire-of-gold",
    "the-desert-spear",
    "the-rose-and-the-dagger",
    "we-free-the-stars",
    "the-lions-of-al-rassan",
  ],
  booksLikeGuides: [
    "dune",
    "gardens-of-the-moon",
    "the-city-of-brass",
    "the-priory-of-the-orange-tree",
    "red-country",
  ],
  editorialFaqs: [
    {
      q: "Does a desert kingdom have to be based on a real-world Middle Eastern or North African setting?",
      a: "No, though many of the most popular ones draw on that inspiration directly, like The Rose and the Dagger and We Free the Stars. Dune goes a different direction entirely, building Arrakis as an alien desert ecology with its own invented religion, economy, and giant sandworms, with nothing standing in for a specific real-world culture.",
    },
    {
      q: "Why does the desert so often function as a political weapon instead of just scenery?",
      a: "Because scarcity forces the issue. The Empire of Gold uses the desert around Daevabad as a wall nobody can route around, and Deadhouse Gates uses one as a battlefield that doesn't care who wins. In both cases the desert isn't a backdrop; it's the thing actually deciding what the characters in the story can and can't do.",
    },
  ],
};

export default trope;
