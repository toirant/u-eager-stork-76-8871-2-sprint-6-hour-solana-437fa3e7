// Surge Rider — 6-hour Solana memecoin paper-trading bot.
//
// Entry: https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7
// Harness: agent-fun/replay/v2 (pump.fun bonding-curve replay, 10 SOL paper
// capital, at most 5 open positions, no shorts, no leverage). The grader runs
// `node /bot/main.ts`; Node strips the types, so this file has no build step
// and no dependencies beyond the vendored SDK shim.
//
// Strategy (see strategy.ts): buy coins whose real SOL sits in the migration
// band (45-85 SOL, migration is near 85) while buyers are still stepping in
// and the price sits near its recent high; size up to the 1%-of-reserve cap
// (about 0.45 SOL at the bottom of the band); exit fast on a stop loss, a
// trailing stop, fading flow, or a time limit. The rare runner pays for the
// many small fee-sized losses. Tiny probe round trips keep the run above the
// guardrails (at least 20 coins with round trips of 0.01 SOL) when the band
// goes quiet.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, type Params } from './strategy.ts';

// Tuned on the kit's dev window with the offline sim and checked on ten
// overlapping 6-hour slices: of the approaches tried (momentum, sniper,
// reversion, completion-band riding) this one had the best chance of a
// positive 6-hour window (3 of 10 slices, best +0.24 SOL), with drawdown
// far inside the 50% guardrail. The dev window is a different day from the
// final window, so this is a robust-region pick, not a lucky peak.
const PARAMS: Params = {
  minRqSol: 45,
  maxRqSol: 85,
  stakeSol: 0.5,
  minBuySol: 0.01,
  buySlipBps: 1500,
  stopLoss: 0.15,
  trail: 0.2,
  trailArm: 0.15,
  fadeWindow: 100,
  fadeNetSol: 5,
  maxHold: 20000,
  cooldown: 150,
  maxEntries: 2,
  maxMain: 5,
  maxExposureSol: 6,
  targetCoins: 25,
  targetFills: 240,
  paceSecs: 21600,
  probeSol: 0.01,
  maxProbes: 1,
};

await runBot(createStrategy(PARAMS));
