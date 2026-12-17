# 4119. Minimum Set Bits in a Valid Integer — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/

---

## Solution: Window ANDs + Subset DP over 17 Bits — O(n + 2^B · B) time, O(2^B + n) space

**Idea:** Every `nums[i] <= 10^5 < 2^17`, so every window AND is a 17-bit mask (`B = 17`). `y` is valid exactly when `y & x != 0` for every window AND `x`, i.e. `y` is a hitting set for the masks. Since `y & x == 0` means `x ⊆ ~y`, `y` is valid iff **no** window AND is a subset of the complement of `y`. A subset ("SOS") DP answers that for all `2^17` complements at once.

**Algorithm:**
1. Compute all window ANDs in O(n): split the array into blocks of size `k`, build prefix ANDs `pre` and suffix ANDs `suf` within each block, and take `x_i = suf[i] & pre[i + k - 1]`.
2. Mark `has[x_i] = true` for every window AND.
3. Propagate over subsets: for each bit `b`, for each mask `m` with bit `b` set, `has[m] |= has[m ^ (1 << b)]`. Now `has[c]` says whether some window AND is a subset of `c`.
4. For every `y` from `1` to `2^17 - 1`, `y` is valid iff `!has[full ^ y]`. Return the minimum popcount among valid `y`, or `-1` if there is none.
5. A window AND of `0` makes `has[0]` true, so `has` is true for every `c` and the answer is automatically `-1`.

For `[6,7,3], k = 2`: the ANDs are `6` and `3`. `y = 2` has complement `...11101`, which contains neither `110` nor `011`, so it is valid with one set bit.

**Complexity:**

| | |
|---|---|
| Time | O(n + 2^B · B) — linear window ANDs plus the subset DP, about 2.2·10^6 steps for `B = 17` |
| Space | O(2^B + n) — the `has` table and the block prefix/suffix arrays |
