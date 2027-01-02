# 4078. Three Fibonacci Sum — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/three-fibonacci-sum/

---

## Solution: Enumerate Consecutive Triples — O(log n) time, O(1) space

**Idea:** Three consecutive Fibonacci terms `a, b, a + b` sum to `a + b + (a + b) = 2(a + b)`. The terms grow exponentially, so only about 45 triples have a sum up to `10^9`. Walk along the sequence, compute the sum of each consecutive triple and stop as soon as it equals `n` or exceeds it.

**Algorithm:**
1. Start with `a = 0`, `b = 1`.
2. While `2 * (a + b) <= n` (the sum of the triple `a, b, a + b`, kept in 64-bit):
   1. If `2 * (a + b) == n`, return `true`.
   2. Advance: `(a, b) = (b, a + b)`.
3. Return `false`.

**Complexity:**

| | |
|---|---|
| Time | O(log n) — Fibonacci numbers grow exponentially, so there are only O(log n) triples to check |
| Space | O(1) — two running terms |
