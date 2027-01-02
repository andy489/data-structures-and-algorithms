// https://leetcode.com/problems/count-valid-k-distance-strings/

// Solution: Independent Residue Chains + Fast Exponentiation — O(log n) time, O(1) space
public class Solution {
    private const long MOD = 1_000_000_007L;

    private long Power(long b, long exp) {
        long result = 1;
        b %= MOD;
        while (exp > 0) {
            if ((exp & 1) == 1) {
                result = result * b % MOD;
            }
            b = b * b % MOD;
            exp >>= 1;
        }
        return result;
    }

    public int CountValidStrings(int n, int k) {
        int q = n / k;
        int r = n % k;
        long longChain = 26 * Power(25, q) % MOD;          // chain of length q + 1
        long shortChain = 26 * Power(25, q - 1) % MOD;     // chain of length q
        long ans = Power(longChain, r) * Power(shortChain, k - r) % MOD;
        return (int) ans;
    }
}
