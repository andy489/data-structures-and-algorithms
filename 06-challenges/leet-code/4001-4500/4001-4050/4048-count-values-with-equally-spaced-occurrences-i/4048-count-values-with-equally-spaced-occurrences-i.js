// https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countSpecialIntegers = function(nums) {
    const indicesByValue = new Map();
    for (let i = 0; i < nums.length; i++) {
        if (!indicesByValue.has(nums[i])) {
            indicesByValue.set(nums[i], []);
        }
        indicesByValue.get(nums[i]).push(i);
    }
    let count = 0;
    for (const indices of indicesByValue.values()) {
        if (indices.length === 3 && indices[1] - indices[0] === indices[2] - indices[1]) {
            count++;
        }
    }
    return count;
};
