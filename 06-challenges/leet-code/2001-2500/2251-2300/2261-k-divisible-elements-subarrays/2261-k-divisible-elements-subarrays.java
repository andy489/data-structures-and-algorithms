// https://leetcode.com/problems/k-divisible-elements-subarrays/

// Solution: Trie of All Valid Subarrays — O(n^2) time, O(n^2) space
class Solution {
    public int countDistinct(int[] nums, int k, int p) {
        int n = nums.length;
        int[][] child = new int[n * (n + 1) / 2 + 1][201]; // child[node][value] = next node, 0 = absent
        int nodes = 1; // node 0 is the root
        for (int i = 0; i < n; i++) {
            int cur = 0;
            int divisible = 0;
            for (int j = i; j < n; j++) {
                if (nums[j] % p == 0) {
                    divisible++;
                }
                if (divisible > k) {
                    break;
                }
                if (child[cur][nums[j]] == 0) {
                    child[cur][nums[j]] = nodes++;
                }
                cur = child[cur][nums[j]];
            }
        }
        return nodes - 1;
    }
}
