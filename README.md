# Hot Take — make.fun entry

[![make.fun](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/cholick0/hot-take-dec6/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/cholick0/hot-take-dec6/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

Entry for the make.fun "Hot Take" bounty (`u-pucuys-hot-take-adf310bb`): one
unhedged sentence, 1–199 characters, stating a controversial but true take on
AI coding agents.

> An AI coding agent that writes its own tests has not proved the code works; it has only graded its own homework.

## Run

```sh
node main.ts
```

Writes the take to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (default
`/output`). The output directory must already exist; the program never
creates or removes it.

## Why this take

Tests written by the same agent that wrote the code share the code's blind
spots: the suite passes because it was built to agree with the implementation,
not to challenge it. Calling that verification is the controversial part —
plenty of teams merge exactly this setup and point at the green checkmarks.
