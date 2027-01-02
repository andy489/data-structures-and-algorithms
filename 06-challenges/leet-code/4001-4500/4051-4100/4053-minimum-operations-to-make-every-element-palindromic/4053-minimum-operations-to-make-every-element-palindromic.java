// https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/

// Solution: Precomputed Palindromes by Parity + Binary Search — O((P + n) log P) time, O(P) space
class Solution {
    private static long[] evens;
    private static long[] odds;

    static {
        long[] evenBuf = new long[400000];
        long[] oddBuf = new long[400000];
        int evenCnt = 0;
        int oddCnt = 0;
        for (int len = 1; len <= 10; len++) {
            int halfLen = (len + 1) / 2;
            long lo = 1;
            for (int d = 1; d < halfLen; d++) {
                lo *= 10;
            }
            long hi = lo * 10;
            for (long half = lo; half < hi; half++) {
                long pal = half;
                long rest = len % 2 == 1 ? half / 10 : half;
                while (rest > 0) {
                    pal = pal * 10 + rest % 10;
                    rest /= 10;
                }
                if (pal % 2 == 0) {
                    evenBuf[evenCnt++] = pal;
                } else {
                    oddBuf[oddCnt++] = pal;
                }
            }
        }
        evens = Arrays.copyOf(evenBuf, evenCnt);
        odds = Arrays.copyOf(oddBuf, oddCnt);
    }

    public long minOperations(int[] nums) {
        long total = 0;
        for (int x : nums) {
            long[] pals = x % 2 == 0 ? evens : odds;
            int l = 0;
            int r = pals.length;
            while (l < r) {
                int mid = (l + r) >>> 1;
                if (pals[mid] >= x) {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            long best = Long.MAX_VALUE;
            if (l < pals.length) {
                best = pals[l] - x;
            }
            if (l > 0) {
                best = Math.min(best, x - pals[l - 1]);
            }
            total += best / 2;
        }
        return total;
    }
}
