# 2275. Largest Combination With Bitwise AND Greater Than Zero — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/

---

## Solution: Count Set Bits per Position — O(n · B) time, O(B) space

**Idea:** The AND of a combination is greater than `0` exactly when at least one bit position is set in every chosen number. So fix a bit position `b`: the largest combination whose AND keeps bit `b` is simply all numbers that have bit `b` set. The answer is the maximum, over all bit positions, of how many candidates have that bit set. Since `candidates[i] <= 10^7 < 2^24`, only `B = 24` positions matter.

**Algorithm:**
1. Create `bitCount[0..23]`, all zeros.
2. For each candidate and each bit `b`, if bit `b` is set, increment `bitCount[b]`.
3. Return `max(bitCount)`.

For `[8,8]` bit `3` is set in both numbers, so `bitCount[3] = 2` and the answer is `2`.

**Complexity:**

| | |
|---|---|
| Time | O(n · B) — `B = 24` bit positions per candidate |
| Space | O(B) — the bit counters |
