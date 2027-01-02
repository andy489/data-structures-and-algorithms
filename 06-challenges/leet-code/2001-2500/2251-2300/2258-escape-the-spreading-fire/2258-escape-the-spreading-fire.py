# https://leetcode.com/problems/escape-the-spreading-fire/

from collections import deque

INF = float('inf')


def bfs(grid: list[list[int]], sources: list[tuple[int, int]]) -> list[list[float]]:
    """BFS over non-wall cells from the given sources; INF for unreached cells."""
    m, n = len(grid), len(grid[0])
    time = [[INF] * n for _ in range(m)]
    queue = deque()
    for r, c in sources:
        time[r][c] = 0
        queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] != 2 and time[nr][nc] == INF:
                time[nr][nc] = time[r][c] + 1
                queue.append((nr, nc))
    return time


# Solution: Fire BFS + Binary Search on the Waiting Time — O(m * n * log(m * n)) time, O(m * n) space
class Solution:
    def maximumMinutes(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])
        fire_time = bfs(grid, [(r, c) for r in range(m) for c in range(n) if grid[r][c] == 1])

        def can_reach(wait: int) -> bool:
            """Can we reach the safehouse if we stay 'wait' minutes at the start first?"""
            if fire_time[0][0] <= wait:
                return False
            dist = [[-1] * n for _ in range(m)]
            dist[0][0] = 0
            queue = deque([(0, 0)])
            while queue:
                r, c = queue.popleft()
                if r == m - 1 and c == n - 1:
                    return True
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if not (0 <= nr < m and 0 <= nc < n) or grid[nr][nc] == 2 or dist[nr][nc] != -1:
                        continue
                    arrival = wait + dist[r][c] + 1
                    if nr == m - 1 and nc == n - 1:
                        safe = arrival <= fire_time[nr][nc]
                    else:
                        safe = arrival < fire_time[nr][nc]
                    if safe:
                        dist[nr][nc] = dist[r][c] + 1
                        queue.append((nr, nc))
            return False

        limit = m * n
        if can_reach(limit):
            return 10 ** 9
        if not can_reach(0):
            return -1
        lo, hi = 0, limit  # can_reach(lo) is true, can_reach(hi) is false
        while hi - lo > 1:
            mid = (lo + hi) // 2
            if can_reach(mid):
                lo = mid
            else:
                hi = mid
        return lo


# Solution 2: Two BFS + Slack Analysis at the Safehouse — O(m * n) time, O(m * n) space
class Solution2:
    def maximumMinutes(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])
        fire = bfs(grid, [(r, c) for r in range(m) for c in range(n) if grid[r][c] == 1])
        person = bfs(grid, [(0, 0)])

        if person[m - 1][n - 1] == INF:
            return -1
        if fire[m - 1][n - 1] == INF:
            return 10 ** 9
        d = fire[m - 1][n - 1] - person[m - 1][n - 1]
        if d < 0:
            return -1
        # the two neighbours of the safehouse that lie on a shortest path
        for r, c in ((m - 1, n - 2), (m - 2, n - 1)):
            if person[r][c] == person[m - 1][n - 1] - 1 and fire[r][c] - person[r][c] > d:
                return d
        return d - 1
