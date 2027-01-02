// https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/

// Solution: Group Knapsack (divide first, then multiply) — O(n · sum · log²(sum)) time, O(sum) space
public class Solution {
    public int MinOperations(int[] nums, int sum) {
        const int INF = 1_000_000_000;
        int[] best = new int[sum + 1]; // best[s] = min operations so that the chosen elements add up to s
        Array.Fill(best, INF);
        best[0] = 0;
        foreach (int x in nums) {
            int[] nextBest = (int[])best.Clone(); // the element may also be left out of the subset
            int half = x;
            int divisions = 0;
            while (half > 0) { // the element becomes (x >> divisions) << multiplications
                int value = half;
                int cost = divisions;
                while (value <= sum) {
                    Relax(best, nextBest, value, cost, sum);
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

    private void Relax(int[] best, int[] nextBest, int value, int cost, int sum) {
        for (int s = value; s <= sum; s++) {
            if (best[s - value] + cost < nextBest[s]) {
                nextBest[s] = best[s - value] + cost;
            }
        }
    }
}
