# 4022. K-th Digit in Infinite String — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/k-th-digit-in-infinite-string/

---

## Solution: Skip Blocks by Digit Length — O(log k) time, O(1) space

**Idea:** Block `0` contributes only `1..9` (9 digits). For every block `b >= 1`, all ten integers `10b .. 10b+9` have the same number of digits `d`, so the block contributes exactly `10 * d` digits, and the blocks with `d`-digit integers are `b = 10^(d-2) .. 10^(d-1) - 1`, i.e. `9 * 10^(d-2)` of them. So we can skip whole groups of equal-length blocks by subtraction, then locate the block, the integer inside it and the digit inside that integer by division. Whether the block is even or odd only decides if the integers are appended in increasing (`10b + q`) or decreasing (`10b + 9 - q`) order.

**Algorithm:**
1. If `k <= 9`, the answer is `k`. Otherwise subtract 9 from `k` (block 0 is done).
2. Start with `d = 2` and `firstBlock = 1`. While `k` exceeds `9 * firstBlock * 10 * d` (all digits of the blocks whose integers have `d` digits), subtract that amount, increment `d` and multiply `firstBlock` by 10.
3. With `width = 10 * d` digits per block: `block = firstBlock + (k - 1) / width`, `offset = (k - 1) % width`, `q = offset / d`, `digitIdx = offset % d`.
4. The integer is `10 * block + q` for an even `block` and `10 * block + 9 - q` for an odd one; return its digit at index `digitIdx`.

For `k = 15`: `k = 6` after removing block 0; `d = 2`, `width = 20`, `block = 1`, `offset = 5`, `q = 2`, `digitIdx = 1`; block 1 is odd so the integer is `10 + 9 - 2 = 17`, and its digit at index 1 is `7`.

**Complexity:**

| | |
|---|---|
| Time | O(log k) — at most about 15 digit-length groups to skip |
| Space | O(1) — a handful of integers (`long` is needed since the counts reach about 10^15) |
