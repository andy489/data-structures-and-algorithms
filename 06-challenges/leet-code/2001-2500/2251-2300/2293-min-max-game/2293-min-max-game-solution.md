# 2293. Min Max Game — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/min-max-game/

---

## Solution: In-Place Simulation — O(n) time, O(1) space

**Idea:** Simulate the rounds directly. Each round halves the array, and the new value at index `i` depends only on `nums[2i]` and `nums[2i + 1]`, whose indices are both `>= i`. So the new array can be written over the front of the old one without overwriting anything that is still needed. The total work is `n/2 + n/4 + ... + 1 < n`.

**Algorithm:**
1. Let `len = nums.length`.
2. While `len > 1`: halve `len`, and for each `i` in `[0, len)` set `nums[i] = min(nums[2i], nums[2i + 1])` if `i` is even, otherwise `max(nums[2i], nums[2i + 1])`.
3. Return `nums[0]`.

The input array is modified in place.

**Complexity:**

| | |
|---|---|
| Time | O(n) — rounds process `n/2`, `n/4`, ..., `1` pairs, so fewer than `n` operations in total |
| Space | O(1) — the rounds reuse the input array |
