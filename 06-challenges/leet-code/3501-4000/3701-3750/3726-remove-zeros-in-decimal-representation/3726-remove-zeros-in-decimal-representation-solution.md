# 3726. Remove Zeros in Decimal Representation — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/remove-zeros-in-decimal-representation/

---

## Solution: Digit Extraction — O(log n) time, O(1) space

**Idea:** Peel the digits off `n` from the least significant end and rebuild the number from the non-zero ones, multiplying the place value only when a digit is kept. Since `n <= 10^15`, everything fits in a 64-bit integer (and in a JavaScript number, which is exact up to `2^53`).

**Algorithm:**
1. Start with `result = 0` and `place = 1`.
2. While `n > 0`: take `digit = n % 10`.
3. If `digit != 0`, add `digit * place` to `result` and multiply `place` by 10.
4. Divide `n` by 10 and repeat; return `result`.

For `n = 1020030`: digits from the right are `0, 3, 0, 0, 2, 0, 1`; the kept ones give `3 + 2*10 + 1*100 = 123`.

**Complexity:**

| | |
|---|---|
| Time | O(log n) — one step per decimal digit (at most 16) |
| Space | O(1) — two counters |
