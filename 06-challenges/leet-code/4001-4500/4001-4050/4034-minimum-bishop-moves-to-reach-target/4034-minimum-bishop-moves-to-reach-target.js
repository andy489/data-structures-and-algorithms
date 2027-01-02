// https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {number}
 */
var minBishopMoves = function(source, target) {
    const dr = source[0] - target[0];
    const dc = source[1] - target[1];
    if (((dr + dc) & 1) !== 0) {
        return -1; // a bishop never changes the color of its square
    }
    if (Math.abs(dr) === Math.abs(dc)) {
        return 1; // same diagonal, one move
    }
    return 2; // same color, different diagonals: two diagonals of the same color always cross on the board
};
