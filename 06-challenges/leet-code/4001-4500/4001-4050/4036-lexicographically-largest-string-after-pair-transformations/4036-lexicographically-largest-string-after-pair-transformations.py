# https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/

class Solution:
    def largestString(self, nums: list[int]) -> list[str]:
        ans = []
        for x in nums:
            # letter 'a' + b is worth 2^b copies of 'a'; 'z' (b = 25) cannot be merged further, so it may repeat
            parts = ['z' * (x >> 25)]
            for b in range(24, -1, -1):
                if (x >> b) & 1:
                    parts.append(chr(ord('a') + b))
            ans.append(''.join(parts))
        return ans
