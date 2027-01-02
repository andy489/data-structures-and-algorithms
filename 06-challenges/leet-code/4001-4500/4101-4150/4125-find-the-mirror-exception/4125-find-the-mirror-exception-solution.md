# 4125. Find the Mirror Exception — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/find-the-mirror-exception/

---

## Solution: Hash Set Lookup of the Reversed Value — O(n · d) time, O(n) space

**Idea:** Put all values in a set. A value `x` is the Mirror Exception exactly when `reverse(x)` is not in the set. Reversing the digits numerically (repeatedly taking `x % 10`) drops leading zeros automatically, e.g. `10` reverses to `1`.

**Algorithm:**
1. Insert every element of `nums` into a set `present`.
2. For each `x` in `nums`, compute `rev` by peeling digits: `rev = rev * 10 + x % 10`, `x /= 10`.
3. If `rev` is not in `present`, return the original `x` (the guarantee says it is the only such distinct value).
4. If no element qualifies, return `-1`.

**Complexity:**

| | |
|---|---|
| Time | O(n · d) — `d` is the number of digits (at most 3 here), so effectively O(n) |
| Space | O(n) — the set of values |
