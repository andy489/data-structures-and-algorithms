# 2283. Check if Number Has Equal Digit Count and Digit Value — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/

---

## Solution: Frequency Count — O(n) time, O(1) space

**Idea:** Count how many times each digit occurs in `num` with a size-10 array, then check the condition for every index `i`: the digit `i` must occur exactly `num[i]` times. Since `n <= 10`, every index `i` is a valid digit and fits in the counting array.

**Algorithm:**
1. Build `countByDigit[0..9]` by scanning `num` once.
2. For each index `i` in `0..n-1`, compare `countByDigit[i]` with the digit value `num[i]`.
3. Return `false` on the first mismatch; return `true` if every index matches.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to count, one pass to verify |
| Space | O(1) — a fixed array of 10 counters |
