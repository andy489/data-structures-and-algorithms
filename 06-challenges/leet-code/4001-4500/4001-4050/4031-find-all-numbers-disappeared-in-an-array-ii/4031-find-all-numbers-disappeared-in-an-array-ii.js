// https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/

/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number[][]}
 */
var findDisappearedNumbers = function(nums, lower, upper) {
    const present = new Array(upper + 1).fill(false);
    for (const x of nums) {
        if (x <= upper) {
            present[x] = true;
        }
    }
    const ranges = [];
    let v = lower;
    while (v <= upper) {
        if (present[v]) {
            v++;
            continue;
        }
        const start = v;
        while (v + 1 <= upper && !present[v + 1]) {
            v++;
        }
        ranges.push([start, v]);
        v++;
    }
    return ranges;
};
