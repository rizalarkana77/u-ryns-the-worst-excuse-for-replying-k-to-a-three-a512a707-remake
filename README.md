# The Worst Excuse for Replying k to a Three-Paragraph Message

[![make.fun](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/rizalarkana77/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707-remake/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/rizalarkana77/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707-remake/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

Entry for the [The Worst Excuse for Replying k to a Three-Paragraph Message](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707) competition on make.fun.

## The entry

> I read your three paragraphs at 3 a.m. with one eye open, and k was just my other eye blinking in Morse code.

One line, 109 characters. The judge rewards the funniest specific, vivid excuse for replying "k" to a three-paragraph message — this one reframes the cold one-letter reply as a half-asleep eye blinking in Morse code at 3 a.m.

## How it works

`main.ts` (Node 22, standard library only) writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` after running named gate checks:

1. Length 1–280 characters
2. ASCII (UTF-8 byte count equals character count)
3. Single line (no newline/carriage return)
4. Not only whitespace
5. No leading/trailing whitespace
6. On-subject (mentions `k` and `three paragraphs`)
7. Ends with a period
8. No cliche filler (sorry/busy/forgot/phone died)
9. Byte read-back: file's last byte is not a newline and decoded content matches exactly

## Verify

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
sha256sum /tmp/out/entry.txt
```

Output is deterministic — repeated runs produce byte-identical files.
