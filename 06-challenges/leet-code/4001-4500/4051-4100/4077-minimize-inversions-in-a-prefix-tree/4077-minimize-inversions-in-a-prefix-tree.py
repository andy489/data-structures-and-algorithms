# https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/


class Solution:
    def minInversions(self, words: list[str], target: list[int]) -> int:
        n = len(words)
        pos = [0] * n
        for p, idx in enumerate(target):
            pos[idx] = p

        nxt = [0] * 10
        mark = [-1]
        child_count = [0]
        for i, word in enumerate(words):
            node = 0
            for ch in word:
                c = ord(ch) - 97
                if nxt[node * 10 + c] == 0:
                    nxt[node * 10 + c] = len(mark)
                    mark.append(-1)
                    child_count.append(0)
                    nxt.extend([0] * 10)
                    child_count[node] += 1
                node = nxt[node * 10 + c]
            mark[node] = pos[i]

        nodes = len(mark)
        branch_id = [-1] * nodes
        branches = 0
        for node in range(nodes):
            if child_count[node] >= 2:
                branch_id[node] = branches
                branches += 1

        seen = [0] * (branches * 10)
        cross = [0] * (branches * 100)
        result = 0

        for p in range(n):
            node = 0
            for ch in words[target[p]]:
                c = ord(ch) - 97
                if mark[node] > p:
                    result += 1
                b = branch_id[node]
                if b >= 0:
                    for y in range(10):
                        if y != c:
                            cross[b * 100 + c * 10 + y] += seen[b * 10 + y]
                    seen[b * 10 + c] += 1
                node = nxt[node * 10 + c]

        low = [0] * 1024
        for mask in range(1, 1024):
            low[mask] = (mask & -mask).bit_length() - 1

        for node in range(nodes):
            b = branch_id[node]
            if b < 0:
                continue

            ids = [c for c in range(10) if nxt[node * 10 + c] != 0]
            k = len(ids)
            size = 1 << k

            # cost_before[c][mask] = sum of cross[m][c] over m in mask (all of mask placed before c)
            cost_before = []
            for c in range(k):
                col = [0] * size
                weight = [cross[b * 100 + ids[m] * 10 + ids[c]] for m in range(k)]
                for mask in range(1, size):
                    col[mask] = col[mask & (mask - 1)] + weight[low[mask]]
                cost_before.append(col)

            dp = [float("inf")] * size
            dp[0] = 0
            for mask in range(size - 1):
                cur = dp[mask]
                for c in range(k):
                    if not (mask >> c) & 1:
                        nm = mask | (1 << c)
                        cand = cur + cost_before[c][mask]
                        if cand < dp[nm]:
                            dp[nm] = cand
            result += dp[size - 1]

        return result
