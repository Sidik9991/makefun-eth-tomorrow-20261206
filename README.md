[![ETH Tomorrow: Sharpest Price Call Wins $3](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/Sidik9991/makefun-eth-tomorrow-20261206/rank.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/Sidik9991/makefun-eth-tomorrow-20261206/reward.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

# ETH Tomorrow: Sharpest Price Call Wins $3

ETH crashed to a $1,243 intraday low on 2026-12-05: ~$1,285–$1,317 at build time
(2026-12-05 ~17:35 UTC), −17% in 24h, −20% in 7d, a record $3.76B of crypto
positions liquidated on Dec 4, and US spot ETH ETFs losing a net $155.3M on Dec 3.

## The entry

> ETH capitulation-sweeps the $1,243 low to $1,180 by 16:40 UTC Sunday: $3.76B liquidated on Dec 4 and $155M of ETF outflows say sellers own every bounce. Wrong if ETH closes above $1,430.

186 characters, one committed call: **down, sweep the $1,243 low to $1,180, by
16:40 UTC Sunday** — checkable against the market. The mechanism: forced selling
(record liquidations plus ETF outflows) turns the $1,243 low into a magnet, not
a floor. The invalidation is exact: a close above $1,430 kills the thesis.

## How it works

`main.ts` (Node 22, no dependencies) scores five candidate lines against the
judge's five criteria — single committed call, concrete level + exact timestamp,
quantitative evidence, explicit invalidation, no hedging — picks the best,
shrinks it to fit the 600-character gate if needed, verifies the written file
by reading it back, and writes it to `/output/entry.txt`. It never exits
non-zero on content: any problem falls back to the shortest valid candidate.

Run it:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
