import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "hidden-society", name: "Hidden Society", category: "plot",
  description: "A secret magical world exists alongside ours.",
  intro: "A hidden society story lives or dies on the mechanism of the hiding: what specifically keeps two worlds from colliding, and what it costs to maintain. J.K. Rowling's *Harry Potter and the Philosopher's Stone* treats the separation as an active, maintained system: the Ministry of Magic obliviates witnesses, enchants train platforms, and runs a bureaucracy whose entire job is keeping the boundary intact. Susanna Clarke's *Jonathan Strange & Mr Norrell* takes the opposite approach: England's magic isn't hidden by policy, it's buried by forgetting, a history so thoroughly lost that reviving it means relearning a country's own past.\n\nWhat makes the reveal land is what it does retroactively. In Cassandra Clare's *City of Bones*, Clary's strange visions and half-remembered incidents stop being glitches and start being evidence the moment she learns Shadowhunters exist, and getting let into that world doesn't mean she's trusted in it: she spends most of the book tolerated rather than accepted, a separate, slower-earned status than simply knowing the secret.",
  bestExamples: [
    "harry-potter-philosophers-stone",
    "jonathan-strange-mr-norrell",
    "city-of-bones",
    "the-night-circus",
    "midnight-riot",
    "the-rook",
    "amari-and-the-night-brothers",
  ],
  booksLikeGuides: [
    "harry-potter-philosophers-stone",
    "jonathan-strange-mr-norrell",
    "city-of-bones",
    "midnight-riot",
    "the-night-circus",
    "american-gods",
    "artemis-fowl",
  ],
  editorialFaqs: [
    {
      q: "Does the hidden society have to be magical?",
      a: "No. The Rook's Checquy Group is explicitly a government agency, not an enchanted realm, but it works the same way as the magical versions: files, protocols and institutional memory stand in for spellbooks, and the protagonist (who wakes up with amnesia and has to reconstruct who she is from her own agency's paperwork) learns its rules the same way Clary learns the Shadowhunters' in City of Bones.",
    },
    {
      q: "Why do so many hidden society books use amnesia or a missing memory?",
      a: "Because it solves a structural problem: someone has to explain the hidden world to the reader without an in-world reason to explain it to anyone. The Rook uses literal amnesia. Harry Potter uses literal ignorance, an eleven-year-old raised deliberately in the dark. Both get the same effect: a protagonist who needs the full tour, which means the reader gets it too.",
    },
  ],
};

export default trope;
