# 3707. Equal Score Substrings — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/equal-score-substrings/

---

## Solution: Prefix Sum — O(n) time, O(1) space

**Idea:** A split has equal scores exactly when the left part's score is half of the total score. So the total must be even, and some proper prefix (non-empty, leaving a non-empty suffix) must have a score equal to `total / 2`. Since every letter scores at least 1, prefix scores are strictly increasing, but a simple scan is enough.

**Algorithm:**
1. Compute `total`, the sum of `c - 'a' + 1` over all characters.
2. If `total` is odd, return `false`.
3. Scan the indices `0 .. n - 2` (so the right part stays non-empty), keeping a running `prefix` score.
4. If `prefix == total / 2` at any index, return `true`.
5. Otherwise return `false`.

For `s = "adcb"`: `total = 1 + 4 + 3 + 2 = 10`, `half = 5`; the prefix scores are `1`, `5` — the second one matches, so the answer is `true`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — two passes over the string |
| Space | O(1) — only a few integer counters |
