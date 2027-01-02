# 3702. Longest Subsequence With Non-Zero Bitwise XOR — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/

---

## Solution: Total XOR Case Analysis — O(n) time, O(1) space

**Idea:** Let `total` be the XOR of the whole array. There are three cases:
- If `total != 0`, the whole array is a valid subsequence, so the answer is `n`.
- If `total == 0` and every element is `0`, every subsequence has XOR `0`, so the answer is `0`.
- If `total == 0` and some element `x != 0` exists, removing `x` gives a subsequence with XOR `total ^ x = x != 0` and length `n - 1`. A subsequence of length `n` is the whole array, whose XOR is `0`, so `n - 1` is the best possible.

**Algorithm:**
1. Compute `total` as the XOR of all elements and remember whether any element is non-zero.
2. If `total != 0`, return `n`.
3. Otherwise return `n - 1` if some element is non-zero, else `0`.

For `nums = [1,2,3]` the total XOR is `0` and there are non-zero elements, so the answer is `3 - 1 = 2`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the array |
| Space | O(1) — a running XOR and a flag |
