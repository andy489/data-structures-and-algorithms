// https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/

/**
 * @param {number[]} nums
 * @param {number} d
 * @return {number}
 */
var countPairs = function(nums, d) {
    const digitSum = function(x) {
        let sum = 0;
        while (x > 0) {
            sum += x % 10;
            x = Math.floor(x / 10);
        }
        return sum;
    };

    const countBySum = new Array(82).fill(0); // digit sum of a value <= 10^9 is at most 81
    let ans = 0;
    for (let j = 0; j < nums.length; j++) {
        if (j >= d) {
            countBySum[digitSum(nums[j - d])]++;
        }
        ans += countBySum[digitSum(nums[j])];
    }
    return ans;
};
