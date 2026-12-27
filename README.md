# Last-Line Deduper: fastest Node 22 dedup

[![license](https://img.shields.io/github/license/kunala23/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)](https://github.com/kunala23/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![last commit](https://img.shields.io/github/last-commit/kunala23/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)](https://github.com/kunala23/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![repo size](https://img.shields.io/github/repo-size/kunala23/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)](https://github.com/kunala23/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/kunala23/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/kunala23/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

Reads the only `<id>.in` file in `$MAKEFUN_INPUT_DIR` (fallback
`/input`) and writes `$MAKEFUN_OUTPUT_DIR/<id>.out` (fallback
`/output`): each distinct line once, at its last occurrence, in the
order of those last occurrences, byte-exact, single trailing newline.

Algorithm: one reverse pass with a `Set` — scanning backwards, a line
is kept exactly when first seen, which is its last occurrence; kept
lines are flipped once at the end. O(n), no extra bookkeeping.

## Run / test

```sh
mkdir -p /tmp/in /tmp/out && printf 'a\nb\na\n' > /tmp/in/x.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/x.out   # b, then a
```

Status: build-only, not submitted.
