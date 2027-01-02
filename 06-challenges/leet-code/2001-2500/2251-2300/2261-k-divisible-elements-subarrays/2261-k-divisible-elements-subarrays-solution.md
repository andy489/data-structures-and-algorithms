# 2261. K Divisible Elements Subarrays — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/k-divisible-elements-subarrays/

---

## Solution: Trie of All Valid Subarrays — O(n^2) time, O(n^2) space

**Idea:** Insert every valid subarray into a trie, one path per subarray, with the elements as edge labels. Two subarrays are equal exactly when they end at the same trie node, so the number of distinct valid subarrays equals the number of trie nodes created (excluding the root). For each start index `i` we walk right from `i`, counting elements divisible by `p`, and stop as soon as the count exceeds `k`; every prefix visited is a valid subarray, because the count only grows as the subarray extends.

**Algorithm:**
1. Create an empty trie with just a root and set `distinct = 0`.
2. For each start index `i`, begin at the root with `divisible = 0`.
3. For `j = i .. n-1`: if `nums[j] % p == 0`, increment `divisible`; if `divisible > k`, stop this start index.
4. Otherwise move to the child labelled `nums[j]`; if it does not exist, create it and increment `distinct`.
5. Return `distinct`.

For `nums = [2,3,3,2,2]`, `k = 2`, `p = 2` this creates 11 nodes, matching the 11 distinct subarrays listed in the statement.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — at most `n(n + 1) / 2` steps, each O(1) with array or hash-map children |
| Space | O(n^2) — up to `n(n + 1) / 2` trie nodes |
