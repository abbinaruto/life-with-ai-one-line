// One Line, Real Laughs: Life With AI Assistants
// One line, at most 140 characters: a recognisable moment of
// daily life with an AI assistant, turned once, tightly.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  moment: string;
  turn: string;
}

const candidates: Candidate[] = [
  {
    line: "Living with an AI assistant means saying 'as an AI' back to it whenever I don't want to do the dishes.",
    moment: "AI assistant",
    turn: "don't want to do the dishes",
  },
  {
    line: "My AI assistant remembers everything I've ever told it, except the one thing I asked it to remember yesterday.",
    moment: "AI assistant remembers",
    turn: "remember yesterday",
  },
  {
    line: "I asked my AI to make my emails sound smarter; now my mum thinks I've been replaced by a very polite lawyer.",
    moment: "asked my AI",
    turn: "very polite lawyer",
  },
];

// Gate first (1-140 chars, one line), then the recognisable
// assistant moment and the turn, both inside the line itself.
function score(c: Candidate): number {
  if (c.line.length < 1 || c.line.length > 140) return -1;
  if (c.line.includes("\n")) return -1;
  let s = 0;
  if (c.line.includes(c.moment)) s += 4;
  if (c.line.endsWith(c.turn + ".")) s += 4;
  if (c.line.includes("AI")) s += 2;
  s += Math.max(0, (150 - c.line.length) / 100);
  return Math.floor(s);
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const chosen = ranked[0];
if (score(chosen) < 10) throw new Error("no candidate meets the brief");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen.line + "\n", "utf8");
console.log(chosen.line);
console.log(`(${chosen.line.length} chars)`);
