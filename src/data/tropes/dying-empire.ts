import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "dying-empire", name: "Dying Empire", category: "world-magic",
  description: "An empire in decline.",
  intro: "Steven Erikson's *Deadhouse Gates* shows the Malazan Empire under pressure from outside: an army has to cross a hostile desert under siege while the empire's hold on the region collapses around them in real time. Joe Abercrombie's *The Trouble with Peace* moves the collapse indoors. The Union isn't losing a war, it's losing its own argument with itself, as reformers and reactionaries fight over what the empire's decline is even supposed to mean.\n\nBrandon Sanderson's *Oathbringer* stretches the decline back thousands of years, revealing that Roshar's current powers are living in the wreckage of a much older order that fell apart in a cataclysm nobody alive remembers firsthand. Christopher Ruocchio's *Howling Dark* takes the opposite approach: the Sollan Empire isn't falling by any visible measure, and the horror is that its cruelty is simply what keeping an empire that large running actually requires.",
  bestExamples: [
    "oathbringer",
    "deadhouse-gates",
    "the-trouble-with-peace",
    "howling-dark",
    "the-blinding-knife",
    "esrahaddon",
    "jaghatai-khan-warhawk-of-chogoris",
  ],
  booksLikeGuides: [
    "elric-of-melnibon",
    "foundation",
    "promise-of-blood",
    "horus-rising",
    "gardens-of-the-moon",
    "the-blade-itself",
    "empire-of-silence",
  ],
  editorialFaqs: [
    {
      q: "Does the empire actually have to fall for this trope to work?",
      a: "No, and some of the most effective versions never let it fall on the page at all. Howling Dark keeps the Sollan Empire fully intact and still expanding; the story's interest is in what that intact empire is willing to do to stay that way, not in watching it collapse. The Trouble with Peace is closer to the traditional version, with the Union's institutions visibly buckling under reformers and reactionaries who can't agree on anything except that the old order is already gone.",
    },
    {
      q: "How is a dying empire different from a kingdom in a succession crisis?",
      a: "Scale and timeline, mostly. A succession crisis is a specific, often short argument about who inherits power next. A dying empire is a slower, structural failure, where the institutions themselves stop working as designed regardless of who's nominally in charge. Oathbringer runs both at once: Roshar's current political crises sit on top of an empire-scale collapse that happened so long ago nobody alive remembers the empire that fell.",
    },
  ],
};

export default trope;
