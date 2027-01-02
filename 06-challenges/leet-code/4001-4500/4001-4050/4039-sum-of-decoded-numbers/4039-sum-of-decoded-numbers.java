// https://leetcode.com/problems/sum-of-decoded-numbers/

// Solution: Decode via Digits + Fast Modular Exponentiation — O(n log Y) time, O(1) space
class Solution {
    private static final long MOD = 1_000_000_007L;

    public int sumDecoded(long[] nums) {
        long total = 0;
        for (long num : nums) {
            String s = Long.toString(num);
            int width = s.charAt(s.length() - 1) - '0';
            String d = s.substring(0, s.length() - 1);
            long x = Long.parseLong(d.substring(0, width));
            long y = Long.parseLong(d.substring(width));
            total = (total + power(x % MOD, y)) % MOD;
        }
        return (int) total;
    }

    private long power(long base, long exp) {
        long result = 1;
        while (exp > 0) {
            if ((exp & 1) == 1) {
                result = result * base % MOD;
            }
            base = base * base % MOD;
            exp >>= 1;
        }
        return result;
    }
}
