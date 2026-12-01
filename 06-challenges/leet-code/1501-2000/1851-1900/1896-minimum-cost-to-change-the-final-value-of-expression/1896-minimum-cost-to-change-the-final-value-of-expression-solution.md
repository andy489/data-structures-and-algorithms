# 1896. Minimum Cost to Change the Final Value of Expression — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/

---

## Solution: Stack-based Expression DP — O(n) time, O(n) space

**Idea:** For each sub-expression, track two values simultaneously: `cost[0]` = minimum number of operations to make it evaluate to `0`, and `cost[1]` = minimum number of operations to make it evaluate to `1`. Parse the expression left-to-right with an operator stack and a value stack, eagerly merging whenever an operand (literal or closing paren) is consumed.

The key observation is that when combining two sub-expressions with an operator, we may either keep the operator or flip it (at cost 1) to achieve a desired output. This yields a small closed-form recurrence for the merged cost pair.

**Algorithm:**
1. Maintain two stacks: a value stack (each entry is `[cost0, cost1]`) and an operator stack (chars `'&'`, `'|'`, `'('`).
2. For each character in `expression`:
   - `'('` → push onto operator stack.
   - `'&'` or `'|'` → push onto operator stack.
   - `'0'` → push `[0, 1]` onto value stack (0 ops to stay 0; 1 op to flip to 1).
   - `'1'` → push `[1, 0]` onto value stack.
   - `')'` → pop the matching `'('` from operator stack.
   - After pushing a value (literals or `)` case), **eagerly reduce**: while the top of the operator stack is `'&'` or `'|'`, pop the operator and two values, compute the merged `[cost0, cost1]`, and push the result back.
3. The merge recurrence for operator `op` with left pair `L` and right pair `R`:
   - **Keep `&`**: `c0 = min(L[0]+R[0], L[0]+R[1], L[1]+R[0])`, `c1 = L[1]+R[1]`
   - **Flip `&` → `|`** (cost 1): `c0 = 1 + L[0]+R[0]`, `c1 = 1 + min(L[1]+R[0], L[0]+R[1], L[1]+R[1])`
   - **Keep `|`**: `c0 = L[0]+R[0]`, `c1 = min(L[1]+R[0], L[0]+R[1], L[1]+R[1])`
   - **Flip `|` → `&`** (cost 1): `c0 = 1 + min(L[0]+R[0], L[0]+R[1], L[1]+R[0])`, `c1 = 1 + L[1]+R[1]`
   - Final: `merged[0] = min(keep0, flip0)`, `merged[1] = min(keep1, flip1)`
4. After processing all characters, `valStack[0]` holds `[cost0, cost1]` for the full expression. The current value is `0` iff `cost0 == 0`. Return `cost1` if `cost0 == 0`, else return `cost0`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each character is pushed and popped at most once from each stack |
| Space | O(n) — both stacks together hold at most O(n) entries |
