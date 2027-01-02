// https://leetcode.com/problems/find-the-mirror-exception/

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function(nums) {
    const present = new Set(nums);
    for (const x of nums) {
        let rev = 0;
        let t = x;
        while (t > 0) {
            rev = rev * 10 + (t % 10);
            t = Math.floor(t / 10);
        }
        if (!present.has(rev)) {
            return x;
        }
    }
    return -1;
};
