// https://leetcode.com/problems/ugly-number-iii/

// Solution: Inclusion-Exclusion + Binary Search — O(log(n * min(a,b,c))) time, O(1) space
class Solution {
    public int nthUglyNumber(int n, int a, int b, int c) {
        long la = a, lb = b, lc = c;
        long ab = lcm(la, lb), ac = lcm(la, lc), bc = lcm(lb, lc);
        long abc = lcm(ab, lc);
        long lo = 1, hi = (long) n * Math.min(a, Math.min(b, c));
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            long cnt = mid / la + mid / lb + mid / lc - mid / ab - mid / ac - mid / bc + mid / abc;
            if (cnt >= n) hi = mid;
            else lo = mid + 1;
        }
        return (int) lo;
    }
    private long gcd(long x, long y) { return y == 0 ? x : gcd(y, x % y); }
    private long lcm(long x, long y) { return x / gcd(x, y) * y; }
}
