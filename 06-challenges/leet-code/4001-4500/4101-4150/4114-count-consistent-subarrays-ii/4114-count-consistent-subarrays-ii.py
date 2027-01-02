# https://leetcode.com/problems/count-consistent-subarrays-ii/

class Solution:
    def countConsistent(self, nums: list[int]) -> int:
        n = len(nums)
        bits = 20  # nums[i] <= 10^6 < 2^20
        left = [0] * n
        last_unset = [-1] * bits
        last_index_by_val = {}
        for i in range(n):
            v = nums[i]
            l = last_index_by_val.get(v, -1)
            for b in range(bits):
                if (v >> b) & 1:
                    if last_unset[b] > l:
                        l = last_unset[b]
                else:
                    last_unset[b] = i
            left[i] = l
            last_index_by_val[v] = i
        ans = 0
        next_unset = [n] * bits
        for i in range(n - 1, -1, -1):
            v = nums[i]
            r = n
            for b in range(bits):
                if (v >> b) & 1:
                    if next_unset[b] < r:
                        r = next_unset[b]
                else:
                    next_unset[b] = i
            ans += (i - left[i]) * (r - i)
        return ans
