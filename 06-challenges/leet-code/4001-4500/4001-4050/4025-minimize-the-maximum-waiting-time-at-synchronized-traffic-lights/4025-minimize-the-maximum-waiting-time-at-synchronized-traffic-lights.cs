// https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/

// Solution: Assign Everyone to the Longest Green — O(n + m) time, O(1) space
public class Solution {
    public int MinPenalty(int period, int[] lights, int[] arrivalTime) {
        int best = 0;
        foreach (int light in lights) {
            best = Math.Max(best, light);
        }
        int penalty = 0;
        foreach (int arrival in arrivalTime) {
            int r = arrival % period;
            if (r >= best) {
                penalty = Math.Max(penalty, period - r);
            }
        }
        return penalty;
    }
}
