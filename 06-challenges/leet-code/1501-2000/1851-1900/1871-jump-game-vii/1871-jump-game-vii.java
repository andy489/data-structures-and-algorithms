// https://leetcode.com/problems/jump-game-vii/

// Solution: Prefix Sum BFS — O(n) time, O(n) space
class Solution {
    public boolean canReach(String s, int minJump, int maxJump) {
        int n = s.length();
        boolean[] reachable = new boolean[n];
        reachable[0] = true;
        int[] prefixSum = new int[n + 1];
        prefixSum[1] = 1;

        for (int j = 1; j < n; j++) {
            if (s.charAt(j) == '0') {
                int lo = j - maxJump;
                int hi = j - minJump;
                if (hi >= 0) {
                    int rangeSum = prefixSum[Math.min(hi, n - 1) + 1]
                                 - prefixSum[Math.max(lo, 0)];
                    if (rangeSum > 0) {
                        reachable[j] = true;
                    }
                }
            }
            prefixSum[j + 1] = prefixSum[j] + (reachable[j] ? 1 : 0);
        }

        return reachable[n - 1];
    }
}
