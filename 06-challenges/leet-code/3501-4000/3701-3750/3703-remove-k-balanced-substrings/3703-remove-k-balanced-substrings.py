# https://leetcode.com/problems/remove-k-balanced-substrings/

class Solution:
    def removeSubstring(self, s: str, k: int) -> str:
        runs = []  # each run is [char, count]
        for c in s:
            if runs and runs[-1][0] == c:
                runs[-1][1] += 1
            else:
                runs.append([c, 1])
            if c == ')' and runs[-1][1] == k and len(runs) >= 2 and runs[-2][0] == '(' and runs[-2][1] >= k:
                runs[-2][1] -= k
                runs.pop()  # pop the run of ')'
                if runs[-1][1] == 0:
                    runs.pop()  # the run of '(' is used up as well
        return ''.join(ch * cnt for ch, cnt in runs)
