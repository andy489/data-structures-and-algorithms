# 1888. Minimum Number of Flips to Make the Binary String Alternating — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/

---

## Solution: Sliding Window on Doubled String — O(n) time, O(n) space

**Idea:** A Type-1 operation is a cyclic rotation of `s`. All rotations of `s` can be enumerated as the length-n windows of the doubled string `s + s`. For each window position (i.e., each possible rotation), we want the minimum Type-2 flips to reach one of the two valid alternating patterns: `"010101..."` or `"101010..."`. We precompute the per-character flip cost for each pattern on the doubled string, then slide a window of size n across it, maintaining running sums for both targets.

**Algorithm:**
1. Double the string: `doubled = s + s` (length `2n`).
2. Build arrays `cost0` and `cost1` of length `2n`:
   - `cost0[i] = 1` if `doubled[i]` differs from the target char at position `i % 2` (target `"010101..."`), else `0`.
   - `cost1[i] = 1` if `doubled[i]` differs from the target char at position `(i+1) % 2` (target `"101010..."`), else `0`.
3. Initialise `window0` and `window1` as the sum of the first `n` elements of `cost0` and `cost1` respectively.
4. Record `result = min(window0, window1)`.
5. Slide the window from index `n` to `2n - 1`: add the new element and subtract the element leaving the window (`i - n`). Update `result` after each step.
6. Return `result`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass to build cost arrays plus one sliding-window pass |
| Space | O(n) — cost arrays and the doubled string |
