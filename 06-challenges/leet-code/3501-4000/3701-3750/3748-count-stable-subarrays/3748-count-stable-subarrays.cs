// https://leetcode.com/problems/count-stable-subarrays/

// Solution: Non-Decreasing Runs + Prefix Sums — O(n + q) time, O(n) space
public class Solution {
    public long[] CountStableSubarrays(int[] nums, int[][] queries) {
        int n = nums.Length;
        long[] pre = new long[n + 1]; // pre[i + 1] = sum of cnt[0..i]
        long cnt = 0; // stable subarrays ending at i
        for (int i = 0; i < n; i++) {
            if (i > 0 && nums[i - 1] <= nums[i]) {
                cnt++;
            } else {
                cnt = 1;
            }
            pre[i + 1] = pre[i] + cnt;
        }
        int[] runEnd = new int[n]; // last index of the non-decreasing run containing i
        runEnd[n - 1] = n - 1;
        for (int i = n - 2; i >= 0; i--) {
            runEnd[i] = nums[i] <= nums[i + 1] ? runEnd[i + 1] : i;
        }
        long[] ans = new long[queries.Length];
        for (int q = 0; q < queries.Length; q++) {
            int l = queries[q][0];
            int r = queries[q][1];
            int e = runEnd[l];
            if (e >= r) {
                long m = r - l + 1;
                ans[q] = m * (m + 1) / 2;
            } else {
                long t = e - l + 1;
                ans[q] = t * (t + 1) / 2 + pre[r + 1] - pre[e + 1];
            }
        }
        return ans;
    }
}
