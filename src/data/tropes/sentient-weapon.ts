import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "sentient-weapon", name: "Sentient Weapon", category: "world-magic",
  description: "A weapon with its own consciousness.",
  intro: "Michael Moorcock's *Elric: The Stealer of Souls* makes its sentient weapon parasitic. Stormbringer feeds on the souls of everyone it kills, including people Elric never meant to harm, and the sword's hunger frequently overrides whatever its wielder actually intends. T. Kingfisher's *Swordheart* flips the relationship into partnership: Sarkis is a soul bound inside a blade rather than a hungry force animating one, and he argues, jokes, and gives actual consent about how the sword gets used.\n\nGareth Hanrahan's *The Sword Unbound* treats its weapon as a repository of memory rather than appetite or personality. The blade carries the accumulated history of everyone who's wielded it before, which the current bearer has to reckon with as much as any living mentor. Larry Correia's *Son of the Black Sword* keeps the danger explicit: the Black Sword actively demands violence to be satisfied, and refusing it has consequences the wielder can't simply ignore.",
  bestExamples: [
    "elric-the-stealer-of-souls",
    "swordheart",
    "son-of-the-black-sword",
    "diamantine",
    "the-sword-unbound",
    "teckla",
    "dogs-of-war",
  ],
  booksLikeGuides: [
    "elric-of-melnibon",
    "the-way-of-kings",
    "warbreaker",
  ],
  editorialFaqs: [
    {
      q: "Does a sentient weapon need to talk out loud to count, or can it just have an implied will?",
      a: "It doesn't need a voice. Stormbringer never holds a conversation with Elric; its will comes through as hunger and compulsion, a pull toward violence that Elric frequently can't resist rather than a request he can refuse. Swordheart makes the opposite choice explicit: Sarkis is a fully speaking character bound inside the blade, with opinions, jokes, and the ability to say no.",
    },
    {
      q: "Why do sentient weapon stories so often focus on consent and refusal instead of just raw power?",
      a: "Because a tool that can say no raises a question ordinary weapons can't: whether the wielder actually has the right to use it at all. The Sword Unbound makes its bearer reckon with the memories and judgment of everyone who held the blade before him, not just its sharpness. Son of the Black Sword keeps the stakes more adversarial, since the Black Sword actively demands violence to be satisfied, and refusing it has consequences the wielder can't simply walk away from.",
    },
  ],
};

export default trope;
