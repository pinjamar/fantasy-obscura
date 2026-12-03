import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "underground-city", name: "Underground City", category: "world-magic",
  description: "Civilization beneath the surface.",
  intro: "Jeanne DuPrau's *The City of Ember* treats its underground city as an entire closed world. Ember's residents don't know there's a surface at all, so the city isn't hiding from anything, it simply is the whole of reality as far as anyone there has ever been told. Hugh Howey's *Wool* makes that same ignorance deliberate and enforced: Silo residents are told the outside air is lethal, and the entire social order depends on nobody being able to verify that claim for themselves.\n\nSuzanne Collins's *Gregor the Overlander* keeps the underground world in active contact with the surface instead, with Gregor moving between New York City and the Underland's talking-rat politics in the same afternoon. R.A. Salvatore's *Starlight Enclave* goes a different direction entirely, building Menzoberranzan's drow society around rigid clan hierarchy and open brutality, a civilization that works precisely because its underground isolation lets that brutality go unchecked.",
  bestExamples: [
    "the-city-of-ember-the-books-of-ember-1",
    "gregor-the-overlander",
    "starlight-enclave",
    "wool",
    "chains-of-obsidian",
    "vampire-mountain",
    "a-hero-for-wondla",
  ],
  editorialFaqs: [
    {
      q: "Does an underground city need to be hiding from something on the surface, or can it exist for other reasons?",
      a: "It doesn't have to be fleeing anything. The City of Ember exists because its builders planned it as a timed refuge from a catastrophe the residents no longer remember the details of; nobody there is actively hiding, they simply don't know the surface is survivable again. Starlight Enclave's Menzoberranzan is underground by cultural and religious choice rather than crisis. Drow society builds downward because that's where Lolth's worship and clan hierarchy are rooted, not because the surface is unsafe for them specifically.",
    },
    {
      q: "Why do underground cities so often double as a form of surveillance or control?",
      a: "Because an enclosed space makes information easy to ration. Wool's Silo keeps its residents compliant by controlling the only available account of what's outside, and the entire plot turns on someone finally testing that account against reality. Gregor the Overlander runs the opposite setup: the Underland's various species already know exactly what's beyond their tunnels, so the tension comes from active diplomacy and warfare between factions rather than enforced ignorance.",
    },
  ],
};

export default trope;
