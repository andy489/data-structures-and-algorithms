# https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/

class Solution:
    def lexGreaterPermutation(self, s: str, target: str) -> str:
        n = len(s)
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        best = -1
        for i in range(n):
            t = ord(target[i]) - 97
            for c in range(t + 1, 26):
                if cnt[c] > 0:
                    best = i
                    break
            if cnt[t] == 0:
                break
            cnt[t] -= 1
        if best == -1:
            return ""
        # rebuild the counts left after matching target[0..best-1]
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        res = []
        for i in range(best):
            t = ord(target[i]) - 97
            cnt[t] -= 1
            res.append(target[i])
        t = ord(target[best]) - 97
        for c in range(t + 1, 26):
            if cnt[c] > 0:
                cnt[c] -= 1
                res.append(chr(97 + c))
                break
        for c in range(26):
            res.append(chr(97 + c) * cnt[c])
        return "".join(res)
