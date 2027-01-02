// https://leetcode.com/problems/repeated-string-match-ii/

/**
 * @param {string} a
 * @param {string} b
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
var repeatedStringMatch = function(a, b, x, y) {
    const la = a.length;
    const lb = b.length;
    const total = la * x; // length of a * x (at most 10^11, exact in a double)
    const len = lb * y;   // length of b * y
    if (len > total) {
        return false;
    }
    // Two sequences with periods la and lb that agree on la + lb characters agree forever,
    // so comparing at most la + lb characters is enough.
    const k = Math.min(len, la + lb);
    for (let offset = 0; offset < la; offset++) {
        if (offset + len > total) {
            continue;
        }
        let ok = true;
        for (let i = 0; i < k; i++) {
            if (a[(offset + i) % la] !== b[i % lb]) {
                ok = false;
                break;
            }
        }
        if (ok) {
            return true;
        }
    }
    return false;
};
