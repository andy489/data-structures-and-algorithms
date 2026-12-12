# 3732. Maximum Product of Three Elements After One Replacement — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/

---

## Solution: Two Largest Absolute Values — O(n) time, O(1) space

**Idea:** Let `M = 10^5`. The replaced element can be set to `+M` or `-M`, so whichever two other elements `a` and `b` we pair it with, we can pick the sign that makes the product non-negative and equal to `M * |a * b|`.

This is also optimal. If the best triple does not contain the replaced element, we could instead replace one of its members `a` (with `b`, `c` the other two): `|a * b * c| <= M * |b * c|`, so using the replacement on that member is at least as good. Since `n >= 3`, a triple that contains the replaced index always exists.

Therefore the answer is `M * max |nums[i] * nums[j]|` over pairs `i != j`, and the maximum is reached by the two elements with the largest absolute values.

**Algorithm:**
1. Scan `nums` and keep the two largest absolute values `first >= second`.
2. Return `M * first * second` (use a 64-bit integer: up to `10^5 * 10^5 * 10^5 = 10^15`).

**Complexity:**

| | |
|---|---|
| Time | O(n) — a single pass over the array |
| Space | O(1) — two variables |
