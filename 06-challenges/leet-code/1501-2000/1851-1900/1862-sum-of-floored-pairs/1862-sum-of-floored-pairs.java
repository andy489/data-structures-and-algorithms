// https://leetcode.com/problems/sum-of-floored-pairs/

// Solution: Frequency Count + Prefix Sums + Harmonic Enumeration — O(max·log(max)) time, O(max) space
class Solution {
    public int sumOfFlooredPairs(int[] nums) {
        final int MOD = 1_000_000_007;
        int max = 0;
        for (int x : nums) {
            if (x > max) {
                max = x;
            }
        }

        long[] freq = new long[max + 1];
        for (int x : nums) {
            freq[x]++;
        }

        long[] prefix = new long[max + 2];
        for (int i = 1; i <= max; i++) {
            prefix[i] = prefix[i - 1] + freq[i];
        }

        long ans = 0;
        for (int v = 1; v <= max; v++) {
            if (freq[v] == 0) {
                continue;
            }
            for (int k = 1; (long) k * v <= max; k++) {
                int lo = k * v;
                int hi = (int) Math.min((long) (k + 1) * v - 1, max);
                long countInRange = prefix[hi] - prefix[lo - 1];
                ans = (ans + freq[v] % MOD * (k % MOD) % MOD * (countInRange % MOD)) % MOD;
            }
        }

        return (int) ans;
    }
}
