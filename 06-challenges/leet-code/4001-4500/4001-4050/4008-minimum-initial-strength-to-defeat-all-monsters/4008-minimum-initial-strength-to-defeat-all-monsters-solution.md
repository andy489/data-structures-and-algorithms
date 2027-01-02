# 4008. Minimum Initial Strength to Defeat All Monsters — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/

---

## Solution: Difference Array + Backward Requirement — O(n + b) time, O(n) space

**Idea:** First compute the bonus applied to every monster with a difference array. Then walk the monsters from right to left and maintain `required`, the minimum strength needed **before** fighting the current monster so that the whole suffix can be defeated.

Before monster `i` we need `s + bonus[i] >= monsters[i]`, i.e. `s >= need = max(0, monsters[i] - bonus[i])`. After the fight the strength is `max(0, s - monsters[i])`, and it must be at least the requirement `required` of the suffix:
- if `required == 0`, any strength works, so only `need` matters;
- otherwise `s - monsters[i] >= required`, i.e. `s >= required + monsters[i]`.

**Algorithm:**
1. Build `diff` of size `n + 1`: for each boost `[l, r, v]` do `diff[l] += v` and `diff[r + 1] -= v`; a prefix sum gives `bonus[i]` (use 64-bit values).
2. Set `required = 0`.
3. For `i = n - 1` down to `0`:
   - `need = max(0, monsters[i] - bonus[i])`
   - if `required > 0` then `required = max(need, required + monsters[i])`, else `required = need`.
4. Return `required`.

For `monsters = [5,10,15]` with `bonus = [0,10,0]`: `required` goes `15 -> 25 -> 30`, so the answer is `30`.

**Complexity:**

| | |
|---|---|
| Time | O(n + b) — one pass over the boosts and two passes over the monsters |
| Space | O(n) — the difference and bonus arrays |
