# https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/

class Solution:
    def minSwaps(self, s: str) -> int:
        ones = s.count('1')
        zeros = len(s) - ones
        if abs(ones - zeros) > 1:
            return -1

        def count_mismatches(start: str) -> int:
            mismatches = 0
            expected = start
            for c in s:
                if c != expected:
                    mismatches += 1
                expected = '1' if expected == '0' else '0'
            return mismatches

        if ones > zeros:
            return count_mismatches('1') // 2
        if zeros > ones:
            return count_mismatches('0') // 2
        return min(count_mismatches('0'), count_mismatches('1')) // 2
