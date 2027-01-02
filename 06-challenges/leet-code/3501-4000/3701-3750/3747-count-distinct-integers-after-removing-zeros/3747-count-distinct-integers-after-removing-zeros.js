// https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/

/**
 * @param {number} n
 * @return {number}
 */
var countDistinct = function(n) {
    const s = String(n);
    const len = s.length;
    const pow9 = new Array(len + 1);
    pow9[0] = 1;
    for (let i = 1; i <= len; i++) {
        pow9[i] = pow9[i - 1] * 9;
    }
    let result = 0;
    // zero-free numbers with fewer digits than n
    for (let k = 1; k < len; k++) {
        result += pow9[k];
    }
    // zero-free numbers with len digits that are <= n
    let zeroFree = true;
    for (let i = 0; i < len; i++) {
        const d = s.charCodeAt(i) - 48;
        if (d === 0) {
            zeroFree = false;
            break;
        }
        result += (d - 1) * pow9[len - 1 - i];
    }
    if (zeroFree) {
        result++; // n itself
    }
    return result;
};
