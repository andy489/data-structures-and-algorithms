// https://leetcode.com/problems/count-number-of-texts/

// Solution: Linear DP over Runs of Equal Keys — O(n) time, O(n) space
class Solution {
    public int countTexts(String pressedKeys) {
        final int MOD = 1_000_000_007;
        int n = pressedKeys.length();
        int[] dp = new int[n + 1];
        dp[0] = 1;
        for (int i = 1; i <= n; i++) {
            char c = pressedKeys.charAt(i - 1);
            int limit = (c == '7' || c == '9') ? 4 : 3;
            for (int k = 1; k <= limit && i - k >= 0; k++) {
                if (pressedKeys.charAt(i - k) != c) {
                    break;
                }
                dp[i] = (dp[i] + dp[i - k]) % MOD;
            }
        }
        return dp[n];
    }
}
