# https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/

class Solution:
    def countPairs(self, nums: list[int], d: int) -> int:
        def digit_sum(x: int) -> int:
            total = 0
            while x > 0:
                total += x % 10
                x //= 10
            return total

        count_by_sum = [0] * 82  # digit sum of a value <= 10^9 is at most 81
        ans = 0
        for j in range(len(nums)):
            if j >= d:
                count_by_sum[digit_sum(nums[j - d])] += 1
            ans += count_by_sum[digit_sum(nums[j])]
        return ans
