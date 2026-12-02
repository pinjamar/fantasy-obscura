import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: 'secret-identity',
  name: 'Secret Identity',
  category: 'plot',
  description:
    'A character hides who they truly are (by choice or circumstance).',
  intro:
    "J.K. Rowling's *Harry Potter and the Prisoner of Azkaban* uses the trope defensively. Sirius Black's identity as a convicted mass murderer is a lie the whole wizarding world believes, and clearing it means unraveling twelve years of settled history rather than just revealing a fact. James Islington's *The Will of the Many* uses the trope offensively instead. Vis Telimus builds and maintains a false identity on purpose, as the only way to survive inside an institution that would kill him for his real one, so every scene he's in is also a performance he can't afford to break.\n\nMatthew Stover's *Heroes Die* keeps the secret a matter of professional survival. Caine Riordan's double life as the actor Hari Michaelson only works because neither audience, the one watching his broadcasts or the one he fights in front of, ever sees both halves at once. Pierce Brown's *Morning Star* does the opposite with Darrow's identity as the Reaper of Mars. Once it's out, it stops being something he controls and becomes a symbol other people use for their own purposes.",
  bestExamples: [
    'harry-potter-and-the-prisoner-of-azkaban',
    'morning-star',
    'the-will-of-the-many',
    'heroes-die',
    'the-vor-game',
    'the-murderbot-diaries',
    'voyager',
  ],
  booksLikeGuides: [
    'the-will-of-the-many',
    'alanna',
    'artemis-fowl',
    'city-of-bones',
    'from-blood-and-ash',
    'heartless-hunter',
    'red-rising',
  ],
  editorialFaqs: [
    {
      q: 'Does the secret always have to be about the character\'s true power or status?',
      a: "No, sometimes the concealment is about survival rather than a dramatic reveal waiting to happen. The Will of the Many is built around Vis maintaining a false identity specifically because the truth would get him killed, not because the truth is more impressive. The Vor Game runs a lower-stakes version: Miles Vorkosigan's assumed identity is a tactical tool he puts on and takes off as the mission requires, not a secret he's been guarding his whole life.",
    },
    {
      q: "Why does revealing the secret usually make the character's situation worse, not better?",
      a: "Because concealment was doing structural work, not just hiding information. Morning Star shows this directly: once Darrow's identity as the Reaper is public, he stops being a person making choices and starts being a symbol other factions fight to control. The relief of being known rarely matches the cost of what everyone now expects from the person they know.",
    },
  ],
};

export default trope;
