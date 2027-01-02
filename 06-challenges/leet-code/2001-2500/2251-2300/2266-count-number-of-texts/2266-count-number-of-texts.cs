// https://leetcode.com/problems/count-number-of-texts/

// Solution: Linear DP over Runs of Equal Keys — O(n) time, O(n) space
public class Solution {
    public int CountTexts(string pressedKeys) {
        const int MOD = 1_000_000_007;
        int n = pressedKeys.Length;
        int[] dp = new int[n + 1];
        dp[0] = 1;
        for (int i = 1; i <= n; i++) {
            char c = pressedKeys[i - 1];
            int limit = (c == '7' || c == '9') ? 4 : 3;
            for (int k = 1; k <= limit && i - k >= 0; k++) {
                if (pressedKeys[i - k] != c) {
                    break;
                }
                dp[i] = (dp[i] + dp[i - k]) % MOD;
            }
        }
        return dp[n];
    }
}
