# 4001. Aggregate Two Time Series — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/aggregate-two-time-series/

---

## Solution: Two-Pointer Merge — O(n + m) time, O(1) extra space

**Idea:** Both series are already sorted by timestamp, so the union of timestamps can be produced with a standard merge. The "next available timestamp" rule has a convenient consequence: if pointer `i` is the first entry of `series1` with timestamp `>= t`, then the value of `series1` at `t` is exactly `series1[i][1]` (whether or not the timestamps are equal), or `0` once `series1` is exhausted. The same holds for `series2` with pointer `j`.

**Algorithm:**
1. Set `i = j = 0`.
2. While either pointer is in range, take `t` = the smaller of the two current timestamps (an exhausted series counts as infinity).
3. The value of each series at `t` is its current entry's value, or `0` if that series is exhausted. Append `[t, v1 + v2]` to the result.
4. Advance every pointer whose current timestamp equals `t`.
5. Return the result.

Each value is at most `10^9`, so a sum is at most `2 * 10^9`, which still fits in a 32-bit signed integer.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — each pointer only moves forward, and every step advances at least one of them |
| Space | O(1) — besides the output list |
