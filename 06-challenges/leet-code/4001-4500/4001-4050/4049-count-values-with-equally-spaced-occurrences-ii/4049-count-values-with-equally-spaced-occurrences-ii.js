// https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/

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
        if (indices.length < 3) {
            continue;
        }
        const gap = indices[1] - indices[0];
        let equallySpaced = true;
        for (let j = 2; j < indices.length; j++) {
            if (indices[j] - indices[j - 1] !== gap) {
                equallySpaced = false;
                break;
            }
        }
        if (equallySpaced) {
            count++;
        }
    }
    return count;
};
