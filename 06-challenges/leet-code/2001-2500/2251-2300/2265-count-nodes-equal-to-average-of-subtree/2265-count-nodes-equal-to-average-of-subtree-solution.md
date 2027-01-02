# 2265. Count Nodes Equal to Average of Subtree — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/

---

## Solution: DFS Post-order (Subtree Sum and Size) — O(n) time, O(h) space

**Idea:** The average of a node's subtree needs the sum and the node count of that subtree. Both can be computed bottom-up: a post-order DFS returns `(sum, count)` for each subtree, combining the children's results with the current node. Right after combining, compare `node.val` with `sum / count` (integer division rounds down because all values are non-negative) and bump the counter on equality.

**Algorithm:**
1. Run a post-order DFS; for a null node return `(0, 0)`.
2. For a node, get `(leftSum, leftCount)` and `(rightSum, rightCount)` from its children.
3. Set `sum = leftSum + rightSum + node.val` and `count = leftCount + rightCount + 1`.
4. If `node.val == sum / count` (integer division), increment the answer.
5. Return `(sum, count)` to the parent. The final answer is the counter.

**Complexity:**

| | |
|---|---|
| Time | O(n) — every node is visited once |
| Space | O(h) — recursion depth equals the tree height, at most `n` (at most 1000 here) |
