// https://leetcode.com/problems/sum-of-decoded-numbers/

// Solution: Decode via Digits + Fast Modular Exponentiation — O(n log Y) time, O(1) space
public class Solution {
    private const long MOD = 1_000_000_007L;

    public int SumDecoded(long[] nums) {
        long total = 0;
        foreach (long num in nums) {
            string s = num.ToString();
            int width = s[s.Length - 1] - '0';
            string d = s.Substring(0, s.Length - 1);
            long x = long.Parse(d.Substring(0, width));
            long y = long.Parse(d.Substring(width));
            total = (total + Power(x % MOD, y)) % MOD;
        }
        return (int) total;
    }

    private long Power(long b, long exp) {
        long result = 1;
        while (exp > 0) {
            if ((exp & 1) == 1) {
                result = result * b % MOD;
            }
            b = b * b % MOD;
            exp >>= 1;
        }
        return result;
    }
}
