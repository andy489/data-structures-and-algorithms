// https://leetcode.com/problems/elevator-requests-i/

// Solution: Simulation (Sum of Absolute Differences) — O(m) time, O(1) space
public class Solution {
    public int ElevatorRequests(int n, int[] requests) {
        int total = 0;
        int floor = 0;
        foreach (int request in requests) {
            total += Math.Abs(request - floor);
            floor = request;
        }
        return total;
    }
}
