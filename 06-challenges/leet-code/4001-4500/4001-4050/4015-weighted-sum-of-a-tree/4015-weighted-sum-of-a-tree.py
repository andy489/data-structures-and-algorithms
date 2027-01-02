# https://leetcode.com/problems/weighted-sum-of-a-tree/

class Solution:
    def weightedSum(self, parent: list[int], nums: list[int]) -> int:
        n = len(parent)
        children = [[] for _ in range(n)]
        for i in range(1, n):
            children[parent[i]].append(i)
        levelSums = []  # levelSums[d - 1] = sum of nums at depth d
        level = [0]
        while level:
            levelSums.append(sum(nums[node] for node in level))
            nextLevel = []
            for node in level:
                nextLevel.extend(children[node])
            level = nextLevel
        height = len(levelSums)
        total = 0
        for d in range(1, height + 1):
            total += levelSums[d - 1] * (height - d + 1)
        return total
