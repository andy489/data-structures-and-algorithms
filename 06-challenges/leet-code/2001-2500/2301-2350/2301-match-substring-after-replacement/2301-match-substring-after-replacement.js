// https://leetcode.com/problems/match-substring-after-replacement/

/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function (s, sub, mappings) {
    const allowed = new Set();
    for (const [oldCh, newCh] of mappings) {
        allowed.add(oldCh + newCh);
    }

    const n = s.length;
    const m = sub.length;
    for (let i = 0; i + m <= n; i++) {
        let j = 0;
        while (j < m) {
            const a = sub[j];
            const b = s[i + j];
            if (a !== b && !allowed.has(a + b)) {
                break;
            }
            j++;
        }
        if (j === m) {
            return true;
        }
    }
    return false;
};
