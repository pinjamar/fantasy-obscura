import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "tournament-arc", name: "Tournament Arc", category: "plot",
  description: "Competition determining strength or fate.",
  intro: "Rebecca Yarros's *Fourth Wing* makes the tournament lethal and transparent: everyone at Basgiath knows the war games can kill them, and the ranking system exists specifically to thin out who gets to keep flying dragons. Orson Scott Card's *Ender's Game* keeps the stakes hidden instead. Ender spends years believing Battle School's tournaments are training simulations, and the trope's real tension turns out to be how much of the competition was never a game at all.\n\nPierce Brown's *Red Rising* runs its Institute trials as an openly political sorting mechanism. Rank in the competition translates directly into real command and real power once it ends, so every match is also a career move. Tamsyn Muir's *Gideon the Ninth* goes the other way, dropping its competitors into trials with rules nobody fully explains, so figuring out what's actually being tested is as much the challenge as winning it.",
  bestExamples: [
    "fourth-wing",
    "red-rising",
    "the-hunger-games",
    "nevernight",
    "gideon-the-ninth",
    "enders-game",
    "unseen-academicals",
  ],
  booksLikeGuides: [
    "fourth-wing",
    "red-rising",
    "the-hunger-games",
    "nevernight",
    "gideon-the-ninth",
    "enders-game",
    "alanna",
  ],
  editorialFaqs: [
    {
      q: "Does the tournament have to be a literal competition with brackets and matches?",
      a: "No, the structure can be looser than that. Gideon the Ninth frames its trials as a set of locked-room puzzles rather than head-to-head matches, and Ender's Game disguises its tournament as ordinary training simulations for most of the book. What makes it a tournament arc is the ranking and elimination pressure, not the specific shape of the contest.",
    },
    {
      q: "Why do so many tournament arcs double as a way to sort the cast into future allies and enemies?",
      a: "Because competing side by side is an efficient way to show who a character actually is under pressure, before the main plot needs them to be anything specific. Fourth Wing uses the war games to establish who Violet can trust long before the larger conflict requires her to know. Red Rising does the same with the Institute, where alliances made out of necessity during the trials become the political relationships that drive the rest of the series.",
    },
  ],
};

export default trope;
