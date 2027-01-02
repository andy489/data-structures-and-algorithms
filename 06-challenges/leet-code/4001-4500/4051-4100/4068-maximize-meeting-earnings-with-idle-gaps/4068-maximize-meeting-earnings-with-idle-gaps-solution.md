# 4068. Maximize Meeting Earnings with Idle Gaps — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/

---

## Solution: DP over Meetings Sorted by Start with Running Best of (earnings - end) — O(n log n) time, O(n) space

**Idea:** Let `dp[i]` be the maximum earnings of a chain of non-overlapping meetings whose last meeting is `i`. Either `i` is alone, giving `revenue_i`, or it follows some meeting `j` with `end_j <= start_i`, giving

`dp[j] + (start_i - end_j) + revenue_i = revenue_i + start_i + (dp[j] - end_j)`.

So for every meeting only the maximum of `dp[j] - end_j` over all meetings `j` that already ended by `start_i` is needed. (Such a follow-up always beats starting alone, because `dp[j] >= 1` and `start_i >= end_j`.) The answer is the maximum `dp[i]`.

To maintain that maximum, process the meetings in increasing order of start and keep a second pointer over the meetings sorted by end time. Before handling meeting `i`, advance the pointer over all meetings with `end <= start_i` and fold `dp[j] - end_j` into `bestPrev`. Every such `j` has `start_j < end_j <= start_i`, so it was processed earlier and its `dp[j]` is already known.

**Algorithm:**
1. Sort meeting indices by start time (`byStart`) and by end time (`byEnd`).
2. For each `i` in `byStart`:
   1. While the next meeting `j` in `byEnd` has `end_j <= start_i`, set `bestPrev = max(bestPrev, dp[j] - end_j)` and advance.
   2. Set `dp[i] = revenue_i`, plus `bestPrev + start_i` if some meeting has already ended.
   3. Update the answer with `dp[i]`.
3. Return the maximum `dp[i]`.

The totals reach about `10^14`, so 64-bit integers are required in Java.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — two sorts, then a linear pass with two pointers |
| Space | O(n) — the two index orders and the `dp` array |
