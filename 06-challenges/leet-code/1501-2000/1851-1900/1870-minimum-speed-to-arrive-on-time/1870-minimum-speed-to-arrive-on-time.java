// https://leetcode.com/problems/minimum-speed-to-arrive-on-time/

// Solution: Binary Search on Speed — O(n log(max)) time, O(1) space
class Solution {
    public int minSpeedOnTime(int[] dist, double hour) {
        int n = dist.length;
        // Need at least n-1 whole hours for the first n-1 legs,
        // so if hour <= n-1 it's impossible (unless n==1).
        if (n > 1 && hour <= n - 1) {
            return -1;
        }
        int lo = 1, hi = 10_000_000, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (canArrive(dist, hour, mid)) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }

    private boolean canArrive(int[] dist, double hour, int speed) {
        double elapsed = 0;
        int n = dist.length;
        for (int i = 0; i < n - 1; i++) {
            elapsed += Math.ceil((double) dist[i] / speed);
        }
        // Last leg: exact fractional time
        elapsed += (double) dist[n - 1] / speed;
        return elapsed <= hour;
    }
}
