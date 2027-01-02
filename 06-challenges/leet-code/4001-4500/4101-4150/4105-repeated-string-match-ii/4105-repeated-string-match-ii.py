# https://leetcode.com/problems/repeated-string-match-ii/

class Solution:
    def repeatedStringMatch(self, a: str, b: str, x: int, y: int) -> bool:
        la, lb = len(a), len(b)
        total = la * x  # length of a * x
        length = lb * y  # length of b * y
        if length > total:
            return False
        # Two sequences with periods la and lb that agree on la + lb characters agree forever,
        # so comparing at most la + lb characters is enough.
        k = min(length, la + lb)
        for offset in range(la):
            if offset + length > total:
                continue
            ok = True
            for i in range(k):
                if a[(offset + i) % la] != b[i % lb]:
                    ok = False
                    break
            if ok:
                return True
        return False
