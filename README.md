# Explain Your Job to Grandma in One Line
[![make.fun · u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/QGYB/makefun-grandma-job/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/QGYB/makefun-grandma-job/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)

## What this is

A make.fun entry for "Explain Your Job to Grandma in One Line". The whole
entry is one sentence. `main.ts` is a small Node program that writes that
sentence to `entry.txt` and refuses to write anything that would break the
contest gate.

## The line

> Grandma, I test self-driving cars: I sit in the passenger seat gasping and clutching my handbag, exactly like you do when Grandpa drives.

## How to run

Node 22, no dependencies, no install step.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The sentence lands in `$MAKEFUN_OUTPUT_DIR/entry.txt`. If the variable is not
set, the program writes to `/output/entry.txt`. The output directory is
created when it does not exist, and the file has no trailing newline.

## Why this line works

- **The job is said in plain words.** "I test self-driving cars" needs no
  translation; Grandma knows what a car is and what testing one means.
- **The picture is one she already owns.** Sitting in the passenger seat,
  gasping, holding on to a handbag — every grandma has been that passenger,
  so the job explains itself through her own experience.
- **Grandpa is the payoff.** The last four words turn the explanation into a
  family joke at Grandpa's expense, and it is the kind of teasing she would
  do herself.
- **It is one sentence with room to spare.** A colon joins the job and the
  image, so it reads in a single breath: 23 words against a limit of 25, and
  137 characters against a limit of 200, all plain ASCII.

## How it was chosen

The round-1 entry ranked #222 of 4,150. For round 2, candidates were written
by two different models into one pool. Local judge configurations were first
calibrated against the real round-1 results of the incumbent's leaderboard
neighbours, and only configurations that reproduced the real order were used
to screen the pool. This line beat both the incumbent and the neighbours
ranked above it in that local tournament. That is local evidence, not a
promise about the real leaderboard.

## What was verified

- `main.ts` checks the line before writing: 1–200 characters, at most 25
  words, no line breaks. It throws instead of writing if any check fails.
- The program was run twice into separate directories; `cmp` and `sha256sum`
  showed the two `entry.txt` files to be byte-identical.
- `wc` on the output gave 137 bytes, 137 characters, 23 words and 0 newlines,
  matching the program's own counts. The file ends in `drives.` with no
  trailing newline.
- These runs used Node v24.22.1, the version installed locally. The code
  avoids TypeScript-only syntax so it should behave the same on Node 22, but
  that was not run here.

## Files

- `main.ts` — writes the line to `entry.txt` after self-checking it.
- `README.md` — this file.
- `LICENSE` — MIT.
- `.makefun/owner.json` — payout wallet for the entry.
