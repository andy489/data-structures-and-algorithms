// https://leetcode.com/problems/sum-of-subarray-extremum-ratios-ii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function(nums) {
    const solve = (lo, hi) => {
        if (lo === hi) {
            return 1.0;
        }
        const mid = (lo + hi) >> 1;
        let ans = solve(lo, mid) + solve(mid + 1, hi);

        // right half: running max / min of nums[mid+1..mid+1+k]
        const m = hi - mid;
        const rMax = new Array(m);
        const rMin = new Array(m);
        let curMax = 0;
        let curMin = Infinity;
        for (let k = 0; k < m; k++) {
            curMax = Math.max(curMax, nums[mid + 1 + k]);
            curMin = Math.min(curMin, nums[mid + 1 + k]);
            rMax[k] = curMax;
            rMin[k] = curMin;
        }
        const preMax = new Array(m + 1).fill(0);    // sum of rMax[0..k-1]
        const preInvMin = new Array(m + 1).fill(0); // sum of 1 / rMin[0..k-1]
        const sufRatio = new Array(m + 1).fill(0);  // sum of rMax[k..m-1] / rMin[k..m-1]
        for (let k = 0; k < m; k++) {
            preMax[k + 1] = preMax[k] + rMax[k];
            preInvMin[k + 1] = preInvMin[k] + 1 / rMin[k];
        }
        for (let k = m - 1; k >= 0; k--) {
            sufRatio[k] = sufRatio[k + 1] + rMax[k] / rMin[k];
        }

        // left half: extend i leftwards, advance two monotone pointers
        let lMax = 0;
        let lMin = Infinity;
        let p1 = 0; // number of j with rMax[j] <= lMax
        let p2 = 0; // number of j with rMin[j] >= lMin
        for (let i = mid; i >= lo; i--) {
            lMax = Math.max(lMax, nums[i]);
            lMin = Math.min(lMin, nums[i]);
            while (p1 < m && rMax[p1] <= lMax) {
                p1++;
            }
            while (p2 < m && rMin[p2] >= lMin) {
                p2++;
            }
            const a = Math.min(p1, p2);
            const b = Math.max(p1, p2);
            ans += a * (lMax / lMin);
            if (p1 < p2) {
                ans += (preMax[p2] - preMax[p1]) / lMin;
            } else if (p2 < p1) {
                ans += lMax * (preInvMin[p1] - preInvMin[p2]);
            }
            ans += sufRatio[b];
        }
        return ans;
    };

    return solve(0, nums.length - 1);
};
