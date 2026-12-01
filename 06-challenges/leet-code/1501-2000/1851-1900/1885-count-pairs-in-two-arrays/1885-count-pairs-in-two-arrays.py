# https://leetcode.com/problems/count-pairs-in-two-arrays/

class Solution:
    def countPairs(self, nums1: list[int], nums2: list[int]) -> int:
        diff = sorted(a - b for a, b in zip(nums1, nums2))
        count = 0
        lo, hi = 0, len(diff) - 1
        while lo < hi:
            if diff[lo] + diff[hi] > 0:
                count += hi - lo
                hi -= 1
            else:
                lo += 1
        return count
