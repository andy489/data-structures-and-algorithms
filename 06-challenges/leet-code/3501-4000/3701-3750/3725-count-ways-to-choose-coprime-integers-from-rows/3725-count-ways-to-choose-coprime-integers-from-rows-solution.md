# 3725. Count Ways to Choose Coprime Integers from Rows — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/

---

## Solution: Möbius Inversion — O(150 · m · n) time, O(1) space

**Idea:** The number of choices whose GCD is exactly 1 equals `sum over d of mu(d) * f(d)`, where `f(d)` is the number of choices in which **every** chosen integer is divisible by `d` (that is, `d` divides the GCD) and `mu` is the Möbius function. `f(d)` factorises over rows: it is the product, over all rows, of the count of entries in that row divisible by `d`. Since values are at most 150, only `d <= 150` matters.

**Algorithm:**
1. Compute `mu[1..150]` with a sieve: `mu[1] = 1` and for every `i`, subtract `mu[i]` from `mu[j]` for all multiples `j = 2i, 3i, ...`.
2. For every `d` with `mu[d] != 0`, compute `ways = prod over rows of (count of x in row with x % d == 0)` modulo `10^9 + 7` (stop early when it becomes 0).
3. Accumulate `answer += mu[d] * ways`.
4. Return `answer` normalised to `[0, 10^9 + 7)`.

For `mat = [[1,2],[3,4]]`: `f(1) = 2*2 = 4`, `f(2) = 1*1 = 1`, `f(3) = 0`, `f(4) = 0`; with `mu(1) = 1`, `mu(2) = -1` the answer is `4 - 1 = 3`.

**Complexity:**

| | |
|---|---|
| Time | O(150 · m · n) — for each `d`, every matrix cell is inspected once (about 3.4 million operations at the limits) |
| Space | O(1) — the Möbius table has a fixed size of 151 |
