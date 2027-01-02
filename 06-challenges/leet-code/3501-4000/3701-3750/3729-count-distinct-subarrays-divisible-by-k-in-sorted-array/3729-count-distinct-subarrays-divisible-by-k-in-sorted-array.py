# https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/

from math import gcd


class Solution:
    def numGoodSubarrays(self, nums: list[int], k: int) -> int:
        n = len(nums)
        # all good subarrays counted by position
        count_by_remainder = {0: 1}
        remainder = 0
        total = 0
        for x in nums:
            remainder = (remainder + x) % k
            seen = count_by_remainder.get(remainder, 0)
            total += seen
            count_by_remainder[remainder] = seen + 1
        # inside each run of equal values, replace positional count by distinct count
        i = 0
        while i < n:
            j = i
            while j < n and nums[j] == nums[i]:
                j += 1
            m = j - i
            step = k // gcd(k, nums[i])
            cnt = m // step
            by_position = cnt * (m + 1) - step * cnt * (cnt + 1) // 2
            total += cnt - by_position
            i = j
        return total
