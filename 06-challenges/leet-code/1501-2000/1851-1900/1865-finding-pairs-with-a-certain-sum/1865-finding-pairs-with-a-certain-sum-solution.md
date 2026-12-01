# 1865. Finding Pairs With a Certain Sum — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/finding-pairs-with-a-certain-sum/

---

## Solution: Hash Map on nums2 — O(n1 + n2) constructor, O(1) add, O(n1) count; O(n2) space

**Idea:** Since `nums1` is small (≤ 1000) and `nums2` is large (≤ 10^5), maintain a frequency map of `nums2` values. For each `count(tot)` query, iterate over `nums1` and look up `tot - v` in the map. For each `add(index, val)` operation, decrement the old value's frequency and increment the new value's frequency.

**Algorithm:**
1. In the constructor, build a frequency map `freq` from all values in `nums2`.
2. For `add(index, val)`: decrement `freq[nums2[index]]`, update `nums2[index] += val`, then increment `freq[nums2[index]]`.
3. For `count(tot)`: iterate over every element `v` in `nums1` and accumulate `freq.getOrDefault(tot - v, 0)`.

**Complexity:**

| | |
|---|---|
| Time | O(n1 + n2) constructor — build freq map; O(1) add — constant map ops; O(n1) count — iterate nums1 |
| Space | O(n2) — frequency map stores at most n2 entries |
