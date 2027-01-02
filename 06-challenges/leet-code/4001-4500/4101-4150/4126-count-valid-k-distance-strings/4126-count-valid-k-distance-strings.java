// https://leetcode.com/problems/count-valid-k-distance-strings/

// Solution: Independent Residue Chains + Fast Exponentiation — O(log n) time, O(1) space
class Solution {
    private static final long MOD = 1_000_000_007L;

    private long power(long base, long exp) {
        long result = 1;
        base %= MOD;
        while (exp > 0) {
            if ((exp & 1) == 1) {
                result = result * base % MOD;
            }
            base = base * base % MOD;
            exp >>= 1;
        }
        return result;
    }

    public int countValidStrings(int n, int k) {
        int q = n / k;
        int r = n % k;
        long longChain = 26 * power(25, q) % MOD;          // chain of length q + 1
        long shortChain = 26 * power(25, q - 1) % MOD;     // chain of length q
        long ans = power(longChain, r) * power(shortChain, k - r) % MOD;
        return (int) ans;
    }
}
