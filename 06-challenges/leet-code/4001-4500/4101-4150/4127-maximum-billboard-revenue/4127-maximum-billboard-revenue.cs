// https://leetcode.com/problems/maximum-billboard-revenue/

// Solution: Prefix/Suffix Interval DP + Choose the Digital City — O(n log n) time, O(n) space
public class Solution {
    // first index whose position is >= target (n if none)
    private int LowerBound(int[] positions, long target) {
        int lo = 0;
        int hi = positions.Length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (positions[mid] >= target) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }

    public long MaxRevenue(int[] positions, int[] revenue, int gap, int boost) {
        int n = positions.Length;
        long[] pre = new long[n + 1]; // pre[i]: best normal revenue using cities 0..i-1
        for (int i = 0; i < n; i++) {
            int j = LowerBound(positions, (long) positions[i] - gap + 1); // cities with pos <= p - gap
            pre[i + 1] = Math.Max(pre[i], revenue[i] + pre[j]);
        }
        long[] suf = new long[n + 1]; // suf[i]: best normal revenue using cities i..n-1
        for (int i = n - 1; i >= 0; i--) {
            int k = LowerBound(positions, (long) positions[i] + gap); // first city with pos >= p + gap
            suf[i] = Math.Max(suf[i + 1], revenue[i] + suf[k]);
        }
        long ans = pre[n];
        for (int i = 0; i < n; i++) {
            int left = LowerBound(positions, (long) positions[i] - 2L * gap + 1);
            int right = LowerBound(positions, (long) positions[i] + 2L * gap);
            ans = Math.Max(ans, (long) boost * revenue[i] + pre[left] + suf[right]);
        }
        return ans;
    }
}
