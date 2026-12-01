# 1872. Stone Game VIII — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/stone-game-viii/

---

## Solution: Suffix DP on Prefix Sums — O(n) time, O(1) space

**Idea:**

Observe that every move "takes the leftmost x stones and replaces them with their sum" is equivalent to choosing a prefix index `i` (1-indexed, i ≥ 1) and scoring `prefix[i]`. After the move the stone at position 0 equals `prefix[i]`, so any future move by the other player scoring `prefix[j]` (j > i) automatically includes `prefix[i]` in its sum.

Define `dp[i]` as the best **score difference** (current player minus opponent) achievable when the previous player last stopped at index `i` (i.e., `prefix[i]` is now the leftmost stone). The current player can:
- Pick index `i+1`: score `prefix[i+1]`, then opponent gets `dp[i+2]` → net = `prefix[i+1] - dp[i+1]`.
- Pick index `i+2`: net = `prefix[i+2] - dp[i+2]`.
- …

So `dp[i] = max over j > i of (prefix[j] - dp[j])`.

Scanning right to left, we maintain a running `best` that represents this suffix maximum:

```
best = prefix[n-1]           // forced last move
for i from n-2 down to 1:
    best = max(best, prefix[i] - best)
```

Alice starts and must pick some index ≥ 1, so the answer is `best` after the full scan (which equals `dp[1]`, the maximum over all valid first picks).

**Algorithm:**
1. Compute prefix sums in-place: `stones[i] += stones[i-1]` for i from 1 to n-1.
2. Initialize `best = stones[n-1]` (Alice is forced to take everything if only the last index remains).
3. Iterate `i` from `n-2` down to `1`: `best = max(best, stones[i] - best)`.
4. Return `best`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single left-to-right prefix sum pass, then single right-to-left DP pass |
| Space | O(1) — prefix sums computed in-place, only one extra variable |
