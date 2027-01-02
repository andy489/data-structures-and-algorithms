# 4038. Count Integers Appearing in a Single Block — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/count-integers-appearing-in-a-single-block/

---

## Solution: Count Blocks per Value — O(n) time, O(n) space

**Idea:** A value is special exactly when it forms one maximal run of equal elements. So count, for every value, how many maximal runs (blocks) it starts, and return the number of values that have exactly one block.

**Algorithm:**
1. Scan `nums`; an index `i` starts a new block when `i == 0` or `nums[i] != nums[i - 1]`.
2. For each block start, increment `blockCountByValue[nums[i]]`.
3. The answer is the number of values whose `blockCountByValue` equals `1`.

For `nums = [3,3,1,2,2,1]` the blocks are `3`, `1`, `2`, `1`, so `blockCountByValue = {3: 1, 1: 2, 2: 1}` and the answer is `2`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the array plus one pass over the distinct values |
| Space | O(n) — the block count per distinct value |
