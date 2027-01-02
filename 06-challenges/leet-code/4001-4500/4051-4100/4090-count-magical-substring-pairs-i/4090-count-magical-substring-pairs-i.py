# https://leetcode.com/problems/count-magical-substring-pairs-i/


class Solution:
    def countMagicalPairs(self, s: str) -> int:
        n = len(s)
        result = 0

        for j in range(n - 1):
            left_count_by_distinct = [0] * 27
            right_count_by_distinct = [0] * 27

            # every start i <= j: s1 = s[i..j]
            mask = 0
            distinct = 0
            for i in range(j, -1, -1):
                bit = 1 << (ord(s[i]) - 97)
                if not mask & bit:
                    mask |= bit
                    distinct += 1
                left_count_by_distinct[distinct] += 1

            # every end k > j: s2 = s[j + 1..k]
            mask = 0
            distinct = 0
            for k in range(j + 1, n):
                bit = 1 << (ord(s[k]) - 97)
                if not mask & bit:
                    mask |= bit
                    distinct += 1
                right_count_by_distinct[distinct] += 1

            for d in range(1, 27):
                result += left_count_by_distinct[d] * right_count_by_distinct[d]
        return result
