# 4006. Count Valid Prefixes — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/count-valid-prefixes/

---

## Solution: Running Counts — O(n) time, O(1) space

**Idea:** A multiset of `0`s and `1`s can be rearranged into an alternating string exactly when the counts of the two characters differ by at most 1 (the characters simply take turns, starting with the more frequent one). So a prefix is valid if and only if `|zeros - ones| <= 1`. Maintain both counts while scanning the string once.

**Algorithm:**
1. Set `zeros = 0`, `ones = 0`, `answer = 0`.
2. For each character of `s`, increment the matching counter.
3. If `|zeros - ones| <= 1`, increment `answer`.
4. Return `answer`.

For `s = "00101"` the prefix counts `(zeros, ones)` are `(1,0)`, `(2,0)`, `(2,1)`, `(3,1)`, `(3,2)`. The differences are `1, 2, 1, 2, 1`, so prefixes of length 1, 3 and 5 are valid and the answer is `3`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — a single pass over the string |
| Space | O(1) — two counters |
