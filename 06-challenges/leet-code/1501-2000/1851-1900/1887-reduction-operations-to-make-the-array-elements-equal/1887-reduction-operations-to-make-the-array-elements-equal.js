// https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/

var reductionOperations = function(nums) {
    nums.sort((a, b) => a - b);
    let ops = 0;
    let levels = 0;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] !== nums[i - 1]) {
            levels++;
        }
        ops += levels;
    }
    return ops;
};
