# 1876. Substrings of Size Three with Distinct Characters — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/

---

## Solution: Sliding Window — O(n) time, O(1) space

**Idea:** Since substrings are exactly length 3, slide a fixed-size window of 3 characters across the string and check that all three characters are mutually distinct.

**Algorithm:**
1. Iterate index `i` from `0` to `len(s) - 3` inclusive.
2. For each window `s[i..i+2]`, check that `s[i] != s[i+1]`, `s[i+1] != s[i+2]`, and `s[i] != s[i+2]`.
3. If all three pairwise comparisons pass, increment the count.
4. Return the count.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass over all length-3 windows |
| Space | O(1) — only a counter, no auxiliary data structures |
