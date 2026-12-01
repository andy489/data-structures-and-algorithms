# 1884. Egg Drop With 2 Eggs and N Floors — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/

---

## Solution: Math (Triangular Number) — O(sqrt(n)) time, O(1) space

**Idea:**

With exactly `k` moves and 2 eggs, what is the maximum number of floors we can check with certainty?

Drop egg 1 from floor `k`:
- If it breaks: egg 2 must linearly scan floors `1` through `k-1` — that uses up to `k-1` more moves. Total covered: `k` floors.
- If it does not break: we still have 2 eggs and `k-1` remaining moves. Now drop from floor `k + (k-1)`.

Each successive drop "interval" shrinks by 1 because one move was spent dropping egg 1. The floors covered form:

```
k + (k-1) + (k-2) + ... + 1 = k*(k+1)/2
```

This is the k-th triangular number. So the answer is the smallest `k` such that `k*(k+1)/2 >= n`.

**Algorithm:**
1. Start with `k = 1`.
2. While `k*(k+1)/2 < n`, increment `k`.
3. Return `k`.

**Complexity:**

| | |
|---|---|
| Time | O(sqrt(n)) — `k` grows as ~sqrt(2n), so the loop runs O(sqrt(n)) iterations |
| Space | O(1) — only a single counter variable |
