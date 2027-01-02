# 3713. Longest Balanced Substring I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-balanced-substring-i/

---

## Solution: Fix the Start, Extend the End — O(n²) time, O(1) space

**Idea:** With `n <= 1000` we can afford to look at every substring. For a fixed start `i` we extend the end `j` one character at a time and maintain the frequency of each letter, the number of distinct letters `distinct`, and the largest frequency `maxFreq`. The substring length is the sum of all frequencies, which is at most `maxFreq * distinct`, with equality exactly when every distinct letter occurs `maxFreq` times. So a substring is balanced if and only if `maxFreq * distinct == length`. Since `maxFreq` only grows while extending, it is updated in O(1) per step.

**Algorithm:**
1. For each start `i`, reset `countByChar` (26 counters), `distinct = 0`, `maxFreq = 0`.
2. For each end `j >= i`: increment the counter of `s[j]` (if it was 0, increment `distinct`) and update `maxFreq`.
3. If `maxFreq * distinct == j - i + 1`, the substring `s[i..j]` is balanced; update the answer with its length.
4. Return the best length found.

For `s = "abbac"`: starting at `0`, after `"abba"` the counts are `a=2, b=2`, so `maxFreq = 2`, `distinct = 2`, `2 * 2 == 4` and the substring is balanced. Adding `'c'` gives `2 * 3 = 6 != 5`.

**Complexity:**

| | |
|---|---|
| Time | O(n²) — every (start, end) pair is processed in O(1) |
| Space | O(1) — a fixed array of 26 counters |
