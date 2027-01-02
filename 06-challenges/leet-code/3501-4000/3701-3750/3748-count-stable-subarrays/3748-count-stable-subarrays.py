# https://leetcode.com/problems/count-stable-subarrays/

class Solution:
    def countStableSubarrays(self, nums: list[int], queries: list[list[int]]) -> list[int]:
        n = len(nums)
        pre = [0] * (n + 1)  # pre[i + 1] = sum of cnt[0..i]
        cnt = 0  # stable subarrays ending at i
        for i in range(n):
            if i > 0 and nums[i - 1] <= nums[i]:
                cnt += 1
            else:
                cnt = 1
            pre[i + 1] = pre[i] + cnt
        run_end = [n - 1] * n  # last index of the non-decreasing run containing i
        for i in range(n - 2, -1, -1):
            run_end[i] = run_end[i + 1] if nums[i] <= nums[i + 1] else i
        ans = []
        for l, r in queries:
            e = run_end[l]
            if e >= r:
                m = r - l + 1
                ans.append(m * (m + 1) // 2)
            else:
                t = e - l + 1
                ans.append(t * (t + 1) // 2 + pre[r + 1] - pre[e + 1])
        return ans
