# https://leetcode.com/problems/subsequence-after-one-replacement/

class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        n, m = len(s), len(t)

        # pre[i]: shortest prefix length of t containing s[:i] as a subsequence (inf if impossible)
        pre = [float('inf')] * (n + 1)
        pre[0] = 0
        j = 0
        for i in range(n):
            while j < m and t[j] != s[i]:
                j += 1
            if j == m:
                break
            j += 1
            pre[i + 1] = j

        # suf[i]: largest start in t such that s[i:] is a subsequence of t[start:] (-1 if impossible)
        suf = [-1] * (n + 1)
        suf[n] = m
        p = m
        for i in range(n - 1, -1, -1):
            while p > 0 and t[p - 1] != s[i]:
                p -= 1
            if p == 0:
                break
            p -= 1
            suf[i] = p

        return any(pre[i] < suf[i + 1] for i in range(n))
