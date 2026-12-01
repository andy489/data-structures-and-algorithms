// https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/

// Solution: Prefix Sum + Binary Search — O(n) time, O(n) space
var chalkReplacer = function(chalk, k) {
    const n = chalk.length;
    const prefix = new Array(n);
    prefix[0] = chalk[0];
    for (let i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + chalk[i];
    }

    const totalSum = prefix[n - 1];
    const remainder = k % totalSum;

    let lo = 0, hi = n - 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (prefix[mid] > remainder) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }

    return lo;
};
