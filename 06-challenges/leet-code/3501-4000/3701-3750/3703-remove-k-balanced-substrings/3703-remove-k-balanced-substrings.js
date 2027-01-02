// https://leetcode.com/problems/remove-k-balanced-substrings/

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var removeSubstring = function(s, k) {
    const n = s.length;
    const runChar = new Array(n);
    const runCount = new Array(n);
    let top = 0; // number of runs currently on the stack
    for (let i = 0; i < n; i++) {
        const c = s[i];
        if (top > 0 && runChar[top - 1] === c) {
            runCount[top - 1]++;
        } else {
            runChar[top] = c;
            runCount[top] = 1;
            top++;
        }
        if (c === ')' && runCount[top - 1] === k && top >= 2 && runChar[top - 2] === '(' && runCount[top - 2] >= k) {
            runCount[top - 2] -= k;
            top--; // pop the run of ')'
            if (runCount[top - 1] === 0) {
                top--; // the run of '(' is used up as well
            }
        }
    }
    const parts = [];
    for (let r = 0; r < top; r++) {
        parts.push(runChar[r].repeat(runCount[r]));
    }
    return parts.join('');
};
