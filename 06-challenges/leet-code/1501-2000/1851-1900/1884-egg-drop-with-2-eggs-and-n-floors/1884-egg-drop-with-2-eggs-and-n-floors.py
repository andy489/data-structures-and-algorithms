# https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/

class Solution:
    def twoEggDrop(self, n: int) -> int:
        # With k moves, dropping egg1 from floors k, k+(k-1), ..., covers k*(k+1)/2 floors.
        # Find minimum k such that k*(k+1)/2 >= n.
        k = 1
        while k * (k + 1) // 2 < n:
            k += 1
        return k
