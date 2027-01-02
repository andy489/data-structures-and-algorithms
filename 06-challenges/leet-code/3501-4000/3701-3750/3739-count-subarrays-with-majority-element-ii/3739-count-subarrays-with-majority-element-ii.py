# https://leetcode.com/problems/count-subarrays-with-majority-element-ii/

class Solution:
    def countMajoritySubarrays(self, nums: list[int], target: int) -> int:
        n = len(nums)
        count_by_sum = [0] * (2 * n + 1)  # how many prefix sums so far equal (value + n)
        cur = n
        count_by_sum[cur] = 1
        less = 0  # how many prefix sums so far are strictly smaller than cur
        ans = 0
        for x in nums:
            if x == target:
                less += count_by_sum[cur]
                cur += 1
            else:
                cur -= 1
                less -= count_by_sum[cur]
            ans += less
            count_by_sum[cur] += 1
        return ans
