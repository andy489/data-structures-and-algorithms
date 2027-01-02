// https://leetcode.com/problems/maximum-total-importance-of-roads/

// Solution: Greedy by Degree — O(n log n + m) time, O(n) space
class Solution {
    public long maximumImportance(int n, int[][] roads) {
        int[] degree = new int[n];
        for (int[] road : roads) {
            degree[road[0]]++;
            degree[road[1]]++;
        }
        Arrays.sort(degree);
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += (long) degree[i] * (i + 1);
        }
        return total;
    }
}
