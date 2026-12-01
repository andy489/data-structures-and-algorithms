// https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

// Solution: Linear Scan — O(n) time, O(1) space
class Solution {
    public boolean checkZeroOnes(String s) {
        int max1 = 0, max0 = 0, cur = 1;
        for (int i = 0; i < s.length(); i++) {
            if (i > 0 && s.charAt(i) == s.charAt(i - 1)) {
                cur++;
            } else {
                cur = 1;
            }
            if (s.charAt(i) == '1') {
                max1 = Math.max(max1, cur);
            } else {
                max0 = Math.max(max0, cur);
            }
        }
        return max1 > max0;
    }
}
