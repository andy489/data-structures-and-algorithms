# 4130. Time Needed to Receive Candy — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/time-needed-to-receive-candy/

---

## Solution: Bag-by-Bag Simulation — O(numChildren) time, O(1) space

**Idea:** Only the queue sizes matter. Bob is the last child, so he receives a candy in the first bag whose children's candies cover the whole children's queue (`numChildren + 1` people). Since Bob is still waiting, the children's queue holds more than 8 people, so the children use their full share of 8. Adults can only lend candies to the children when fewer than 4 adults remain, so the children's capacity per bag is `8 + max(0, 4 - adults)`.

**Algorithm:**
1. Set `adults = numAdults`, `children = numChildren + 1` (Bob included) and `time = 0`.
2. Compute `cap = 8 + max(0, 4 - adults)`, the number of children served by the current bag.
3. If `children <= cap`, Bob is served now: return `time`.
4. Otherwise serve `cap` children and `min(adults, 4)` adults, then add 5 minutes to `time` and repeat from step 2.

For `numAdults = 6, numChildren = 16`: `children = 17`. Bag 1: `cap = 8`, so `children = 9`, `adults = 2`, `time = 5`. Bag 2: `cap = 8 + 2 = 10 >= 9`, so the answer is 5.

**Complexity:**

| | |
|---|---|
| Time | O(numChildren) — each bag serves at least 8 children, so at most about `numChildren / 8 + 1` iterations |
| Space | O(1) — a few integers |
