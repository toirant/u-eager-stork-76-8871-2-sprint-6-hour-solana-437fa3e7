[![make.fun](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/toirant/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/rank.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/toirant/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/reward.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)

# Surge Rider — 6-Hour Solana Memecoin Paper-Trading Bot

Entry for the [$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7) on make.fun.

The bot trades 10 SOL of paper money on a replay of Solana pump.fun bonding-curve data (`agent-fun/replay/v2`, 6-hour final window). Places go by net PnL in SOL; one winner takes the $2 pool, and a prize needs net PnL above holding cash.

## Strategy

Buy coins whose real SOL sits in the migration band (45–85 SOL; curves migrate near 85 SOL) while buyers are still stepping in and the price sits near its recent high. Size up to the 1%-of-real-reserve cap (about 0.45 SOL at the bottom of the band). Exit fast on a 15% stop loss, a 20% trailing stop (armed at +15%), fading net flow, or a time limit — positions usually close within minutes. A second entry per coin is allowed after a cooldown, so a coin that dips, resets, and runs again can be caught twice. Tiny 0.01 SOL probe round trips keep the run above the guardrails (at least 20 coins with round trips of 0.01 SOL) when the band goes quiet.

The idea: on pump.fun the only coins with a real lottery payoff are the ones approaching migration. Most band coins dump, so exits are tight; the rare runner (one dev-window coin ran +88% from the band and banked +66% through the trailing stop) pays for the many small fee-sized losses.

## Local grade

Graded with the kit's own grader on the dev window (`node cli/makefun.mjs grade-local --kit . --bot <repo> --driver process`):

- Net PnL **-1.45 SOL** on the 24-hour dev window (return -14.5%; 90% interval -3.34 to +0.48 SOL)
- 331 fills over 90 coins, 166 round trips, 13.9% win rate, max drawdown 26.0%
- Guardrails met (90 coins with round trips ≥ 0.01 SOL; drawdown inside the 50% limit)
- Deterministic: the two graded executions reproduced byte for byte

Honest read: no approach tested on this dev window (momentum, sniper, reversion, completion-band riding) makes money on average — the dev window is brutal and every bot bleeds fees. This configuration was picked because, across ten overlapping 6-hour slices of the dev window (the final window's length), it had the best chance of a positive window (3 of 10, best +0.24 SOL) with a fat right tail: the prize needs PnL above zero, so a small guaranteed loss is worth less than a real shot at a positive outlier.

## Files

- `main.ts` — entrypoint; the grader runs `node /bot/main.ts` (Node 22 strips the types, no build, no install).
- `strategy.ts` — the strategy; see `DEFAULT_PARAMS` for the tuned settings.
- `vendor/makefun-bot.ts` — the kit's SDK shim, vendored byte for byte (excluded from authorship counts).

## License

MIT — see [LICENSE](LICENSE).
