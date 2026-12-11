// https://leetcode.com/problems/subsequence-after-one-replacement/

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
    const n = s.length;
    const m = t.length;

    // pre[i]: shortest prefix length of t containing s[0..i) as a subsequence (Infinity if impossible)
    const pre = new Array(n + 1).fill(Infinity);
    pre[0] = 0;
    let j = 0;
    for (let i = 0; i < n; i++) {
        while (j < m && t[j] !== s[i]) {
            j++;
        }
        if (j === m) {
            break;
        }
        j++;
        pre[i + 1] = j;
    }

    // suf[i]: largest start in t such that s[i..) is a subsequence of t[start..) (-1 if impossible)
    const suf = new Array(n + 1).fill(-1);
    suf[n] = m;
    let p = m;
    for (let i = n - 1; i >= 0; i--) {
        while (p > 0 && t[p - 1] !== s[i]) {
            p--;
        }
        if (p === 0) {
            break;
        }
        p--;
        suf[i] = p;
    }

    for (let i = 0; i < n; i++) {
        if (pre[i] < suf[i + 1]) {
            return true;
        }
    }
    return false;
};
