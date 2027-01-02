// https://leetcode.com/problems/sum-of-subarray-extremum-ratios-ii/

// Solution: Divide and Conquer with Two Pointers and Prefix Sums — O(n log n) time, O(n) space
public class Solution {
    public double ExtremumRatioSum(int[] nums) {
        return Solve(nums, 0, nums.Length - 1);
    }

    private double Solve(int[] nums, int lo, int hi) {
        if (lo == hi) {
            return 1.0;
        }
        int mid = (lo + hi) >> 1;
        double ans = Solve(nums, lo, mid) + Solve(nums, mid + 1, hi);

        // right half: running max / min of nums[mid+1..mid+1+k]
        int m = hi - mid;
        int[] rMax = new int[m];
        int[] rMin = new int[m];
        int curMax = 0;
        int curMin = int.MaxValue;
        for (int k = 0; k < m; k++) {
            curMax = Math.Max(curMax, nums[mid + 1 + k]);
            curMin = Math.Min(curMin, nums[mid + 1 + k]);
            rMax[k] = curMax;
            rMin[k] = curMin;
        }
        double[] preMax = new double[m + 1];    // sum of rMax[0..k-1]
        double[] preInvMin = new double[m + 1]; // sum of 1 / rMin[0..k-1]
        double[] sufRatio = new double[m + 1];  // sum of rMax[k..m-1] / rMin[k..m-1]
        for (int k = 0; k < m; k++) {
            preMax[k + 1] = preMax[k] + rMax[k];
            preInvMin[k + 1] = preInvMin[k] + 1.0 / rMin[k];
        }
        for (int k = m - 1; k >= 0; k--) {
            sufRatio[k] = sufRatio[k + 1] + (double) rMax[k] / rMin[k];
        }

        // left half: extend i leftwards, advance two monotone pointers
        int lMax = 0;
        int lMin = int.MaxValue;
        int p1 = 0; // number of j with rMax[j] <= lMax
        int p2 = 0; // number of j with rMin[j] >= lMin
        for (int i = mid; i >= lo; i--) {
            lMax = Math.Max(lMax, nums[i]);
            lMin = Math.Min(lMin, nums[i]);
            while (p1 < m && rMax[p1] <= lMax) {
                p1++;
            }
            while (p2 < m && rMin[p2] >= lMin) {
                p2++;
            }
            int a = Math.Min(p1, p2);
            int b = Math.Max(p1, p2);
            ans += a * ((double) lMax / lMin);
            if (p1 < p2) {
                ans += (preMax[p2] - preMax[p1]) / lMin;
            } else if (p2 < p1) {
                ans += lMax * (preInvMin[p1] - preInvMin[p2]);
            }
            ans += sufRatio[b];
        }
        return ans;
    }
}
