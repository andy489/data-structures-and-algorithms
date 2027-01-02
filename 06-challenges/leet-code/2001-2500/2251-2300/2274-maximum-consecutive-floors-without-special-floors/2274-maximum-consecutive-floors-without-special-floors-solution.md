# 2274. Maximum Consecutive Floors Without Special Floors — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/

---

## Solution: Sort and Measure Gaps — O(n log n) time, O(1) extra space

**Idea:** The special floors split `[bottom, top]` into stretches of ordinary floors. After sorting `special`, the stretches are exactly the gap before the first special floor, the gaps between neighbouring special floors, and the gap after the last one. The answer is the largest of these gap lengths.

**Algorithm:**
1. Sort `special`.
2. Start with `best = special[0] - bottom` (floors below the first special floor).
3. For each `i >= 1`, update `best = max(best, special[i] - special[i - 1] - 1)`.
4. Update `best = max(best, top - special[n - 1])` (floors above the last special floor).
5. Return `best`.

For `bottom = 2, top = 9, special = [4,6]`: the gaps are `4 - 2 = 2`, `6 - 4 - 1 = 1` and `9 - 6 = 3`, so the answer is `3`. If every floor is special all gaps are `0`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — dominated by sorting, the scan is O(n) |
| Space | O(1) extra — the array is sorted in place (ignoring the sort's internal stack) |
