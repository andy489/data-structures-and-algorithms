// https://leetcode.com/problems/count-subarrays-with-majority-element-ii/

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var countMajoritySubarrays = function(nums, target) {
    const n = nums.length;
    const countBySum = new Array(2 * n + 1).fill(0); // how many prefix sums so far equal (value + n)
    let cur = n;
    countBySum[cur] = 1;
    let less = 0; // how many prefix sums so far are strictly smaller than cur
    let ans = 0; // at most ~5 * 10^9, exact in a double
    for (const x of nums) {
        if (x === target) {
            less += countBySum[cur];
            cur++;
        } else {
            cur--;
            less -= countBySum[cur];
        }
        ans += less;
        countBySum[cur]++;
    }
    return ans;
};
