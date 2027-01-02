# https://leetcode.com/problems/k-th-digit-in-infinite-string/

class Solution:
    def kthDigit(self, k: int) -> int:
        if k <= 9:
            return k  # block 0 is just 1..9
        k -= 9
        d = 2  # number of digits of every integer in the current group of blocks
        firstBlock = 1  # first block whose integers have d digits
        while k > 9 * firstBlock * 10 * d:
            k -= 9 * firstBlock * 10 * d  # 9 * firstBlock blocks, 10 integers each, d digits each
            d += 1
            firstBlock *= 10
        width = 10 * d  # digits per block
        block = firstBlock + (k - 1) // width
        offset = (k - 1) % width
        q = offset // d  # which integer inside the block, in append order
        digitIdx = offset % d
        number = 10 * block + q if block % 2 == 0 else 10 * block + 9 - q
        return int(str(number)[digitIdx])
