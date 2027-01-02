// https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumDivisibleByK = function(nums, k) {
    const countByValue = new Array(101).fill(0);
    for (const x of nums) {
        countByValue[x]++;
    }
    let sum = 0;
    for (let v = 1; v <= 100; v++) {
        const f = countByValue[v];
        if (f > 0 && f % k === 0) {
            sum += v * f;
        }
    }
    return sum;
};
