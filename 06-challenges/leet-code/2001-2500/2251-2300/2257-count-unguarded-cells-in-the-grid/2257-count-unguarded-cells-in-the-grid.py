# https://leetcode.com/problems/count-unguarded-cells-in-the-grid/

class Solution:
    def countUnguarded(self, m: int, n: int, guards: list[list[int]], walls: list[list[int]]) -> int:
        FREE, GUARD, WALL, GUARDED = 0, 1, 2, 3
        state = [FREE] * (m * n)
        for r, c in guards:
            state[r * n + c] = GUARD
        for r, c in walls:
            state[r * n + c] = WALL

        def sweep(start: int, step: int, length: int) -> None:
            seen = False
            idx = start
            for _ in range(length):
                if state[idx] == GUARD:
                    seen = True
                elif state[idx] == WALL:
                    seen = False
                elif seen:
                    state[idx] = GUARDED
                idx += step

        for r in range(m):
            sweep(r * n, 1, n)               # left to right
            sweep(r * n + n - 1, -1, n)      # right to left
        for c in range(n):
            sweep(c, n, m)                   # top to bottom
            sweep((m - 1) * n + c, -n, m)    # bottom to top

        return state.count(FREE)
