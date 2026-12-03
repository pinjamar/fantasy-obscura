import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "magical-artifacts", name: "Magical Artifacts", category: "world-magic",
  description: "Powerful enchanted objects.",
  intro: "Brandon Sanderson's *The Way of Kings* makes Shardblades and Shardplate a direct line to social rank. Whoever holds one of the ancient weapons inherits the authority that comes with it, whether or not they've earned it. J.K. Rowling's *Harry Potter and the Philosopher's Stone* treats its artifact as a temptation to be refused rather than a prize to be claimed, since the Stone's real danger is that Voldemort wants it enough to kill for it, and the story ends with the thing destroyed rather than kept.\n\nRobin Hobb's *Ship of Magic* gives the artifact a personality of its own. The Vestrit family's liveship Vivacia becomes conscious only after absorbing the memories of three generations of sailors who died aboard her, so the ship isn't found or built so much as grown into being over time.",
  bestExamples: [
    "the-way-of-kings",
    "harry-potter-philosophers-stone",
    "ship-of-magic",
    "the-hanged-man-tarot",
    "the-chalice-of-the-gods",
    "wrath",
    "lockwood-co-book-five-the-empty-grave",
  ],
  booksLikeGuides: [
    "the-way-of-kings",
    "harry-potter-philosophers-stone",
    "midnight-riot",
    "witch-world",
    "artemis-fowl",
    "the-golden-compass",
    "the-priory-of-the-orange-tree",
  ],
  editorialFaqs: [
    {
      q: "Does a magical artifact need an explained origin to work, or can its power just be a given?",
      a: "Both work, and the choice changes what kind of story gets told. The Way of Kings keeps Shardblades' true origin a legend nobody currently alive can verify, which turns owning one into a question of inherited authority rather than earned knowledge. Ship of Magic goes the opposite way, explaining exactly how a liveship becomes conscious (absorbed memories across three generations of deaths aboard it), which makes the artifact's power a documented process rather than a mystery.",
    },
    {
      q: "Why do the most memorable magical artifacts come with a cost or danger attached to using them?",
      a: "Because an artifact with no downside is just a tool, and tools don't generate plot on their own. Harry Potter and the Philosopher's Stone makes wanting the object itself the danger: it's the desire for the Stone that exposes Voldemort's return, not any flaw in the Stone. The Hanged Man gives its tarot-court artifacts a cost built into their use, tying magical power directly to a toll on the user rather than letting anyone wield them for free.",
    },
  ],
};

export default trope;
