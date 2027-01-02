// https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/

/**
 * @param {number} n
 * @param {string} s
 * @return {number}
 */
var minRotations = function (n, s) {
    const digits = new Array(n);
    for (let i = 0; i < n; i++) {
        digits[i] = s.charCodeAt(i) - 48;
    }

    const dist = (a, b) => {
        const diff = Math.abs(a - b);
        return Math.min(diff, 10 - diff);
    };

    // pre[k] = cost of dialing the first k digits
    const pre = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        const prev = i === 0 ? 0 : digits[i - 1];
        pre[i + 1] = pre[i] + dist(prev, digits[i]);
    }

    let best = pre[n];
    for (let k = 0; k < n; k++) {
        const prev = k === 0 ? 0 : digits[k - 1];
        const suffixInner = pre[n] - pre[k + 1];
        best = Math.min(best, pre[k] + dist(prev, digits[n - 1]) + suffixInner);
    }

    return best;
};
