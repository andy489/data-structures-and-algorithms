// https://leetcode.com/problems/maximum-total-importance-of-roads/

// Solution: Greedy by Degree — O(n log n + m) time, O(n) space
public class Solution {
    public long MaximumImportance(int n, int[][] roads) {
        int[] degree = new int[n];
        foreach (int[] road in roads) {
            degree[road[0]]++;
            degree[road[1]]++;
        }
        Array.Sort(degree);
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += (long) degree[i] * (i + 1);
        }
        return total;
    }
}
