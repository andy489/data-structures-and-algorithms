// https://leetcode.com/problems/transform-array-using-pair-operations/

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {boolean}
 */
var canTransform = function (source, target) {
    // sums reach ~1e14, which is still exact in a double (< 2^53)
    let sumSource = 0;
    let sumTarget = 0;

    for (let i = 0; i < source.length; i++) {
        sumSource += source[i];
        sumTarget += target[i];
    }

    return sumSource === sumTarget;
};
