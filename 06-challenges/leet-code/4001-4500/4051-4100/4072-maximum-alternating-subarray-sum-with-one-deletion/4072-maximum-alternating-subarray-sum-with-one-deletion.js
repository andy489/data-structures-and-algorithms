// https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAlternatingSum = function (nums) {
    const neg = -1e18;

    // states at i-1 (noDel / del, sign + / -) and noDel at i-2
    let noDelPlus = neg;
    let noDelMinus = neg;
    let delPlus = neg;
    let delMinus = neg;
    let prevNoDelPlus = neg;
    let prevNoDelMinus = neg;

    let best = neg;
    for (const x of nums) {
        const newNoDelPlus = Math.max(x, noDelMinus + x);
        const newNoDelMinus = noDelPlus - x;
        const newDelPlus = Math.max(delMinus, prevNoDelMinus) + x;
        const newDelMinus = Math.max(delPlus, prevNoDelPlus) - x;

        prevNoDelPlus = noDelPlus;
        prevNoDelMinus = noDelMinus;
        noDelPlus = newNoDelPlus;
        noDelMinus = newNoDelMinus;
        delPlus = newDelPlus;
        delMinus = newDelMinus;

        best = Math.max(best, noDelPlus, noDelMinus, delPlus, delMinus);
    }

    return best;
};
