// https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/

var minFlips = function(s) {
    const n = s.length;
    const doubled = s + s;

    // cost0[i] = 1 if doubled[i] mismatches target "010101..."
    // cost1[i] = 1 if doubled[i] mismatches target "101010..."
    const cost0 = new Array(2 * n);
    const cost1 = new Array(2 * n);
    for (let i = 0; i < 2 * n; i++) {
        const c = doubled[i];
        cost0[i] = c !== String(i % 2) ? 1 : 0;
        cost1[i] = c !== String((i + 1) % 2) ? 1 : 0;
    }

    // sliding window of size n
    let window0 = 0, window1 = 0;
    for (let i = 0; i < n; i++) {
        window0 += cost0[i];
        window1 += cost1[i];
    }

    let result = Math.min(window0, window1);
    for (let i = n; i < 2 * n; i++) {
        window0 += cost0[i] - cost0[i - n];
        window1 += cost1[i] - cost1[i - n];
        result = Math.min(result, window0, window1);
    }

    return result;
};
