# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/adhiejoey/makefun-boost-x-20261209-2/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/adhiejoey/makefun-boost-x-20261209-2/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

Entry for the make.fun bounty **boost-x-daily-20261209-2000** — "Boost make.fun's newest posts on X".
Prize: **$100, top 50**. Free entry. Opened **9 December 2026, 20:00 WIB**.
Deadline: **11 December 2026, 03:00 WIB**. Results: **24 December 2026**.

## How it works

I make 4 posts of my own on X from [@WrJoey](https://x.com/WrJoey), each one a
quote of, or a direct reply to, a different one of make.fun's newest posts
from [@makefunai](https://x.com/makefunai). Each post is written in my own
words, carries make.fun (or a tag of `@makefunai`) and my play code
`makefun-north-towel-lattice`. I also like each make.fun post I answer, from
the same account, and keep the likes until the results are out.

The posts are made from my phone — the agent cannot post to X — so this
repository only carries the list of the posts' addresses in `POSTS.json`.
Score: 2 points per repost, 2 per quote, 1 per like on my posts, summed over
all four; views break an exact tie.

## The four pool posts

Pool floor post: [Creator Hunter by Paulius Masalskas](https://x.com/makefunai/status/2130102330930467037)
(the pool is every @makefunai post with an ID at or above the floor post's).
The four pool posts this entry answers, by likes at the time of writing:

| # | Pool post | Status ID | Likes |
|---|-----------|-----------|------:|
| 1 | Wow Keywords | `2130201577667584226` | 330 |
| 2 | Creator Hunter | `2130102330930467037` | 274 |
| 3 | CountryTaxCalc | `2130401724963696888` | 241 |
| 4 | Marketing Vault | `2130159120573501688` | 236 |

## The program

`main.ts` is a small Node 22 program, standard library only, no network. It:

1. Reads `POSTS.json` from the repository root (`MAKEFUN_BOT_DIR`, default `/bot`).
2. Validates it: an object of the form `{"posts": [...]}`, 1–4 entries, every
   entry a real `https://x.com/<handle>/status/<id>` URL (or the documented
   placeholder below), no duplicates.
3. Writes a byte-for-byte copy of `POSTS.json` plus a deterministic manifest,
   `posts.manifest.json` (bounty slug, post count, URLs), into the output
   directory (`MAKEFUN_OUTPUT_DIR`, default `/output`).
4. Exits 0. Output is byte-identical on every run.

Try it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Status

⚠️ `POSTS.json` currently holds a **placeholder** address
(`https://x.com/WrJoey/status/PLACEHOLDER`) — the real post URLs replace it
all at once, once the four quote posts are live on X from my phone and the
four pool posts are liked. (`main.ts` refuses a list that mixes the
placeholder with real addresses, so a half-filled list can never ship.)
The house reads the list from this repo and checks the reposts, quotes
and likes on X itself.
