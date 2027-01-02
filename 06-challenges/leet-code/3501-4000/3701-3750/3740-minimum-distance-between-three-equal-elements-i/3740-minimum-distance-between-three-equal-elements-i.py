# https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/

class Solution:
    def minimumDistance(self, nums: list[int]) -> int:
        n = len(nums)
        best = float("inf")
        for i in range(n):
            for j in range(i + 1, n):
                if nums[j] != nums[i]:
                    continue
                for k in range(j + 1, n):
                    if nums[k] == nums[i]:
                        # for i < j < k the distance is 2 * (k - i)
                        best = min(best, 2 * (k - i))
        return -1 if best == float("inf") else best


class Solution2:
    def minimumDistance(self, nums: list[int]) -> int:
        positionsByValue = {}
        best = float("inf")
        for i, x in enumerate(nums):
            positions = positionsByValue.setdefault(x, [])
            positions.append(i)
            if len(positions) >= 3:
                # best triple ending at i uses the two previous occurrences
                best = min(best, 2 * (i - positions[-3]))
        return -1 if best == float("inf") else best
