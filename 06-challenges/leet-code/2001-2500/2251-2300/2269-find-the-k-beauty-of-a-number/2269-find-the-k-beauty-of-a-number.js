// https://leetcode.com/problems/find-the-k-beauty-of-a-number/

// Solution: Sliding Window over the Digit String — O(d · k) time, O(d) space
/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
var divisorSubstrings = function(num, k) {
    const s = String(num);
    let count = 0;
    for (let i = 0; i + k <= s.length; i++) {
        const sub = parseInt(s.substring(i, i + k), 10);
        if (sub !== 0 && num % sub === 0) {
            count++;
        }
    }
    return count;
};

// Solution 2: Arithmetic Windows (No Strings) — O(d) time, O(1) space
/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
var divisorSubstrings2 = function(num, k) {
    let digits = 0;
    for (let x = num; x > 0; x = Math.floor(x / 10)) {
        digits++;
    }
    const mod = Math.pow(10, k);
    let count = 0;
    let rest = num;
    for (let i = 0; i + k <= digits; i++) {
        const sub = rest % mod;
        if (sub !== 0 && num % sub === 0) {
            count++;
        }
        rest = Math.floor(rest / 10);
    }
    return count;
};
