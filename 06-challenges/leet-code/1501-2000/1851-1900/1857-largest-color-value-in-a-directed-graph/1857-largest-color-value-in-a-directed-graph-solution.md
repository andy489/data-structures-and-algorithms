# 1857. Largest Color Value in a Directed Graph — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/largest-color-value-in-a-directed-graph/

---

## Solution: Topological Sort (Kahn's BFS) + Color DP — O(n·26 + m) time, O(n·26 + m) space

**Idea:** Process nodes in topological order using Kahn's BFS algorithm. For each node, maintain a DP table `colorCount[node][c]` = the maximum count of color `c` on any path ending at that node. When we process a node, we propagate its DP values to all its neighbors. If not all nodes are processed, a cycle exists and we return `-1`.

**Algorithm:**
1. Build adjacency list and compute in-degrees for all nodes.
2. Initialize `colorCount[i][colors[i]] = 1` for all source nodes (in-degree 0) and push them into the BFS queue.
3. For each dequeued node, update the global answer with `max(colorCount[node][c])` over all 26 colors.
4. For each neighbor, propagate: `colorCount[neighbor][c] = max(colorCount[neighbor][c], colorCount[node][c] + (colors[neighbor] == c ? 1 : 0))`. Decrement neighbor's in-degree; if it reaches 0, enqueue it.
5. After BFS, if `processed == n` return the answer; otherwise return `-1` (cycle detected).

**Complexity:**

| | |
|---|---|
| Time | O(n·26 + m) — each of the n nodes is processed once; for each node we iterate over all 26 colors and all its outgoing edges |
| Space | O(n·26 + m) — DP table of size n×26 plus the adjacency list |
