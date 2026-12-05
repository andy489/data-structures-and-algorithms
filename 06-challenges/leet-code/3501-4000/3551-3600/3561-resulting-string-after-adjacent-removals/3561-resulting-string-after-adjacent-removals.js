// https://leetcode.com/problems/resulting-string-after-adjacent-removals/

/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const stack = [];
    for (const c of s) {
        if (stack.length > 0 && Math.abs(stack[stack.length - 1].charCodeAt(0) - c.charCodeAt(0)) % 24 === 1) {
            stack.pop();
        } else {
            stack.push(c);
        }
    }
    return stack.join('');
};
