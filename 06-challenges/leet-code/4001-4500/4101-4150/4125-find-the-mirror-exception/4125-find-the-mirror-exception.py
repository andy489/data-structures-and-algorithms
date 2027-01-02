# https://leetcode.com/problems/find-the-mirror-exception/

class Solution:
    def findMirrorException(self, nums: list[int]) -> int:
        present = set(nums)
        for x in nums:
            rev = 0
            t = x
            while t > 0:
                rev = rev * 10 + t % 10
                t //= 10
            if rev not in present:
                return x
        return -1
