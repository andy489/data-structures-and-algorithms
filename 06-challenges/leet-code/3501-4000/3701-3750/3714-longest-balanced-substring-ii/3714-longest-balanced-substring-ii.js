// https://leetcode.com/problems/longest-balanced-substring-ii/

/**
 * @param {string} s
 * @return {number}
 */
var longestBalanced = function(s) {
    const n = s.length;
    let best = 0;

    // one distinct letter: the longest run of equal characters
    let run = 0;
    for (let i = 0; i < n; i++) {
        if (i > 0 && s[i] === s[i - 1]) {
            run++;
        } else {
            run = 1;
        }
        best = Math.max(best, run);
    }

    // two distinct letters x, y: inside a segment that contains no third letter, cnt(x) === cnt(y)
    const pairs = ["ab", "bc", "ac"];
    for (const pair of pairs) {
        const x = pair[0];
        const y = pair[1];
        let diff = 0;
        let firstIndexByDiff = new Map();
        firstIndexByDiff.set(0, -1);
        for (let i = 0; i < n; i++) {
            const ch = s[i];
            if (ch === x) {
                diff++;
            } else if (ch === y) {
                diff--;
            } else {
                diff = 0;
                firstIndexByDiff = new Map();
                firstIndexByDiff.set(0, i);
                continue;
            }
            if (firstIndexByDiff.has(diff)) {
                best = Math.max(best, i - firstIndexByDiff.get(diff));
            } else {
                firstIndexByDiff.set(diff, i);
            }
        }
    }

    // three distinct letters: cnt(a) === cnt(b) === cnt(c)
    let a = 0;
    let b = 0;
    let c = 0;
    const firstIndexByKey = new Map();
    const width = 2 * n + 1;
    firstIndexByKey.set(n * width + n, -1);
    for (let i = 0; i < n; i++) {
        const ch = s[i];
        if (ch === 'a') {
            a++;
        } else if (ch === 'b') {
            b++;
        } else {
            c++;
        }
        const key = (a - b + n) * width + (b - c + n);
        if (firstIndexByKey.has(key)) {
            best = Math.max(best, i - firstIndexByKey.get(key));
        } else {
            firstIndexByKey.set(key, i);
        }
    }
    return best;
};
