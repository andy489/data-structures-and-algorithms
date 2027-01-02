# 2279. Maximum Bags With Full Capacity of Rocks — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/

---

## Solution: Greedy — Fill the Smallest Gaps First — O(n log n) time, O(n) space

**Idea:** Bag `i` needs exactly `capacity[i] - rocks[i]` more rocks to become full, and rocks placed in a bag that is not filled completely are wasted. To maximise the number of full bags with a fixed budget of rocks, always fill the bags with the smallest remaining gap first (an exchange argument: replacing any chosen bag by one with a smaller gap never costs more).

**Algorithm:**
1. Compute `need[i] = capacity[i] - rocks[i]` for every bag.
2. Sort `need` in ascending order.
3. Walk through `need`; while `need[i] <= additionalRocks`, subtract it from `additionalRocks` and count the bag. Stop at the first gap that does not fit (all later gaps are at least as large).
4. Return the count. Bags that are already full have gap `0` and are counted for free.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting the gaps dominates |
| Space | O(n) — the array of gaps |
