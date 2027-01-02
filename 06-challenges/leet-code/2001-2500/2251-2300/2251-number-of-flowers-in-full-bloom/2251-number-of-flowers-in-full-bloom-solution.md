# 2251. Number of Flowers in Full Bloom — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/number-of-flowers-in-full-bloom/

---

## Solution: Sorted Starts and Ends + Binary Search — O((n + m) log m) time, O(m) space

**Idea:** A flower is in full bloom at time `t` when `start <= t <= end`. The number of such flowers equals (flowers that have already started, `start <= t`) minus (flowers that have already ended, `end < t`). Every flower that ended before `t` also started before `t`, so the subtraction counts exactly the flowers that are blooming. Sort the starts and the ends separately and answer each person with two binary searches.

**Algorithm:**
1. Copy all `start` values into `starts` and all `end` values into `ends`, and sort both arrays.
2. For a person arriving at time `t`, find `started` = number of starts `<= t` (first index with `starts[idx] > t`, i.e. the first index `>= t + 1`).
3. Find `ended` = number of ends `< t` (first index with `ends[idx] >= t`).
4. Set `answer[i] = started - ended`.

For `flowers = [[1,10],[3,3]]` and a person at time `3`: `starts = [1,3]`, `ends = [3,10]`, so `started = 2`, `ended = 0` and the answer is `2`.

**Complexity:**

| | |
|---|---|
| Time | O((n + m) log m) — sorting the `m` starts and ends costs O(m log m), each of the `n` people costs two O(log m) searches |
| Space | O(m) — the two sorted arrays (apart from the output) |
