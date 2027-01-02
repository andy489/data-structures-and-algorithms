# 3712. Sum of Elements With Frequency Divisible by K — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/

---

## Solution: Frequency Count — O(n + V) time, O(V) space

**Idea:** A value `v` that occurs `f` times and has `f % k == 0` contributes `v * f` to the answer, which is exactly the sum of all its occurrences. So count the frequency of every value and add `v * f` for each value whose frequency is divisible by `k`. Values only go up to `V = 100`, so a plain array of counters is enough.

**Algorithm:**
1. Build `countByValue`, where `countByValue[v]` is the number of occurrences of `v` in `nums`.
2. For each value `v` that occurs (`f > 0`) and satisfies `f % k == 0`, add `v * f` to the result.
3. Return the result (it is `0` when no value qualifies).

For `nums = [1,2,2,3,3,3,3,4]`, `k = 2`: frequencies are `1:1, 2:2, 3:4, 4:1`, so only `2` and `3` qualify and the answer is `2*2 + 3*4 = 16`.

**Complexity:**

| | |
|---|---|
| Time | O(n + V) — one pass to count, one pass over the value range (`V = 100`) |
| Space | O(V) — the frequency array |
