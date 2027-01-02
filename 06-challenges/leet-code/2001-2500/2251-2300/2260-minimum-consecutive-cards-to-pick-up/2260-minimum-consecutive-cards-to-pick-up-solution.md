# 2260. Minimum Consecutive Cards to Pick Up — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/

---

## Solution: Hash Map of Last Seen Index — O(n) time, O(n) space

**Idea:** The shortest window containing a matching pair must start and end at two equal cards with no other card of the same value in between, i.e. at two **consecutive occurrences** of some value. So it is enough to look at the distance between each card and the previous occurrence of the same value. If the previous occurrence is at index `j`, the window `[j, i]` has length `i - j + 1`.

**Algorithm:**
1. Keep a hash map `lastIndexByCard` from card value to the index of its latest occurrence, and `best = infinity`.
2. For each index `i`, if `cards[i]` is in the map with index `j`, update `best = min(best, i - j + 1)`.
3. Store `lastIndexByCard[cards[i]] = i`.
4. Return `-1` if `best` was never updated, otherwise `best`.

For `cards = [3,4,2,3,4,7]`: the second `3` gives `3 - 0 + 1 = 4`, the second `4` gives `4 - 1 + 1 = 4`, so the answer is `4`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — a single pass with O(1) expected hash-map operations |
| Space | O(n) — the map stores up to `n` distinct card values |
