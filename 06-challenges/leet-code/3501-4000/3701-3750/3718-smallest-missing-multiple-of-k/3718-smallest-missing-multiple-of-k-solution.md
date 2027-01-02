# 3718. Smallest Missing Multiple of K — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/smallest-missing-multiple-of-k/

---

## Solution: Hash Set + Walk the Multiples — O(n) time, O(n) space

**Idea:** Put all values of `nums` into a hash set, then walk through the multiples `k, 2k, 3k, ...` in increasing order. The first multiple that is not in the set is the answer. Since `nums` has `n` elements, at most `n` multiples can be present, so the answer is found within the first `n + 1` multiples.

**Algorithm:**
1. Insert every element of `nums` into `present`.
2. Start with `multiple = k`.
3. While `present` contains `multiple`, add `k` to it.
4. Return `multiple`.

For `nums = [8,2,3,4,6]`, `k = 2`: `2, 4, 6, 8` are present, `10` is not, so the answer is `10`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — building the set takes O(n), the walk takes at most n + 1 lookups |
| Space | O(n) — the hash set |
