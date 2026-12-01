# 1869. Longer Contiguous Segments of Ones than Zeros — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

---

## Solution: Single Pass Max Run — O(n) time, O(1) space

**Idea:** Scan the string once, tracking the current run length and updating the maximum run seen for each character. After the pass, compare the two maximums.

**Algorithm:**
1. Initialize `maxOnes = 0`, `maxZeros = 0`, `cur = 1`.
2. Handle the first character as a run of length 1 by seeding the appropriate max after the loop.
3. For each index `i` from 1 to `n-1`:
   - If `s[i] == s[i-1]`, increment `cur`; otherwise reset `cur = 1`.
   - Update `maxOnes` or `maxZeros` with `cur` depending on which character `s[i]` is.
4. Seed the appropriate max with 1 for the first character (handles length-1 strings and single-char prefixes).
5. Return `maxOnes > maxZeros`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single linear scan of the string |
| Space | O(1) — only a constant number of variables |
