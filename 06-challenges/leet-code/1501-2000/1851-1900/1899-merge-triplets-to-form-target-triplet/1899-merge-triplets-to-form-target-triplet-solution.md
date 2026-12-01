# 1899. Merge Triplets to Form Target Triplet — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/merge-triplets-to-form-target-triplet/

---

## Solution: Greedy — O(n) time, O(1) space

**Idea:** A triplet that has any component exceeding the corresponding target value is dangerous — merging it in can only raise that component, making it impossible to ever match the target exactly. So we ignore all such triplets and greedily take the component-wise maximum over the remaining (safe) ones. If this maximum equals the target, we can produce target by merging those safe triplets.

**Algorithm:**
1. Initialise accumulators `a = b = c = 0`.
2. For each triplet `t`:
   - If `t[0] <= target[0]` and `t[1] <= target[1]` and `t[2] <= target[2]` (triplet is safe), update `a = max(a, t[0])`, `b = max(b, t[1])`, `c = max(c, t[2])`.
3. Return `a == target[0] && b == target[1] && c == target[2]`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass over all triplets |
| Space | O(1) — only three accumulator variables |
