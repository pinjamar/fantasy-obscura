import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "fae-court-drama", name: "Fae Court Drama", category: "world-magic",
  description: "Story set in or around Fae courts with intrigue, deals, and glamour.",
  intro: "Sarah J. Maas's *A Court of Mist and Fury* builds its court politics around the gap between what the fae say and what they actually mean. Every bargain Feyre makes with the Night Court comes with unstated terms that only become visible once it's too late to renegotiate. Terry Pratchett's *The Wee Free Men* plays the same rules for comedy instead of danger: the Nac Mac Feegle keep every piece of fae logic, the insults, the debts, the literal interpretations of promises, but turn them into a running joke rather than a trap.\n\nPatricia Briggs's *Fire-Touched* treats fae courts as a rival government rather than a romantic setting, with their own diplomatic channels, treaties, and leverage that regularly collide with the human and werewolf politics running alongside them. C.L. Wilson's *King of Sword and Sky* ties its court intrigue to a binding mate-bond instead, so the politics and the romance are structurally the same problem rather than two separate plots running in parallel.",
  bestExamples: [
    "a-court-of-mist-and-fury",
    "the-eidolon",
    "fire-touched",
    "king-of-sword-and-sky",
    "the-wee-free-men",
    "gold",
    "the-king",
  ],
  booksLikeGuides: [
    "a-court-of-thorns-and-roses",
    "the-cruel-prince",
    "gild",
    "zodiac-academy-1-the-awakening",
    "throne-of-glass",
    "house-of-flame-and-shadow",
  ],
  editorialFaqs: [
    {
      q: "Do fae courts have to be dangerous or sinister to work as a setting?",
      a: "No, though most of the popular versions lean that way. The Wee Free Men proves the same fae logic, honor technicalities, literal promises, debts that can be called in unexpectedly, works just as well played for comedy as it does for menace in A Court of Mist and Fury. What makes it a fae court either way is that the rules are real and binding, not that they're frightening.",
    },
    {
      q: "Why do fae courts rely so heavily on deals and bargains instead of straightforward conflict?",
      a: "Because a fae court's power usually comes from precision rather than force. The fae who makes a promise is bound by its exact wording, not its spirit, so controlling the wording is the actual contest. Fire-Touched runs entire plotlines on this principle, where human and werewolf characters have to out-negotiate fae representatives who will honor a treaty to the letter while completely defeating its purpose.",
    },
  ],
};

export default trope;
