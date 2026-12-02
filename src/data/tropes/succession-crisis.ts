import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "succession-crisis", name: "Succession Crisis", category: "plot",
  description: "Conflict over who inherits power.",
  intro: "George R.R. Martin's *A Game of Thrones* turns succession into open war because none of the claims to the Iron Throne are clearly stronger than the others. Robert's brothers, the Lannisters behind Joffrey, and the exiled Targaryens all have a plausible case, and the plot is what happens when a throne has too many legitimate answers instead of none. Megan Whalen Turner's *The King of Attolia* runs the opposite problem. Eugenides is already king by every formal measure, and the entire book is about the fact that the nobility still doesn't accept him, so the crisis is about legitimacy in practice rather than competing bloodlines.\n\nRobin Hobb's *Assassin's Quest* keeps its protagonist entirely outside the line of succession. Fitz is illegitimate and can never inherit anything, which means the crisis isn't his to win, only his to shape from the margins. C.S. Pacat's *Kings Rising* resolves its succession crisis through alliance rather than elimination, with Damen and Laurent uniting two kingdoms' claims instead of one side defeating the other.",
  bestExamples: [
    "a-game-of-thrones",
    "assassins-quest",
    "the-king-of-attolia",
    "kings-rising",
    "empire-of-storms",
    "jade-war",
    "the-empire-of-gold",
  ],
  booksLikeGuides: [
    "a-game-of-thrones",
    "alanna",
    "artemis-fowl",
    "the-dragonbone-chair",
    "nine-princes-in-amber",
    "promise-of-blood",
    "jade-city",
  ],
  editorialFaqs: [
    {
      q: "Does a succession crisis require multiple claimants with roughly equal claims?",
      a: "No. The King of Attolia shows the opposite version: Eugenides has already won the formal argument by every legal standard, and the entire crisis is that the nobility refuses to treat the question as settled. A succession crisis is really a question of acceptance, and a single unchallenged claim can produce one just as easily as several competing ones.",
    },
    {
      q: "How is this different from a basic power struggle or civil war?",
      a: "A succession crisis is specifically about who has the right to rule, not just who has the strength to win. A Game of Thrones escalates into civil war, but the fighting is still downstream of a legitimacy question: whose claim to the Iron Throne the war is supposed to settle. Strip out the legitimacy question entirely, and you're left with a straightforward war for territory instead.",
    },
  ],
};

export default trope;
