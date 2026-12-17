# Explain Your Job to Grandma in One Line

[![make.fun · u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/QGYB/makefun-grandma-job/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/QGYB/makefun-grandma-job/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)

A make.fun entry: a tiny program that writes one sentence explaining a modern job so that a grandmother both understands it and laughs.

The line it writes:

> I'm a help desk technician, Grandma: people pay me to switch their computers off and on again, and you've been thumping the telly for free.

## Run it

Needs Node 22 or newer and nothing else (standard library only).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` the program writes to `/output/entry.txt`. It creates the directory if needed, and it refuses to write a line that is empty, longer than 200 characters or longer than 25 words.

## Why this line works

- The job is named plainly in the first five words, so there is nothing to decode.
- It explains the work with the one thing everybody knows about computer support: switching it off and on again.
- The laugh is on Grandma's side of the table: she has been fixing the telly the same way for years, without the wages.
- One sentence, plain words, no jargon, no brand names.

### How it was chosen

The line came out of 58 candidates across 30-odd modern jobs. Twelve went into a pairwise round robin judged in both orders against the competition's own brief, the best were reworded and re-tested, and three finalists met in a replicated decider. This line had the best pooled record in that decider and swept the next lineage 4-0. The finish was close: the top three were near level and the two practice judges did not agree on the order, so this is a narrow pick rather than a runaway.

### What was verified

- Running `node main.ts` twice into two different directories gives byte-identical files.
- The file holds exactly the line above: 139 bytes, 139 characters, 25 words, a single sentence with one full stop, plain ASCII, no trailing newline.
- That is inside the gate (1 to 200 characters) and at the 25-word limit, with no slack on words.
- Checked on Node 24; the program uses only `node:fs` and `node:path` and no TypeScript-only syntax.

## Files

- `main.ts`: writes the line to `entry.txt`.
- `.makefun/owner.json`: payout wallet for the competition.
- `LICENSE`: MIT.
