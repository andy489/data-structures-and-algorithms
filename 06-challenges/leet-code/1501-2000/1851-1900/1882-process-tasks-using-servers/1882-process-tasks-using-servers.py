# https://leetcode.com/problems/process-tasks-using-servers/

import heapq
from typing import List

class Solution:
    def assignTasks(self, servers: List[int], tasks: List[int]) -> List[int]:
        # free heap: (weight, index)
        free = [(w, i) for i, w in enumerate(servers)]
        heapq.heapify(free)
        # busy heap: (finishTime, weight, index)
        busy = []

        ans = []

        for j, duration in enumerate(tasks):
            time = j  # task j arrives at second j

            # Release all servers that finished by 'time'
            while busy and busy[0][0] <= time:
                finish, weight, idx = heapq.heappop(busy)
                heapq.heappush(free, (weight, idx))

            if free:
                weight, idx = heapq.heappop(free)
                ans.append(idx)
                heapq.heappush(busy, (time + duration, weight, idx))
            else:
                # Advance time to the earliest finish
                finish, weight, idx = heapq.heappop(busy)
                next_time = finish
                heapq.heappush(free, (weight, idx))

                # Also release any other servers finishing at the same time
                while busy and busy[0][0] == next_time:
                    _, w2, i2 = heapq.heappop(busy)
                    heapq.heappush(free, (w2, i2))

                weight, idx = heapq.heappop(free)
                ans.append(idx)
                heapq.heappush(busy, (next_time + duration, weight, idx))

        return ans
