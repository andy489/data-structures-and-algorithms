// https://leetcode.com/problems/count-valid-suffix-sorts-ii/

// Solution: Z-Function + Non-Increasing Runs + Sliding Multiset — O(n + m) time, O(n + m + V) space
public class Solution {
    private int[] diffByValue;
    private int nonZero;

    public int[] CountSuffix(int[] nums, int[] target) {
        int n = nums.Length;
        int m = target.Length;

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
                z[i] = Math.Min(r - i, z[i - l]);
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
        diffByValue = new int[100001];
        nonZero = 0;
        for (int i = 0; i < n; i++) {
            Update(nums[i], 1);
        }
        for (int j = 0; j < n; j++) {
            Update(target[j], -1);
        }

        int[] ans = new int[m - n + 1];
        for (int k = 0; k <= m - n; k++) {
            if (k > 0) {
                Update(target[k - 1], 1);
                Update(target[k + n - 1], -1);
            }
            if (nonZero == 0) {
                int lo = Math.Max(0, runStart[k + n - 1] - k);
                int hi = Math.Min(z[n + 1 + k], n - 1);
                ans[k] = Math.Max(0, hi - lo + 1);
            }
        }
        return ans;
    }

    private void Update(int v, int delta) {
        if (diffByValue[v] == 0) {
            nonZero++;
        }
        diffByValue[v] += delta;
        if (diffByValue[v] == 0) {
            nonZero--;
        }
    }
}
