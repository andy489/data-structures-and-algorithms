// https://leetcode.com/problems/minimum-queen-moves-to-reach-target/

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {number}
 */
var minQueenMoves = function (source, target) {
    const dr = Math.abs(source[0] - target[0]);
    const dc = Math.abs(source[1] - target[1]);

    if (dr === 0 && dc === 0) {
        return 0;
    }

    if (dr === 0 || dc === 0 || dr === dc) {
        return 1;
    }

    return 2;
};
