// https://leetcode.com/problems/elevator-requests-i/

// Solution: Simulation (Sum of Absolute Differences) — O(m) time, O(1) space
class Solution {
    public int elevatorRequests(int n, int[] requests) {
        int total = 0;
        int floor = 0;
        for (int request : requests) {
            total += Math.abs(request - floor);
            floor = request;
        }
        return total;
    }
}
