# 2255. Count Prefixes of a Given String — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/count-prefixes-of-a-given-string/

---

## Solution: Direct Prefix Check — O(w * L) time, O(1) space

**Idea:** Check every word against `s` with a prefix test and count the matches. Duplicates in `words` are counted each time, so no de-duplication is needed. A word longer than `s` can never be a prefix, and the built-in prefix test handles that case.

**Algorithm:**
1. Set `count = 0`.
2. For each word `w` in `words`, if `s` starts with `w`, increment `count`.
3. Return `count`.

**Complexity:**

| | |
|---|---|
| Time | O(w * L) — `w` words, each compared with `s` in at most `L` (<= 10) characters |
| Space | O(1) — only a counter |
