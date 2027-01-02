# 4054. Count Shadow Pairs I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-shadow-pairs-i/

---

## Solution: Monotonic Stack of Equal-Value Groups — O(n) time, O(n) space

**Idea:** Fix `i`. A blocking index `k` must satisfy `nums[k] < nums[i]`, so the valid `j` for `i` are exactly the indices in `(i, nse(i))` with `nums[j] > nums[i]`, where `nse(i)` is the next index holding a **strictly smaller** value (or `n` if none). Every element strictly inside `(i, nse(i))` is `>= nums[i]`, hence the count for `i` is the length of that range minus the number of elements equal to `nums[i]` inside it.

To find `nse` for all indices in one pass, keep a stack of **groups** of equal values with non-decreasing values from bottom to top. Each group stores its value, its size `c` and the sum of its indices. When index `j` arrives, every group with a value greater than `nums[j]` is popped and `nse = j` for all its members. If the members are `i_1 < ... < i_c`, member `i_t` has `j - i_t - 1` elements in its range, of which `c - t` are equal to it (the later members of the same group), so the group contributes

`sum_t ((j - i_t - 1) - (c - t)) = c * (j - 1) - sumOfIndices - c * (c - 1) / 2`.

After popping, `j` joins the top group if that group has the same value, otherwise it opens a new group. Groups left at the end are popped with `j = n`.

**Algorithm:**
1. Keep parallel stacks `value`, `count`, `indexSum`.
2. For `j = 0..n-1`: while the top group's value is greater than `nums[j]`, pop it and add `c * (j - 1) - sumOfIndices - c * (c - 1) / 2` to the answer.
3. Merge `j` into the top group if the values are equal, otherwise push a new group `(nums[j], 1, j)`.
4. After the loop pop the remaining groups using `j = n`.
5. Return the answer (64-bit, it can reach about `n^2 / 2`).

**Complexity:**

| | |
|---|---|
| Time | O(n) — every index is pushed and popped once |
| Space | O(n) — the stack in the worst case (strictly increasing array) |
