// https://leetcode.com/problems/minimum-distance-between-three-equal-elements-ii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDistance = function(nums) {
    const n = nums.length;
    const last = new Array(n + 1).fill(-1);       // most recent index of each value
    const secondLast = new Array(n + 1).fill(-1); // the occurrence before it
    let best = Infinity;
    for (let i = 0; i < n; i++) {
        const v = nums[i];
        if (secondLast[v] !== -1) {
            // for indices a < b < i the distance is 2 * (i - a)
            best = Math.min(best, 2 * (i - secondLast[v]));
        }
        secondLast[v] = last[v];
        last[v] = i;
    }
    return best === Infinity ? -1 : best;
};
