// https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestSubarray = function (nums, k) {
    const n = nums.length;
    const first = new Int32Array(k).fill(-1);
    const best = new Int32Array(k).fill(-1);
    const ptr = new Int32Array(k);
    const order = new Int32Array(k);

    first[0] = 0;
    let cnt = 1;

    let ans = 0;
    let prefMod = 0;
    for (let r = 1; r <= n; r++) {
        const m = r - 1;
        const c = (((2 * nums[m]) % k) + k) % k;

        for (let i = ptr[c]; i < cnt; i++) {
            const res = order[i];
            const d = (res + c) % k;
            if (best[d] === -1 || first[res] < best[d]) {
                best[d] = first[res];
            }
        }
        ptr[c] = cnt;

        prefMod = (((prefMod + nums[m]) % k) + k) % k;
        if (first[prefMod] === -1) {
            first[prefMod] = r;
            order[cnt++] = prefMod;
        }

        ans = Math.max(ans, r - first[prefMod]);
        if (best[prefMod] !== -1) {
            ans = Math.max(ans, r - best[prefMod]);
        }
    }

    return ans;
};
