import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "divine-magic", name: "Divine Magic", category: "world-magic",
  description: "Power granted by gods.",
  intro: "Brandon Sanderson's *Wind and Truth* keeps divine magic contractual, the way the whole Stormlight Archive has from the start. A Radiant's bond with their spren is a two-way relationship with specific oaths, and the power fails the instant the Radiant breaks faith with what they swore. Terry Pratchett's *Small Gods* inverts the premise entirely: a god's power on the Discworld depends on how many people actually believe in him, not how many just go through the motions, so the Great God Om spends most of the book trapped in the body of a tortoise because his faith has quietly collapsed to a single true believer.\n\nLois McMaster Bujold's *The Curse of Chalion* adds a further restriction: the gods of Chalion can act in the world only through a human soul who volunteers for it, so every act of divine magic requires someone willing to be used. Madeline Miller's *Circe* takes the opposite vantage point, following a minor goddess who has always had power but has to work out, slowly and outside Olympus's hierarchy, what she actually wants to do with it.",
  bestExamples: [
    "wind-and-truth",
    "small-gods",
    "the-curse-of-chalion",
    "circe",
    "the-house-of-hades-the-heroes-of-olympus-4",
    "the-realms-of-the-gods",
    "the-fury-of-the-gods",
  ],
  booksLikeGuides: [
    "the-curse-of-chalion",
    "circe",
    "american-gods",
    "shield-of-sparrows",
    "children-of-blood-and-bone",
    "dragons-of-autumn-twilight",
    "good-omens",
  ],
  editorialFaqs: [
    {
      q: "Does divine magic require the practitioner to actually believe in the god granting it?",
      a: "Not always, but the best versions treat belief as part of the mechanism rather than a side detail. Small Gods makes belief the literal power source: Om's strength rises and falls with how many people actually believe in him rather than just observe his rituals. The Curse of Chalion runs the opposite case, where Cazaril ends up as a vessel for divine action despite having good reason to be angry at the gods rather than devoted to them.",
    },
    {
      q: "What's the difference between divine magic and just having a god as a character?",
      a: "A god as a character can exist in the story without the plot depending on how their power actually works. Divine magic requires rules: who the god can act through, what that costs the person they act through, and what happens if the bargain is broken. Wind and Truth spends its length on exactly that mechanism, since a Radiant's power is tied to a spren bond with specific, breakable terms, not just proximity to something sacred.",
    },
  ],
};

export default trope;
