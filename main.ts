// wallet-horoscopes-20261203
// A zero-dependency Node program that picks the best one-line horoscope for a
// crypto wallet for next week, from eighteen original candidates, and writes
// the winner to /output/entry.txt.
//
// Craft learned from the research pass: a one-line joke is a two-part machine.
// The setup builds an expectation; the punchline breaks it with a surprise
// that still makes sense afterwards, and the surprising word goes last.
// Deadpan understatement beats a pun, specific wallet-week pains beat generic
// crypto talk, and every word has to earn its place.
//
// Deterministic: no randomness, no Date, no network, no model calls.
// Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

type Scores = {
  onSubject: number; // reads as next week's horoscope for a crypto wallet (x5)
  laugh: number; // makes a tired degen laugh out loud (x4)
  painfullyTrue: number; // names small hopes and losses without explaining them (x3)
  tight: number; // one line, every word earning its place (x2)
  fresh: number; // fresh phrasing, no stock astrology or trading slang (x1)
};

type Candidate = {
  text: string;
  scores: Scores;
  why: Record<keyof Scores, string>;
};

const WEIGHTS: Scores = {
  onSubject: 5,
  laugh: 4,
  painfullyTrue: 3,
  tight: 2,
  fresh: 1,
};

const CANDIDATES: Candidate[] = [
  {
    text: "Next week your wallet finally pumps — the gas fee to move it costs more than the pump.",
    scores: { onSubject: 10, laugh: 9, painfullyTrue: 10, tight: 9, fresh: 9 },
    why: {
      onSubject: "Opens on next week, subject is the wallet itself.",
      laugh: "The pump is real, then the fee eats it; the second 'pump' is the joke.",
      painfullyTrue: "Gas fees devouring a small gain is every small wallet's week.",
      tight: "The repeated 'pump' does the work of a whole clause; nothing else to cut.",
      fresh: "'Pumps' is twisted into a bill, not a boast.",
    },
  },
  {
    text: "Next week your dead coin stays flat for six days, then on Sunday it stays flat faster.",
    scores: { onSubject: 10, laugh: 9, painfullyTrue: 9, tight: 9, fresh: 9 },
    why: {
      onSubject: "A week-long forecast for a coin sitting in the wallet.",
      laugh: "'Flat faster' is nonsense that sounds exactly like a market update.",
      painfullyTrue: "The dead coin that never moves is a wallet's oldest resident.",
      tight: "The setup earns the absurd final word; nothing else to cut.",
      fresh: "No zodiac, no slang; the joke is the adverb.",
    },
  },
  {
    text: "Next week you check the chart at 3am; your portfolio is the only thing still asleep.",
    scores: { onSubject: 10, laugh: 8, painfullyTrue: 10, tight: 9, fresh: 8 },
    why: {
      onSubject: "Next week, a named wallet-week ritual: the 3am chart check.",
      laugh: "The portfolio sleeps while its owner cannot; the roles are swapped.",
      painfullyTrue: "Checking the chart at 3am is the degen's bedtime story.",
      tight: "One semicolon, no wasted syllable.",
      fresh: "Sleeplessness framed as the portfolio's good habit.",
    },
  },
  {
    text: "Next week your portfolio turns green for eleven minutes, all of them while you sleep.",
    scores: { onSubject: 10, laugh: 8, painfullyTrue: 10, tight: 9, fresh: 8 },
    why: {
      onSubject: "A dated forecast for the portfolio's whole week.",
      laugh: "Eleven minutes of green, scheduled precisely when nobody can enjoy it.",
      painfullyTrue: "Every gain seems to happen while you are not watching.",
      tight: "'Eleven minutes' is doing all the comedy; nothing else to cut.",
      fresh: "Green is a colour here, not a slogan.",
    },
  },
  {
    text: "Next week your wallet gains eleven dollars and pays twelve in fees to move them somewhere safer.",
    scores: { onSubject: 10, laugh: 9, painfullyTrue: 9, tight: 8, fresh: 8 },
    why: {
      onSubject: "Next week, the wallet's balance is the whole subject.",
      laugh: "A profit that costs more than it is worth, filed under safety.",
      painfullyTrue: "Moving coins to 'safety' and paying for the privilege is routine.",
      tight: "'Somewhere safer' lands the irony; the sentence earns its length.",
      fresh: "The joke is arithmetic, not astrology.",
    },
  },
  {
    text: "Next week you sell at the exact bottom, then watch it recover while your coffee gets cold.",
    scores: { onSubject: 10, laugh: 8, painfullyTrue: 10, tight: 8, fresh: 8 },
    why: {
      onSubject: "Next week's trade, told as a forecast.",
      laugh: "The recovery is watched, not enjoyed; the coffee gets the eulogy.",
      painfullyTrue: "Selling the bottom is the wallet's most reliable skill.",
      tight: "The cold coffee is the quiet punch; no word is spare.",
      fresh: "No chart jargon; the loss is measured in coffee.",
    },
  },
  {
    text: "Next week dust in your wallet becomes your largest holding, by percentage and by dignity.",
    scores: { onSubject: 10, laugh: 8, painfullyTrue: 9, tight: 9, fresh: 9 },
    why: {
      onSubject: "The wallet's holdings are the forecast.",
      laugh: "'By dignity' promotes dust to a portfolio strategy.",
      painfullyTrue: "Unspendable dust really does outlast everything else.",
      tight: "'Dignity' is the whole punchline; nothing else to cut.",
      fresh: "Dust as a largest holding is a new image.",
    },
  },
  {
    text: "Next week the coin you forgot in 2021 finally moves — three cents, in the wrong direction.",
    scores: { onSubject: 10, laugh: 8, painfullyTrue: 9, tight: 9, fresh: 8 },
    why: {
      onSubject: "A dated forecast for one forgotten coin.",
      laugh: "'Finally moves' promises hope, then delivers three cents downhill.",
      painfullyTrue: "Forgotten coins only ever move when it hurts.",
      tight: "The dash hides the twist until the end; nothing else to cut.",
      fresh: "The punch is a price, not a planet.",
    },
  },
  {
    text: "Next week your wallet's luck changes: the coin you sold moons, the one you kept learns to nap.",
    scores: { onSubject: 10, laugh: 8, painfullyTrue: 9, tight: 8, fresh: 8 },
    why: {
      onSubject: "Next week, the wallet's luck is the forecast.",
      laugh: "The sold coin celebrates; the kept coin takes a nap.",
      painfullyTrue: "Sold coins rise, kept coins sleep — the oldest wallet law.",
      tight: "Two clauses, one reversal; nothing else to cut.",
      fresh: "'Learns to nap' gives the dead coin a personality.",
    },
  },
  {
    text: "Next week an airdrop arrives worth four dollars and costs five to claim.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 9, tight: 10, fresh: 8 },
    why: {
      onSubject: "Next week's airdrop, a wallet event.",
      laugh: "Free money that charges a dollar is the whole joke.",
      painfullyTrue: "Claim fees eating airdrops is a weekly wallet tax.",
      tight: "Nothing left to cut; the arithmetic is the joke.",
      fresh: "The joke is the balance sheet.",
    },
  },
  {
    text: "Next week you promise yourself one last trade, and your wallet believes you for the seventh time.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 10, tight: 8, fresh: 8 },
    why: {
      onSubject: "Next week's trading vow, forecast as a habit.",
      laugh: "'For the seventh time' turns a promise into a running gag.",
      painfullyTrue: "'One last trade' is never the last trade.",
      tight: "The count at the end is the punch; nothing else to cut.",
      fresh: "The wallet as the trusting party is a fresh angle.",
    },
  },
  {
    text: "Next week you set a price alert, then mute it, then set another one to apologize to the first.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 9, tight: 8, fresh: 9 },
    why: {
      onSubject: "Next week's alerts are a wallet ritual.",
      laugh: "Alerts apologizing to each other is a small office drama.",
      painfullyTrue: "Muting your own alerts is a survival strategy.",
      tight: "The triple beat carries the joke; nothing else to cut.",
      fresh: "Alerts with manners is a new image.",
    },
  },
  {
    text: "Next week you buy the dip; the dip brings a friend, and the friend brings a basement.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 9, tight: 8, fresh: 8 },
    why: {
      onSubject: "Next week's buy, forecast as a social event.",
      laugh: "The dip has friends; the basement is where the party ends.",
      painfullyTrue: "Every dip has a smaller dip underneath it.",
      tight: "Three beats, one landing; nothing else to cut.",
      fresh: "A dip with a social life is not the usual phrasing.",
    },
  },
  {
    text: "Next week the chart draws a perfect cup and handle; your wallet drinks from neither.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 8, tight: 9, fresh: 9 },
    why: {
      onSubject: "Next week's chart pattern, read for the wallet.",
      laugh: "A perfect pattern, and the wallet is too polite to drink.",
      painfullyTrue: "Perfect patterns rarely pay the person watching them.",
      tight: "'Neither' closes it cleanly; nothing else to cut.",
      fresh: "The pattern is furniture, not a promise.",
    },
  },
  {
    text: "Next week you tell friends you are early, while your wallet quietly files that under fiction.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 8, tight: 9, fresh: 9 },
    why: {
      onSubject: "Next week's self-image, audited by the wallet.",
      laugh: "'Files that under fiction' makes the wallet a librarian of lies.",
      painfullyTrue: "Everyone is early until the wallet checks the receipts.",
      tight: "'Fiction' is the verdict; nothing else to cut.",
      fresh: "The wallet as a filing clerk is a new voice.",
    },
  },
  {
    text: "Next week a stranger's token moons, and yours sends a postcard from the same price.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 8, tight: 9, fresh: 8 },
    why: {
      onSubject: "Next week's market, seen from one wallet.",
      laugh: "A postcard from the same price is a holiday that never leaves.",
      painfullyTrue: "Other people's coins move; yours writes home instead.",
      tight: "The postcard is the whole image; nothing else to cut.",
      fresh: "A stagnant coin as a tourist is a fresh picture.",
    },
  },
  {
    text: "Next week you approve a transaction in two seconds, then spend three days wondering what exactly you approved.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 9, tight: 8, fresh: 8 },
    why: {
      onSubject: "Next week's approval, a wallet chore.",
      laugh: "Two seconds to sign, three days of doubt; the ratio is the joke.",
      painfullyTrue: "Blind approvals are signed, then regretted, all week.",
      tight: "'Exactly' carries the dread; nothing else to cut.",
      fresh: "The punch is the paperwork, not the price.",
    },
  },
  {
    text: "Next week you read the whitepaper twice, nod wisely, and keep the coin that has never once moved.",
    scores: { onSubject: 9, laugh: 8, painfullyTrue: 8, tight: 8, fresh: 8 },
    why: {
      onSubject: "Next week's research, aimed at one coin.",
      laugh: "Two careful reads, a wise nod, zero lessons learned.",
      painfullyTrue: "Reading more and holding the same dead coin is familiar.",
      tight: "'Never once moved' is the confession; nothing else to cut.",
      fresh: "Diligence as the setup for loyalty to a dead coin.",
    },
  },
];

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function totalScore(c: Candidate): number {
  return (
    c.scores.onSubject * WEIGHTS.onSubject +
    c.scores.laugh * WEIGHTS.laugh +
    c.scores.painfullyTrue * WEIGHTS.painfullyTrue +
    c.scores.tight * WEIGHTS.tight +
    c.scores.fresh * WEIGHTS.fresh
  );
}

