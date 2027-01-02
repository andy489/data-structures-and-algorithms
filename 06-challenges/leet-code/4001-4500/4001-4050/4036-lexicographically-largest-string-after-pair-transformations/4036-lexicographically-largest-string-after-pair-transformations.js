// https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/

/**
 * @param {number[]} nums
 * @return {string[]}
 */
var largestString = function(nums) {
    const ans = [];
    for (const x of nums) {
        // letter 'a' + b is worth 2^b copies of 'a'; 'z' (b = 25) cannot be merged further, so it may repeat
        let s = 'z'.repeat(x >> 25);
        for (let b = 24; b >= 0; b--) {
            if (((x >> b) & 1) === 1) {
                s += String.fromCharCode(97 + b);
            }
        }
        ans.push(s);
    }
    return ans;
};
