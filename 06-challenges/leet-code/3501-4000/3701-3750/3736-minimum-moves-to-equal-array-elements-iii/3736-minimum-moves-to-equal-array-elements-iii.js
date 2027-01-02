// https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves = function(nums) {
    const maxValue = Math.max(...nums);
    let moves = 0;
    for (const x of nums) {
        moves += maxValue - x;
    }
    return moves;
};
