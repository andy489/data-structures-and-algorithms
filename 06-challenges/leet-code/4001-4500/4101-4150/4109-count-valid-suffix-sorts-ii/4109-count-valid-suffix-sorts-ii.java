// https://leetcode.com/problems/count-valid-suffix-sorts-ii/

// Solution: Z-Function + Non-Increasing Runs + Sliding Multiset — O(n + m) time, O(n + m + V) space
class Solution {
    public int[] countSuffix(int[] nums, int[] target) {
        int n = nums.length;
        int m = target.length;

        // Z-function of nums + [0] + target: z[n + 1 + k] = lcp(nums, target[k..])
        int len = n + 1 + m;
        int[] comb = new int[len];
        for (int i = 0; i < n; i++) {
            comb[i] = nums[i];
        }
        for (int j = 0; j < m; j++) {
            comb[n + 1 + j] = target[j];
        }
        int[] z = new int[len];
        for (int i = 1, l = 0, r = 0; i < len; i++) {
            if (i < r) {
                z[i] = Math.min(r - i, z[i - l]);
            }
            while (i + z[i] < len && comb[z[i]] == comb[i + z[i]]) {
                z[i]++;
            }
            if (i + z[i] > r) {
                l = i;
                r = i + z[i];
            }
        }

        // runStart[j] = start of the maximal non-increasing run of target ending at j
        int[] runStart = new int[m];
        for (int j = 1; j < m; j++) {
            runStart[j] = target[j - 1] >= target[j] ? runStart[j - 1] : j;
        }

        // diffByValue[v] = count of v in nums - count of v in the current window
        int[] diffByValue = new int[100001];
        int nonZero = 0;
        for (int i = 0; i < n; i++) {
            if (diffByValue[nums[i]] == 0) {
                nonZero++;
            }
            diffByValue[nums[i]]++;
            if (diffByValue[nums[i]] == 0) {
                nonZero--;
            }
        }
        for (int j = 0; j < n; j++) {
            int v = target[j];
            if (diffByValue[v] == 0) {
                nonZero++;
            }
            diffByValue[v]--;
            if (diffByValue[v] == 0) {
                nonZero--;
            }
        }

        int[] ans = new int[m - n + 1];
        for (int k = 0; k <= m - n; k++) {
            if (k > 0) {
                int out = target[k - 1];
                if (diffByValue[out] == 0) {
                    nonZero++;
                }
                diffByValue[out]++;
                if (diffByValue[out] == 0) {
                    nonZero--;
                }
                int in = target[k + n - 1];
                if (diffByValue[in] == 0) {
                    nonZero++;
                }
                diffByValue[in]--;
                if (diffByValue[in] == 0) {
                    nonZero--;
                }
            }
            if (nonZero == 0) {
                int lo = Math.max(0, runStart[k + n - 1] - k);
                int hi = Math.min(z[n + 1 + k], n - 1);
                ans[k] = Math.max(0, hi - lo + 1);
            }
        }
        return ans;
    }
}
