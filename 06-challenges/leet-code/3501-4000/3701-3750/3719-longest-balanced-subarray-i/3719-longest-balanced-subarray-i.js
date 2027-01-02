// https://leetcode.com/problems/longest-balanced-subarray-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestBalanced = function(nums) {
    const n = nums.length;
    let maxVal = 0;
    for (const v of nums) {
        maxVal = Math.max(maxVal, v);
    }
    const seenForStart = new Array(maxVal + 1).fill(-1); // last start index for which the value was already seen
    let best = 0;
    for (let i = 0; i < n; i++) {
        let balance = 0; // distinct evens - distinct odds in nums[i..j]
        for (let j = i; j < n; j++) {
            const v = nums[j];
            if (seenForStart[v] !== i) {
                seenForStart[v] = i;
                if (v % 2 === 0) {
                    balance++;
                } else {
                    balance--;
                }
            }
            if (balance === 0) {
                best = Math.max(best, j - i + 1);
            }
        }
    }
    return best;
};
