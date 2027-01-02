# https://leetcode.com/problems/count-valid-substrings-ii/

class Solution:
    def countValidSubstrings(self, s: str) -> int:
        n = len(s)
        # next_a[i] / next_b[i] / next_c[i] = first index >= i holding 'a' / 'b' / 'c', or n if none
        next_a = [n] * (n + 2)
        next_b = [n] * (n + 2)
        next_c = [n] * (n + 2)
        for i in range(n - 1, -1, -1):
            next_a[i] = next_a[i + 1]
            next_b[i] = next_b[i + 1]
            next_c[i] = next_c[i + 1]
            if s[i] == 'a':
                next_a[i] = i
            elif s[i] == 'b':
                next_b[i] = i
            else:
                next_c[i] = i
        ans = 0
        for l in range(n):
            a = next_a[l]
            b = next_b[a + 1]
            c = next_c[b + 1]
            # s[l..r] is valid exactly for r < c (c == n when "abc" never appears as a subsequence)
            ans += c - l
        return ans
