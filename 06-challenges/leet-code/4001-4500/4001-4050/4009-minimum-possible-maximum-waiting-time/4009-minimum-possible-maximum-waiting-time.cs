// https://leetcode.com/problems/minimum-possible-maximum-waiting-time/

// Solution: DP over Relative Free Times — O(n * F * D^2) time, O(n * F * D^2) space
public class Solution {
    public int MinMaxWaitingTime(int[] demand, int[] fuel) {
        int n = demand.Length;
        int baseValue = 10000; // value = served * baseValue + (baseValue - 1 - maxWait), larger is better
        int side = 21; // relative free times are in [0, 20]
        int[] prefix = new int[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + demand[i];
        }
        int strideUsed = side * side;
        int strideCar = (fuel[0] + 1) * strideUsed;
        int[] dp = new int[(n + 1) * strideCar];
        Array.Fill(dp, baseValue - 1);
        for (int i = n - 1; i >= 0; i--) {
            int d = demand[i];
            int lo = Math.Max(0, prefix[i] - fuel[1]);
            int hi = Math.Min(fuel[0], prefix[i]);
            for (int used0 = lo; used0 <= hi; used0++) {
                int used1 = prefix[i] - used0;
                for (int a = 0; a < side; a++) {
                    for (int b = 0; b < side; b++) {
                        int best = baseValue - 1; // nobody can be served
                        if (used0 + d <= fuel[0]) {
                            int child = dp[(i + 1) * strideCar + (used0 + d) * strideUsed + d * side + Math.Max(0, b - a)];
                            int served = child / baseValue + 1;
                            int maxWait = Math.Max(a, baseValue - 1 - child % baseValue);
                            best = Math.Max(best, served * baseValue + (baseValue - 1 - maxWait));
                        }
                        if (used1 + d <= fuel[1]) {
                            int child = dp[(i + 1) * strideCar + used0 * strideUsed + Math.Max(0, a - b) * side + d];
                            int served = child / baseValue + 1;
                            int maxWait = Math.Max(b, baseValue - 1 - child % baseValue);
                            best = Math.Max(best, served * baseValue + (baseValue - 1 - maxWait));
                        }
                        dp[i * strideCar + used0 * strideUsed + a * side + b] = best;
                    }
                }
            }
        }
        int answer = dp[0];
        if (answer / baseValue == 0) {
            return -1;
        }
        return baseValue - 1 - answer % baseValue;
    }
}
