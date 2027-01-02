# 4083. Minimum Deletions to Make Array Sharp — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/

---

## Solution: Count Adjacent Equal Pairs — O(n) time, O(1) space

**Idea:** `a XOR b == 0` exactly when `a == b`, so the array is sharp when no two adjacent elements are equal. Split `nums` into maximal runs of equal values. Every element of a run of length `L` beyond the first must go (at least `L - 1` deletions, otherwise two equal neighbours remain), and keeping one element per run is enough: neighbouring runs have different values, so the survivors are pairwise different from their neighbours. The answer is therefore the sum of `L - 1` over all runs, which equals the number of indices `i >= 1` with `nums[i] == nums[i - 1]`.

**Algorithm:**
1. Set `deletions = 0`.
2. For `i = 1..n-1`, increment `deletions` whenever `nums[i] == nums[i - 1]`.
3. Return `deletions`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the array |
| Space | O(1) — a single counter |
