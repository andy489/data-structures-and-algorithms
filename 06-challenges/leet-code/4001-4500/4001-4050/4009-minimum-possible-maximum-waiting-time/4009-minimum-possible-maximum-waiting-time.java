// https://leetcode.com/problems/minimum-possible-maximum-waiting-time/

// Solution: DP over Relative Free Times — O(n * F * D^2) time, O(n * F * D^2) space
class Solution {
    public int minMaxWaitingTime(int[] demand, int[] fuel) {
        int n = demand.length;
        int base = 10000; // value = served * base + (base - 1 - maxWait), larger is better
        int side = 21; // relative free times are in [0, 20]
        int[] prefix = new int[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + demand[i];
        }
        int strideUsed = side * side;
        int strideCar = (fuel[0] + 1) * strideUsed;
        int[] dp = new int[(n + 1) * strideCar];
        Arrays.fill(dp, base - 1);
        for (int i = n - 1; i >= 0; i--) {
            int d = demand[i];
            int lo = Math.max(0, prefix[i] - fuel[1]);
            int hi = Math.min(fuel[0], prefix[i]);
            for (int used0 = lo; used0 <= hi; used0++) {
                int used1 = prefix[i] - used0;
                for (int a = 0; a < side; a++) {
                    for (int b = 0; b < side; b++) {
                        int best = base - 1; // nobody can be served
                        if (used0 + d <= fuel[0]) {
                            int child = dp[(i + 1) * strideCar + (used0 + d) * strideUsed + d * side + Math.max(0, b - a)];
                            int served = child / base + 1;
                            int maxWait = Math.max(a, base - 1 - child % base);
                            best = Math.max(best, served * base + (base - 1 - maxWait));
                        }
                        if (used1 + d <= fuel[1]) {
                            int child = dp[(i + 1) * strideCar + used0 * strideUsed + Math.max(0, a - b) * side + d];
                            int served = child / base + 1;
                            int maxWait = Math.max(b, base - 1 - child % base);
                            best = Math.max(best, served * base + (base - 1 - maxWait));
                        }
                        dp[i * strideCar + used0 * strideUsed + a * side + b] = best;
                    }
                }
            }
        }
        int answer = dp[0];
        if (answer / base == 0) {
            return -1;
        }
        return base - 1 - answer % base;
    }
}
