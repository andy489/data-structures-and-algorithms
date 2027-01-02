// https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/

// Solution: Frequency Count — O(n) time, O(1) space
class Solution {
    public boolean digitCount(String num) {
        int n = num.length();
        int[] countByDigit = new int[10];
        for (int i = 0; i < n; i++) {
            countByDigit[num.charAt(i) - '0']++;
        }
        for (int i = 0; i < n; i++) {
            if (countByDigit[i] != num.charAt(i) - '0') {
                return false;
            }
        }
        return true;
    }
}
