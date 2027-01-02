// https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/

// Solution: Group Knapsack (divide first, then multiply) — O(n · sum · log²(sum)) time, O(sum) space
class Solution {
    public int minOperations(int[] nums, int sum) {
        final int INF = 1_000_000_000;
        int[] best = new int[sum + 1]; // best[s] = min operations so that the chosen elements add up to s
        Arrays.fill(best, INF);
        best[0] = 0;
        for (int x : nums) {
            int[] nextBest = best.clone(); // the element may also be left out of the subset
            int half = x;
            int divisions = 0;
            while (half > 0) { // the element becomes (x >> divisions) << multiplications
                int value = half;
                int cost = divisions;
                while (value <= sum) {
                    relax(best, nextBest, value, cost, sum);
                    value *= 2;
                    cost++;
                }
                half /= 2;
                divisions++;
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
