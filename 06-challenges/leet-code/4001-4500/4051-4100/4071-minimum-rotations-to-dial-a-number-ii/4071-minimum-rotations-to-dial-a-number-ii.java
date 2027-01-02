// https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/

// Solution: Prefix Costs and Suffix Internal Costs — O(n) time, O(n) space
class Solution {
    public int minRotations(int n, String s) {
        int[] digits = new int[n];
        for (int i = 0; i < n; i++) {
            digits[i] = s.charAt(i) - '0';
        }

        // pre[k] = cost of dialing the first k digits
        int[] pre = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int prev = i == 0 ? 0 : digits[i - 1];
            pre[i + 1] = pre[i] + dist(prev, digits[i]);
        }

        int best = pre[n];
        for (int k = 0; k < n; k++) {
            int prev = k == 0 ? 0 : digits[k - 1];
            int suffixInner = pre[n] - pre[k + 1];
            best = Math.min(best, pre[k] + dist(prev, digits[n - 1]) + suffixInner);
        }

        return best;
    }

    private int dist(int a, int b) {
        int diff = Math.abs(a - b);
        return Math.min(diff, 10 - diff);
    }
}
