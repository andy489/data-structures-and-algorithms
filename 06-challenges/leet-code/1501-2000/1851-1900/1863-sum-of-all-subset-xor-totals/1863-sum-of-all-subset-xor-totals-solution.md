# 1863. Sum of All Subset XOR Totals — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/sum-of-all-subset-xor-totals/

---

## Solution: Bit Manipulation — O(n) time, O(1) space

**Idea:** Consider the contribution of each bit independently. A bit `b` appears in the XOR total of a subset if and only if an **odd** number of elements in the subset have that bit set. For any bit that is set in **at least one** element of `nums`, exactly `2^(n-1)` subsets have that bit set in their XOR total (half of all `2^n` subsets). So the total contribution of bit `b` across all subsets is `2^b * 2^(n-1)`. Summing over all bits that appear anywhere in `nums` is equivalent to computing `(OR of all elements) * 2^(n-1)`.

**Algorithm:**
1. Compute `orAll` = bitwise OR of all elements in `nums`. This captures every bit that appears in at least one element.
2. Return `orAll << (n - 1)`, which multiplies `orAll` by `2^(n-1)`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass to compute the OR of all elements |
| Space | O(1) — only one accumulator variable |
