# 1894. Find the Student that Will Replace the Chalk — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/

---

## Solution: Prefix Sum + Binary Search — O(n) time, O(n) space

**Idea:** Since students cycle through rounds, we can skip all complete rounds at once using `k % totalSum`. What remains is the chalk used in the final incomplete round. We then need to find the first student whose cumulative chalk usage exceeds this remainder — that student is the one who runs out.

**Algorithm:**
1. Build a prefix sum array `prefix` where `prefix[i]` is the total chalk consumed by students `0..i` in one round.
2. Compute `totalSum = prefix[n-1]` and reduce `k` to `remainder = k % totalSum`.
3. Binary search for the leftmost index `i` where `prefix[i] > remainder` — that is student `i`, who would need more chalk than what remains at the start of their turn.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass to build prefix sums, O(log n) binary search |
| Space | O(n) — prefix sum array |
