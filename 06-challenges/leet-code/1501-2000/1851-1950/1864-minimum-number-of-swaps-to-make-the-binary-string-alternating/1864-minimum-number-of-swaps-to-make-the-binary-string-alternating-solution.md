# 1864. Minimum Number of Swaps to Make the Binary String Alternating — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/

---

## Solution: Greedy Count — O(n) time, O(1) space

**Idea:** An alternating binary string of length `n` has either `ceil(n/2)` zeros and `floor(n/2)` ones (starting with '0'), or `ceil(n/2)` ones and `floor(n/2)` zeros (starting with '1'). If the counts of 0s and 1s in `s` differ by more than 1, it is impossible. Otherwise, for each feasible target pattern, the minimum number of swaps equals the number of positions where `s[i]` has the wrong character divided by 2 (since each swap simultaneously fixes one misplaced '0' and one misplaced '1').

**Algorithm:**
1. Count `ones` and `zeros = n - ones`.
2. If `|ones - zeros| > 1`, return `-1`.
3. Define `countMismatches(startChar)`: iterate through `s` with alternating expected characters starting from `startChar`; count positions where `s[i]` does not match.
4. If `ones > zeros`, the string must start with '1' — return `countMismatches('1') / 2`.
5. If `zeros > ones`, the string must start with '0' — return `countMismatches('0') / 2`.
6. If `ones == zeros`, both patterns are feasible — return `min(countMismatches('0'), countMismatches('1')) / 2`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass to count, at most two passes to count mismatches |
| Space | O(1) — only counters used |
