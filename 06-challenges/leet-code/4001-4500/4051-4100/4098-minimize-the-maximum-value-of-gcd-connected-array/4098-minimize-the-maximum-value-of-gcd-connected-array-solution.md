# 4098. Minimize the Maximum Value of GCD-Connected Array — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/

---

## Solution: Smallest Prime Factor and Parity Greedy — O(sqrt(value)) time, O(1) space

**Idea:** Two neighbours with `gcd > 1` are distinct and never consecutive integers, so they differ by at least `2`. Also every element of an array with `n >= 2` must be at least `2` (`gcd(1, x) = 1`). Let `p` be the smallest prime factor of `value`.

- **Right side.** The next element after `x` must be a multiple of some prime `q | x`, so it is at least `x + q >= x + spf(x)`. If `value` is even the best chain is `value + 2, value + 4, ...`. If `value` is odd the first step must be at least `value + p`, which is even, and every later step is at least `+2`; the chain `value, value + p, value + p + 2, ...` reaches these bounds, so it is optimal.
- **Left side.** Going left, the element before `value` is at most `value - p` (a multiple of `p`), and every further element is at least `2` smaller and at least `2` in value. So at most `(value - p) / 2` elements fit on the left, and the chain `value - p, value - p - 2, ..., 2` (all even when `value` is odd, all multiples of `2` when `value` is even) achieves that. Hence the left side is feasible iff `index <= (value - p) / 2`.

If `value = 1`, no neighbour can share a factor with it, so the answer is `-1`.

**Algorithm:**
1. If `value == 1`, return `-1`.
2. Find the smallest prime factor `p` of `value` by trial division up to `sqrt(value)` (`p = value` if `value` is prime).
3. If `(value - p) / 2 < index`, return `-1`.
4. Let `steps = n - 1 - index`. If `steps == 0`, return `value`.
5. If `value` is even, return `value + 2 * steps`; otherwise return `value + p + 2 * (steps - 1)` (use 64-bit arithmetic).

**Complexity:**

| | |
|---|---|
| Time | O(sqrt(value)) — trial division to find the smallest prime factor |
| Space | O(1) — only a few variables |
