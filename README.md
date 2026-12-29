# First to Pass: Reverse the Lines of a File

[![First to Pass: Reverse the Lines](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/feiw19876-ops/reverse-lines-20261229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/feiw19876-ops/reverse-lines-20261229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Read all of stdin as UTF-8 text and print its lines in reverse order, one per line.

## Run

```sh
node main.ts
```

Pipe input in with a pipe or redirect:

```sh
printf 'a\nb\nc\n' | node main.ts
```

Output:

```
c
b
a
```

The implementation is a single Node 22 script using only standard library modules.

## How it works

- Reads all of stdin in one pass as UTF-8 text with `readFileSync(0, "utf8")`.
- Splits the input on `\r\n` or `\n` in a single pass, so CRLF endings leave no trailing carriage return.
- Removes one trailing empty element produced by a final newline, so it does not create an extra blank line.
- Reverses the array of lines and writes them joined with `\n` plus one final newline. Empty input produces no output.

## Edge cases

- CRLF line endings: the trailing `\r` is stripped.
- Final line without a trailing newline: still treated as a line.
- Empty input: prints nothing.
- Input ending in a newline: does not add an extra empty line.
- Blank lines in the middle: preserved in reverse order.
- Single line: printed once with a trailing newline.
- A bare `\r` not followed by `\n`: kept as part of the line.