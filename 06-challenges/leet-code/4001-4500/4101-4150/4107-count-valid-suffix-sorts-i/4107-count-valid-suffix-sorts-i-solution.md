# 4107. Count Valid Suffix Sorts I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-valid-suffix-sorts-i/

---

## Solution: Common Prefix + Non-Increasing Tail + Multiset Check — O(n) time, O(V) space

**Idea:** Sorting the suffix `nums[i..n-1]` leaves the prefix `nums[0..i-1]` untouched, so the result equals `target` exactly when three things hold:
1. `nums[0..i-1] == target[0..i-1]`, i.e. `i <= p` where `p` is the length of the longest common prefix of `nums` and `target`.
2. `target[i..n-1]` is non-increasing (it is the sorted output), i.e. `i >= q` where `q` is the start of the maximal non-increasing tail of `target`.
3. `nums[i..n-1]` and `target[i..n-1]` are the same multiset. Since the prefixes are already equal, this is equivalent to `nums` and `target` being the same multiset overall, which does not depend on `i`.

So if the whole arrays are not the same multiset the answer is `0`; otherwise it is the number of indices `i` in `[q, min(p, n - 1)]`.

**Algorithm:**
1. Count values of `nums` minus values of `target` in an array of size `10^5 + 1`. If any entry is non-zero, return `0`.
2. Find `p`: the first index where `nums[p] != target[p]` (`p = n` if none).
3. Find `q`: start with `q = n - 1` and move left while `target[q - 1] >= target[q]`.
4. Return `max(0, min(p, n - 1) - q + 1)`.

For `nums = [1,5,6,4,6]`, `target = [1,5,6,6,4]`: multisets match, `p = 3`, `q = 2`, answer `3 - 2 + 1 = 2`.

**Complexity:**

| | |
|---|---|
| Time | O(n + V) — a few linear scans (V = 10^5 is the value range) |
| Space | O(V) — the value-count array |
