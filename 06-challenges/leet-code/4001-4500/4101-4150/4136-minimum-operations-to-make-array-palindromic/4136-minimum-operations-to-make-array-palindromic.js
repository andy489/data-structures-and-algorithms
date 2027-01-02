// https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function(nums) {
    const n = nums.length;
    const parentByVal = new Map();
    for (const v of nums) {
        parentByVal.set(v, v);
    }
    const find = (x) => {
        while (parentByVal.get(x) !== x) {
            const grand = parentByVal.get(parentByVal.get(x));
            parentByVal.set(x, grand);
            x = grand;
        }
        return x;
    };
    let ops = 0;
    for (let i = 0; i < Math.floor(n / 2); i++) {
        const a = find(nums[i]);
        const b = find(nums[n - 1 - i]);
        if (a !== b) {
            parentByVal.set(a, b);
            ops++;
        }
    }
    return ops;
};
