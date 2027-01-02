// https://leetcode.com/problems/weighted-sum-of-a-tree/

// Solution: Iterative BFS by Levels — O(n) time, O(n) space
public class Solution {
    public long WeightedSum(int[] parent, int[] nums) {
        int n = parent.Length;
        int[] head = new int[n];
        int[] next = new int[n];
        Array.Fill(head, -1);
        for (int i = 1; i < n; i++) {
            next[i] = head[parent[i]];
            head[parent[i]] = i;
        }
        long[] levelSum = new long[n + 1]; // levelSum[d] = sum of nums at depth d
        int[] queue = new int[n];
        int front = 0;
        int back = 0;
        queue[back++] = 0;
        int height = 0;
        while (front < back) {
            height++;
            int levelEnd = back;
            while (front < levelEnd) {
                int node = queue[front++];
                levelSum[height] += nums[node];
                for (int child = head[node]; child != -1; child = next[child]) {
                    queue[back++] = child;
                }
            }
        }
        long total = 0;
        for (int d = 1; d <= height; d++) {
            total += levelSum[d] * (height - d + 1);
        }
        return total;
    }
}
