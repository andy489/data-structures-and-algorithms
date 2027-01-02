# https://leetcode.com/problems/peaks-in-array-ii/

class Solution:
    def countOfPeaks(self, nums: list[int], queries: list[list[int]]) -> list[int]:
        n = len(nums)
        size = 1
        while size < n:
            size <<= 1
        firstPeak = [-1] * (2 * size)  # leftmost peak in the node's range, -1 if none
        lastPeak = [-1] * (2 * size)   # rightmost peak in the node's range, -1 if none
        gapSum = [0] * (2 * size)      # sum of (next - cur) * cur over consecutive peaks inside the node

        def setLeaf(k: int) -> None:
            if 1 <= k <= n - 2 and nums[k] > nums[k - 1] and nums[k] > nums[k + 1]:
                firstPeak[k + size] = k
                lastPeak[k + size] = k
            else:
                firstPeak[k + size] = -1
                lastPeak[k + size] = -1

        def pull(node: int) -> None:
            left, right = 2 * node, 2 * node + 1
            if firstPeak[left] == -1:
                firstPeak[node] = firstPeak[right]
                lastPeak[node] = lastPeak[right]
                gapSum[node] = gapSum[right]
            elif firstPeak[right] == -1:
                firstPeak[node] = firstPeak[left]
                lastPeak[node] = lastPeak[left]
                gapSum[node] = gapSum[left]
            else:
                firstPeak[node] = firstPeak[left]
                lastPeak[node] = lastPeak[right]
                gapSum[node] = gapSum[left] + gapSum[right] + (firstPeak[right] - lastPeak[left]) * lastPeak[left]

        for k in range(n):
            setLeaf(k)
        for node in range(size - 1, 0, -1):
            pull(node)

        answer = []
        for query in queries:
            if query[0] == 2:
                nums[query[1]] = query[2]
                for k in range(max(0, query[1] - 1), min(n - 1, query[1] + 1) + 1):
                    setLeaf(k)
                    node = (k + size) >> 1
                    while node >= 1:
                        pull(node)
                        node >>= 1
            else:
                l, r = query[1], query[2]
                # peaks strictly inside (l, r), i.e. positions l + 1 .. r - 1
                accFirst, accLast, accSum = -1, -1, 0
                leftNodes = []
                rightNodes = []
                a, b = l + 1 + size, r + size
                while a < b:
                    if a & 1:
                        leftNodes.append(a)
                        a += 1
                    if b & 1:
                        b -= 1
                        rightNodes.append(b)
                    a >>= 1
                    b >>= 1
                for node in leftNodes + rightNodes[::-1]:
                    if firstPeak[node] == -1:
                        continue
                    if accLast == -1:
                        accFirst = firstPeak[node]
                        accSum = gapSum[node]
                    else:
                        accSum += gapSum[node] + (firstPeak[node] - accLast) * accLast
                    accLast = lastPeak[node]
                if accLast == -1:
                    answer.append(0)
                else:
                    answer.append(accSum - l * (accLast - accFirst) + (r - accLast) * (accLast - l))
        return answer
