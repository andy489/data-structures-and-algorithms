# 4007. Widest Possible Fence — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/widest-possible-fence/

---

## Solution: Pair Sums over Distinct Values — O(d^2) time, O(d^2) space

**Idea:** Fix a target height `h`. A final plank of height `h` is either an original plank of height `h`, or two distinct original planks with heights `a` and `h - a`, where both are smaller than `h` (heights are positive). So original planks of height `h` are never needed in a pair for `h`, and the pairs only involve values `a` and `h - a` that belong to exactly one unordered value pair `{a, h - a}`. Those value pairs are independent of each other, so the width for `h` is:

`cnt[h] + sum over unordered value pairs {a, b} with a + b = h of` `min(cnt[a], cnt[b])` if `a != b`, or `cnt[a] / 2` (integer division) if `a == b`.

Instead of iterating over every candidate `h`, iterate once over all unordered pairs of **distinct values** and add each pair's contribution to a hash table keyed by the sum. Then every sum `h` already has its pair contribution, and we only need to add `cnt[h]`.

**Algorithm:**
1. Count the planks by value (`countByValue`) and collect the `d` distinct values.
2. For every pair of distinct values `i <= j`: the contribution is `countByValue[v_i] / 2` when `i == j`, otherwise `min(countByValue[v_i], countByValue[v_j])`. If it is positive, add it to `pairsBySum[v_i + v_j]`.
3. The answer is the maximum of:
   - `countByValue[v]` for every value `v` (only plain planks of that height), and
   - `pairsBySum[h] + countByValue[h]` for every sum `h` (pairs plus plain planks of height `h`).

For `planks = [1,3,2,5,7,5,4,2,1]`: `countByValue[5] = 2`, and the sum `5` gets `min(cnt[1], cnt[4]) = 1` from `{1,4}` and `min(cnt[2], cnt[3]) = 1` from `{2,3}`, giving width `2 + 1 + 1 = 4`.

**Complexity:**

| | |
|---|---|
| Time | O(d^2) — all pairs of distinct values, `d <= n <= 1000`, with O(1) hash updates |
| Space | O(d^2) — the hash table of pair sums (about 500,000 entries in the worst case) |
