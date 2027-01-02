# 2287. Rearrange Characters to Make Target String — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/rearrange-characters-to-make-target-string/

---

## Solution: Letter Counting — O(n + m) time, O(1) space

**Idea:** Letters can be rearranged freely, so only how many of each letter we have matters. If `target` needs `need[c]` copies of letter `c` per copy, then `s` can supply `have[c] / need[c]` (integer division) full copies for that letter. Every copy needs all of its letters at once, so the answer is the minimum of these ratios over all letters that occur in `target`.

**Algorithm:**
1. Count the letters of `s` in `have[26]` and the letters of `target` in `need[26]`.
2. Start with `answer = infinity`.
3. For each letter `c` with `need[c] > 0`, set `answer = min(answer, have[c] / need[c])`.
4. Return `answer` (it is `0` as soon as some needed letter is missing).

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — one pass over `s` and one over `target`, plus 26 letters |
| Space | O(1) — two fixed-size arrays of 26 counters |
