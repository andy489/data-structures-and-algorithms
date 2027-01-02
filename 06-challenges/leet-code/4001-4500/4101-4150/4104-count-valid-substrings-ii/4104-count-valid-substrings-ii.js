// https://leetcode.com/problems/count-valid-substrings-ii/

/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function(s) {
    const n = s.length;
    // nextA[i] / nextB[i] / nextC[i] = first index >= i holding 'a' / 'b' / 'c', or n if none
    const nextA = new Array(n + 2).fill(n);
    const nextB = new Array(n + 2).fill(n);
    const nextC = new Array(n + 2).fill(n);
    for (let i = n - 1; i >= 0; i--) {
        nextA[i] = nextA[i + 1];
        nextB[i] = nextB[i + 1];
        nextC[i] = nextC[i + 1];
        if (s[i] === 'a') {
            nextA[i] = i;
        } else if (s[i] === 'b') {
            nextB[i] = i;
        } else {
            nextC[i] = i;
        }
    }
    let ans = 0; // at most ~5 * 10^9, exact in a double
    for (let l = 0; l < n; l++) {
        const a = nextA[l];
        const b = nextB[a + 1];
        const c = nextC[b + 1];
        // s[l..r] is valid exactly for r < c (c == n when "abc" never appears as a subsequence)
        ans += c - l;
    }
    return ans;
};
