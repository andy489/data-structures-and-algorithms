// https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/

// Solution: Greedy — Fill the Smallest Gaps First — O(n log n) time, O(n) space
class Solution {
    public int maximumBags(int[] capacity, int[] rocks, int additionalRocks) {
        int n = capacity.length;
        int[] need = new int[n];
        for (int i = 0; i < n; i++) {
            need[i] = capacity[i] - rocks[i];
        }
        Arrays.sort(need);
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
