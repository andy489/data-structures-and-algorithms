// https://leetcode.com/problems/sum-of-all-subset-xor-totals/

var subsetXORSum = function(nums) {
    let orAll = 0;
    for (const num of nums) {
        orAll |= num;
    }
    return orAll << (nums.length - 1);
};
