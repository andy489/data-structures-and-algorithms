// https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
    let first = 0;
    let second = 0;

    for (const x of nums) {
        const a = Math.abs(x);
        if (a > first) {
            second = first;
            first = a;
        } else if (a > second) {
            second = a;
        }
    }

    return 100000 * first * second;
};
