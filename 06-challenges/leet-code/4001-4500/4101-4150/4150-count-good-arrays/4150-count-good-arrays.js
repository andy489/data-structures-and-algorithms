// https://leetcode.com/problems/count-good-arrays/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countGoodArrays = function(nums) {
    const MOD = 1000000007;
    const maxVal = 100;
    // ways[v] = number of good prefixes ending with value v
    let ways = new Array(maxVal + 2).fill(0);
    for (let v = 1; v <= nums[0]; v++) {
        ways[v] = 1;
    }
    for (let i = 1; i < nums.length; i++) {
        const next = new Array(maxVal + 2).fill(0);
        for (let v = 1; v <= nums[i]; v++) {
            next[v] = (ways[v - 1] + ways[v] + ways[v + 1]) % MOD;
        }
        ways = next;
    }
    let total = 0;
    for (let v = 1; v <= maxVal; v++) {
        total = (total + ways[v]) % MOD;
    }
    return total;
};
