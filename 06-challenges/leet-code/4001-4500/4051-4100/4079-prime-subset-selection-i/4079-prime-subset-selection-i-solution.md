# 4079. Prime Subset Selection I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/prime-subset-selection-i/

---

## Solution: Sieve + Greedy Smallest Primes — O(n log log n) time, O(n) space

**Idea:** To maximize the number of selected primes under a sum limit, take the smallest ones. If some selection of `k` primes has sum `<= s`, then the `k` smallest primes have a sum that is no larger, so they fit as well. Hence the optimal count is the largest `k` such that the sum of the first `k` primes is `<= s`, and those `k` primes are a valid answer. A sieve of Eratosthenes produces the primes up to `n` in increasing order.

**Algorithm:**
1. Run a sieve of Eratosthenes up to `n`.
2. Scan the primes in increasing order, keeping a running sum (64-bit).
3. Add the prime to the answer while the running sum stays `<= s`; stop at the first prime that would exceed `s`.
4. Return the collected primes (empty if even `2 > s`).

**Complexity:**

| | |
|---|---|
| Time | O(n log log n) — the sieve dominates; the greedy scan is O(n) |
| Space | O(n) — the sieve array (the answer holds far fewer primes) |
