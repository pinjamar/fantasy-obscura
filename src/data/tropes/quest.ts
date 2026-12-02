import type { PublicTrope } from '../trope-types';

const trope: PublicTrope = {
  slug: "quest", name: "Quest", category: "plot",
  description: "A journey to achieve a specific goal.",
  intro: "Robert Jordan's *The Eye of the World* runs the classic version of the trope: a small group leaves a sheltered village with a known destination and a clear threat behind them, and the story's pleasure is watching the road get harder exactly as expected. Patrick Rothfuss's *The Name of the Wind* breaks that shape. Kvothe isn't moving toward a fixed destination so much as backward into his own history, and the quest only becomes legible in retrospect, once the frame narrative reveals what he was actually looking for the whole time.\n\nPierce Brown's *Red Rising* keeps the goal singular and declared from the first chapter, which lets the story deliver a full quest arc inside one book. Steven Erikson's *Gardens of the Moon* does the opposite, scattering a dozen point-of-view characters across a continent without ever stating what any of them are actually pursuing until their separate threads start to connect.",
  bestExamples: ["the-way-of-kings", "the-final-empire", "the-eye-of-the-world", "red-rising", "gardens-of-the-moon", "the-name-of-the-wind", "the-lies-of-locke-lamora"],
  booksLikeGuides: ["the-way-of-kings", "the-final-empire", "red-rising", "the-eye-of-the-world", "the-name-of-the-wind", "the-lies-of-locke-lamora", "gardens-of-the-moon"],
  editorialFaqs: [
    { q: "Do all quest fantasy books follow the same structure?", a: "No, the quest is a container that holds almost anything. Some are linear pilgrimages (Lord of the Rings). Others are multi-layered investigations where the protagonist doesn't know what they're actually seeking until they find it (Name of the Wind). Some quests are military campaigns with a tactical objective; others are personal journeys with no defined destination. The structure is the goal, not the path." },
    { q: "Which quest fantasy is best for readers who want the whole arc in one book?", a: "Red Rising by Pierce Brown is one of the most self-contained quest narratives in recent fantasy: the objective is clear from page one and the story delivers a complete arc in a single volume, even if the trilogy continues it. Kings of the Wyld by Nicholas Eames is another standout single-volume quest: retired mercenaries, one last job, completely satisfying on its own." },
  ],
};

export default trope;
