# https://leetcode.com/problems/count-magical-substring-pairs-ii/


class Solution:
    def countMagicalPairs(self, s: str) -> int:
        n = len(s)
        codes = [ord(ch) - 97 for ch in s]
        pos = [0] * 26

        # right_count_by_distinct[p][d - 1] = number of ends k >= p with distinct(s[p..k]) == d
        right_count_by_distinct = [None] * n
        order = []  # letters of the suffix s[p..], sorted by first occurrence ascending
        for p in range(n - 1, 0, -1):
            c = codes[p]
            if c in order:
                order.remove(c)
            order.insert(0, c)
            pos[c] = p
            size = len(order)
            row = [0] * size
            for d in range(size):
                nxt = pos[order[d + 1]] if d + 1 < size else n
                row[d] = nxt - pos[order[d]]
            right_count_by_distinct[p] = row

        result = 0
        order = []  # letters of the prefix s[0..j], sorted by last occurrence descending
        for j in range(n - 1):
            c = codes[j]
            if c in order:
                order.remove(c)
            order.insert(0, c)
            pos[c] = j
            size = len(order)
            row = right_count_by_distinct[j + 1]
            # a longer distinct count than the suffix offers contributes nothing
            for d in range(min(size, len(row))):
                nxt = pos[order[d + 1]] if d + 1 < size else -1
                result += (pos[order[d]] - nxt) * row[d]
        return result
