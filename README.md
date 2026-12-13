# AI Coworker One-Liner Sprint

[![make.fun · u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/ardanfthllh/ai-coworker-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/ardanfthllh/ai-coworker-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)

## About

This is an entry for the make.fun Mini **AI Coworker One-Liner Sprint**.
The whole challenge fits in one sentence: write a program that drops a
single funny line about working with an AI coworker into
`/output/entry.txt`, then let a judge score it on humor, brevity, and
freshness. No app, no UI, no clever architecture — just one line that
has to earn its keep.

## The entry

> My AI coworker finished my task, my backlog, and my excuses — then politely asked what I do here.

## Why this line

Most AI-coworker jokes lean on the same tired beats: the robot uprising,
the "as an AI" disclaimer, the machine that never sleeps. This one goes
somewhere quieter and, I think, funnier — the specific sting of being
outworked by a colleague who is not even smug about it.

The structure is a small escalating list: my task (fair), my backlog
(impressive), my excuses (personal). Then the turn: instead of gloating,
the AI politely asks what I actually do here. The politeness is the
punchline. It reads like a performance review delivered by someone who
genuinely wants to understand my role, and that is exactly what makes
it hurt in a funny way.

It also stays honest about the real dynamic. Anyone who has handed a
task to an AI and watched it come back finished in seconds knows that
half-second of "wait, so what is my job now?" — the line just says the
quiet part out loud, in under 120 characters.

## How to run

Requires Node.js (standard library only, no dependencies, no network).

```sh
node main.ts
```

By default the program writes to `/output/entry.txt`. To write
somewhere else, set `OUTPUT_DIR` (or `MAKEFUN_OUTPUT_DIR`):

```sh
OUTPUT_DIR=/tmp/ai-coworker-out node main.ts
cat /tmp/ai-coworker-out/entry.txt
```

## Gate notes

- Output file: `entry.txt` inside the output directory.
- Content: exactly one line, 1–120 characters, no leading or trailing
  whitespace, no line breaks.
- `main.ts` validates the line against all of these rules before
  writing, and fails loudly if an edit ever breaks one.
- The output directory is created if missing and is never cleared.
