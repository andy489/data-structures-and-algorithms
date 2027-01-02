# 4066. Maximum Equal Adjacent Pairs After at Most One Replacement — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/

---

## Solution: Count Unequal Adjacent Pairs per Value Pair — O(n) time, O(n) space

**Idea:** Replacing `x` with `y` never breaks an existing equal pair: a pair `(v, v)` either stays `(v, v)` or becomes `(y, y)`. So the replacement can only *create* new equal pairs. An unequal adjacent pair `(a, b)` with `a != b` becomes equal exactly when `{a, b} = {x, y}` (one side is turned into the other). Hence choosing the unordered value pair `{x, y}` gains one equal pair for every unequal adjacent pair whose values are `{x, y}`, in either order.

The answer is therefore `(number of already equal adjacent pairs) + (maximum, over unordered value pairs, of the number of adjacent pairs with exactly those two values)`. Doing nothing is covered by a gain of `0`.

**Algorithm:**
1. Scan all adjacent pairs `(nums[i], nums[i + 1])`.
2. If the two values are equal, increment `equalPairs`.
3. Otherwise increment `gainByValuePair[(min, max)]` (the key is encoded as one 64-bit number) and update `bestGain` with the new count.
4. Return `equalPairs + bestGain`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass with hash map updates |
| Space | O(n) — up to `n - 1` distinct value pairs in the hash map |
