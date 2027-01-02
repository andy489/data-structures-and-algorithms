# 4020. Elevator Requests I — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/elevator-requests-i/

---

## Solution: Simulation (Sum of Absolute Differences) — O(m) time, O(1) space

**Idea:** The elevator serves the requests in the given order and moves one floor per second, so going from floor `a` to floor `b` takes exactly `|a - b|` seconds. The answer is the sum of these distances along the path `0 -> requests[0] -> requests[1] -> ...`. (`m` is `requests.length`.)

**Algorithm:**
1. Start with `floor = 0` and `total = 0`.
2. For each request, add `|request - floor|` to `total` and set `floor = request`.
3. Return `total`.

For `requests = [2,1,4,3]`: `|2-0| + |1-2| + |4-1| + |3-4| = 2 + 1 + 3 + 1 = 7`.

**Complexity:**

| | |
|---|---|
| Time | O(m) — one pass over the requests |
| Space | O(1) — only two counters |
