// https://leetcode.com/problems/longest-balanced-subarray-ii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestBalanced = function(nums) {
    const n = nums.length;
    let size = 1;
    while (size < n) {
        size *= 2;
    }
    // leaf l holds (distinct evens - distinct odds) of nums[l..r]; nodes keep min/max of their range
    const minVal = new Int32Array(2 * size);
    const maxVal = new Int32Array(2 * size);
    const lazy = new Int32Array(2 * size);

    const apply = function(node, delta) {
        minVal[node] += delta;
        maxVal[node] += delta;
        lazy[node] += delta;
    };

    const push = function(node) {
        if (lazy[node] !== 0) {
            apply(2 * node, lazy[node]);
            apply(2 * node + 1, lazy[node]);
            lazy[node] = 0;
        }
    };

    const add = function(node, lo, hi, ql, qr, delta) {
        if (ql <= lo && hi <= qr) {
            apply(node, delta);
            return;
        }
        push(node);
        const mid = (lo + hi) >> 1;
        if (ql <= mid) {
            add(2 * node, lo, mid, ql, qr, delta);
        }
        if (qr > mid) {
            add(2 * node + 1, mid + 1, hi, ql, qr, delta);
        }
        minVal[node] = Math.min(minVal[2 * node], minVal[2 * node + 1]);
        maxVal[node] = Math.max(maxVal[2 * node], maxVal[2 * node + 1]);
    };

    const leftmostZero = function() {
        if (minVal[1] > 0 || maxVal[1] < 0) {
            return -1;
        }
        let node = 1;
        let lo = 0;
        let hi = size - 1;
        while (lo < hi) {
            push(node);
            const mid = (lo + hi) >> 1;
            // adjacent values differ by at most 1, so min <= 0 <= max means a zero exists
            if (minVal[2 * node] <= 0 && 0 <= maxVal[2 * node]) {
                node = 2 * node;
                hi = mid;
            } else {
                node = 2 * node + 1;
                lo = mid + 1;
            }
        }
        return lo;
    };

    let maxNum = 0;
    for (const v of nums) {
        maxNum = Math.max(maxNum, v);
    }
    const lastIndexByValue = new Array(maxNum + 1).fill(-1);

    let best = 0;
    for (let r = 0; r < n; r++) {
        const v = nums[r];
        add(1, 0, size - 1, lastIndexByValue[v] + 1, r, v % 2 === 0 ? 1 : -1);
        lastIndexByValue[v] = r;
        const l = leftmostZero();
        if (l !== -1 && l <= r) {
            best = Math.max(best, r - l + 1);
        }
    }
    return best;
};
