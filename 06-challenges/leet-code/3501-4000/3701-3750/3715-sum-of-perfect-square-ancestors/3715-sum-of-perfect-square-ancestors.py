# https://leetcode.com/problems/sum-of-perfect-square-ancestors/

class Solution:
    def sumOfAncestors(self, n: int, edges: list[list[int]], nums: list[int]) -> int:
        maxVal = max(nums)
        # squareFree[x] = x with all square factors divided out
        squareFree = list(range(maxVal + 1))
        j = 2
        while j * j <= maxVal:
            sq = j * j
            for m in range(sq, maxVal + 1, sq):
                while squareFree[m] % sq == 0:
                    squareFree[m] //= sq
            j += 1

        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        cnt = [0] * (maxVal + 1)  # ancestors-or-self on the current path, by square-free part
        parent = [-1] * n
        ptr = [0] * n
        ans = 0
        stack = [0]
        cnt[squareFree[nums[0]]] += 1
        while stack:
            u = stack[-1]
            if ptr[u] == len(adj[u]):
                cnt[squareFree[nums[u]]] -= 1
                stack.pop()
            else:
                v = adj[u][ptr[u]]
                ptr[u] += 1
                if v != parent[u]:
                    parent[v] = u
                    s = squareFree[nums[v]]
                    ans += cnt[s]
                    cnt[s] += 1
                    stack.append(v)
        return ans
