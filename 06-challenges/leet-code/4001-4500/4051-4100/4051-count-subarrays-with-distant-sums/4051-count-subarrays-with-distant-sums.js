// https://leetcode.com/problems/count-subarrays-with-distant-sums/

/**
 * @param {number[]} nums
 * @param {number} goal
 * @param {number} k
 * @return {number}
 */
var distantSubarrays = function (nums, goal, k) {
    const n = nums.length;
    const total = (n * (n + 1)) / 2;
    if (k === 0) {
        return total;
    }

    // prefix sums reach ~1e14, which is still exact in a double (< 2^53)
    const pre = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        pre[i + 1] = pre[i] + nums[i];
    }

    const sorted = Float64Array.from(pre).sort();
    const size = sorted.length;
    const tree = new Int32Array(size + 1);

    // number of elements in sorted that are <= value
    const upperBound = (value) => {
        let l = 0;
        let r = size;
        while (l < r) {
            const mid = (l + r) >>> 1;
            if (sorted[mid] <= value) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    };

    const add = (idx) => {
        for (; idx <= size; idx += idx & -idx) {
            tree[idx]++;
        }
    };

    const query = (idx) => {
        let sum = 0;
        for (; idx > 0; idx -= idx & -idx) {
            sum += tree[idx];
        }
        return sum;
    };

    let close = 0;
    add(upperBound(pre[0]));
    for (let j = 1; j <= n; j++) {
        const lo = pre[j] - (goal + k - 1);
        const hi = pre[j] - (goal - k + 1);
        close += query(upperBound(hi)) - query(upperBound(lo - 1));
        add(upperBound(pre[j]));
    }

    return total - close;
};
