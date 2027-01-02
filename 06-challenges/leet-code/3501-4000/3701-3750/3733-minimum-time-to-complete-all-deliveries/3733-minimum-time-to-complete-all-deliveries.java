// https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/

// Solution: Binary Search on Time + Counting Available Hours — O(log T) time, O(1) space
class Solution {
    public long minimumTime(int[] d, int[] r) {
        long lcm = (long) r[0] / gcd(r[0], r[1]) * r[1];
        long lo = 1;
        long hi = 100_000_000_000L;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            boolean ok = d[0] <= mid - mid / r[0]
                    && d[1] <= mid - mid / r[1]
                    && (long) d[0] + d[1] <= mid - mid / lcm;
            if (ok) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }

    private long gcd(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
