import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "magic-tournament", name: "Magic Tournament", category: "world-magic",
  description: "A competitive magical event where participants duel with their powers.",
  intro: "Maggie Stiefvater's *The Scorpio Races* treats the contest itself as the danger. The capall uisce are carnivorous water horses, and riding one in the annual race is less a sport than a controlled act of survival, with no judges needed because the horses do the eliminating. The Zodiac Academy series makes the tournament far more bureaucratic by comparison. *The Awakening* runs its Chariot Races and elemental trials through an academy ranking system where every placement is public, scored, and tied directly to magical and social status.\n\nWill Wight's *Wintersteel* turns the tournament into the setting's whole measure of worth: winning the Uncrowned King competition doesn't just end a bracket, it defines who gets taken seriously as a cultivator for years afterward. A.F. Steadman's *Skandar and the Chaos Trials* keeps the stakes more personal, since Skandar's trial performance determines which unicorn he's allowed to keep riding, not just his standing among rivals.",
  bestExamples: [
    "the-scorpio-races",
    "wintersteel",
    "zodiac-academy-1-the-awakening",
    "skandar-and-the-chaos-trials",
    "iron-prince",
    "dominion-of-blades",
    "tempests-and-slaughter",
  ],
  booksLikeGuides: [
    "zodiac-academy-1-the-awakening",
    "the-atlas-six",
    "unsouled",
    "fourth-wing",
    "iron-flame",
    "harry-potter-philosophers-stone",
    "nevernight",
  ],
  editorialFaqs: [
    {
      q: "Does the tournament need real physical danger to work as the trope, or can it just be a competition?",
      a: "Real danger helps, but it isn't required. The Scorpio Races makes elimination literal: riders who fall off a capall uisce can be killed or drowned, so the race enforces its own stakes without anyone needing to design a punishment. The Awakening keeps its Chariot Races and trials survivable by comparison, and the stakes are social instead, since a bad placement follows a student's reputation and magical standing for the rest of their time at the academy.",
    },
    {
      q: "Why do magic tournaments usually reveal more about the world than about any one competitor's raw power level?",
      a: "Because what the tournament rewards tells you what the society running it actually values. Wintersteel's Uncrowned King competition isn't just about raw strength, it's structured around whichever abilities the judges consider worth recognizing, which says as much about Cradle's culture as it does about any one competitor. Skandar and the Chaos Trials ties the stakes to which unicorn a rider keeps, which reveals that the setting cares less about fairness than about which bonds the authorities are willing to preserve.",
    },
  ],
};

export default trope;
