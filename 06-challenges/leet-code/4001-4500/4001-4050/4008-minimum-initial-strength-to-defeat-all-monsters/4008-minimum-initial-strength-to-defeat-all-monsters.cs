// https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/

// Solution: Difference Array + Backward Requirement — O(n + b) time, O(n) space
public class Solution {
    public long MinInitialStrength(int[] monsters, int[][] boosts) {
        int n = monsters.Length;
        long[] diff = new long[n + 1];
        foreach (int[] boost in boosts) {
            diff[boost[0]] += boost[2];
            diff[boost[1] + 1] -= boost[2];
        }
        long[] bonus = new long[n];
        long running = 0;
        for (int i = 0; i < n; i++) {
            running += diff[i];
            bonus[i] = running;
        }
        long required = 0; // minimum strength needed before the current monster to beat the whole suffix
        for (int i = n - 1; i >= 0; i--) {
            long need = Math.Max(0L, monsters[i] - bonus[i]);
            if (required > 0) {
                required = Math.Max(need, required + monsters[i]);
            } else {
                required = need;
            }
        }
        return required;
    }
}
