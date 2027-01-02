# https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/

class Solution:
    def largestCombination(self, candidates: list[int]) -> int:
        bit_count = [0] * 24  # candidates[i] <= 10^7 < 2^24
        for candidate in candidates:
            for b in range(24):
                if (candidate >> b) & 1:
                    bit_count[b] += 1
        return max(bit_count)
