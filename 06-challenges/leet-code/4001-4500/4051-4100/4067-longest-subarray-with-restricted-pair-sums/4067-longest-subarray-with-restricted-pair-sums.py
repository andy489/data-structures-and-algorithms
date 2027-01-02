# https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/

class Solution:
    def maxSubarray(self, nums: list[int]) -> int:
        maxVal = max(nums)
        countByValue = [0] * (maxVal + 1)

        # does the window contain a bad triple that uses the value v of the newest element?
        def hasViolation(v: int) -> bool:
            # v = a + b with a, b at two other indices
            for a in range(1, v // 2 + 1):
                b = v - a
                if a == b:
                    if countByValue[a] >= 2:
                        return True
                elif countByValue[a] > 0 and countByValue[b] > 0:
                    return True

            # v + b = c with b and c at two other indices
            for b in range(1, maxVal - v + 1):
                available = countByValue[b] - (1 if b == v else 0)
                if available > 0 and countByValue[v + b] > 0:
                    return True

            return False

        best = 0
        left = 0
        for right, v in enumerate(nums):
            countByValue[v] += 1
            while hasViolation(v):
                countByValue[nums[left]] -= 1
                left += 1
            best = max(best, right - left + 1)

        return best
