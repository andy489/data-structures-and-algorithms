# https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/

class Solution:
    def countRatioSubarrays(self, nums: list[int], a: int, b: int) -> int:
        n = len(nums)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + (b if nums[i] % 2 == 0 else -a)
        sortedVals = sorted(set(prefix))
        rankByVal = {v: r + 1 for r, v in enumerate(sortedVals)}
        m = len(sortedVals)
        tree = [0] * (m + 1)
        count = 0
        for j in range(n + 1):
            rank = rankByVal[prefix[j]]
            less = 0  # earlier prefixes strictly smaller than prefix[j]
            k = rank - 1
            while k > 0:
                less += tree[k]
                k -= k & -k
            count += j - less  # earlier prefixes >= prefix[j]
            k = rank
            while k <= m:
                tree[k] += 1
                k += k & -k
        return count
