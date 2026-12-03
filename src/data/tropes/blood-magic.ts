import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "blood-magic", name: "Blood Magic", category: "world-magic",
  description: "Magic powered by blood sacrifice.",
  intro: "In *Written in Red*, Anne Bishop makes blood magic a one-way transaction. The Blood Prophets see the future only by cutting themselves, and the clearer the vision, the worse the wound it takes to get it. Anne Rice's *The Queen of the Damned* runs the same substance through a completely different system: vampire blood is currency and inheritance at once, and drinking it transfers power up and down a hierarchy, so the question isn't what a vision costs but how much older, stronger blood a vampire can get access to.\n\nSusan Dennard's *Bloodwitch* strips the sacrifice out of the equation entirely. Aeduan's blood magic lets him smell lies and heal wounds that would kill anyone else, a private, almost clinical ability instead of a price paid to a god or a hierarchy. Maria V. Snyder's *Spy Glass* reverses who the magic serves: Opal's own blood is used against her, to bind and control her, turning the usual cost-for-power exchange into a form of captivity instead.",
  bestExamples: [
    "bloodwitch",
    "children-of-fallen-gods",
    "written-in-red",
    "the-queen-of-the-damned",
    "born-of-blood-and-ash",
    "spy-glass",
    "blood-debt",
  ],
  booksLikeGuides: [
    "empire-of-the-vampire",
    "from-blood-and-ash",
    "the-poppy-war",
    "blood-song",
    "twilight",
    "kingdom-of-the-wicked",
    "elric-of-melnibon",
  ],
  editorialFaqs: [
    {
      q: "Does blood magic always require a willing sacrifice?",
      a: "No, some of the most memorable versions take the choice away entirely. In Spy Glass, Opal's blood is used against her, without her consent, to control her rather than empower her. Written in Red keeps the sacrifice technically voluntary but makes it compulsive: the Blood Prophets cut themselves because the visions are the only thing that makes the compulsion stop, which is its own kind of consent problem.",
    },
    {
      q: "What separates blood magic from vampirism?",
      a: "Vampirism is usually one specific application of it: drinking blood for power or survival, as in The Queen of the Damned. Blood magic is the broader category, and it includes systems where no one drinks anything at all. Bloodwitch's Aeduan never consumes blood; his magic runs on scent and touch, which is still blood magic by the trope's own logic even though it looks nothing like a vampire's.",
    },
  ],
};

export default trope;
