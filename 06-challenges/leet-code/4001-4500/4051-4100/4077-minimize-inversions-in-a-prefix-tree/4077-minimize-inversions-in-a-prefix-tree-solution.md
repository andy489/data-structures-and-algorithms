# 4077. Minimize Inversions in a Prefix Tree — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/

---

## Solution: Trie With Pairwise Child Costs and Bitmask DP per Node — O(n · L · 10 + B · 10 · 2^10) time, O(n · L) space

**Idea:** Map every word to its value `pos[i]` (its position in `target`); the inversions are then ordinary inversions of the pre-order sequence of these values. Fix a trie node `u`. Its subtree is traversed as: the node's own mark first, then the subtrees of its children one after another. Three kinds of inversions arise and they are independent:

- Inversions **inside one child's subtree** do not depend on how `u`'s children are ordered, so they are handled by that child.
- Inversions between the **mark of `u`** and any word below `u` are fixed, because the mark is always visited first: count every descendant whose value is smaller than the mark.
- Inversions **between two different children** `X` and `Y` depend only on the order of those two children: if `X` comes first it costs `cross[X][Y]` = the number of pairs `x` in `X`, `y` in `Y` with `x > y`. Only the relative order of the children of `u` matters here.

So at every node we must order its children (at most 10, letters `a`..`j`) to minimise the sum of `cross[X][Y]` over pairs with `X` before `Y`. This is a minimum-cost ordering problem, solved exactly with a bitmask DP: `dp[mask]` is the minimum cost of placing the children in `mask` first; appending child `c` adds `sum of cross[m][c] over m in mask`. The answer is the sum over nodes of the fixed mark inversions plus the optimal child-order cost.

To get all the counts in one pass, insert the words in increasing order of value. For a word passing through node `u` towards child `c`, the words already inserted below every other child `y` have smaller values, so `cross[c][y] += seen[u][y]`, and then `seen[u][c]++`. The same pass adds 1 for every marked proper ancestor whose value is larger than the current one (a fixed inversion). Only nodes with at least two children need `seen` and `cross` arrays, and there are fewer than `n` of them.

**Algorithm:**
1. Compute `pos[target[p]] = p`. Build a trie (flat array of `10` child slots per node) and store `pos[i]` as the mark of the node of `words[i]`.
2. Give an id to every node that has at least two children; allocate `seen[id][10]` and `cross[id][10][10]`.
3. For `p = 0..n-1`, walk the word `target[p]` down the trie. At every node `u` on the path (excluding the word's own node):
   1. If `u` is marked with a value greater than `p`, add 1 to the answer.
   2. If `u` is a branching node and the next letter is `c`, add `seen[u][y]` to `cross[u][c][y]` for all `y != c`, then increment `seen[u][c]`.
4. For every branching node, collect its `k` children and run the bitmask DP: `dp[0] = 0`, and for every `mask` and every child `c` not in `mask`, `dp[mask | c] = min(dp[mask | c], dp[mask] + sum of cross[m][c] for m in mask)`. The prefix sums over masks are built incrementally from the lowest set bit. Add `dp[full]` to the answer.
5. Return the answer.

**Complexity:**

| | |
|---|---|
| Time | O(n · L · 10) for the insertion pass (`L <= 20`), plus O(k · 2^k) per branching node with `k <= 10` children — about 10^4 operations per node, and at most about `n / 9` nodes have all 10 children |
| Space | O(n · L) — the trie (`10` slots per node) plus the `seen` and `cross` tables of the branching nodes |
