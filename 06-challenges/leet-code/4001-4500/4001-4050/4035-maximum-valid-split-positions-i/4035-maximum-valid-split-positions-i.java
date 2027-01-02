// https://leetcode.com/problems/maximum-valid-split-positions-i/

// Solution: Try Every Removal, Prefix/Suffix GCD — O(n² log V) time, O(n) space
class Solution {
    public int maxValidSplits(int[] nums) {
        int n = nums.length;
        int best = 0;
        for (int removed = -1; removed < n; removed++) { // -1 means "remove nothing"
            int m = removed < 0 ? n : n - 1;
            if (m < 2) {
                continue;
            }
            int[] arr = new int[m];
            int len = 0;
            for (int i = 0; i < n; i++) {
                if (i != removed) {
                    arr[len++] = nums[i];
                }
            }
            int[] suffix = new int[m + 1];
            for (int i = m - 1; i >= 0; i--) {
                suffix[i] = gcd(suffix[i + 1], arr[i]);
            }
            int prefix = 0;
            int score = 0;
            for (int i = 0; i < m - 1; i++) {
                prefix = gcd(prefix, arr[i]);
                if (prefix == suffix[i + 1]) {
                    score++;
                }
            }
            best = Math.max(best, score);
        }
        return best;
    }

    private int gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
