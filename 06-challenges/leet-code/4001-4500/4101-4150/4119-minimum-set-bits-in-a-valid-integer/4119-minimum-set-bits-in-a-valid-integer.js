// https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minSetBits = function(nums, k) {
    const n = nums.length;
    const B = 17;
    const full = (1 << B) - 1;

    // pre[i] = AND of nums[blockStart..i], suf[i] = AND of nums[i..blockEnd]
    const pre = new Array(n);
    const suf = new Array(n);
    for (let i = 0; i < n; i++) {
        pre[i] = (i % k === 0) ? nums[i] : (pre[i - 1] & nums[i]);
    }
    for (let i = n - 1; i >= 0; i--) {
        suf[i] = (i === n - 1 || (i + 1) % k === 0) ? nums[i] : (suf[i + 1] & nums[i]);
    }

    // has[c] = true if some window AND is a subset of mask c
    const has = new Uint8Array(full + 1);
    for (let i = 0; i + k <= n; i++) {
        has[suf[i] & pre[i + k - 1]] = 1;
    }
    for (let b = 0; b < B; b++) {
        const bit = 1 << b;
        for (let m = 0; m <= full; m++) {
            if ((m & bit) !== 0 && has[m ^ bit]) {
                has[m] = 1;
            }
        }
    }

    // y is valid iff no window AND is a subset of ~y
    let ans = -1;
    for (let y = 1; y <= full; y++) {
        if (!has[full ^ y]) {
            let bits = 0;
            for (let t = y; t > 0; t &= t - 1) {
                bits++;
            }
            if (ans === -1 || bits < ans) {
                ans = bits;
            }
        }
    }
    return ans;
};
