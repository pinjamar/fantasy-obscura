import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "pyrrhic-victory", name: "Pyrrhic Victory", category: "plot",
  description: "Victory comes at terrible cost.",
  intro: "Brandon Sanderson's *The Hero of Ages* ends the Mistborn trilogy by making victory require the destruction of something foundational to the cosmology he built, a cost big enough to reshape how the series' magic works going forward. J.R.R. Tolkien's *The Return of the King* keeps the scale personal instead. The Ring is destroyed and Sauron falls, but Frodo returns from Mordor permanently wounded, unable to feel at home in the Shire he fought to save, and eventually has to leave Middle-earth for good.\n\nJoe Abercrombie's *The Heroes* refuses to let the win mean anything at the tactical level. An entire novel builds to a single battle for a strategically worthless hill, and the soldiers who survive it gain nothing that the dead on both sides didn't already have a claim to.",
  bestExamples: [
    "the-hero-of-ages",
    "the-return-of-the-king",
    "the-heroes",
    "a-memory-of-light",
    "memories-of-ice",
    "legend",
    "city-of-heavenly-fire",
  ],
  booksLikeGuides: [
    "the-heroes",
    "legend",
    "the-fellowship-of-the-ring",
    "the-eye-of-the-world",
    "gardens-of-the-moon",
    "the-final-empire",
    "city-of-bones",
  ],
  editorialFaqs: [
    {
      q: "Does a pyrrhic victory require the protagonist to personally lose something, or can the cost be structural?",
      a: "Either, and the best examples usually pick one scale and commit to it. The Return of the King keeps it personal: the world is saved, but Frodo's wound from Mordor never heals and he can't stay in the Shire he fought for. The Hero of Ages keeps it structural instead, making the cost something built into the cosmology itself rather than any one character's grief.",
    },
    {
      q: "Isn't this just a bittersweet ending with a different name?",
      a: "No, the two solve different problems. A bittersweet ending is about tone, mixing loss into an otherwise happy resolution. A pyrrhic victory is about mechanics: the specific thing that was destroyed, spent, or sacrificed is the price of the win itself, not just an unrelated sad note alongside it. The Heroes makes this literal by building an entire battle around a hill with no strategic value, so the win costs lives without even producing a result worth having.",
    },
  ],
};

export default trope;
