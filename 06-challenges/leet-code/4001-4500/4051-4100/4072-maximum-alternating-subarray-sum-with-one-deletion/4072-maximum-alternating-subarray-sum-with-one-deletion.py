# https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/

class Solution:
    def maxAlternatingSum(self, nums: list[int]) -> int:
        neg = -(10 ** 18)

        # states at i-1 (noDel / del, sign + / -) and noDel at i-2
        no_del_plus = no_del_minus = neg
        del_plus = del_minus = neg
        prev_no_del_plus = prev_no_del_minus = neg

        best = neg
        for x in nums:
            new_no_del_plus = max(x, no_del_minus + x)
            new_no_del_minus = no_del_plus - x
            new_del_plus = max(del_minus, prev_no_del_minus) + x
            new_del_minus = max(del_plus, prev_no_del_plus) - x

            prev_no_del_plus, prev_no_del_minus = no_del_plus, no_del_minus
            no_del_plus, no_del_minus = new_no_del_plus, new_no_del_minus
            del_plus, del_minus = new_del_plus, new_del_minus

            best = max(best, no_del_plus, no_del_minus, del_plus, del_minus)

        return best
