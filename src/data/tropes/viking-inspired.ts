import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "viking-inspired", name: "Viking-Inspired World", category: "world-magic",
  description: "Norse-inspired fantasy setting.",
  intro: "John Gwynne's *The Shadow of the Gods* keeps the Norse fatalism literal. The gods already died in a war mortals barely remember, and their bones are now mined as a resource, which turns Ragnarok from myth into geology. Neil Gaiman's *Norse Mythology* goes the opposite direction and simply retells the source myths straight, keeping Odin's scheming and Loki's chaos exactly as uncomfortable and darkly funny as the Eddas present them, without filtering them through an invented fantasy plot.\n\nJohn Flanagan's *The Outcasts* drops the cosmic stakes almost entirely, following a group of exiled teenage trainees learning seamanship and loyalty on a Norse-inspired coastline where survival, not prophecy, is the daily concern. Juliet Marillier's *Wolfskin* slows the pace further still, building its Norse-adjacent warrior culture around oath-bound honor and slow-burning consequence rather than raids or battle.",
  bestExamples: [
    "the-shadow-of-the-gods",
    "the-outcasts",
    "norse-mythology",
    "wolfskin",
    "the-dark-north",
    "a-pilgrimage-of-swords",
    "the-immortal-renshai",
  ],
  booksLikeGuides: [
    "the-shadow-of-the-gods",
  ],
  editorialFaqs: [
    {
      q: "Does Viking-inspired fantasy need actual Norse gods on the page, or is the aesthetic enough on its own?",
      a: "The aesthetic carries plenty on its own. The Outcasts never puts a god on the page; its Norse-inspired world is built entirely from seamanship, exile, and brotherband culture, with no divine machinery required. The Shadow of the Gods goes the opposite way, making the dead gods' remains a literal mineable resource that drives the plot, so the mythology isn't backdrop, it's infrastructure.",
    },
    {
      q: "Why does Norse-inspired fantasy lean so heavily on fatalism compared to other mythological traditions?",
      a: "Because Ragnarok isn't a possible ending in Norse cosmology, it's a scheduled one, which changes what courage means inside the story. The Shadow of the Gods keeps that built-in doom explicit: characters already know the old gods lost a war nobody living witnessed, and act anyway. Norse Mythology plays the same fatalism straight from the source material, letting Odin's scheming and Loki's chaos run toward an ending the myths never pretend is avoidable.",
    },
  ],
};

export default trope;
