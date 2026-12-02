import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "rebellion", name: "Rebellion", category: "plot",
  description: "A fight against oppressive rule.",
  intro: "Brandon Sanderson's *Mistborn: The Final Empire* spends its entire first act building the specific, grinding mechanics of the skaa's oppression before the rebellion gets a single real victory, so the uprising feels earned rather than assumed. Victoria Aveyard's *Red Queen* skips that buildup. Mare gets pulled into a resistance that already exists and has already made its choices without her, so the story is about catching up to a rebellion in progress rather than watching one form.\n\nJoe Abercrombie's *The Trouble with Peace* looks at what a previous uprising actually produced once the fighting stops: new factions competing for the same power the old regime held, not the clean alternative anyone fought for. Pierce Brown's *Golden Son* stays inside the war itself, where Darrow's rebellion keeps winning tactical victories that cost him allies he can't replace.",
  bestExamples: [
    "the-final-empire",
    "harry-potter-and-the-deathly-hallows",
    "golden-son",
    "red-queen",
    "queen-of-shadows",
    "the-trouble-with-peace",
    "rhythm-of-war",
  ],
  booksLikeGuides: [
    "red-queen",
    "onyx-storm",
    "promise-of-blood",
    "the-jasmine-throne",
    "tigana",
    "witch-world",
    "the-curse-of-chalion",
  ],
  editorialFaqs: [
    {
      q: "Does a rebellion story require the uprising to succeed?",
      a: "No, and some of the best versions make failure or a costly partial win the point. The Trouble with Peace follows a rebellion that already happened and shows the fractured, compromised peace it actually produced, not a tidy new order. A rebellion with a clean, total victory and no lasting cost usually hasn't earned the fight it depicted.",
    },
    {
      q: "What's the difference between a rebellion story and a revolution story?",
      a: "Scale and intention, mostly. A rebellion can be aimed at reform, survival, or just making one specific wrong stop, the way Mare's resistance in Red Queen starts as a narrower fight before growing into something larger. A revolution implies the explicit goal of replacing the whole system, which is closer to what Darrow is openly building toward in Golden Son. The terms overlap in practice, but a story's ambition usually tells you which one it thinks it's telling.",
    },
  ],
};

export default trope;
