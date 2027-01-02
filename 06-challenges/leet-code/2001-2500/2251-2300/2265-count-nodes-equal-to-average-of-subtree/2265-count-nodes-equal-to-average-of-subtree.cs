// https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/

/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     public int val;
 *     public TreeNode left;
 *     public TreeNode right;
 *     public TreeNode(int val=0, TreeNode left=null, TreeNode right=null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

// Solution: DFS Post-order (Subtree Sum and Size) — O(n) time, O(h) space
public class Solution {
    private int matches;

    public int AverageOfSubtree(TreeNode root) {
        matches = 0;
        Dfs(root);
        return matches;
    }

    // returns (sum of subtree, number of nodes in subtree)
    private (int sum, int count) Dfs(TreeNode node) {
        if (node == null) {
            return (0, 0);
        }
        var left = Dfs(node.left);
        var right = Dfs(node.right);
        int sum = left.sum + right.sum + node.val;
        int count = left.count + right.count + 1;
        if (node.val == sum / count) {
            matches++;
        }
        return (sum, count);
    }
}
