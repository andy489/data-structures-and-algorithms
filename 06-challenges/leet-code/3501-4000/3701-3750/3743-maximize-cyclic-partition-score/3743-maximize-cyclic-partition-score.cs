// https://leetcode.com/problems/maximize-cyclic-partition-score/

// Solution: Cut Next to the Maximum + Linear DP — O(n * k) time, O(n + k) space
public class Solution {
    public long MaximumScore(int[] nums, int k) {
        int n = nums.Length;
        int maxPos = 0;
        for (int i = 1; i < n; i++) {
            if (nums[i] > nums[maxPos]) {
                maxPos = i;
            }
        }
        // some optimal partition has a cut right before or right after a global maximum
        int[] startAtMax = new int[n];
        int[] startAfterMax = new int[n];
        for (int i = 0; i < n; i++) {
            startAtMax[i] = nums[(maxPos + i) % n];
            startAfterMax[i] = nums[(maxPos + 1 + i) % n];
        }
        return Math.Max(LinearScore(startAtMax, k), LinearScore(startAfterMax, k));
    }

    // best sum of ranges over partitions of a into at most k subarrays
    private long LinearScore(int[] a, int k) {
        long NEG = long.MinValue / 4;
        int n = a.Length;
        int pieces = Math.Min(k, n);
        // for the j-th (current) piece: nothing picked yet, a "+" element picked, a "-" element picked, or both picked
        long[] started = new long[pieces + 1];
        long[] plus = new long[pieces + 1];
        long[] minus = new long[pieces + 1];
        long[] both = new long[pieces + 1];
        Array.Fill(started, NEG);
        Array.Fill(plus, NEG);
        Array.Fill(minus, NEG);
        Array.Fill(both, NEG);
        for (int i = 0; i < n; i++) {
            long x = a[i];
            for (int j = Math.Min(pieces, i + 1); j >= 1; j--) {
                // piece j may start at element i after piece j - 1 is complete (descending j keeps both[j - 1] old)
                long baseScore = j == 1 ? (i == 0 ? 0 : NEG) : both[j - 1];
                started[j] = Math.Max(started[j], baseScore);
                long bothNew = Math.Max(both[j], Math.Max(Math.Max(plus[j] - x, minus[j] + x), started[j]));
                plus[j] = Math.Max(plus[j], started[j] + x);
                minus[j] = Math.Max(minus[j], started[j] - x);
                both[j] = bothNew;
            }
        }
        long ans = 0;
        for (int j = 1; j <= pieces; j++) {
            ans = Math.Max(ans, both[j]);
        }
        return ans;
    }
}
