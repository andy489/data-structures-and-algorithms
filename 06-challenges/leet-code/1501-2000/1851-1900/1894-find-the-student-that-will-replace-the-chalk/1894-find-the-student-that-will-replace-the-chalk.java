// https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/

// Solution: Prefix Sum + Binary Search — O(n) time, O(n) space
class Solution {
    public int chalkReplacer(int[] chalk, int k) {
        int n = chalk.length;
        long[] prefix = new long[n];
        prefix[0] = chalk[0];
        for (int i = 1; i < n; i++) {
            prefix[i] = prefix[i - 1] + chalk[i];
        }

        long totalSum = prefix[n - 1];
        long remainder = k % totalSum;

        // binary search for first index where prefix[i] > remainder
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (prefix[mid] > remainder) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        return lo;
    }
}
