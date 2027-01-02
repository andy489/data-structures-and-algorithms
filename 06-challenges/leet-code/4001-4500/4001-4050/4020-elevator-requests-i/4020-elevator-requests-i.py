# https://leetcode.com/problems/elevator-requests-i/

class Solution:
    def elevatorRequests(self, n: int, requests: list[int]) -> int:
        total = 0
        floor = 0
        for request in requests:
            total += abs(request - floor)
            floor = request
        return total
