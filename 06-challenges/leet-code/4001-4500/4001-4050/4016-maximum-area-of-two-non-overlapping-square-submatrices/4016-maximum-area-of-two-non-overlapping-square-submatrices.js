// https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/

/**
 * @param {number[][]} mat
 * @return {number}
 */
var maxArea = function(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const side = [];
    for (let r = 0; r <= m; r++) {
        side.push(new Array(n + 1).fill(0)); // side[r][c] = largest all-ones square with top-left (r, c)
    }
    for (let r = m - 1; r >= 0; r--) {
        for (let c = n - 1; c >= 0; c--) {
            if (mat[r][c] === 1) {
                side[r][c] = 1 + Math.min(side[r + 1][c], side[r][c + 1], side[r + 1][c + 1]);
            }
        }
    }

    // Two k x k squares are disjoint iff their top-left corners differ by >= k in a row or a column,
    // so it is enough to compare the extreme valid corners.
    const canPlaceTwo = function(k) {
        let minR = m;
        let maxR = -1;
        let minC = n;
        let maxC = -1;
        for (let r = 0; r < m; r++) {
            for (let c = 0; c < n; c++) {
                if (side[r][c] >= k) {
                    minR = Math.min(minR, r);
                    maxR = Math.max(maxR, r);
                    minC = Math.min(minC, c);
                    maxC = Math.max(maxC, c);
                }
            }
        }
        return maxR - minR >= k || maxC - minC >= k;
    };

    let lo = 0;
    let hi = Math.min(m, n);
    while (lo < hi) {
        const mid = Math.floor((lo + hi + 1) / 2);
        if (canPlaceTwo(mid)) {
            lo = mid;
        } else {
            hi = mid - 1;
        }
    }
    return lo * lo;
};
