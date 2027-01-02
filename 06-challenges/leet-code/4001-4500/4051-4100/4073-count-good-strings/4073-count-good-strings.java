// https://leetcode.com/problems/count-good-strings/

// Solution: Odd Runs Characterisation and Fibonacci Fast Doubling — O(log n) time, O(1) space
class Solution {
    public int countGoodStrings(long n) {
        long mod = 1_000_000_007L;

        // (a, b) = (F(k), F(k+1)), starting at k = 0
        long a = 0;
        long b = 1;
        for (int bit = 62; bit >= 0; bit--) {
            long twiceB = (2 * b - a + mod) % mod;
            long c = a * twiceB % mod;           // F(2k)
            long d = (a * a + b * b) % mod;      // F(2k + 1)
            if (((n >> bit) & 1) == 1) {
                a = d;
                b = (c + d) % mod;
            } else {
                a = c;
                b = d;
            }
        }

        return (int) (2 * a % mod);
    }
}
