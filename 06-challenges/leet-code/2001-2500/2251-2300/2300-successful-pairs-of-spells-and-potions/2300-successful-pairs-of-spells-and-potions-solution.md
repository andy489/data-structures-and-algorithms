# 2300. Successful Pairs of Spells and Potions — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/successful-pairs-of-spells-and-potions/

---

## Solution: Sort Potions + Binary Search — O((n + m) log m) time, O(1) extra space

**Idea:** Sort `potions` once. A spell of strength `s` forms a successful pair with potion `p` exactly when `p >= ceil(success / s)`. Because `potions` is sorted, those potions form a suffix, so a lower-bound binary search for the threshold gives the count as `m - firstIndex`. The threshold and products can reach `10^10`, so use 64-bit arithmetic in Java.

**Algorithm:**
1. Sort `potions`.
2. For each spell `s`, compute `need = ceil(success / s) = (success + s - 1) / s`.
3. Binary search the first index `idx` with `potions[idx] >= need` (or `m` if none).
4. Set `pairs[i] = m - idx`.

**Complexity:**

| | |
|---|---|
| Time | O((n + m) log m) — sorting `potions` costs O(m log m), each of the `n` spells costs O(log m) |
| Space | O(1) extra — apart from the output array and the sort itself |

---

## Solution 2: Sort Both + Two Pointers — O(n log n + m log m) time, O(n) space

**Idea:** A stronger spell needs a weaker minimum potion. Process spells in increasing order of strength while a single pointer `p` into the sorted `potions` only moves left: potions at indices `p..m-1` are the successful ones, and it can only grow as the spell gets stronger.

**Algorithm:**
1. Sort `potions`, and sort the spell indices by spell strength ascending.
2. Start with `p = m` (no potion is successful yet).
3. For each spell index `i` in that order, while `p > 0` and `spells[i] * potions[p - 1] >= success`, decrement `p`.
4. Set `pairs[i] = m - p`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n + m log m) — two sorts, then a linear sweep (the pointer moves at most `m` times in total) |
| Space | O(n) — the sorted index order of the spells |
