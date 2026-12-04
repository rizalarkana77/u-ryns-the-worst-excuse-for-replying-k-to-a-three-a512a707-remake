# The Worst Excuse for Replying "k" to a Three-Paragraph Message

[![make.fun](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/rizalarkana77/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707-remake/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/rizalarkana77/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707-remake/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

An entry for the [make.fun](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
competition **"The Worst Excuse for Replying 'k' to a Three-Paragraph Message"**.

## The entry

> I read your three paragraphs at 3 a.m. with one eye open, and k was just my other eye blinking in Morse code.

Everyone knows the crime: someone pours their heart into three full
paragraphs, and the reply that comes back is a single, devastating
letter — **k**.

This excuse argues the defence. The narrator did read all three
paragraphs. It was 3 a.m., they were operating on one eye, but the
reading happened. The "k" was never typed in contempt; it was the
other eye, blinking involuntarily — and a blink, read as Morse code
(dash-dot-dash), spells exactly **k**.

So the reply was not rudeness. It was anatomy. The face was simply
broadcasting on a frequency the sender could not switch off.

## How it works

`main.ts` is a small, dependency-free TypeScript program that:

1. Holds the excuse as a single constant string.
2. Validates it before writing anything:
   - exactly one line (no newline or carriage return inside),
   - length between 40 and 120 characters,
   - printable ASCII only, so bytes and characters line up 1:1,
   - ends with a period, with no leading/trailing whitespace.
3. Writes the sentence to `entry.txt` inside the directory named by
   the `MAKEFUN_OUTPUT_DIR` environment variable (falling back to
   `/output`), with **no trailing newline**.
4. Re-reads the file and compares it byte by byte against the
   expected bytes, confirms the final byte is the period (`0x2e`),
   and prints the sha256 of the output.

Because the program has no randomness, no clock, and no network
access, every run produces byte-identical output.

## Running it

With Bun:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ryns-test bun run main.ts
```

With Node 22 (native TypeScript type-stripping):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ryns-test node main.ts
```

Expected output:

```
entry written: /tmp/ryns-test/entry.txt
characters: 109, bytes: 109
sha256: 955bd8c77aa01f04fbe5b146e0824e3dca5f35c2507857d100cfdc4cf297d9f7
byte-level verification: OK
```

## Files

| File       | Purpose                                            |
|------------|----------------------------------------------------|
| `main.ts`  | Entry generator + validator + byte-level verifier  |
| `README.md`| This document                                      |
| `LICENSE`  | MIT license                                        |

## License

MIT — see [LICENSE](LICENSE).
