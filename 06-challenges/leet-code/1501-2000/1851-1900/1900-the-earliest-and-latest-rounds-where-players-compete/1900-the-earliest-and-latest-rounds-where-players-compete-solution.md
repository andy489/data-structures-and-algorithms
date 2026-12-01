# 1900. The Earliest and Latest Rounds Where Players Compete — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/

---

## Solution: Memoized DFS — O(n^4 log n) time, O(n^3 log n) space

**Idea:** Since `n ≤ 28`, simulate all possible outcomes of each round with memoization. Track the positions of `firstPlayer` and `secondPlayer` among the remaining players. At each round, enumerate all possible winners of non-target matches to determine the range of rounds in which the two targets can first meet.

**Algorithm:**
1. Normalize so that `first < second` among the current positions.
2. If `first + second == n + 1`, they meet this round — return `[round, round]`.
3. Otherwise, enumerate all possible outcomes of matches not involving the two targets. For each valid configuration, recurse with updated positions and player count.
4. Track the minimum and maximum round across all branches.
5. Memoize on `(n, first, second)` since round is implicit from the recursion depth.

**Complexity:**

| | |
|---|---|
| Time | O(n^4 log n) — states × branching per round |
| Space | O(n^3 log n) — memoization table |
