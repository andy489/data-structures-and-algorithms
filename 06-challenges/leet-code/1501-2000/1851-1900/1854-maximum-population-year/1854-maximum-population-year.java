// https://leetcode.com/problems/maximum-population-year/

// Solution: Difference Array — O(n) time, O(1) space
class Solution {
    public int maximumPopulation(int[][] logs) {
        int[] diff = new int[101]; // years 1950..2050 → indices 0..100
        for (int[] log : logs) {
            diff[log[0] - 1950]++;
            diff[log[1] - 1950]--;
        }
        int maxPop = 0, bestYear = 1950;
        int pop = 0;
        for (int i = 0; i < 101; i++) {
            pop += diff[i];
            if (pop > maxPop) {
                maxPop = pop;
                bestYear = 1950 + i;
            }
        }
        return bestYear;
    }
}
