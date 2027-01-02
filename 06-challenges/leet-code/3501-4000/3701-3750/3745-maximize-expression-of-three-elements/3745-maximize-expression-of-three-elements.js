// https://leetcode.com/problems/maximize-expression-of-three-elements/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximizeExpressionOfThree = function(nums) {
    let max1 = -Infinity; // largest value
    let max2 = -Infinity; // second largest value (counted with multiplicity)
    let min1 = Infinity; // smallest value
    for (const x of nums) {
        if (x > max1) {
            max2 = max1;
            max1 = x;
        } else if (x > max2) {
            max2 = x;
        }
        if (x < min1) {
            min1 = x;
        }
    }
    return max1 + max2 - min1;
};
