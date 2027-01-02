// https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/

// Solution: Group Knapsack (one shift per element) — O(n · sum · log(sum)) time, O(sum) space
class Solution {
    public int minOperations(int[] nums, int sum) {
        final int INF = 1_000_000_000;
        int[] best = new int[sum + 1]; // best[s] = min operations so that the chosen elements add up to s
        Arrays.fill(best, INF);
        best[0] = 0;
        for (int x : nums) {
            int[] nextBest = best.clone(); // the element may also be left out of the subset
            int value = x;
            int cost = 0;
            while (value <= sum) { // multiply: x, 2x, 4x, ...
                relax(best, nextBest, value, cost, sum);
                value *= 2;
                cost++;
            }
            value = x / 2;
            cost = 1;
            while (value > 0) { // divide: x/2, x/4, ...
                if (value <= sum) {
                    relax(best, nextBest, value, cost, sum);
                }
                value /= 2;
                cost++;
            }
            best = nextBest;
        }
        return best[sum] >= INF ? -1 : best[sum];
    }

    private void relax(int[] best, int[] nextBest, int value, int cost, int sum) {
        for (int s = value; s <= sum; s++) {
            if (best[s - value] + cost < nextBest[s]) {
                nextBest[s] = best[s - value] + cost;
            }
        }
    }
}
