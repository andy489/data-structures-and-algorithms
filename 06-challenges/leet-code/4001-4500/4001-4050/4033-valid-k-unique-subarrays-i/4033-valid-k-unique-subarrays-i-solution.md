# 4033. Valid K-Unique Subarrays I — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/valid-k-unique-subarrays-i/

---

## Solution: Xor Parity Hash + Offline Fenwick Distinct Count — O((n + q) log n) time, O(n + q) space

**Idea:** A query is valid when two independent conditions hold, and each can be answered quickly:
- **All frequencies even.** Give every value a random 64-bit number and let `parityHash[i]` be the xor of the numbers of `nums[0..i-1]`. A value contributes to `parityHash[r+1] ^ parityHash[l]` exactly when it occurs an odd number of times in `nums[l..r]`, so the range has all-even frequencies iff `parityHash[r+1] == parityHash[l]` (a false positive needs a 64-bit collision, which is negligible).
- **Exactly `k` distinct numbers.** Answer the queries offline sorted by right end `r`. While sweeping `r` left to right, keep a Fenwick tree with a `1` at the last occurrence of every value seen so far; the number of distinct values in `[l, r]` is the sum of the tree over `[l, r]`.

**Algorithm:**
1. Assign a random 64-bit hash to each value and build the xor prefix array `parityHash`.
2. Bucket the queries by their right end `r`.
3. Sweep `r` from `0` to `n - 1`: if `nums[r]` occurred before at `lastIndex`, remove its `1` from the Fenwick tree; put a `1` at `r` and record `lastIndex = r`.
4. For each query `[l, r]` ending at `r`: if `parityHash[r + 1] != parityHash[l]` the answer is `false`; otherwise the answer is `true` iff the Fenwick range sum over `[l, r]` equals `k`.

**Complexity:**

| | |
|---|---|
| Time | O((n + q) log n) — every position update and every query range sum costs O(log n) |
| Space | O(n + q) — prefix hashes, Fenwick tree, query buckets and the answer array |