function validate(text: string): void {
  const chars = [...text].length;
  const words = wordCount(text);
  if (chars < 1 || chars > 140) {
    throw new Error(`winner is ${chars} chars, must be 1-140`);
  }
  if (words > 20) {
    throw new Error(`winner is ${words} words, must be at most 20`);
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("winner must be a single non-blank line");
  }
}

const ranked = [...CANDIDATES]
  .map((c) => ({ ...c, total: totalScore(c) }))
  .sort((a, b) => b.total - a.total || a.text.length - b.text.length);

console.log("Wallet horoscopes for next week — ranked by judge criteria");
console.log("Weights: onSubject x5, laugh x4, painfullyTrue x3, tight x2, fresh x1 (max 150)");
console.log("");
for (const [i, c] of ranked.entries()) {
  const s = c.scores;
  console.log(
    `#${i + 1}  ${c.total}/150  (${[...c.text].length} chars, ${wordCount(c.text)} words)  ${c.text}`,
  );
  console.log(
    `     subject ${s.onSubject} · laugh ${s.laugh} · true ${s.painfullyTrue} · tight ${s.tight} · fresh ${s.fresh}`,
  );
  for (const key of ["onSubject", "laugh", "painfullyTrue", "tight", "fresh"] as const) {
    console.log(`     - ${key}: ${c.why[key]}`);
  }
}

const winner = ranked[0];
validate(winner.text);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log("");
console.log(`Winner: ${winner.text}`);
console.log(
  `Winner: ${winner.total}/150, ${[...winner.text].length} chars, ${wordCount(winner.text)} words — written to /output/entry.txt`,
);
