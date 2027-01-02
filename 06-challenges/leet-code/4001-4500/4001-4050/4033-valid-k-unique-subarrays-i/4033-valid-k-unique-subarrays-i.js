// https://leetcode.com/problems/valid-k-unique-subarrays-i/

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var validSubarrays = function(nums, k, queries) {
    const n = nums.length;
    const q = queries.length;

    // random 64-bit hash per value (two 32-bit halves); the xor prefix hash equals at both ends iff every value occurs an even number of times
    let maxVal = 0;
    for (const x of nums) {
        maxVal = Math.max(maxVal, x);
    }
    const hashLoByVal = new Int32Array(maxVal + 1);
    const hashHiByVal = new Int32Array(maxVal + 1);
    for (let v = 0; v <= maxVal; v++) {
        hashLoByVal[v] = Math.floor(Math.random() * 4294967296) | 0;
        hashHiByVal[v] = Math.floor(Math.random() * 4294967296) | 0;
    }
    const parityLo = new Int32Array(n + 1);
    const parityHi = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        parityLo[i + 1] = parityLo[i] ^ hashLoByVal[nums[i]];
        parityHi[i + 1] = parityHi[i] ^ hashHiByVal[nums[i]];
    }

    // group queries by right end (linked lists in head / next arrays)
    const head = new Int32Array(n).fill(-1);
    const next = new Int32Array(q);
    for (let qi = 0; qi < q; qi++) {
        const r = queries[qi][1];
        next[qi] = head[r];
        head[r] = qi;
    }

    // Fenwick tree holding a 1 at the last occurrence of every value seen so far
    const tree = new Int32Array(n + 1);
    const lastIndex = new Int32Array(maxVal + 1).fill(-1);
    const ans = new Array(q).fill(false);
    for (let r = 0; r < n; r++) {
        const x = nums[r];
        if (lastIndex[x] >= 0) {
            for (let pos = lastIndex[x] + 1; pos <= n; pos += pos & -pos) {
                tree[pos]--;
            }
        }
        for (let pos = r + 1; pos <= n; pos += pos & -pos) {
            tree[pos]++;
        }
        lastIndex[x] = r;
        for (let qi = head[r]; qi !== -1; qi = next[qi]) {
            const l = queries[qi][0];
            if (parityLo[r + 1] !== parityLo[l] || parityHi[r + 1] !== parityHi[l]) {
                continue;
            }
            let distinct = 0; // sum over indices [l, r] = prefix(r + 1) - prefix(l)
            for (let pos = r + 1; pos > 0; pos -= pos & -pos) {
                distinct += tree[pos];
            }
            for (let pos = l; pos > 0; pos -= pos & -pos) {
                distinct -= tree[pos];
            }
            ans[qi] = distinct === k;
        }
    }
    return ans;
};
