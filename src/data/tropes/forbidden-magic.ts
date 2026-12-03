import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "forbidden-magic", name: "Forbidden Magic", category: "world-magic",
  description: "Outlawed or dangerous magic.",
  intro: "Jim Butcher's *Storm Front* keeps forbidden magic procedural. The White Council's Laws of Magic are explicit and enforceable, and Harry Dresden spends the book worried less about whether a spell works than whether using it will get him executed by his own kind. J.K. Rowling's *Harry Potter and the Half-Blood Prince* moves the prohibition from law into culture: nobody can arrest Voldemort for splitting his soul into Horcruxes, the taboo runs on revulsion rather than enforcement, which is why Dumbledore has to go hunting for evidence of what Voldemort did instead of simply charging him with a crime.\n\nFonda Lee's *Jade City* roots the same idea in biology instead of decree. Jade grants Green Bone warriors their abilities, but using more than a trained body can handle causes the clan-wide affliction called jade fever, so the restriction on jade is a physical limit the clans have organized their whole society around respecting.",
  bestExamples: [
    "storm-front",
    "harry-potter-and-the-half-blood-prince",
    "jade-city",
    "a-theory-of-dreaming",
    "legion-and-the-emperors-soul",
    "the-hourglass-throne",
    "mother-of-learning-arc-2",
  ],
  booksLikeGuides: [
    "storm-front",
    "jade-city",
    "the-jasmine-throne",
    "harry-potter-philosophers-stone",
    "a-deadly-education",
    "sorcery-of-thorns",
    "gideon-the-ninth",
  ],
  editorialFaqs: [
    {
      q: "Does forbidden magic need an explicit law against it, or is social taboo enough?",
      a: "Social taboo does the job on its own, and often more convincingly than a written law. Harry Potter and the Half-Blood Prince never puts Horcrux-making on any statute Dumbledore can cite; the prohibition survives purely because every decent wizard finds the idea repulsive. Storm Front works the opposite way, giving Harry Dresden a literal legal code, the Laws of Magic, that the White Council enforces with execution, which makes the stakes procedural instead of moral.",
    },
    {
      q: "Why does forbidden magic so often come with a physical cost instead of just a punishment?",
      a: "Because a cost baked into the magic itself is harder to cheat than a law that depends on getting caught. Jade City ties overuse directly to jade fever, a documented affliction that happens whether or not anyone's watching, so the restriction enforces itself at the level of the body. That's a more interesting problem than an external punishment, because characters can't simply avoid detection their way around it.",
    },
  ],
};

export default trope;
