// https://leetcode.com/problems/maximum-valid-split-positions-i/

// Solution: Try Every Removal, Prefix/Suffix GCD — O(n² log V) time, O(n) space
public class Solution {
    public int MaxValidSplits(int[] nums) {
        int n = nums.Length;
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
                suffix[i] = Gcd(suffix[i + 1], arr[i]);
            }
            int prefix = 0;
            int score = 0;
            for (int i = 0; i < m - 1; i++) {
                prefix = Gcd(prefix, arr[i]);
                if (prefix == suffix[i + 1]) {
                    score++;
                }
            }
            best = Math.Max(best, score);
        }
        return best;
    }

    private int Gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
