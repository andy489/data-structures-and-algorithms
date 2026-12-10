# 2295. Replace Elements in an Array — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/replace-elements-in-an-array/

---

## Solution: Hash Map of Value → Index — O(n + m) time, O(n) space

**Idea:** Because all values are distinct (and every replacement introduces a value not currently present), each value maps to exactly one index at any moment. Keep a hash map from value to its index. To apply an operation `[from, to]`, look up the index of `from`, write `to` into `nums` at that index, and move the map entry from `from` to `to`. Scanning the operations once and never searching the array keeps every step O(1).

**Algorithm:**
1. Build `position` mapping each `nums[i]` to `i`.
2. For each operation `[from, to]`:
   - `idx = position.remove(from)`
   - `nums[idx] = to`
   - `position[to] = idx`
3. Return `nums`.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — build the map in O(n), then each of the `m` operations is O(1) |
| Space | O(n) — the map holds one entry per array element |
