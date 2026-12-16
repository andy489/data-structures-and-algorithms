# https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/

class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        left = [1] * n
        right = [1] * n

        for i in range(1, n):
            if nums[i - 1] <= nums[i]:
                left[i] = left[i - 1] + 1

        for i in range(n - 2, -1, -1):
            if nums[i] <= nums[i + 1]:
                right[i] = right[i + 1] + 1

        ans = 1

        for i in range(n):
            l = left[i - 1] if i > 0 else 0
            r = right[i + 1] if i < n - 1 else 0

            if l > 0 and r > 0 and nums[i - 1] > nums[i + 1]:
                ans = max(ans, max(l, r) + 1)
            else:
                ans = max(ans, l + r + 1)

        return ans


class Solution2:
    def longestSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        ans = 1
        prev_len = 0
        i = 0

        while i < n:
            j = i
            while j + 1 < n and nums[j] <= nums[j + 1]:
                j += 1
            cur_len = j - i + 1
            ans = max(ans, cur_len)

            if prev_len > 0:
                e = i - 1
                ans = max(ans, max(prev_len, cur_len) + 1)

                can_join = (prev_len == 1 or nums[e - 1] <= nums[i]
                            or cur_len == 1 or nums[e] <= nums[i + 1])
                if can_join:
                    ans = max(ans, prev_len + cur_len)

            prev_len = cur_len
            i = j + 1

        return ans
