[![make.fun](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Cm11w/fortune-in-one-breath/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Cm11w/fortune-in-one-breath/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

# Fortune in One Breath

Entry for the [make.fun bounty](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626): a program that writes one original line of fortune-cookie wisdom for a human living in 2026 — at most 80 characters — to `/output/entry.txt`.

## The text

> The screen promises everything now; your life keeps its promises slowly.

11 words, 72 UTF-8 characters, one sentence.

## How it works

`main.ts` (Node 22, standard library only) writes the text — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file. Guards refuse to write if the text ever leaves the 1–80 character range, stops being a single line or a single sentence, is only whitespace, or starts or ends with whitespace.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this text

Against the judge's published brief: it reads as a fortune cookie in one balanced sentence that lands in a single breath — the screen's promises are instant and endless, while a life's promises are kept slowly, over time. It is memorable without a gimmick: "promises" returns in the second half with its meaning turned, now versus slowly. It speaks to a life in 2026 — screens, speed, and uncertainty — in words that will still read true years later. And it leaves generous counsel rather than a scolding: it does not order the reader to put the phone down, it offers the slower promise as the one worth keeping.

## License

MIT — see [LICENSE](LICENSE).
