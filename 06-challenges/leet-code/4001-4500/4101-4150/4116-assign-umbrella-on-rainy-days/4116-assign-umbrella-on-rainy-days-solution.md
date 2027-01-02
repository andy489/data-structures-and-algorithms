# 4116. Assign Umbrella on Rainy Days — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/assign-umbrella-on-rainy-days/

---

## Solution: Direct Simulation — O(n) time, O(1) extra space

**Idea:** The rules fully determine who gets the umbrella each day, so simulate them while keeping the number of times Alice and Bob have received it. Bob needs the umbrella on every rainy day, so when it rains only the question "does Alice need it too?" matters.

**Algorithm:**
1. Keep `aliceCount = 0` and `bobCount = 0`.
2. For each day `i`:
   - If `rain[i] == 0`, nobody needs it: answer `"None"`.
   - Otherwise Bob needs it. Alice also needs it iff `i + 1 < n` and `rain[i + 1] == 1`.
   - If Alice does not need it, Bob receives it.
   - If both need it, Alice receives it when `aliceCount <= bobCount` (fewer times, or tied), otherwise Bob receives it.
   - Increment the count of whoever received it.
3. Return the answer array.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the days |
| Space | O(1) — two counters (besides the output array) |
