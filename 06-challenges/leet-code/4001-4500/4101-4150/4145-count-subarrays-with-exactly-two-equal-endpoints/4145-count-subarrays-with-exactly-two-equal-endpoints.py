# https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/

class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        seen_values = set()
        ans = 0
        for x in nums:
            if x in seen_values:
                ans += 1  # x pairs with its previous occurrence
            else:
                seen_values.add(x)
        return ans
