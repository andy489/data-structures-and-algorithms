# 3709. Design Exam Scores Tracker — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/design-exam-scores-tracker/

---

## Solution: Prefix Sums + Binary Search — O(1) `record`, O(log n) `totalScore`, O(n) space

**Idea:** Because `record()` is called with strictly increasing `time`, the recorded times form a sorted list that we only ever append to. Keep alongside it a list of prefix sums of the scores, so that the total of any contiguous block of exams is a difference of two prefix sums. A query `[startTime, endTime]` then selects a contiguous block of exams, whose boundaries are found by binary search on the sorted times.

**Algorithm:**
1. Maintain `times` (sorted) and `prefix`, where `prefix[i]` is the sum of the first `i` scores (`prefix[0] = 0`).
2. `record(time, score)`: append `time` to `times` and `prefix.last + score` to `prefix` (sums can reach `10^5 * 10^9`, so use 64-bit integers).
3. `totalScore(startTime, endTime)`:
   - `lo` = index of the first exam with time `>= startTime`.
   - `hi` = index of the first exam with time `> endTime` (that is, the first time `>= endTime + 1`).
   - The answer is `prefix[hi] - prefix[lo]`, which is `0` when no exam lies in the interval (`lo == hi`).

For the example after recording `(1, 98)` and `(5, 99)`: `times = [1, 5]`, `prefix = [0, 98, 197]`. The query `(3, 4)` gives `lo = hi = 1` and answer `0`; the query `(2, 5)` gives `lo = 1`, `hi = 2` and answer `197 - 98 = 99`.

**Complexity:**

| | |
|---|---|
| Time | `record` O(1) amortized, `totalScore` O(log n) — two binary searches |
| Space | O(n) — the times and prefix sums of the recorded exams |
