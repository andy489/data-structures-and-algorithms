# 3740. Minimum Distance Between Three Equal Elements I — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/

---

## Solution: Brute Force over Triples — O(n^3) time, O(1) space

**Idea:** The distance of a tuple does not depend on the order of its indices: if the indices sorted are `i < j < k`, then `abs(i - j) + abs(j - k) + abs(k - i) = (j - i) + (k - j) + (k - i) = 2 * (k - i)`. With `n <= 100` we can simply try every triple `i < j < k` of equal values and keep the smallest `2 * (k - i)`.

**Algorithm:**
1. For every `i`, for every `j > i` with `nums[j] == nums[i]`, for every `k > j` with `nums[k] == nums[i]`, update `best = min(best, 2 * (k - i))`.
2. Return `-1` if no triple was found, otherwise `best`.

**Complexity:**

| | |
|---|---|
| Time | O(n^3) — at most n^3 / 6 triples, at most about 170,000 for n = 100 |
| Space | O(1) — only the running minimum |

---

## Solution 2: Consecutive Occurrences per Value — O(n) time, O(n) space

**Idea:** The distance is `2 * (k - i)` for sorted indices, so the middle index `j` only has to exist strictly between them. For a fixed value with sorted positions `p[0] < p[1] < ...`, the best triple is always three *consecutive* positions `p[t], p[t+1], p[t+2]` — widening the window can only increase `k - i`. So it is enough to know, for each index `i`, the occurrence of the same value two positions back.

**Algorithm:**
1. Keep a map from value to the list of indices where it has appeared so far.
2. For each index `i`, append `i` to the list of `nums[i]`.
3. If the list now has at least 3 entries, update `best = min(best, 2 * (i - list[size - 3]))`.
4. Return `-1` if nothing was found, otherwise `best`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass with O(1) work per element |
| Space | O(n) — the lists of positions |
