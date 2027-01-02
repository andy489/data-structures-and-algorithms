// https://leetcode.com/problems/largest-3-same-digit-number-in-string/

/**
 * @param {string} num
 * @return {string}
 */
var largestGoodInteger = function(num) {
    let best = ""; // largest digit that forms a triple, "" means none yet
    for (let i = 0; i + 2 < num.length; i++) {
        if (num[i] === num[i + 1] && num[i] === num[i + 2] && num[i] > best) {
            best = num[i];
        }
    }
    return best.repeat(3);
};
