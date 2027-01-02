# https://leetcode.com/problems/booking-concert-tickets-in-groups/

class BookMyShow:

    def __init__(self, n: int, m: int):
        self.n = n
        self.m = m
        size = 1
        while size < n:
            size <<= 1
        self.size = size
        self.max_free = [0] * (2 * size)  # max free seats of a single row in the node's range
        self.sum_free = [0] * (2 * size)  # total free seats in the node's range
        for i in range(n):
            self.max_free[size + i] = m
            self.sum_free[size + i] = m
        for i in range(size - 1, 0, -1):
            self.max_free[i] = max(self.max_free[2 * i], self.max_free[2 * i + 1])
            self.sum_free[i] = self.sum_free[2 * i] + self.sum_free[2 * i + 1]
        self.first_open_row = 0  # every row before this one is full

    def gather(self, k: int, maxRow: int) -> list[int]:
        if self.max_free[1] < k:
            return []
        # leftmost row with at least k free seats
        node = 1
        while node < self.size:
            if self.max_free[2 * node] >= k:
                node = 2 * node
            else:
                node = 2 * node + 1
        row = node - self.size
        if row > maxRow:
            return []
        seat = self.m - self.max_free[node]
        self._update(row, self.max_free[node] - k)
        return [row, seat]

    def scatter(self, k: int, maxRow: int) -> bool:
        if self._sum_free(maxRow) < k:
            return False
        need = k
        while need > 0:
            free = self.max_free[self.size + self.first_open_row]
            if free == 0:
                self.first_open_row += 1
                continue
            take = min(free, need)
            self._update(self.first_open_row, free - take)
            need -= take
        return True

    def _update(self, row: int, free: int) -> None:
        node = self.size + row
        self.max_free[node] = free
        self.sum_free[node] = free
        node >>= 1
        while node >= 1:
            self.max_free[node] = max(self.max_free[2 * node], self.max_free[2 * node + 1])
            self.sum_free[node] = self.sum_free[2 * node] + self.sum_free[2 * node + 1]
            node >>= 1

    def _sum_free(self, max_row: int) -> int:
        # total free seats in rows [0, max_row]
        total = 0
        lo = self.size
        hi = self.size + max_row + 1  # half-open [lo, hi)
        while lo < hi:
            if lo & 1:
                total += self.sum_free[lo]
                lo += 1
            if hi & 1:
                hi -= 1
                total += self.sum_free[hi]
            lo >>= 1
            hi >>= 1
        return total


# Your BookMyShow object will be instantiated and called as such:
# obj = BookMyShow(n, m)
# param_1 = obj.gather(k,maxRow)
# param_2 = obj.scatter(k,maxRow)
