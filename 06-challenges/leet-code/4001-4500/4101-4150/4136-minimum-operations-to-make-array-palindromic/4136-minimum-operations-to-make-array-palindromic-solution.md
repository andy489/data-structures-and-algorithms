# 4136. Minimum Operations to Make Array Palindromic — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/

---

## Solution: Union-Find on Values — O(n · α(n)) time, O(n) space

**Idea:** The array is a palindrome exactly when `nums[i] == nums[n - 1 - i]` for every `i`. Each such pair forces the two values to end up equal, so the values `nums[i]` and `nums[n - 1 - i]` must be merged into one group. Taking the pairs as edges of a graph on the distinct values, every connected component has to collapse into a single value. One operation replaces all occurrences of `x` with `y`, which merges at most two groups into one, so a component with `s` distinct values needs at least `s - 1` operations, and `s - 1` operations always suffice (repeatedly replace one value of the component with another). The answer is therefore the sum of `(size - 1)` over all components, which equals the number of successful unions.

**Algorithm:**
1. Assign a compact id to each distinct value (hash map) and create a union-find over these ids.
2. For each `i` in `[0, n / 2)`, union the ids of `nums[i]` and `nums[n - 1 - i]`.
3. Count the unions that actually merged two different components and return that count.

For `[1,2,3,3,1,4]` the pairs are `(1,4)`, `(2,1)`, `(3,3)`: the component `{1,2,4}` needs 2 operations, and `{3}` needs 0, so the answer is 2.

**Complexity:**

| | |
|---|---|
| Time | O(n · α(n)) — one union per symmetric pair, with path compression |
| Space | O(n) — id map and union-find arrays |
