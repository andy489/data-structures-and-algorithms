// https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/

// Solution: Stack-based Expression DP — O(n) time, O(n) space
class Solution {
    // Each stack entry stores a pair [cost0, cost1]:
    //   cost0 = minimum operations to make this sub-expression evaluate to 0
    //   cost1 = minimum operations to make this sub-expression evaluate to 1
    // Operators and '(' are stored on a separate operator stack.
    // After every operand (literal or closing paren) we eagerly reduce.

    public int minOperationsToFlip(String expression) {
        int n = expression.length();
        int[][] costs = new int[n][2];  // value stack
        char[] ops = new char[n];       // operator stack
        int vTop = 0, oTop = 0;

        for (char c : expression.toCharArray()) {
            if (c == '(') {
                ops[oTop++] = '(';
            } else if (c == '&' || c == '|') {
                ops[oTop++] = c;
            } else {
                // Push a new cost pair for '0', '1', or the result of ')'
                if (c == '0') {
                    costs[vTop][0] = 0;
                    costs[vTop][1] = 1;
                    vTop++;
                } else if (c == '1') {
                    costs[vTop][0] = 1;
                    costs[vTop][1] = 0;
                    vTop++;
                } else { // c == ')'
                    oTop--; // pop the matching '('
                    // the sub-expression result is already on top of costs
                }
                // Eagerly reduce while the top operator is '&' or '|'
                while (oTop > 0 && ops[oTop - 1] != '(') {
                    char op = ops[--oTop];
                    int[] right = costs[--vTop];
                    int[] left = costs[vTop - 1];
                    int[] merged = merge(left, right, op);
                    costs[vTop - 1][0] = merged[0];
                    costs[vTop - 1][1] = merged[1];
                }
            }
        }

        // costs[0] holds [cost0, cost1] for the full expression
        // Current value is 0 iff cost0 == 0 (no ops needed to stay 0)
        int[] result = costs[0];
        return result[0] == 0 ? result[1] : result[0];
    }

    private int[] merge(int[] left, int[] right, char op) {
        int keep0, keep1, flip0, flip1;
        if (op == '&') {
            // Keep '&': result 0 iff at least one side is 0
            keep0 = Math.min(left[0] + right[0],
                    Math.min(left[0] + right[1], left[1] + right[0]));
            // Keep '&': result 1 iff both sides are 1
            keep1 = left[1] + right[1];
            // Flip to '|' (cost 1): result 0 iff both sides are 0
            flip0 = 1 + left[0] + right[0];
            // Flip to '|' (cost 1): result 1 iff at least one side is 1
            flip1 = 1 + Math.min(left[1] + right[0],
                    Math.min(left[0] + right[1], left[1] + right[1]));
        } else { // op == '|'
            // Keep '|': result 0 iff both sides are 0
            keep0 = left[0] + right[0];
            // Keep '|': result 1 iff at least one side is 1
            keep1 = Math.min(left[1] + right[0],
                    Math.min(left[0] + right[1], left[1] + right[1]));
            // Flip to '&' (cost 1): result 0 iff at least one side is 0
            flip0 = 1 + Math.min(left[0] + right[0],
                    Math.min(left[0] + right[1], left[1] + right[0]));
            // Flip to '&' (cost 1): result 1 iff both sides are 1
            flip1 = 1 + left[1] + right[1];
        }
        return new int[]{Math.min(keep0, flip0), Math.min(keep1, flip1)};
    }
}
