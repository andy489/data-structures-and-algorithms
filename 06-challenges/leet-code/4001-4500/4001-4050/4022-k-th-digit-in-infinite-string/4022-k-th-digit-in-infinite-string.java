// https://leetcode.com/problems/k-th-digit-in-infinite-string/

// Solution: Skip Blocks by Digit Length — O(log k) time, O(1) space
class Solution {
    public int kthDigit(long k) {
        if (k <= 9) {
            return (int) k; // block 0 is just 1..9
        }
        k -= 9;
        int d = 2; // number of digits of every integer in the current group of blocks
        long firstBlock = 1; // first block whose integers have d digits
        while (k > 9 * firstBlock * 10L * d) {
            k -= 9 * firstBlock * 10L * d; // 9 * firstBlock blocks, 10 integers each, d digits each
            d++;
            firstBlock *= 10;
        }
        long width = 10L * d; // digits per block
        long block = firstBlock + (k - 1) / width;
        long offset = (k - 1) % width;
        long q = offset / d; // which integer inside the block, in append order
        int digitIdx = (int) (offset % d);
        long number = block % 2 == 0 ? 10 * block + q : 10 * block + 9 - q;
        return Long.toString(number).charAt(digitIdx) - '0';
    }
}
