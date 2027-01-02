// https://leetcode.com/problems/count-valid-suffix-sorts-ii/

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number[]}
 */
var countSuffix = function(nums, target) {
    const n = nums.length;
    const m = target.length;

    // Z-function of nums + [0] + target: z[n + 1 + k] = lcp(nums, target[k..])
    const comb = [...nums, 0, ...target];
    const len = comb.length;
    const z = new Int32Array(len);
    let l = 0;
    let r = 0;
    for (let i = 1; i < len; i++) {
        if (i < r) {
            z[i] = Math.min(r - i, z[i - l]);
        }
        while (i + z[i] < len && comb[z[i]] === comb[i + z[i]]) {
            z[i]++;
        }
        if (i + z[i] > r) {
            l = i;
            r = i + z[i];
        }
    }

    // runStart[j] = start of the maximal non-increasing run of target ending at j
    const runStart = new Int32Array(m);
    for (let j = 1; j < m; j++) {
        runStart[j] = target[j - 1] >= target[j] ? runStart[j - 1] : j;
    }

    // diffByValue[v] = count of v in nums - count of v in the current window
    const diffByValue = new Int32Array(100001);
    let nonZero = 0;
    const update = (v, delta) => {
        if (diffByValue[v] === 0) {
            nonZero++;
        }
        diffByValue[v] += delta;
        if (diffByValue[v] === 0) {
            nonZero--;
        }
    };
    for (let i = 0; i < n; i++) {
        update(nums[i], 1);
    }
    for (let j = 0; j < n; j++) {
        update(target[j], -1);
    }

    const ans = new Array(m - n + 1).fill(0);
    for (let k = 0; k <= m - n; k++) {
        if (k > 0) {
            update(target[k - 1], 1);
            update(target[k + n - 1], -1);
        }
        if (nonZero === 0) {
            const lo = Math.max(0, runStart[k + n - 1] - k);
            const hi = Math.min(z[n + 1 + k], n - 1);
            ans[k] = Math.max(0, hi - lo + 1);
        }
    }
    return ans;
};
