# 1860. Incremental Memory Leak — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/incremental-memory-leak/

---

## Solution: Simulation — O(sqrt(memory1 + memory2)) time, O(1) space

**Idea:** Simulate the allocation process second by second. At each step `i`, allocate `i` bits to whichever stick has more memory (favouring stick 1 on a tie). The loop terminates as soon as neither stick can satisfy the current allocation — the total memory consumed by time `i` is the triangular number `i*(i+1)/2`, so the crash time grows as O(sqrt(total memory)).

**Algorithm:**
1. Start with counter `i = 1`.
2. While `i <= memory1` or `i <= memory2`: allocate `i` bits to stick 1 if `memory1 >= memory2`, otherwise to stick 2; increment `i`.
3. When the loop exits, neither stick has `i` bits left — return `[i, memory1, memory2]`.

**Complexity:**

| | |
|---|---|
| Time | O(sqrt(memory1 + memory2)) — crash occurs around the triangular number exceeding total memory |
| Space | O(1) — only a counter and the two running totals |
