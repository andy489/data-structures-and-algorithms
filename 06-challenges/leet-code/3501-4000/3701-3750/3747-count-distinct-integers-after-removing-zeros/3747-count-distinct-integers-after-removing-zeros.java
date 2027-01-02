// https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/

// Solution: Count Zero-Free Numbers (Digit Counting) — O(log n) time, O(log n) space
class Solution {
    public long countDistinct(long n) {
        String s = Long.toString(n);
        int len = s.length();
        long[] pow9 = new long[len + 1];
        pow9[0] = 1;
        for (int i = 1; i <= len; i++) {
            pow9[i] = pow9[i - 1] * 9;
        }
        long result = 0;
        // zero-free numbers with fewer digits than n
        for (int k = 1; k < len; k++) {
            result += pow9[k];
        }
        // zero-free numbers with len digits that are <= n
        boolean zeroFree = true;
        for (int i = 0; i < len; i++) {
            int d = s.charAt(i) - '0';
            if (d == 0) {
                zeroFree = false;
                break;
            }
            result += (long) (d - 1) * pow9[len - 1 - i];
        }
        if (zeroFree) {
            result++; // n itself
        }
        return result;
    }
}
