# 1882. Process Tasks Using Servers — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/process-tasks-using-servers/

---

## Solution: Two Priority Queues (Free + Busy) — O((n + m) log n) time, O(n + m) space

**Idea:** Maintain two min-heaps: one for free servers (ordered by weight, then index) and one for busy servers (ordered by finish time, then weight, then index). For each task arriving at time `j`, first release any servers that have finished by time `j` from the busy heap into the free heap. If a free server is available, assign immediately; otherwise advance time to the earliest finish and assign from the newly freed pool.

**Algorithm:**
1. Initialize `free` heap with all servers as `(weight, index)` tuples.
2. Initialize an empty `busy` heap with entries `(finishTime, weight, index)`.
3. For each task `j` arriving at `time = j`:
   a. Pop all entries from `busy` whose `finishTime <= time` and push them into `free`.
   b. If `free` is non-empty, pop the best server, record its index in `ans[j]`, and push `(time + tasks[j], weight, index)` onto `busy`.
   c. Otherwise, pop the earliest entry from `busy`, set `nextTime` to its finish time, push it into `free`. Continue popping from `busy` while the finish time equals `nextTime` (ties). Then pop the best server from `free`, record it, and push `(nextTime + tasks[j], weight, index)` onto `busy`.
4. Return `ans`.

**Complexity:**

| | |
|---|---|
| Time | O((n + m) log n) — each server is pushed/popped from the heaps at most O(m) times total, each heap operation costs O(log n) |
| Space | O(n + m) — the two heaps hold at most n + m entries combined, plus the output array |
