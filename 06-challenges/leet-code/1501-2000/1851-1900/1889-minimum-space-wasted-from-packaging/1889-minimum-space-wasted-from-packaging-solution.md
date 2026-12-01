# 1889. Minimum Space Wasted From Packaging — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-space-wasted-from-packaging/

---

## Solution: Sort + Prefix Sum + Binary Search per Supplier — O((n + T) log n) time, O(n) space

**Idea:** Sort packages once and build a prefix-sum array. For each supplier, sort their box sizes and skip the supplier entirely if their largest box cannot hold the largest package. Then sweep through the sorted boxes using binary search (upper_bound) to partition packages into groups: each group gets packed into the smallest box that fits all of them. The waste for a group is `box_size * count - sum_of_package_sizes`, which we evaluate in O(1) with the prefix sum. Take the minimum waste over all valid suppliers.

**Algorithm:**
1. Sort `packages` and build `prefix[i+1] = prefix[i] + packages[i]`.
2. For each supplier's box list:
   a. Sort the box sizes.
   b. If `max(boxes) < max(packages)`, skip — this supplier cannot fit every package.
   c. Walk through sorted boxes with a pointer `prev = 0`. For each box size `b`:
      - Find `pos = upperBound(packages, b)` — the number of packages that fit in a box of size `b`.
      - Packages in range `[prev, pos)` are packed into this box: waste += `(pos - prev) * b - (prefix[pos] - prefix[prev])`.
      - Set `prev = pos`.
3. Update the global minimum waste with the total waste for this supplier.
4. Return `best % (10^9 + 7)`, or `-1` if no valid supplier exists.

**Complexity:**

| | |
|---|---|
| Time | O((n + T) log n) — sorting packages O(n log n); per supplier, sorting boxes + binary searches over n packages: O(T log n) total where T = sum of all box-list lengths |
| Space | O(n) — sorted packages array and prefix sum array |
