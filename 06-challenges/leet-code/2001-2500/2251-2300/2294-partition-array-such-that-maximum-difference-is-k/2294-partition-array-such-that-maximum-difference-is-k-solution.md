# 2294. Partition Array Such That Maximum Difference Is K — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/

---

## Solution: Sort + Greedy — O(n log n) time, O(1) extra space

**Idea:** Only the set of values in each subsequence matters, not their order, so we can sort `nums`. Then every group can be taken as a contiguous block of the sorted array. Greedily start a group at the smallest unassigned value `start` and extend it as far as possible, i.e. to all values `<= start + k`. Taking the block as long as possible never hurts: any optimal solution can be exchanged into this one, since the group containing the smallest value can only cover values within `k` of it.

**Algorithm:**
1. Sort `nums`.
2. Set `count = 1` and `start = nums[0]`.
3. For each `x` in sorted order: if `x - start > k`, begin a new group: `count++` and `start = x`.
4. Return `count`.

For `nums = [3,6,1,2,5]`, `k = 2`: sorted `[1,2,3,5,6]`, the first group starts at `1` and covers `1,2,3`; `5 - 1 > 2` starts a second group covering `5,6`, so the answer is `2`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting dominates, the greedy scan is O(n) |
| Space | O(1) extra — apart from the space used by the sort |
