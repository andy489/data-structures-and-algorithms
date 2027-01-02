// https://leetcode.com/problems/longest-mirror-subsequence/

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestMirrorSubsequence = function(nums) {
    const n = nums.length;
    const half = Math.floor(n / 2);
    const off = 40 * half; // |sum| never exceeds 2 * 20 * half
    const w = 2 * off + 1;
    // A: first half in progress (length = c), B: middle taken (length = c + 1),
    // C: second half in progress (c elements left to match, value = final length)
    let a = Array.from({ length: half + 1 }, () => new Array(w).fill(-1));
    let b = Array.from({ length: half + 1 }, () => new Array(w).fill(-1));
    let cc = Array.from({ length: half + 1 }, () => new Array(w).fill(-1));
    a[0][off] = 0;
    for (const x of nums) {
        const na = a.map((row) => row.slice());
        const nb = b.map((row) => row.slice());
        const nc = cc.map((row) => row.slice());
        for (let c = 0; c <= half; c++) {
            for (let s = 0; s < w; s++) {
                if (a[c][s] >= 0) {
                    if (c < half) {
                        na[c + 1][s + x] = Math.max(na[c + 1][s + x], c + 1);
                    }
                    nb[c][s] = Math.max(nb[c][s], c + 1);
                    if (c > 0) {
                        nc[c - 1][s - x] = Math.max(nc[c - 1][s - x], 2 * c);
                    }
                }
                if (b[c][s] >= 0 && c > 0) {
                    nc[c - 1][s - x] = Math.max(nc[c - 1][s - x], 2 * c + 1);
                }
                if (cc[c][s] >= 0 && c > 0) {
                    nc[c - 1][s - x] = Math.max(nc[c - 1][s - x], cc[c][s]);
                }
            }
        }
        a = na;
        b = nb;
        cc = nc;
    }
    return Math.max(1, b[0][off], cc[0][off]);
};
