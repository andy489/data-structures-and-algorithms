// https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/

/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

// Solution: DFS Post-order (Subtree Sum and Size) — O(n) time, O(h) space
class Solution {
    private int matches;

    public int averageOfSubtree(TreeNode root) {
        matches = 0;
        dfs(root);
        return matches;
    }

    // returns {sum of subtree, number of nodes in subtree}
    private int[] dfs(TreeNode node) {
        if (node == null) {
            return new int[]{0, 0};
        }
        int[] left = dfs(node.left);
        int[] right = dfs(node.right);
        int sum = left[0] + right[0] + node.val;
        int count = left[1] + right[1] + 1;
        if (node.val == sum / count) {
            matches++;
        }
        return new int[]{sum, count};
    }
}
