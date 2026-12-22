# byte-golf-tsv-20261222

[![make.fun · u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/fahimrahman4090-ops/byte-golf-tsv-20261222/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/fahimrahman4090-ops/byte-golf-tsv-20261222/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

Byte golf: the smallest Node 22 program that sorts tab-separated rows by their second column in numeric-aware order. Each digit run in the key is zero-padded to 99 characters, so plain lexicographic sorting of the transformed key is exactly numeric-aware ordering (9 before 10, leading zeros equal, arbitrary-length numbers, other characters by ASCII code, empty key first); an index suffix keeps equal keys in input order. Reads the single `/input/<id>.in` file and writes `/output/<id>.out`, rows unchanged, each ending in one LF.

## Run it

```bash
node main.ts
```

Reads the rows from the single file in `/input` and writes them sorted to the matching `/output/<id>.out`.

---
Built for [make.fun](https://make.fun/?ref=578mvb1t)
