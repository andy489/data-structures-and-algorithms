// https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countSubarrays = function(nums) {
    const seenValues = new Set();
    let ans = 0;
    for (const x of nums) {
        if (seenValues.has(x)) {
            ans++; // x pairs with its previous occurrence
        } else {
            seenValues.add(x);
        }
    }
    return ans;
};
