import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "survival-journey", name: "Survival Journey", category: "plot",
  description: "Characters struggle to survive harsh conditions.",
  intro: "N.K. Jemisin's *The Fifth Season* makes survival mythic. Essun's trek across a world ending in literal geological collapse is powered by orogeny, a magic that can manipulate the very threat trying to kill everyone, and by a specific private grief that gives the trek a reason beyond staying alive. Andy Weir's *The Martian* keeps survival procedural instead. Mark Watney has no power over Mars at all, only rationed food, a damaged habitat, and the ability to solve one engineering problem after another before the next one kills him.\n\nPeter V. Brett's *The Warded Man* makes the threat cyclical: demons rise from the ground every single night, so survival isn't a single ordeal but a routine an entire civilization has had to organize its whole existence around. Michael Grant's *Gone* makes the threat the confinement itself. Three hundred kids are sealed inside a dome with no adults and a countdown clock on their supplies, so the danger is less any one monster than what people do to each other once the walls close and the food runs out.",
  bestExamples: [
    "the-fifth-season",
    "the-martian",
    "the-warded-man",
    "gone-gone-1",
    "world-war-z-an-oral-history-of-the-zombie-war",
    "dungeon-crawler-carl",
    "deadhouse-gates",
  ],
  booksLikeGuides: [
    "the-warded-man",
    "dungeon-crawler-carl",
    "the-fifth-season",
    "the-hunger-games",
    "assassins-apprentice",
    "uprooted",
    "the-final-empire",
  ],
  editorialFaqs: [
    {
      q: "Does survival fantasy need a monster or external threat, or can the environment alone be the danger?",
      a: "The environment alone is enough, and often more effective. The Martian has no monster at all: Mars itself, the thin atmosphere and the fixed quantity of food, is the entire antagonist. The Warded Man goes the other way and gives the environment a face, with demons that rise specifically at night, but the actual survival problem in both books is the same: a fixed, unforgiving set of resources and a clock.",
    },
    {
      q: "What separates survival fantasy from a straightforward disaster story?",
      a: "Scale of focus. A disaster story is usually interested in the disaster itself, tracking its spread and its causes. Survival fantasy narrows to what a specific small group does with what they have left. Gone barely explains why the adults vanished or the dome appeared; it spends its attention on what three hundred kids do to each other once the usual rules are gone, which is the actual subject.",
    },
  ],
};

export default trope;
