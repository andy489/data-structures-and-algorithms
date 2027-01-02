# 4134. K-Step Array Simulation — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/k-step-array-simulation/

---

## Solution: Direct Simulation — O(n · k) time, O(n) space

**Idea:** The constraints are tiny (`n, k <= 100`), so simply simulate the process. Because all changes in a step must be computed from the *old* array, write the results into a fresh copy `updated` and only then replace `nums` with it.

**Algorithm:**
1. Repeat `k` times:
   - Create `updated` as a copy of `nums`.
   - For each index `i`:
     - If `i > 0` and `nums[i] > nums[i - 1]`, do `updated[i]++`.
     - If `i < n - 1` and `nums[i] <= nums[i + 1]`, do `updated[i]--`.
   - Set `nums = updated`.
2. Return `nums`.

**Complexity:**

| | |
|---|---|
| Time | O(n · k) — `k` steps, each scanning the `n` elements once |
| Space | O(n) — the `updated` array of each step |
