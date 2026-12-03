import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "frozen-wasteland", name: "Frozen Wasteland", category: "world-magic",
  description: "Story in icy, unforgiving landscapes.",
  intro: "M.L. Wang's *The Sword of Kaigen* ties its frozen setting to martial tradition. The ice magic that defines Takayubi village is inseparable from decades of physical dueling discipline, so the cold isn't just a climate, it's the medium an entire warrior culture trains in. George R.R. Martin's *A Game of Thrones* treats cold as an encroaching threat instead, with the Wall holding back something that predates every human kingdom south of it, and the climate itself becoming a countdown nobody in power wants to take seriously.\n\nR.A. Salvatore's *The Crystal Shard* uses Icewind Dale's tundra as a filter for who can survive there at all, since the ten-towns settlements exist only because a handful of people are stubborn or desperate enough to live somewhere that kills carelessly. Mark Lawrence's *The Girl and the Stars* inverts that logic entirely, building an entire underclass society beneath the ice specifically because the world above has already decided who doesn't belong in it.",
  bestExamples: [
    "the-sword-of-kaigen",
    "a-game-of-thrones",
    "the-crystal-shard",
    "the-girl-and-the-stars",
    "spirit-walker",
    "the-ice-king",
    "children-of-the-dawnland",
  ],
  booksLikeGuides: [
    "a-game-of-thrones",
    "the-sword-of-kaigen",
    "the-golden-compass",
    "the-shadow-of-the-gods",
    "the-bear-and-the-nightingale",
    "emily-wildes-encyclopaedia-of-faeries",
    "the-lion-the-witch-and-the-wardrobe",
  ],
  editorialFaqs: [
    {
      q: "Does the setting have to be literally polar, or does \"frozen wasteland\" cover any severe winter landscape?",
      a: "It covers a range, and the best versions use the cold for different jobs. The Sword of Kaigen is set in a single mountain village with brutal winters rather than a polar wasteland, and the ice magic trained there matters more than the exact geography. The Crystal Shard goes further north in tone if not in map, treating Icewind Dale's tundra as genuinely lethal terrain that kills anyone unprepared for it, which is the harsher, more literal version of the trope.",
    },
    {
      q: "Why does the cold so often double as a test of character rather than just a setting?",
      a: "Because unlike most antagonists, winter doesn't negotiate, bribe, or make exceptions, so how a character handles it says something a human conflict can't. The Girl and the Stars uses that indifference structurally: the underlings exiled beneath the ice survive only through discipline and cooperation, with the cold itself never caring whether they succeed. A Game of Thrones keeps the same indifference at a civilizational scale, since nothing the Seven Kingdoms squabble over changes what's coming from beyond the Wall.",
    },
  ],
};

export default trope;
