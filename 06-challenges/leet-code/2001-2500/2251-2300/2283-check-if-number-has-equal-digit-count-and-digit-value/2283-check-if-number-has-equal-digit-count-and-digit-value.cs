// https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/

// Solution: Frequency Count — O(n) time, O(1) space
public class Solution {
    public bool DigitCount(string num) {
        int n = num.Length;
        int[] countByDigit = new int[10];
        for (int i = 0; i < n; i++) {
            countByDigit[num[i] - '0']++;
        }
        for (int i = 0; i < n; i++) {
            if (countByDigit[i] != num[i] - '0') {
                return false;
            }
        }
        return true;
    }
}
