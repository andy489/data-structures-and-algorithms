// https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/

// Solution: Greedy — Fill the Smallest Gaps First — O(n log n) time, O(n) space
public class Solution {
    public int MaximumBags(int[] capacity, int[] rocks, int additionalRocks) {
        int n = capacity.Length;
        int[] need = new int[n];
        for (int i = 0; i < n; i++) {
            need[i] = capacity[i] - rocks[i];
        }
        Array.Sort(need);
        int full = 0;
        for (int i = 0; i < n; i++) {
            if (need[i] > additionalRocks) {
                break;
            }
            additionalRocks -= need[i];
            full++;
        }
        return full;
    }
}
