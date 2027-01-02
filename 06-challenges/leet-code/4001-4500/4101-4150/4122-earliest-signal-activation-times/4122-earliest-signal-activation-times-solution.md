# 4122. Earliest Signal Activation Times — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/earliest-signal-activation-times/

---

## Solution: Dijkstra-style Event Simulation — O((n + m) log m) time, O(n + m) space

**Idea:** Every activation sends signals whose arrival times are strictly later (delays are at least `1`), so all signal arrivals can be processed in increasing time order with a min-heap, exactly like Dijkstra. Because there is at most one edge between an ordered pair of nodes, each arrival at node `v` comes from a distinct incoming neighbor, so counting arrivals is the same as counting distinct neighbors. Node `v` activates at the time of its `requiredSignals[v]`-th arrival.

**Algorithm:**
1. Build adjacency lists `graph[u] = (v, delay)`. Set `ans[i] = -1` and `received[i] = 0`.
2. Push the event `(time = 0, node = 0)` into a min-heap keyed by time.
3. Pop the smallest event `(t, u)`. If `u` is already active, skip it.
4. Otherwise increment `received[u]`. If `u` is node `0` or `received[u] == requiredSignals[u]`, node `u` activates: set `ans[u] = t` and push `(t + delay, v)` for every outgoing edge `u -> v` whose target is still inactive.
5. Repeat until the heap is empty and return `ans`. Nodes that never collect enough signals (for example those stuck in a cycle or short of incoming neighbors) stay at `-1`.

Times can reach about `n * 10^9`, so they are stored in 64-bit integers.

**Complexity:**

| | |
|---|---|
| Time | O((n + m) log m) — each edge pushes at most one event, and each heap operation costs O(log m) |
| Space | O(n + m) — adjacency lists, counters and the heap |
