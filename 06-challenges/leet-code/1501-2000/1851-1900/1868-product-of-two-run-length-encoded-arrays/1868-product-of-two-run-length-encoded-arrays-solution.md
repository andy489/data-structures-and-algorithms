# 1868. Product of Two Run-Length Encoded Arrays — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/

---

## Solution: Two Pointers on Encoded Arrays — O(n + m) time, O(n + m) space

**Idea:** Instead of expanding both encoded arrays (which could be up to 10^9 elements), use two pointers simultaneously advancing through the encoded representations. At each step, consume the overlap between the current runs from both arrays, compute their product, and merge it into the result if it matches the last entry.

**Algorithm:**
1. Maintain pointers `i`, `j` into `encoded1` and `encoded2`, plus `rem1`, `rem2` tracking how many elements remain in the current runs.
2. At each iteration, if a remainder is exhausted, advance the corresponding pointer and reload from the next encoded run.
3. Take `take = min(rem1, rem2)` elements — this is the overlap consumed from both current runs.
4. Compute `prod = val1 * val2`. If the result list is non-empty and its last entry has the same value, extend its frequency; otherwise append a new `[prod, take]` entry.
5. Subtract `take` from both remainders; advance any pointer whose remainder hits zero.
6. Repeat until both arrays are exhausted.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — each encoded run from both arrays is visited at most once |
| Space | O(n + m) — the result can have at most `n + m` entries in the worst case |
