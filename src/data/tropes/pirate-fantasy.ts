import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "pirate-fantasy", name: "Pirate Fantasy", category: "world-magic",
  description: "Seafaring adventures and sea raiders.",
  intro: "Brandon Sanderson's *Tress of the Emerald Sea* plays the premise relatively gently: Tress sails literal spore-seas on a borrowed ship with a scrappy crew, and the danger comes from the setting's strange physics more than from other people. Scott Lynch's *Red Seas Under Red Skies* goes the opposite direction, turning two con artists who've never sailed a day in their lives into actual pirates mid-book, so the story becomes as much about faking competence at sea as using it.\n\nRobin Hobb's *Ship of Magic* keeps the piracy as a last resort rather than a choice: the Vestrit family turns to slave-trading and raiding only because legitimate trade has already failed them, and the book treats that slide as a moral collapse rather than an adventure. Chris Wooding's *The Black Lung Captain* stays squarely in adventure mode, sending its scrappy airship crew after a cursed relic with the kind of banter-heavy crew dynamic that makes the danger feel survivable.",
  bestExamples: [
    "tress-of-the-emerald-sea",
    "red-seas-under-red-skies",
    "ship-of-magic",
    "the-black-lung-captain",
    "of-sea-and-shadow",
    "the-bone-ships-wake",
    "slaves-of-socorro",
  ],
  editorialFaqs: [
    {
      q: "Does pirate fantasy require an actual ocean, or do skyship and airship pirates count?",
      a: "They count, and the genre treats the ship as the real unit of identity either way. The Black Lung Captain puts its pirates in the air rather than on water, but the crew dynamic, the outlaw status, and the treasure-hunting structure are identical to any sea-based version. Tress of the Emerald Sea keeps the water but changes its physics entirely, sailing over seas of magical spores instead of water, which matters less to the story than the fact that Tress is sailing on a ship with people she has to learn to trust.",
    },
    {
      q: "Why does piracy in fantasy so often start as something else, like a heist or a trade voyage, instead of starting as piracy?",
      a: "Because piracy chosen from the start doesn't carry the same weight as piracy arrived at. Red Seas Under Red Skies turns two con artists into pirates mid-book, so the story becomes about faking competence at something they never intended to do for real. Ship of Magic makes piracy a last resort for a failing trading family, which frames the same outlaw life as a moral collapse rather than an adventure, a very different read on the identical choice.",
    },
  ],
};

export default trope;
