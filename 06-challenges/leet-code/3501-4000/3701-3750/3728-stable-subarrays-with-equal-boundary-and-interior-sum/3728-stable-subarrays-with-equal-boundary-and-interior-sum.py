# https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/

class Solution:
    def countStableSubarrays(self, capacity: list[int]) -> int:
        n = len(capacity)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + capacity[i]
        count_by_key = {}  # (capacity[l], prefix[l + 1]) -> number of such left ends
        ans = 0
        for r in range(2, n):
            l = r - 2
            key = (capacity[l], prefix[l + 1])
            count_by_key[key] = count_by_key.get(key, 0) + 1
            ans += count_by_key.get((capacity[r], prefix[r] - capacity[r]), 0)
        return ans
