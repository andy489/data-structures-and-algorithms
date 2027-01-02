# https://leetcode.com/problems/lexicographically-largest-power-array/


class Solution:
    def largestPower(self, nums: list[int]) -> list[int]:
        power = [0] * 15

        # ordered blocks: the order between blocks is fixed, the order inside a block is free
        blocks = [list(nums)]

        for i in range(15):
            bit = 14 - i
            nxt = []
            prefix_len = 0
            stopped = False

            for block in blocks:
                if stopped:
                    nxt.append(block)
                    continue

                with_bit = [num for num in block if (num >> bit) & 1]
                without_bit = [num for num in block if not (num >> bit) & 1]

                prefix_len += len(with_bit)
                if not without_bit:
                    nxt.append(with_bit)
                else:
                    if with_bit:
                        nxt.append(with_bit)
                    nxt.append(without_bit)
                    stopped = True

            power[i] = prefix_len
            blocks = nxt

        return power
