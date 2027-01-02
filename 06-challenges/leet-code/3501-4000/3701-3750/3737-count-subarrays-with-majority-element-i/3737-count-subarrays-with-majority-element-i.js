// https://leetcode.com/problems/count-subarrays-with-majority-element-i/

// Solution: Running Balance per Start — O(n^2) time, O(1) space
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var countMajoritySubarrays = function(nums, target) {
    const n = nums.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        let balance = 0;
        for (let j = i; j < n; j++) {
            if (nums[j] === target) {
                balance++;
            } else {
                balance--;
            }
            if (balance > 0) {
                ans++;
            }
        }
    }
    return ans;
};

// Solution 2: Prefix Balances with an Incremental Count — O(n) time, O(n) space
var countMajoritySubarrays2 = function(nums, target) {
    const n = nums.length;
    const countBySum = new Array(2 * n + 1).fill(0); // how many prefix sums so far equal (value + n)
    let cur = n;
    countBySum[cur] = 1;
    let less = 0; // how many prefix sums so far are strictly smaller than cur
    let ans = 0;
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
