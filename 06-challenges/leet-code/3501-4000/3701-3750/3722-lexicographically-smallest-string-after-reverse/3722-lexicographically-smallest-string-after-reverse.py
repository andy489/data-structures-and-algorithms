# https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/

class Solution:
    def lexSmallest(self, s: str) -> str:
        n = len(s)
        best = s
        for k in range(1, n + 1):
            prefix_rev = s[:k][::-1] + s[k:]
            if prefix_rev < best:
                best = prefix_rev
            suffix_rev = s[:n - k] + s[n - k:][::-1]
            if suffix_rev < best:
                best = suffix_rev
        return best
