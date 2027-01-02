# https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/

# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def averageOfSubtree(self, root: TreeNode) -> int:
        matches = 0

        # returns (sum of subtree, number of nodes in subtree)
        def dfs(node):
            nonlocal matches
            if not node:
                return 0, 0
            leftSum, leftCount = dfs(node.left)
            rightSum, rightCount = dfs(node.right)
            total = leftSum + rightSum + node.val
            count = leftCount + rightCount + 1
            if node.val == total // count:
                matches += 1
            return total, count

        dfs(root)
        return matches
