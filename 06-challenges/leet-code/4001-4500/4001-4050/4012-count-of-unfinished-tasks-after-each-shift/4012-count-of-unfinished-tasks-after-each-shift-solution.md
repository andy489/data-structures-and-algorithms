# 4012. Count of Unfinished Tasks After Each Shift — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/

---

## Solution: Prefix Sums + Binary Search — O(n + m log n) time, O(n) space

**Idea:** Because tasks are processed strictly in order, the whole state is a single number `done`, the total amount of work completed so far in the current pass (`0 <= done < total`, where `total` is the sum of all task times). With prefix sums `prefix[k]` (time needed to finish the first `k` tasks), the number of finished tasks is the number of `k >= 1` with `prefix[k] <= done`, found by binary search. A partially processed task counts as unfinished. When a shift supplies enough time to reach `total`, everything is finished, the answer is `0`, the leftover time is discarded and `done` resets to `0`. Sums reach `10^14`, so use 64-bit integers.

**Algorithm:**
1. Build `prefix[1..n]` of cumulative task times; `total = prefix[n]`. Set `done = 0`.
2. For each shift `s`: `done += s`.
3. If `done >= total`, append `0` to the answer and set `done = 0`.
4. Otherwise let `finished` be the number of prefix sums `<= done` (upper bound by binary search) and append `n - finished`.

For `tasks = [2,3,4]` (prefix `2, 5, 9`) and shifts `[20,4,5]`: `20 >= 9` gives `0` and a reset; `4` finishes one task (`2 <= 4 < 5`) giving `2`; then `4 + 5 = 9 >= 9` gives `0`.

**Complexity:**

| | |
|---|---|
| Time | O(n + m log n) — building the prefix sums, then one binary search per shift |
| Space | O(n) — the prefix sums (plus the O(m) output) |
