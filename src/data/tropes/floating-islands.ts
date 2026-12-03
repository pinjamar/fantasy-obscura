import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "floating-islands", name: "Floating Islands", category: "world-magic",
  description: "Sky-bound landmasses and skyships.",
  intro: "Jim Butcher's *The Aeronaut's Windlass* turns altitude into open warfare. The Spire Albion's war with rival Spires is fought over control of the vertical city itself, floor by floor, with families' fortunes tied directly to how high up they live. Christelle Dabos's *The Storm of Echoes* treats its floating arks as isolated kingdoms instead of battlegrounds, each one ruled by a family spirit whose temperament shapes the politics below it rather than any military contest for altitude.\n\nMartha Wells's *The Siren Depths* keeps the sky as a biological fact rather than a built structure: the Raksura's flying colonies are won through the hierarchy of their own shapeshifting society, not architecture or decree. Kenneth Oppel's *Skybreaker* turns height into treasure instead of territory, sending its characters after a drifting derelict airship that nobody can safely reach, with altitude itself standing between them and the prize.",
  bestExamples: [
    "the-aeronauts-windlass",
    "the-storm-of-echoes",
    "skybreaker",
    "the-siren-depths",
    "reticence",
    "the-dragons-of-nova",
    "a-gathering-of-gargoyles",
  ],
  editorialFaqs: [
    {
      q: "Does the floating setting need a scientific explanation, or can it just be magic?",
      a: "Both approaches work, and the best examples don't apologize for whichever one they pick. The Aeronaut's Windlass never explains what keeps Spire Albion's crystal structure aloft; Butcher treats it as a fact of the world the characters have no more reason to question than gravity. Skybreaker goes the opposite direction, grounding its airships in period-appropriate gas-and-engine technology, so altitude becomes something that can fail, run out of fuel, or simply not be strong enough to reach a drifting wreck.",
    },
    {
      q: "Why do floating island stories lean so heavily on class and hierarchy?",
      a: "Because elevation is an unusually direct way to make status visible without saying it outright. The Aeronaut's Windlass ties a family's fortune to literally how high in the Spire they're permitted to live, so a character's address tells you their rank before they say a word. The Storm of Echoes does something similar at the level of entire societies: each ark's ruling family spirit sets the character of the whole floating territory beneath it, making the hierarchy a function of birth rather than effort.",
    },
  ],
};

export default trope;
