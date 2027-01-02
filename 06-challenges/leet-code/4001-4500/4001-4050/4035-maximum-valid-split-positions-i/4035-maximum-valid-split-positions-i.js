// https://leetcode.com/problems/maximum-valid-split-positions-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValidSplits = function(nums) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };

    const n = nums.length;
    let best = 0;
    for (let removed = -1; removed < n; removed++) { // -1 means "remove nothing"
        const arr = [];
        for (let i = 0; i < n; i++) {
            if (i !== removed) {
                arr.push(nums[i]);
            }
        }
        const m = arr.length;
        if (m < 2) {
            continue;
        }
        const suffix = new Array(m + 1).fill(0);
        for (let i = m - 1; i >= 0; i--) {
            suffix[i] = gcd(suffix[i + 1], arr[i]);
        }
        let prefix = 0;
        let score = 0;
        for (let i = 0; i < m - 1; i++) {
            prefix = gcd(prefix, arr[i]);
            if (prefix === suffix[i + 1]) {
                score++;
            }
        }
        best = Math.max(best, score);
    }
    return best;
};
