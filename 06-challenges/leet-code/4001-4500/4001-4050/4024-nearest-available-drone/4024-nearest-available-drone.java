// https://leetcode.com/problems/nearest-available-drone/

// Solution: Linear Scan — O(n) time, O(1) space
class Solution {
    public int nearestDrone(int[][] drones, int[] target) {
        int best = -1;
        int bestDist = Integer.MAX_VALUE;
        for (int i = 0; i < drones.length; i++) {
            int dist = Math.abs(drones[i][0] - target[0]) + Math.abs(drones[i][1] - target[1]);
            if (dist <= drones[i][2] && dist < bestDist) {
                best = i;
                bestDist = dist;
            }
        }
        return best;
    }
}
