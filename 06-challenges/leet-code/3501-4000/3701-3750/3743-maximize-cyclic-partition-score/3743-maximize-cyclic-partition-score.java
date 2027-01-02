// https://leetcode.com/problems/maximize-cyclic-partition-score/

// Solution: Cut Next to the Maximum + Linear DP — O(n * k) time, O(n + k) space
class Solution {
    public long maximumScore(int[] nums, int k) {
        int n = nums.length;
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
        return Math.max(linearScore(startAtMax, k), linearScore(startAfterMax, k));
    }

    // best sum of ranges over partitions of a into at most k subarrays
    private long linearScore(int[] a, int k) {
        long NEG = Long.MIN_VALUE / 4;
        int n = a.length;
        int pieces = Math.min(k, n);
        // for the j-th (current) piece: nothing picked yet, a "+" element picked, a "-" element picked, or both picked
        long[] started = new long[pieces + 1];
        long[] plus = new long[pieces + 1];
        long[] minus = new long[pieces + 1];
        long[] both = new long[pieces + 1];
        Arrays.fill(started, NEG);
        Arrays.fill(plus, NEG);
        Arrays.fill(minus, NEG);
        Arrays.fill(both, NEG);
        for (int i = 0; i < n; i++) {
            long x = a[i];
            for (int j = Math.min(pieces, i + 1); j >= 1; j--) {
                // piece j may start at element i after piece j - 1 is complete (descending j keeps both[j - 1] old)
                long base = j == 1 ? (i == 0 ? 0 : NEG) : both[j - 1];
                started[j] = Math.max(started[j], base);
                long bothNew = Math.max(both[j], Math.max(Math.max(plus[j] - x, minus[j] + x), started[j]));
                plus[j] = Math.max(plus[j], started[j] + x);
                minus[j] = Math.max(minus[j], started[j] - x);
                both[j] = bothNew;
            }
        }
        long ans = 0;
        for (int j = 1; j <= pieces; j++) {
            ans = Math.max(ans, both[j]);
        }
        return ans;
    }
}
