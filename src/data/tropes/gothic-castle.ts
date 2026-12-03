import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "gothic-castle", name: "Gothic Castle", category: "world-magic",
  description: "Dark castle-centered narrative.",
  intro: "Adalyn Grace's *Belladonna* makes the castle an extension of its owner's fate. Thorn Grove's locked wings and unexplained deaths are tangled up with Signa's own relationship with Death himself, so uncovering the manor's secrets means uncovering what Death actually wants from her. Jessica Day George's *Thursdays with the Crown* flips the premise into something closer to an ally: Castle Glower is a conscious, protective structure that rearranges its own rooms and staircases to reward or punish the people living inside it, with mischief rather than menace behind every change.\n\nChris Wraight's *Warhawk* strips out the domestic intimacy entirely and turns the gothic fortress into the stakes of total war, with the Imperial Palace's black spires and sealed vaults becoming something armies die over rather than something a single family lives inside. Terry Pratchett's *Maskerade* keeps the scale small and the tone light, with the haunted Ankh-Morpork Opera House's secret passages and masked phantom played for comedy instead of dread.",
  bestExamples: [
    "belladonna-belladonna",
    "house-of-salt-and-sorrows",
    "thursdays-with-the-crown",
    "warhawk",
    "the-shining",
    "maskerade",
    "dark-triumph",
  ],
  booksLikeGuides: [
    "house-of-salt-and-sorrows",
    "mexican-gothic",
    "piranesi",
    "the-starless-sea",
    "sorcery-of-thorns",
    "jonathan-strange-mr-norrell",
  ],
  editorialFaqs: [
    {
      q: "Does the gothic castle have to be sentient or magical to count, or can an ordinary building carry the trope?",
      a: "An ordinary building can carry it as long as the story treats its architecture as an active force rather than scenery. The Shining never gives the Overlook Hotel the literal supernatural intent that Thursdays with the Crown gives Castle Glower, but Stephen King still makes its corridors and sealed rooms feel like they're working against the Torrance family specifically. Thursdays with the Crown is the more literal version, since Castle Glower genuinely rearranges itself on purpose.",
    },
    {
      q: "Why do gothic castle stories spend so much time on the building's history instead of its current danger?",
      a: "Because the history is usually the source of the current danger, not separate from it. Belladonna withholds what actually happened in Thorn Grove's past for most of the book, and the present-day mystery only resolves once that history comes out. Dark Triumph works the same way at a smaller scale: the convent and ducal court's buried history is what makes the current intrigue dangerous rather than just political.",
    },
  ],
};

export default trope;
