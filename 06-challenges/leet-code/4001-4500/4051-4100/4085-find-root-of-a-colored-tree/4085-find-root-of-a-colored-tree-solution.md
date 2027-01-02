# 4085. Find Root of a Colored Tree — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/find-root-of-a-colored-tree/

---

## Solution: Forced Edge Orientation via Color Cycle (In-degree Check) — O(n) time, O(n) space

**Idea:** Number the colors `R = 0, B = 1, W = 2`. In a valid rooting every edge goes from a parent at depth `d` to a child at depth `d + 1`, so the child's color must be the parent's color plus one modulo 3. With three colors exactly one endpoint of any edge can be the parent (and an edge joining equal colors is impossible), so **every edge has a forced direction** that does not depend on the root. Orienting all edges this way, a valid root must be the only node with in-degree `0`, and every other node must have in-degree exactly `1` (one parent). Then all edges point away from that root, depth equals the distance from it, and the layered color pattern holds automatically.

The binary-tree property then needs only one check: non-root nodes have at most `3 - 1 = 2` children because every degree is at most three, so only the root's degree must be `<= 2`.

**Algorithm:**
1. For each edge `(u, v)`, increase `degree[u]` and `degree[v]`; if `color(v) = color(u) + 1 (mod 3)` increase `inDegree[v]`, else if `color(u) = color(v) + 1 (mod 3)` increase `inDegree[u]`, otherwise (same color) return `-1`.
2. Scan all nodes: a node with `inDegree > 1` gives `-1`; the nodes with `inDegree == 0` must be exactly one, call it `root` (none or several gives `-1`).
3. If `degree[root] > 2` return `-1`; otherwise return `root`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the edges and one pass over the nodes |
| Space | O(n) — the degree and in-degree arrays |
