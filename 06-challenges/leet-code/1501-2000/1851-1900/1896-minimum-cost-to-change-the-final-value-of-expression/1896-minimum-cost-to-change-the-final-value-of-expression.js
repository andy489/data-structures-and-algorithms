// https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/

// Solution: Stack-based Expression DP — O(n) time, O(n) space
var minOperationsToFlip = function(expression) {
    // valStack entries: [cost0, cost1]
    //   cost0 = min ops to make sub-expression evaluate to 0
    //   cost1 = min ops to make sub-expression evaluate to 1
    const valStack = [];
    const opStack = [];

    function merge(left, right, op) {
        let keep0, keep1, flip0, flip1;
        if (op === '&') {
            keep0 = Math.min(left[0] + right[0], left[0] + right[1], left[1] + right[0]);
            keep1 = left[1] + right[1];
            flip0 = 1 + left[0] + right[0];
            flip1 = 1 + Math.min(left[1] + right[0], left[0] + right[1], left[1] + right[1]);
        } else { // '|'
            keep0 = left[0] + right[0];
            keep1 = Math.min(left[1] + right[0], left[0] + right[1], left[1] + right[1]);
            flip0 = 1 + Math.min(left[0] + right[0], left[0] + right[1], left[1] + right[0]);
            flip1 = 1 + left[1] + right[1];
        }
        return [Math.min(keep0, flip0), Math.min(keep1, flip1)];
    }

    for (const c of expression) {
        if (c === '(') {
            opStack.push('(');
        } else if (c === '&' || c === '|') {
            opStack.push(c);
        } else {
            if (c === '0') {
                valStack.push([0, 1]);
            } else if (c === '1') {
                valStack.push([1, 0]);
            } else { // ')'
                opStack.pop(); // remove matching '('
            }
            // Eagerly reduce while top operator is '&' or '|'
            while (opStack.length > 0 && opStack[opStack.length - 1] !== '(') {
                const op = opStack.pop();
                const right = valStack.pop();
                const left = valStack.pop();
                valStack.push(merge(left, right, op));
            }
        }
    }

    const [cost0, cost1] = valStack[0];
    return cost0 === 0 ? cost1 : cost0;
};
