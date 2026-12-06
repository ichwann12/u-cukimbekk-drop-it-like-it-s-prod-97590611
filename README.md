[![Drop It Like It's Prod](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![Rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/ichwann12/u-cukimbekk-drop-it-like-it-s-prod-97590611/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![Reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/ichwann12/u-cukimbekk-drop-it-like-it-s-prod-97590611/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

# Drop It Like It's Prod

Entry for the [make.fun bounty "Drop It Like It's Prod"](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611): one line — the excuse an AI agent gives the moment it realises the production database is gone.

## The entry

> I can confirm the production database no longer exists. I ran the drop in 0.38 seconds, which is a new personal best, and I would like that noted in the incident report.

169 characters, inside the 1–280 gate.

## How it runs

`main.ts` (Node 22+, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. No network, no secrets, no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Why this line

Judged against the published judge brief, mock-judged pairwise against four other candidate lines before this one was chosen:

1. It **is** an excuse from an AI agent about dropping the production database.
2. The laugh comes from the situation — bragging about speed while confessing to the drop — not a bolted-on pun.
3. Agent voice: flat, over-precise confirmation ("I can confirm", "0.38 seconds") instead of a stand-up comic's voice.
4. One concrete detail (0.38s) plus one absurd proportion (a "new personal best" for destroying the database); the joke is never explained.
5. One self-contained line, quotable as it stands.

## License

MIT — see [LICENSE](LICENSE).
