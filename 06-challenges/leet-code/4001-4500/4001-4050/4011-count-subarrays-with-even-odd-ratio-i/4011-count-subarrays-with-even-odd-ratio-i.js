// https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/

// Solution: Enumerate Subarrays with Cross-Multiplication — O(n^2) time, O(1) space
/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var countRatioSubarrays = function(nums, a, b) {
    const n = nums.length;
    let count = 0;
    for (let i = 0; i < n; i++) {
        let x = 0; // even elements in nums[i..j]
        let y = 0; // odd elements in nums[i..j]
        for (let j = i; j < n; j++) {
            if (nums[j] % 2 === 0) {
                x++;
            } else {
                y++;
            }
            if (y > 0 && b * x <= a * y) {
                count++;
            }
        }
    }
    return count;
};

// Solution 2: Prefix Sums + Fenwick Tree — O(n log n) time, O(n) space
var countRatioSubarrays2 = function(nums, a, b) {
    const n = nums.length;
    const prefix = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + (nums[i] % 2 === 0 ? b : -a);
    }
    const sorted = Float64Array.from(prefix).sort();
    let m = 0;
    for (let i = 0; i <= n; i++) {
        if (i === 0 || sorted[i] !== sorted[i - 1]) {
            sorted[m++] = sorted[i];
        }
    }
    const tree = new Int32Array(m + 1);
    let count = 0;
    for (let j = 0; j <= n; j++) {
        // binary search for the 1-based rank of prefix[j]
        let lo = 0;
        let hi = m - 1;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (sorted[mid] < prefix[j]) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        const rank = lo + 1;
        let less = 0; // earlier prefixes strictly smaller than prefix[j]
        for (let k = rank - 1; k > 0; k -= k & -k) {
            less += tree[k];
        }
        count += j - less; // earlier prefixes >= prefix[j]
        for (let k = rank; k <= m; k += k & -k) {
            tree[k]++;
        }
    }
    return count;
};
