# https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/


class Solution:
    def minSwaps(self, s: str) -> int:
        n = len(s)
        ones = s.count('1')
        zeros = n - ones

        def count_mismatches(start: str) -> int:
            mismatches = 0
            expected = start
            for c in s:
                if c != expected:
                    mismatches += 1
                expected = '1' if expected == '0' else '0'
            return mismatches

        if n % 2 == 0:
            if ones != zeros:
                return -1
            return min(count_mismatches('0'), count_mismatches('1')) // 2

        if abs(ones - zeros) != 1:
            return -1

        start_char = '1' if ones > zeros else '0'
        return count_mismatches(start_char) // 2
