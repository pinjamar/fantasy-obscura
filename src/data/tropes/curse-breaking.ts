import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: 'curse-breaking',
  name: 'Curse Breaking',
  category: 'world-magic',
  description: 'A curse must be understood and broken (often at great cost).',
  intro:
    "Lois McMaster Bujold's *The Curse of Chalion* treats curse-breaking as historical reconstruction. Cazaril has to piece together exactly what was done, by whom, and why, before he can work out what undoing it would even mean, and the curse turns out to be a theological problem as much as a magical one. Naomi Novik's *Uprooted* skips the archival work entirely: Agnieszka doesn't research the Wood's curse so much as go into it directly, and the breaking happens through confrontation rather than discovery.\n\nNatsuki Takaya's *Fruits Basket* stretches that same structure across an entire multi-volume series. The Sohma zodiac curse turns out to be rooted in decades of specific family cruelty, and most of the series is spent earning the right to understand it before anyone can talk about ending it.",
  bestExamples: [
    "the-curse-of-chalion",
    "uprooted",
    "fruits-basket-vol-13-fruits-basket-13",
    "the-curse-of-tenth-grave",
    "skandar-and-the-skeleton-curse",
    "blood-witch-curse",
    "forsaken-relic",
  ],
  booksLikeGuides: [
    "the-curse-of-chalion",
    "uprooted",
    "tigana",
    "witch-world",
    "thornhedge",
    "spinning-silver",
    "a-court-of-thorns-and-roses",
  ],
  editorialFaqs: [
    {
      q: "Does breaking the curse have to restore things to how they were before?",
      a: "No, and the strongest versions usually insist it can't. Tigana's curse erases a conquered province's name and history from everyone who wasn't born there; breaking it can bring the memory back, but it can't undo the decades spent living without it. The Curse of Chalion treats restoration the same way: fixing the theological problem at the center of the curse doesn't erase what it already cost the people who suffered under it.",
    },
    {
      q: "Why do curse-breaking stories spend so much time on research instead of action?",
      a: "Because the curse usually can't be broken until it's understood correctly, and most of these stories are built around an early, wrong theory. Cazaril in The Curse of Chalion spends much of the book acting on an incomplete read of what's actually wrong before the real shape of the curse comes into focus. Skipping that step tends to produce an ending that undoes the curse without ever explaining why it worked in the first place.",
    },
  ],
};

export default trope;
