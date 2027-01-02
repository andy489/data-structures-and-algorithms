// https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/

/**
 * @param {number} n
 * @param {number} index
 * @param {number} value
 * @return {number}
 */
var minimumMaxValue = function (n, index, value) {
    if (value === 1) {
        return -1;
    }

    let p = value;
    for (let d = 2; d * d <= value; d++) {
        if (value % d === 0) {
            p = d;
            break;
        }
    }

    // the left side can hold at most (value - p) / 2 elements
    if (Math.floor((value - p) / 2) < index) {
        return -1;
    }

    const steps = n - 1 - index;
    if (steps === 0) {
        return value;
    }
    if (value % 2 === 0) {
        return value + 2 * steps;
    }
    return value + p + 2 * (steps - 1);
};
