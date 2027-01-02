// https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/

// Solution: Assign Everyone to the Longest Green — O(n + m) time, O(1) space
class Solution {
    public int minPenalty(int period, int[] lights, int[] arrivalTime) {
        int best = 0;
        for (int light : lights) {
            best = Math.max(best, light);
        }
        int penalty = 0;
        for (int arrival : arrivalTime) {
            int r = arrival % period;
            if (r >= best) {
                penalty = Math.max(penalty, period - r);
            }
        }
        return penalty;
    }
}
