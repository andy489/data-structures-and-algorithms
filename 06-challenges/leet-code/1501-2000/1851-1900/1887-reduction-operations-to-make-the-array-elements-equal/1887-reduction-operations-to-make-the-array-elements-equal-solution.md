# 1887. Reduction Operations to Make the Array Elements Equal — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/

---

## Solution: Sort + Level Count — O(n log n) time, O(1) space

**Idea:** After sorting, every element that is not the minimum needs to travel through some number of distinct value "levels" downward to reach the minimum. The number of operations for a given element equals how many distinct levels sit below it in the sorted order. By iterating left to right through the sorted array, we track the number of distinct levels seen so far (`levels`); each time we cross into a new distinct value, `levels` increments. We add `levels` to the answer for every non-minimum element.

**Algorithm:**
1. Sort `nums` in ascending order.
2. Initialise `ops = 0` and `levels = 0`.
3. For each index `i` from `1` to `n - 1`:
   - If `nums[i] != nums[i - 1]`, increment `levels` (a new distinct value tier begins).
   - Add `levels` to `ops` (this element requires `levels` reduction steps).
4. Return `ops`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — dominated by sorting |
| Space | O(1) — only a constant number of extra variables (sort may use O(log n) stack) |
