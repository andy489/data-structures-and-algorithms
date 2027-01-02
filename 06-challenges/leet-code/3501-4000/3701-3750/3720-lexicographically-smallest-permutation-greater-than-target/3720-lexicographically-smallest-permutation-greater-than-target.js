// https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/

/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function(s, target) {
    const n = s.length;
    let cnt = new Array(26).fill(0);
    for (let i = 0; i < n; i++) {
        cnt[s.charCodeAt(i) - 97]++;
    }
    let best = -1;
    for (let i = 0; i < n; i++) {
        const t = target.charCodeAt(i) - 97;
        for (let c = t + 1; c < 26; c++) {
            if (cnt[c] > 0) {
                best = i;
                break;
            }
        }
        if (cnt[t] === 0) {
            break;
        }
        cnt[t]--;
    }
    if (best === -1) {
        return "";
    }
    // rebuild the counts left after matching target[0..best-1]
    cnt = new Array(26).fill(0);
    for (let i = 0; i < n; i++) {
        cnt[s.charCodeAt(i) - 97]++;
    }
    const res = [];
    for (let i = 0; i < best; i++) {
        const t = target.charCodeAt(i) - 97;
        cnt[t]--;
        res.push(target[i]);
    }
    const t = target.charCodeAt(best) - 97;
    for (let c = t + 1; c < 26; c++) {
        if (cnt[c] > 0) {
            cnt[c]--;
            res.push(String.fromCharCode(97 + c));
            break;
        }
    }
    for (let c = 0; c < 26; c++) {
        res.push(String.fromCharCode(97 + c).repeat(cnt[c]));
    }
    return res.join("");
};
