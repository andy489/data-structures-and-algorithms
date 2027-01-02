// https://leetcode.com/problems/three-fibonacci-sum/

/**
 * @param {number} n
 * @return {boolean}
 */
var threeFibonacciSum = function (n) {
    let a = 0;
    let b = 1;
    while (2 * (a + b) <= n) {
        if (2 * (a + b) === n) {
            return true;
        }
        const next = a + b;
        a = b;
        b = next;
    }
    return false;
};
