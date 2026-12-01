// https://leetcode.com/problems/sum-of-floored-pairs/

// Solution: Frequency Array + Harmonic Sieve — O(M log M) time, O(M) space
class Solution {
    public int sumOfFlooredPairs(int[] nums) {
        final int MOD = 1_000_000_007;
        int M = 0;
        for (int v : nums) {
            M = Math.max(M, v);
        }
        long[] freq = new long[M + 1];
        for (int v : nums) {
            freq[v]++;
        }
        long[] prefix = new long[M + 2];
        for (int v = 1; v <= M; v++) {
            prefix[v] = prefix[v - 1] + freq[v];
        }
        long ans = 0;
        for (int d = 1; d <= M; d++) {
            if (freq[d] == 0) {
                continue;
            }
            for (int k = 1; (long) k * d <= M; k++) {
                int lo = k * d;
                int hi = Math.min((k + 1) * d - 1, M);
                long count = prefix[hi] - prefix[lo - 1];
                ans = (ans + (long) k % MOD * (count % MOD) % MOD * (freq[d] % MOD)) % MOD;
            }
        }
        return (int) ans;
    }
}
